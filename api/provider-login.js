// POST /api/provider-login { email }
// Issues a 24-hour HMAC-signed provider token if the email is registered.
// Always returns HTTP 200 to avoid confirming whether an email is registered.

import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';
import { clientIp, checkRateLimit, registerFailure, resetRateLimit } from './_rate-limit.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const ip = clientIp(req);
  const rl = checkRateLimit(ip);
  if (rl.limited) {
    res.setHeader('Retry-After', String(rl.retryAfter));
    return res.status(429).json({ error: 'Too many attempts. Please try again later.' });
  }

  const secret = process.env.ADMIN_SECRET;
  const url = process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !url || !serviceKey) return res.status(500).json({ error: 'Server misconfigured' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const email = (body?.email || '').trim().toLowerCase();
  if (!email) return res.status(400).json({ error: 'email required' });

  const supabase = createClient(url, serviceKey);
  const { data: provider } = await supabase
    .from('providers')
    .select('id')
    .eq('email', email)
    .maybeSingle();

  if (!provider) {
    // Count unregistered-email lookups as failures to throttle enumeration,
    // but still return 200 so callers cannot enumerate emails via status code.
    registerFailure(ip);
    return res.status(200).json({ message: 'If this email is registered as a provider, you can access your dashboard.' });
  }

  resetRateLimit(ip);

  const payload = Buffer.from(JSON.stringify({
    t: 'provider',
    e: email,
    x: Date.now() + 24 * 60 * 60 * 1000,
  })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');

  return res.status(200).json({ token: `${payload}.${sig}` });
}
