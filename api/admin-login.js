// POST /api/admin-login { email, password }
// Validates against server-only env vars; returns a 24-hour HMAC-signed session token.

import crypto from 'crypto';
import { clientIp, checkRateLimit, registerFailure, resetRateLimit } from './_rate-limit.js';

function timingSafeEqualStr(a, b) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const ip = clientIp(req);
  const rl = checkRateLimit(ip);
  if (rl.limited) {
    res.setHeader('Retry-After', String(rl.retryAfter));
    return res.status(429).json({ error: 'Too many attempts. Please try again later.' });
  }

  const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
  const ADMIN_SECRET = process.env.ADMIN_SECRET;

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !ADMIN_SECRET) {
    return res.status(500).json({ error: 'Server misconfigured' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const { email = '', password = '' } = body || {};

  const emailOk = email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
  const pwOk = timingSafeEqualStr(password, ADMIN_PASSWORD);

  if (!emailOk || !pwOk) {
    registerFailure(ip);
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  resetRateLimit(ip);

  const payload = Buffer.from(JSON.stringify({
    t: 'admin',
    e: email.trim().toLowerCase(),
    x: Date.now() + 24 * 60 * 60 * 1000,
  })).toString('base64url');
  const sig = crypto.createHmac('sha256', ADMIN_SECRET).update(payload).digest('base64url');

  return res.status(200).json({ token: `${payload}.${sig}` });
}
