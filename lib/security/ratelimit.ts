import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

type WindowUnit = '1m' | '5m' | '15m' | '1h' | '1d'

function parseWindow(window: WindowUnit): { value: number; unit: 's' | 'm' | 'h' | 'd' } {
  const map: Record<WindowUnit, { value: number; unit: 's' | 'm' | 'h' | 'd' }> = {
    '1m': { value: 1, unit: 'm' },
    '5m': { value: 5, unit: 'm' },
    '15m': { value: 15, unit: 'm' },
    '1h': { value: 1, unit: 'h' },
    '1d': { value: 1, unit: 'd' },
  }
  return map[window]
}

// Lazy-init Redis (only in server context)
let redis: Redis | null = null

function getRedis(): Redis {
  if (!redis) {
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    })
  }
  return redis
}

/**
 * Check rate limit. Returns true if rate-limited (should block request).
 * Falls back gracefully if Redis is unavailable (non-blocking).
 */
export async function checkRateLimit(
  key: string,
  requests: number,
  window: WindowUnit
): Promise<boolean> {
  // Skip rate limiting in development
  if (process.env.NODE_ENV === 'development') return false

  try {
    const { value, unit } = parseWindow(window)
    const limiter = new Ratelimit({
      redis: getRedis(),
      limiter: Ratelimit.slidingWindow(requests, `${value} ${unit}` as `${number} ${'ms' | 's' | 'm' | 'h' | 'd'}`),
      analytics: true,
      prefix: '@stillspoke',
    })

    const { success } = await limiter.limit(key)
    return !success
  } catch (err) {
    // On Redis failure: fail open (allow request) to avoid blocking users
    console.error('Rate limit check failed (fail open):', err)
    return false
  }
}
