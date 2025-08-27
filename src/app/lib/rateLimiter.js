import LRUCache from 'lru-cache';


// Simple in-memory IP rate limiter. For production, consider Redis for multi-region.
const cache = new LRUCache({
max: 5000,
ttl: 1000 * 60 * 60 * 24, // 24 hours
});


const DEFAULT_LIMIT = 3; // free ideas requests per day per IP


export function setLimit(limit) {
cache.set('GLOBAL_LIMIT', limit);
}


export function getLimit() {
return Number(process.env.FREE_DAILY_LIMIT || DEFAULT_LIMIT);
}


export function checkAndIncrement(ip) {
const key = `ip:${ip}`;
const count = cache.get(key) || 0;
const limit = getLimit();
if (count >= limit) {
return { allowed: false, remaining: 0, limit };
}
cache.set(key, count + 1);
return { allowed: true, remaining: limit - (count + 1), limit };
}


export function getUsage(ip) {
const key = `ip:${ip}`;
const count = cache.get(key) || 0;
const limit = getLimit();
return { used: count, remaining: Math.max(0, limit - count), limit };
}