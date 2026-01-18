import redis from "@/lib/cache/redis";

const RATE_LIMIT = 5; // 5 requests per window
const WINDOW_SECONDS = 5 * 60 * 60; // 5 hours in seconds

/**
 * Check rate limit for a tool based on IP address
 * @param {string} ip - Client IP address
 * @param {string} toolName - Name of the tool
 * @param {number} limit - Max uses per window (default: 5)
 * @returns {Promise<{allowed: boolean, remaining: number, resetAt: Date}>}
 */
export async function checkToolRateLimit(ip, toolName, limit = RATE_LIMIT) {
  const windowId = Math.floor(Date.now() / (WINDOW_SECONDS * 1000));
  const key = `tool:${toolName}:${ip}:${windowId}`;

  try {
    const current = await redis.get(key);
    const currentCount = current ? parseInt(current) : 0;

    if (currentCount >= limit) {
      return {
        allowed: false,
        remaining: 0,
        resetAt: getResetTime(),
      };
    }

    // Increment usage count
    await redis.incr(key);
    // Set expiry to window duration
    await redis.expire(key, WINDOW_SECONDS);

    return {
      allowed: true,
      remaining: limit - currentCount - 1,
      resetAt: getResetTime(),
    };
  } catch (error) {
    console.error("Rate limit check error:", error);
    // Allow on error to not block users
    return {
      allowed: true,
      remaining: limit - 1,
      resetAt: getResetTime(),
    };
  }
}

/**
 * Get remaining uses for a tool
 * @param {string} ip - Client IP address
 * @param {string} toolName - Name of the tool
 * @param {number} limit - Max uses per window
 * @returns {Promise<{remaining: number, resetAt: Date}>}
 */
export async function getRemainingUses(ip, toolName, limit = RATE_LIMIT) {
  const windowId = Math.floor(Date.now() / (WINDOW_SECONDS * 1000));
  const key = `tool:${toolName}:${ip}:${windowId}`;

  try {
    const current = await redis.get(key);
    const currentCount = current ? parseInt(current) : 0;

    return {
      remaining: Math.max(0, limit - currentCount),
      resetAt: getResetTime(),
    };
  } catch (error) {
    console.error("Get remaining uses error:", error);
    return {
      remaining: limit,
      resetAt: getResetTime(),
    };
  }
}

/**
 * Get reset time (5 hours from current window start)
 * @returns {Date}
 */
function getResetTime() {
  const windowId = Math.floor(Date.now() / (WINDOW_SECONDS * 1000));
  const nextWindowStart = (windowId + 1) * WINDOW_SECONDS * 1000;
  return new Date(nextWindowStart);
}

/**
 * Get client IP from request headers
 * @param {Request} request - Next.js request object
 * @returns {string}
 */
export function getClientIP(request) {
  // Cloudflare
  const cfIP = request.headers.get("cf-connecting-ip");
  if (cfIP) return cfIP;

  // X-Forwarded-For (proxies, load balancers)
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  // X-Real-IP (Nginx)
  const realIP = request.headers.get("x-real-ip");
  if (realIP) return realIP;

  // Fallback
  return "unknown";
}
