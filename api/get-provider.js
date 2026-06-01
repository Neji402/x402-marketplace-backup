// POST /api/get-provider
// Returns the provider row and their listings for the authenticated user.
// Uses SUPABASE_SERVICE_ROLE_KEY to bypass RLS, but verifies the caller's
// JWT first so only the authenticated user can fetch their own data.

import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    return res.status(204).end();
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const url = process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return res.status(500).json({ error: 'Server misconfigured' });

  // Verify the caller's Supabase JWT
  const authHeader = req.headers.authorization;
  const accessToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!accessToken) return res.status(401).json({ error: 'Missing auth token' });

  const supabase = createClient(url, serviceKey);

  const { data: { user }, error: authErr } = await supabase.auth.getUser(accessToken);
  if (authErr || !user?.email) {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }

  // Fetch the provider row matching the authenticated user's email
  const { data: provider, error: provErr } = await supabase
    .from('providers')
    .select('*')
    .eq('email', user.email)
    .maybeSingle();

  if (provErr) return res.status(500).json({ error: provErr.message });
  if (!provider) return res.status(404).json({ error: 'No provider account found for this email' });

  // Fetch their listings
  const { data: listings, error: listErr } = await supabase
    .from('api_listings')
    .select('*')
    .eq('provider_id', provider.id)
    .order('created_at', { ascending: false });

  if (listErr) return res.status(500).json({ error: listErr.message });

  return res.status(200).json({ provider, listings: listings || [] });
}
