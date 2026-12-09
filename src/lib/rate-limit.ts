export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

const bucketMap = new Map<string, number[]>();

/**
 * Extracts client IP safely from standard proxy headers with local dev fallback.
 */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "local-client";
}

/**
 * In-memory sliding-window rate limiter (per-process fallback when Postgres
 * rate limiting RPC is absent or running locally).
 */
export function checkInMemoryRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const cutoff = now - windowMs;

  const existing = bucketMap.get(key) ?? [];
  const active = existing.filter((ts) => ts > cutoff);

  if (active.length >= limit) {
    bucketMap.set(key, active);
    return {
      allowed: false,
      remaining: 0,
      resetAt: (active[0] ?? now) + windowMs,
    };
  }

  active.push(now);
  bucketMap.set(key, active);

  // Opportunistic bound to keep memory constant across long uptimes
  if (bucketMap.size > 1000) {
    const firstKey = bucketMap.keys().next().value;
    if (firstKey) bucketMap.delete(firstKey);
  }

  return {
    allowed: true,
    remaining: Math.max(0, limit - active.length),
    resetAt: now + windowMs,
  };
}
