// Simple in-memory, per-IP brute-force throttle for auth endpoints.
//
// NOTE: state lives in module memory, so it is per-serverless-instance and
// resets on cold start / does not span regions. This is a deliberate first
// line of defense ("acceptable for now") — replace with Redis/Upstash for
// durable, cross-instance limiting later.
//
// Policy: after MAX_FAILURES failed attempts from one IP within WINDOW_MS,
// block that IP for BLOCK_MS. A successful login clears the IP's record.

const MAX_FAILURES = 5;
const WINDOW_MS = 15 * 60 * 1000; // rolling window for counting failures
const BLOCK_MS = 30 * 60 * 1000;  // block duration once threshold is hit

const attempts = new Map(); // ip -> { fails: number[], blockedUntil: number }

// Vercel forwards the client IP in x-forwarded-for; the first value is the
// original client (subsequent values are proxies).
export function clientIp(req) {
  const xff = req.headers['x-forwarded-for'] || '';
  return xff.split(',')[0].trim() || 'unknown';
}

// Call BEFORE checking credentials. Returns { limited, retryAfter? } (seconds).
export function checkRateLimit(ip) {
  const rec = attempts.get(ip);
  if (rec && rec.blockedUntil > Date.now()) {
    return { limited: true, retryAfter: Math.ceil((rec.blockedUntil - Date.now()) / 1000) };
  }
  return { limited: false };
}

// Call on a FAILED attempt.
export function registerFailure(ip) {
  const now = Date.now();
  const rec = attempts.get(ip) || { fails: [], blockedUntil: 0 };
  rec.fails = rec.fails.filter((t) => now - t < WINDOW_MS); // drop stale failures
  rec.fails.push(now);
  if (rec.fails.length >= MAX_FAILURES) {
    rec.blockedUntil = now + BLOCK_MS;
    rec.fails = [];
  }
  attempts.set(ip, rec);
}

// Call on a SUCCESSFUL attempt — clears the IP's failure history.
export function resetRateLimit(ip) {
  attempts.delete(ip);
}
