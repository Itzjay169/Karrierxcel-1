export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const DEFAULT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const DEFAULT_MAX_REQUESTS = 5;
const MAX_TRACKED_KEYS = 5000;

export class SlidingWindowRateLimiter {
  private readonly store = new Map<string, number[]>();

  constructor(
    private readonly maxRequests: number = DEFAULT_MAX_REQUESTS,
    private readonly windowMs: number = DEFAULT_WINDOW_MS,
  ) {}

  /**
   * Consumes one request token for the supplied key and reports remaining quota.
   */
  consume(key: string, now: number = Date.now()): RateLimitResult {
    if (this.store.size >= MAX_TRACKED_KEYS && !this.store.has(key)) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey) {
        this.store.delete(oldestKey);
      }
    }

    const windowStart = now - this.windowMs;
    const recent = (this.store.get(key) ?? []).filter((ts) => ts > windowStart);

    if (recent.length >= this.maxRequests) {
      const oldest = recent[0];
      const retryAfterMs = Math.max(1000, oldest + this.windowMs - now);
      this.store.set(key, recent);
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
      };
    }

    recent.push(now);
    this.store.set(key, recent);
    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - recent.length),
      retryAfterSeconds: 0,
    };
  }

  reset(): void {
    this.store.clear();
  }
}

declare global {
  var __kxEnquiryLimiter: SlidingWindowRateLimiter | undefined;
}

export function getEnquiryRateLimiter(): SlidingWindowRateLimiter {
  if (!globalThis.__kxEnquiryLimiter) {
    globalThis.__kxEnquiryLimiter = new SlidingWindowRateLimiter();
  }
  return globalThis.__kxEnquiryLimiter;
}

/**
 * Extracts a normalized client IP address from reverse-proxy headers.
 */
export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) {
      return first.slice(0, 64);
    }
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) {
    return realIp.slice(0, 64);
  }
  return "unknown";
}
