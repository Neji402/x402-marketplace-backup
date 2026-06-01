// POST /api/get-provider { email }
// Returns the provider row and their listings for the given email.
// Uses SUPABASE_SERVICE_ROLE_KEY to bypass RLS.

import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const url = process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return res.status(500).json({ error: 'Server misconfigured' });

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }

  const { email } = body || {};
  if (!email) return res.status(400).json({ error: 'email required' });

  const supabase = createClient(url, serviceKey);

  const { data: provider, error: provErr } = await supabase
    .from('providers')
    .select('*')
    .eq('email', email.trim().toLowerCase())
    .maybeSingle();

  if (provErr) return res.status(500).json({ error: provErr.message });
  if (!provider) return res.status(404).json({ error: 'No provider account found for this email' });

  const { data: listings, error: listErr } = await supabase
    .from('api_listings')
    .select('*')
    .eq('provider_id', provider.id)
    .order('created_at', { ascending: false });

  if (listErr) return res.status(500).json({ error: listErr.message });

  return res.status(200).json({ provider, listings: listings || [] });
}
