import { Redis } from "@upstash/redis";

// Environment variables are sometimes pasted with surrounding Markdown or
// whitespace in hosting dashboards. Normalize that formatting before passing
// the value to Upstash, whose constructor validates the URL during import.
function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL
    ?.trim()
    .replace(/^\[([^\]]+)\]\([^)]*\)$/, "$1");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!url || !token) return null;

  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
  } catch {
    return null;
  }

  return { url, token };
}

let redisClient;
function getRedis() {
  if (redisClient) return redisClient;
  const config = getRedisConfig();
  if (!config) throw new Error("Upstash Redis is not configured with a valid URL and token");
  redisClient = new Redis(config);
  return redisClient;
}

// Preserve the existing redis.get()/set() API while creating the client only
// when an operation runs, rather than while Next.js analyzes route modules.
const redis = new Proxy({}, {
  get(_target, property) {
    const client = getRedis();
    const value = client[property];
    return typeof value === "function" ? value.bind(client) : value;
  },
});

/**
 * Get cached data or fetch from function
 * @param {string} key - Cache key
 * @param {Function} fetchFn - Async function to fetch data if cache miss
 * @param {number} ttl - Time to live in seconds (default: 600)
 * @returns {Promise<any>} Cached or fresh data
 */
export async function getCachedData(key, fetchFn, ttl = 600) {
  try {
    // Try Redis first
    const cached = await redis.get(key);
    if (cached) {
      console.log(`✅ Cache HIT: ${key}`);
      return typeof cached === "string" ? JSON.parse(cached) : cached;
    }

    console.log(`❌ Cache MISS: ${key}`);
    const data = await fetchFn();

    // Store in Redis with TTL
    await redis.setex(key, ttl, JSON.stringify(data));
    return data;
  } catch (error) {
    console.error("Redis error:", error);
    // Fallback to direct fetch if Redis fails
    return await fetchFn();
  }
}

/**
 * Invalidate cache by key pattern
 * @param {string|string[]} pattern - Cache key or array of keys to delete
 */
export async function invalidateCache(pattern) {
  try {
    if (Array.isArray(pattern)) {
      // Delete multiple keys
      if (pattern.length > 0) {
        await redis.del(...pattern);
        console.log(`🗑️ Invalidated ${pattern.length} cache keys`);
      }
    } else {
      // Delete single key
      await redis.del(pattern);
      console.log(`🗑️ Invalidated cache: ${pattern}`);
    }
  } catch (error) {
    console.error("Error invalidating cache:", error);
  }
}

/**
 * Invalidate all blog-related caches (called on post update)
 */
export async function invalidateBlogCache() {
  try {
    const keys = await redis.keys("blog:*");
    if (keys.length > 0) {
      await redis.del(...keys);
      console.log(`🗑️ Invalidated ${keys.length} blog cache entries`);
    }
  } catch (error) {
    console.error("Error invalidating blog cache:", error);
  }
}

/**
 * Set cache explicitly
 * @param {string} key - Cache key
 * @param {any} value - Value to cache
 * @param {number} ttl - Time to live in seconds
 */
export async function setCache(key, value, ttl = 600) {
  try {
    await redis.setex(key, ttl, JSON.stringify(value));
    console.log(`💾 Cached: ${key}`);
  } catch (error) {
    console.error("Error setting cache:", error);
  }
}

/**
 * Get cache explicitly (without fallback)
 * @param {string} key - Cache key
 * @returns {Promise<any|null>} Cached value or null
 */
export async function getCache(key) {
  try {
    const cached = await redis.get(key);
    return cached
      ? typeof cached === "string"
        ? JSON.parse(cached)
        : cached
      : null;
  } catch (error) {
    console.error("Error getting cache:", error);
    return null;
  }
}

export default redis;
