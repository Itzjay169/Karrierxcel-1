import { describe, expect, it } from "vitest";
import {
  createCsrfToken,
  escapeHtml,
  isAllowedOrigin,
  sanitizeMultiline,
  stripCrlf,
  verifyCsrfToken,
} from "@/lib/security";
import { extractClientIp, SlidingWindowRateLimiter } from "@/lib/rate-limit";

describe("security helpers", () => {
  it("strips CR/LF and control characters from header fields", () => {
    expect(stripCrlf("John\r\nBcc: attacker@evil.com")).toBe(
      "John Bcc: attacker@evil.com",
    );
    expect(stripCrlf("Hello\0World\n")).toBe("Hello World");
  });

  it("preserves safe newlines while removing unsafe control chars in multiline text", () => {
    expect(sanitizeMultiline("Line 1\r\nLine 2\x00\x07")).toBe(
      "Line 1\nLine 2",
    );
  });

  it("escapes HTML characters cleanly against XSS", () => {
    const escaped = escapeHtml('<script>alert("xss")</script> & /');
    expect(escaped).toBe(
      "&lt;script&gt;alert(&quot;xss&quot;)&lt;&#x2F;script&gt; &amp; &#x2F;",
    );
  });

  it("creates and verifies signed CSRF tokens and rejects tampered tokens", () => {
    const secret = "test-secret-with-more-than-16-chars";
    const token = createCsrfToken(secret);
    expect(verifyCsrfToken(token, secret)).toBe(true);
    expect(verifyCsrfToken(`${token}0`, secret)).toBe(false);
    expect(verifyCsrfToken(token, "wrong-secret-key-123456")).toBe(false);
    expect(verifyCsrfToken("invalid", secret)).toBe(false);
  });

  it("enforces same-origin requests via Origin and Referer", () => {
    const sameOrigin = new Headers({ origin: "https://www.karrierxcel.com" });
    expect(isAllowedOrigin(sameOrigin, "https://www.karrierxcel.com")).toBe(
      true,
    );

    const foreignOrigin = new Headers({ origin: "https://evil.example" });
    expect(isAllowedOrigin(foreignOrigin, "https://www.karrierxcel.com")).toBe(
      false,
    );

    const noHeaders = new Headers();
    expect(isAllowedOrigin(noHeaders, "https://www.karrierxcel.com")).toBe(
      false,
    );
  });
});

describe("SlidingWindowRateLimiter", () => {
  it("allows up to maxRequests within window and blocks excess requests", () => {
    const limiter = new SlidingWindowRateLimiter(3, 60_000);
    const t0 = 1_000_000;

    expect(limiter.consume("1.2.3.4", t0).allowed).toBe(true);
    expect(limiter.consume("1.2.3.4", t0 + 1000).allowed).toBe(true);
    expect(limiter.consume("1.2.3.4", t0 + 2000).allowed).toBe(true);

    const blocked = limiter.consume("1.2.3.4", t0 + 3000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    // Other IPs are independent
    expect(limiter.consume("5.6.7.8", t0 + 3000).allowed).toBe(true);

    // Window expires after 60s
    expect(limiter.consume("1.2.3.4", t0 + 61_000).allowed).toBe(true);
  });

  it("extracts normalized IP from proxy headers", () => {
    const h = new Headers({ "x-forwarded-for": "203.0.113.10, 10.0.0.1" });
    expect(extractClientIp(h)).toBe("203.0.113.10");
  });
});
