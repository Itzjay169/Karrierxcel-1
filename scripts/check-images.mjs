#!/usr/bin/env node
/**
 * Prebuild / CI validator for all manifest-backed image assets in public/images/:
 *  1. services-images.json (7 categories + 40 services, < 250 KB each)
 *  2. hero-images.json (< 150 KB each)
 *  3. industries-images.json (8 industries, < 150 KB each)
 *  4. channels-images.json (6 channels + hub logo, < 150 KB each)
 *  5. about-images.json (4 collage images, < 150 KB each)
 *  6. team-images.json (optional portrait slots; validates if non-empty path supplied, < 150 KB)
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "src", "data");
const SERVICES_TS_PATH = path.join(DATA_DIR, "services.ts");
const ALLOWED_EXTS = new Set([".svg", ".webp", ".jpg", ".jpeg", ".png"]);
const SERVICE_RASTER_EXTS = new Set([".webp", ".jpg", ".jpeg", ".png"]);
const SERVICES_MAX_BYTES = 250 * 1024;
const SECTION_MAX_BYTES = 150 * 1024;

function fail(message) {
  console.error(`\n[check:images] ERROR: ${message}\n`);
  process.exit(1);
}

function readJson(filename) {
  const full = path.join(DATA_DIR, filename);
  if (!fs.existsSync(full)) {
    fail(`Manifest file not found: ${full}`);
  }
  try {
    return JSON.parse(fs.readFileSync(full, "utf8"));
  } catch (err) {
    fail(`Invalid JSON in ${filename}: ${err.message}`);
  }
}

const errors = [];
let checkedCount = 0;

function validateEntry(
  group,
  key,
  relPath,
  maxBytes,
  allowEmpty = false,
  allowedExts = ALLOWED_EXTS,
) {
  if (allowEmpty && relPath === "") {
    return;
  }
  if (typeof relPath !== "string" || !relPath.startsWith("/")) {
    errors.push(`${group} "${key}": invalid or missing path "${relPath}"`);
    return;
  }

  const normalizedRel = relPath.replace(/^\/+/, "");
  const fullPath = path.join(ROOT, "public", normalizedRel);
  const ext = path.extname(fullPath).toLowerCase();

  if (!allowedExts.has(ext)) {
    errors.push(
      `${group} "${key}" (${relPath}): disallowed extension "${ext}". Allowed: ${[...allowedExts].join(", ")}`,
    );
    return;
  }

  if (!fs.existsSync(fullPath)) {
    errors.push(`${group} "${key}" (${relPath}): missing file on disk at ${fullPath}`);
    return;
  }

  const stat = fs.statSync(fullPath);
  if (!stat.isFile()) {
    errors.push(`${group} "${key}" (${relPath}): target is not a file`);
    return;
  }

  if (stat.size === 0) {
    errors.push(`${group} "${key}" (${relPath}): file is empty (0 bytes)`);
    return;
  }

  if (stat.size > maxBytes) {
    const kb = (stat.size / 1024).toFixed(1);
    const limitKb = Math.round(maxBytes / 1024);
    errors.push(
      `${group} "${key}" (${relPath}): exceeds ${limitKb} KB limit (${kb} KB)`,
    );
    return;
  }

  checkedCount += 1;
}

// 1. Validate services-images.json against services.ts
const servicesManifest = readJson("services-images.json");
if (!servicesManifest?.categories || !servicesManifest?.services) {
  fail(`services-images.json must contain "categories" and "services" objects.`);
}

const servicesSource = fs.readFileSync(SERVICES_TS_PATH, "utf8");
const catBlockMatch = servicesSource.match(
  /export const SERVICE_CATEGORIES[^=]*=\s*\[([\s\S]*?)\n\];/,
);
if (!catBlockMatch) fail("Could not parse SERVICE_CATEGORIES from src/data/services.ts");
const categoryKeys = [...catBlockMatch[1].matchAll(/\bkey:\s*"([^"]+)"/g)].map((m) => m[1]);

const svcBlockMatch = servicesSource.match(/const RAW_SERVICES[^=]*=\s*\[([\s\S]*?)\n\];/);
if (!svcBlockMatch) fail("Could not parse RAW_SERVICES from src/data/services.ts");
const serviceSlugs = [...svcBlockMatch[1].matchAll(/\bslug:\s*"([^"]+)"/g)].map((m) => m[1]);

if (categoryKeys.length !== 7) {
  fail(`Expected 7 category keys in src/data/services.ts, found ${categoryKeys.length}`);
}
if (serviceSlugs.length !== 40) {
  fail(`Expected 40 service slugs in src/data/services.ts, found ${serviceSlugs.length}`);
}

for (const key of categoryKeys) {
  if (!(key in servicesManifest.categories)) {
    errors.push(`service-category "${key}": missing from services-images.json`);
  } else {
    validateEntry(
      "service-category",
      key,
      servicesManifest.categories[key],
      SERVICES_MAX_BYTES,
      false,
      SERVICE_RASTER_EXTS,
    );
  }
}

for (const slug of serviceSlugs) {
  if (!(slug in servicesManifest.services)) {
    errors.push(`service "${slug}": missing from services-images.json`);
  } else {
    validateEntry(
      "service",
      slug,
      servicesManifest.services[slug],
      SERVICES_MAX_BYTES,
      false,
      SERVICE_RASTER_EXTS,
    );
  }
}

// Ensure zero legacy service/category SVGs remain in public/images/
const publicImagesDir = path.join(ROOT, "public", "images");
for (const fname of fs.readdirSync(publicImagesDir)) {
  if (/^(\d{2}-|category-).*\.svg$/i.test(fname)) {
    errors.push(`public/images/${fname}: legacy service SVG must be removed`);
  }
}

// 2. Validate hero-images.json, industries-images.json, channels-images.json, about-images.json
const manifestChecks = [
  { file: "hero-images.json", label: "hero", allowEmpty: false },
  { file: "industries-images.json", label: "industry", allowEmpty: false },
  { file: "channels-images.json", label: "channel", allowEmpty: false },
  { file: "about-images.json", label: "about", allowEmpty: false },
  { file: "team-images.json", label: "team", allowEmpty: true },
];

for (const { file, label, allowEmpty } of manifestChecks) {
  const data = readJson(file);
  if (!data || typeof data !== "object") {
    fail(`${file} must be a key-value JSON object.`);
  }
  for (const [k, v] of Object.entries(data)) {
    validateEntry(label, k, v, SECTION_MAX_BYTES, allowEmpty);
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
  `[check:images] OK: Validated services (47), hero, industries, channels, about & team manifests (${checkedCount} active files on disk, within size limits).`,
);
