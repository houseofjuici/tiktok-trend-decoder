/**
 * Simple in-memory rate limiter for Next.js API routes
 * Prevents API abuse without requiring external dependencies
 */

interface RateLimitStore {
  count: number
  resetTime: number
}

const store = new Map<string, RateLimitStore>()

/**
 * Rate limiter configuration
 */
export interface RateLimitConfig {
  /** Number of requests allowed in the time window */
  limit: number
  /** Time window in seconds */
  window: number
  /** Custom identifier (defaults to IP address) */
  identifier?: string
}

/**
 * Rate limit a request
 * @param identifier Unique identifier (IP address, user ID, etc.)
 * @param config Rate limit configuration
 * @returns Object with success status and rate limit info
 */
export function rateLimit(
  identifier: string,
  config: RateLimitConfig = { limit: 10, window: 10 }
): { success: boolean; remaining: number; resetTime: number } {
  const now = Date.now()
  const windowMs = config.window * 1000

  // Get or create rate limit entry
  let entry = store.get(identifier)

  // Reset if window has passed
  if (!entry || now > entry.resetTime) {
    entry = { count: 0, resetTime: now + windowMs }
    store.set(identifier, entry)
  }

  // Increment counter
  entry.count++

  // Check if limit exceeded
  const success = entry.count <= config.limit
  const remaining = Math.max(0, config.limit - entry.count)

  return {
    success,
    remaining,
    resetTime: entry.resetTime,
  }
}

/**
 * Get rate limit headers for response
 */
export function getRateLimitHeaders(result: ReturnType<typeof rateLimit>) {
  return {
    'X-RateLimit-Limit': '10',
    'X-RateLimit-Remaining': result.remaining.toString(),
    'X-RateLimit-Reset': new Date(result.resetTime).toISOString(),
  }
}

/**
 * Cleanup old entries (call periodically)
 */
export function cleanupOldEntries() {
  const now = Date.now()
  for (const [key, entry] of store.entries()) {
    if (now > entry.resetTime) {
      store.delete(key)
    }
  }
}

// Auto-cleanup every 5 minutes
if (typeof window === 'undefined') {
  setInterval(cleanupOldEntries, 5 * 60 * 1000)
}
