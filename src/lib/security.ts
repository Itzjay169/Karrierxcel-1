import crypto from "node:crypto";

const CSRF_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours

declare global {
  var __kxEphemeralCsrfSecret: string | undefined;
}

/**
 * Resolves the HMAC secret for CSRF tokens without embedding any hardcoded fallback string.
 */
function getCsrfSecret(): string {
  const envSecret = process.env.CSRF_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  if (!globalThis.__kxEphemeralCsrfSecret) {
    globalThis.__kxEphemeralCsrfSecret = crypto.randomBytes(32).toString("hex");
  }
  return globalThis.__kxEphemeralCsrfSecret;
}

/**
 * Removes CR, LF, NUL and ASCII control characters to prevent email header injection.
 */
export function stripCrlf(value: string): string {
  return value.replace(/[\r\n\0\x00-\x1F\x7F]+/g, " ").trim();
}

/**
 * Strips NUL and unsafe control chars from multi-line text while preserving normal newlines.
 */
export function sanitizeMultiline(value: string): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\0\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim();
}

/**
 * Escapes HTML special characters before interpolating user data into HTML emails.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/\//g, "&#x2F;");
}

/**
 * Creates a timestamped HMAC-SHA256 CSRF token.
 */
export function createCsrfToken(secret: string = getCsrfSecret()): string {
  const nonce = crypto.randomBytes(16).toString("hex");
  const timestamp = Date.now().toString();
  const payload = `${nonce}.${timestamp}`;
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

/**
 * Verifies a timestamped HMAC-SHA256 CSRF token in constant time.
 */
export function verifyCsrfToken(
  token: string | null | undefined,
  secret: string = getCsrfSecret(),
): boolean {
  if (!token || typeof token !== "string") {
    return false;
  }
  const parts = token.split(".");
  if (parts.length !== 3) {
    return false;
  }
  const [nonce, timestampStr, sigHex] = parts;
  if (!nonce || !timestampStr || !sigHex || !/^[a-f0-9]{64}$/i.test(sigHex)) {
    return false;
  }

  const timestamp = Number(timestampStr);
  if (!Number.isFinite(timestamp)) {
    return false;
  }
  const age = Date.now() - timestamp;
  if (age < 0 || age > CSRF_TTL_MS) {
    return false;
  }

  const expectedHex = crypto
    .createHmac("sha256", secret)
    .update(`${nonce}.${timestampStr}`)
    .digest("hex");

  const sigBuf = Buffer.from(sigHex, "hex");
  const expectedBuf = Buffer.from(expectedHex, "hex");
  if (sigBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

/**
 * Checks that the incoming request originates from this site.
 */
export function isAllowedOrigin(
  headers: Headers,
  requestOrigin: string,
): boolean {
  const allowedOrigins = new Set<string>([requestOrigin]);

  const forwardedHost = headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const forwardedProto =
    headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
  if (forwardedHost) {
    allowedOrigins.add(`${forwardedProto}://${forwardedHost}`);
  }

  const publicSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (publicSiteUrl) {
    try {
      allowedOrigins.add(new URL(publicSiteUrl).origin);
    } catch {
      // Ignore malformed env URL
    }
  }

  // Allow localhost & 127.0.0.1 synonyms during local testing/dev
  if (
    requestOrigin.startsWith("http://localhost:") ||
    requestOrigin.startsWith("http://127.0.0.1:")
  ) {
    const port = new URL(requestOrigin).port;
    allowedOrigins.add(`http://localhost:${port}`);
    allowedOrigins.add(`http://127.0.0.1:${port}`);
  }

  const originHeader = headers.get("origin");
  if (originHeader) {
    return allowedOrigins.has(originHeader);
  }

  const refererHeader = headers.get("referer");
  if (refererHeader) {
    try {
      return allowedOrigins.has(new URL(refererHeader).origin);
    } catch {
      return false;
    }
  }

  return false;
}
