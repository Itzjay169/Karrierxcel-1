#!/usr/bin/env node
/**
 * Prebuild / CI validator for editable per-service images manifest.
 * Verifies:
 *  1. All 7 categories and 40 services from src/data/services.ts exist in public/assets/services/services-images.json
 *  2. Every referenced file exists under public/
 *  3. Each image file is strictly under 250 KB (256,000 bytes)
 *  4. Only allowed formats (.svg, .webp, .jpg, .jpeg, .png) are referenced
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, "public", "assets", "services", "services-images.json");
const SERVICES_TS_PATH = path.join(ROOT, "src", "data", "services.ts");
const ALLOWED_EXTS = new Set([".svg", ".webp", ".jpg", ".jpeg", ".png"]);
const MAX_BYTES = 250 * 1024; // 250 KB

function fail(message) {
  console.error(`\n[check:images] ERROR: ${message}\n`);
  process.exit(1);
}

if (!fs.existsSync(MANIFEST_PATH)) {
  fail(`Manifest file not found: ${MANIFEST_PATH}`);
}

let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
} catch (err) {
  fail(`Invalid JSON in services-images.json: ${err.message}`);
}

if (!manifest || typeof manifest !== "object" || !manifest.categories || !manifest.services) {
  fail(`Manifest must contain "categories" and "services" objects.`);
}

// Extract category keys and service slugs from src/data/services.ts
const servicesSource = fs.readFileSync(SERVICES_TS_PATH, "utf8");

// Match category keys defined inside SERVICE_CATEGORIES array before CATEGORY_MAP
const catBlockMatch = servicesSource.match(/export const SERVICE_CATEGORIES[^=]*=\s*\[([\s\S]*?)\n\];/);
if (!catBlockMatch) {
  fail("Could not parse SERVICE_CATEGORIES from src/data/services.ts");
}
const categoryKeys = [...catBlockMatch[1].matchAll(/\bkey:\s*"([^"]+)"/g)].map((m) => m[1]);

const svcBlockMatch = servicesSource.match(/const RAW_SERVICES[^=]*=\s*\[([\s\S]*?)\n\];/);
if (!svcBlockMatch) {
  fail("Could not parse RAW_SERVICES from src/data/services.ts");
}
const serviceSlugs = [...svcBlockMatch[1].matchAll(/\bslug:\s*"([^"]+)"/g)].map((m) => m[1]);

if (categoryKeys.length !== 7) {
  fail(`Expected 7 category keys in src/data/services.ts, found ${categoryKeys.length}`);
}
if (serviceSlugs.length !== 40) {
  fail(`Expected 40 service slugs in src/data/services.ts, found ${serviceSlugs.length}`);
}

const errors = [];
let checkedCount = 0;

function validateEntry(kind, key, relPath) {
  if (typeof relPath !== "string" || !relPath.startsWith("/")) {
    errors.push(`${kind} "${key}": invalid or missing path "${relPath}"`);
    return;
  }

  const normalizedRel = relPath.replace(/^\/+/, "");
  const fullPath = path.join(ROOT, "public", normalizedRel);
  const ext = path.extname(fullPath).toLowerCase();

  if (!ALLOWED_EXTS.has(ext)) {
    errors.push(`${kind} "${key}" (${relPath}): disallowed extension "${ext}". Allowed: ${[...ALLOWED_EXTS].join(", ")}`);
    return;
  }

  if (!fs.existsSync(fullPath)) {
    errors.push(`${kind} "${key}" (${relPath}): missing file on disk at ${fullPath}`);
    return;
  }

  const stat = fs.statSync(fullPath);
  if (!stat.isFile()) {
    errors.push(`${kind} "${key}" (${relPath}): target is not a file`);
    return;
  }

  if (stat.size === 0) {
    errors.push(`${kind} "${key}" (${relPath}): file is empty (0 bytes)`);
    return;
  }

  if (stat.size > MAX_BYTES) {
    const kb = (stat.size / 1024).toFixed(1);
    errors.push(`${kind} "${key}" (${relPath}): exceeds 250 KB limit (${kb} KB)`);
    return;
  }

  checkedCount += 1;
}

for (const key of categoryKeys) {
  if (!(key in manifest.categories)) {
    errors.push(`category "${key}": missing from manifest.categories`);
  } else {
    validateEntry("category", key, manifest.categories[key]);
  }
}

for (const slug of serviceSlugs) {
  if (!(slug in manifest.services)) {
    errors.push(`service "${slug}": missing from manifest.services`);
  } else {
    validateEntry("service", slug, manifest.services[slug]);
  }
}

if (errors.length > 0) {
  console.error("\n[check:images] Image manifest validation failed:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  console.error("");
  process.exit(1);
}

console.log(
  `[check:images] OK: Validated ${categoryKeys.length} categories + ${serviceSlugs.length} services (${checkedCount} files on disk, all < 250 KB).`,
);
