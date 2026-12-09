import { createHash } from "node:crypto";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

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
 * Produces a non-reversible SHA-256 prefix for privacy-safe rate limiting and audit logs.
 */
export function hashClientIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex").slice(0, 24);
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

/**
 * Distributed Postgres rate limiter using Supabase `check_rate_limit` RPC,
 * automatically falling back to per-process in-memory sliding window when
 * running locally without Supabase service credentials.
 */
export async function checkDistributedRateLimit(
  key: string,
  limit: number,
  windowSeconds: number
): Promise<RateLimitResult> {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    return checkInMemoryRateLimit(key, limit, windowSeconds * 1000);
  }

  try {
    const { data, error } = await admin.rpc("check_rate_limit", {
      p_key: key,
      p_limit: limit,
      p_window_seconds: windowSeconds,
    });

    if (error || !Array.isArray(data) || data.length === 0) {
      return checkInMemoryRateLimit(key, limit, windowSeconds * 1000);
    }

    const row = data[0] as {
      allowed?: boolean;
      remaining?: number;
      reset_at?: string;
    };

    return {
      allowed: Boolean(row.allowed),
      remaining: typeof row.remaining === "number" ? row.remaining : 0,
      resetAt: row.reset_at
        ? new Date(row.reset_at).getTime()
        : Date.now() + windowSeconds * 1000,
    };
  } catch {
    return checkInMemoryRateLimit(key, limit, windowSeconds * 1000);
  }
}
