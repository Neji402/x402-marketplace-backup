// POST /api/get-provider { email }
// Returns the provider row and their listings.
// Requires: admin token (any email) OR provider token matching the requested email.

import { createClient } from '@supabase/supabase-js';
import { verifyAdminToken } from './_verify-admin.js';
import { verifyProviderToken } from './_verify-provider.js';

const ALLOWED_ORIGINS = new Set(['https://payapi.market', 'https://www.payapi.market']);

function setCors(req, res) {
  const origin = req.headers['origin'] || '';
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    setCors(req, res);
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    return res.status(204).end();
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  setCors(req, res);

  const admin = verifyAdminToken(req);
  const provider = !admin ? verifyProviderToken(req) : null;

  if (!admin && !provider) return res.status(401).json({ error: 'Unauthorized' });

  const url = process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return res.status(500).json({ error: 'Server misconfigured' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }

  const { email } = body || {};
  if (!email) return res.status(400).json({ error: 'email required' });

  const requestedEmail = email.trim().toLowerCase();

  // Provider token: can only fetch their own record.
  if (provider && provider.email !== requestedEmail) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const supabase = createClient(url, serviceKey);

  const { data: providerRow, error: provErr } = await supabase
    .from('providers')
    .select('*')
    .eq('email', requestedEmail)
    .maybeSingle();

  if (provErr) return res.status(500).json({ error: provErr.message });
  if (!providerRow) return res.status(404).json({ error: 'No provider account found for this email' });

  const { data: listings, error: listErr } = await supabase
    .from('api_listings')
    .select('*')
    .eq('provider_id', providerRow.id)
    .order('created_at', { ascending: false });

  if (listErr) return res.status(500).json({ error: listErr.message });

  return res.status(200).json({ provider: providerRow, listings: listings || [] });
}
