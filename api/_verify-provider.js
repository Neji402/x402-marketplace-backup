// Helper: verifyProviderToken(req) → { email } | null
// Import this in provider-scoped endpoints. Prefixed _ so Vercel does not expose it as a route.

import crypto from 'crypto';

export function verifyProviderToken(req) {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return null;

  const auth = req.headers['authorization'] || '';
  if (!auth.startsWith('Bearer ')) return null;
  const token = auth.slice(7);

  const dot = token.lastIndexOf('.');
  if (dot === -1) return null;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);

  const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  try {
    const sigBuf = Buffer.from(sig, 'base64url');
    const expBuf = Buffer.from(expected, 'base64url');
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  } catch { return null; }

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (data?.t !== 'provider' || !data?.e || !data?.x || Date.now() > data.x) return null;
    return { email: data.e };
  } catch { return null; }
}
