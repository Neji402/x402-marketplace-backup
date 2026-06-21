// POST /api/submit-listing
// Receives listing form data, writes to Supabase, sends admin email via Resend.
// Handles both free and featured tiers — featured tier callers must then POST
// to /api/stripe-checkout with the returned provider_id and listing_id.

import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

const ADMIN_EMAIL = 'chet@payapi.market';

const ALLOWED_ORIGINS = new Set(['https://payapi.market', 'https://www.payapi.market']);

function setCors(req, res) {
  const origin = req.headers['origin'] || '';
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
}

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

function safeHref(url) {
  try {
    const u = new URL(url);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return '#';
  } catch { return '#'; }
  return esc(url);
}

function getSupabase() {
  const url = process.env.VITE_SUPABASE_URL;
  // Server-side endpoint: use the service role key so writes bypass RLS.
  // (The anon key is blocked by the RLS write-lockdown on providers/api_listings.)
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Supabase env vars not set');
  return createClient(url, key);
}

function validateProvider({ name, email, wallet_address }) {
  if (!name?.trim()) return 'Provider name is required';
  if (!email?.trim() || !email.includes('@')) return 'Valid email is required';
  if (!/^0x[a-fA-F0-9]{40}$/.test(wallet_address)) return 'Valid Base wallet address required (0x + 40 hex chars)';
  return null;
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    setCors(req, res);
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  setCors(req, res);

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }

  const { provider: pData, api: aData, tier = 'free' } = body || {};
  if (!pData || !aData) return res.status(400).json({ error: 'provider and api fields required' });

  const validationError = validateProvider(pData);
  if (validationError) return res.status(400).json({ error: validationError });

  let supabase;
  try { supabase = getSupabase(); } catch (e) {
    console.error('[submit-listing] Supabase init failed:', e);
    return res.status(500).json({ error: 'Service temporarily unavailable' });
  }

  // ── Create or retrieve provider ──────────────────────────────────────────
  let provider;
  const { data: inserted, error: insertErr } = await supabase
    .from('providers')
    .insert({
      name: pData.name.trim(),
      email: pData.email.trim().toLowerCase(),
      company_name: pData.company_name?.trim() || null,
      wallet_address: pData.wallet_address.trim(),
    })
    .select()
    .single();

  if (insertErr) {
    if (insertErr.code === '23505') {
      // Duplicate email — fetch existing provider
      const { data: existing, error: fetchErr } = await supabase
        .from('providers')
        .select('*')
        .eq('email', pData.email.trim().toLowerCase())
        .maybeSingle();
      if (fetchErr || !existing) {
        console.error('[submit-listing] Provider lookup failed:', fetchErr);
        return res.status(500).json({ error: 'Unable to process submission. Please try again or contact chet@payapi.market' });
      }
      provider = existing;
    } else {
      console.error('[submit-listing] Provider insert failed:', insertErr);
      return res.status(500).json({ error: 'Unable to process submission. Please try again or contact chet@payapi.market' });
    }
  } else {
    provider = inserted;
  }

  // ── Create listing ───────────────────────────────────────────────────────
  // Featured tier starts as 'paused' (awaiting Stripe payment).
  // The stripe-webhook flips it to 'pending_review' on successful charge.
  const listingStatus = tier === 'featured' ? 'paused' : 'pending_review';

  const { data: listing, error: listingErr } = await supabase
    .from('api_listings')
    .insert({
      provider_id: provider.id,
      name: aData.name?.trim() || '',
      description: aData.description?.trim() || '',
      category: aData.category || 'Data',
      base_url: aData.base_url?.trim() || '',
      mcp_endpoint: aData.mcp_endpoint?.trim() || null,
      endpoints_count: parseInt(aData.endpoints_count) || 0,
      tools_count: parseInt(aData.tools_count) || 0,
      price_min: parseFloat(aData.price_min) || 0.001,
      price_max: parseFloat(aData.price_max) || 0.001,
      status: listingStatus,
    })
    .select()
    .single();

  if (listingErr) {
    console.error('[submit-listing] Listing insert failed:', listingErr);
    return res.status(500).json({ error: 'Unable to process submission. Please try again or contact chet@payapi.market' });
  }

  // ── Send admin notification (free tier only — featured fires from webhook) ─
  if (tier !== 'featured') {
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      try {
        const resend = new Resend(resendKey);
        await resend.emails.send({
          from: 'PayAPI Market <notifications@payapi.market>',
          to: ADMIN_EMAIL,
          subject: `New listing pending: ${listing.name}`,
          html: `
<h2>New listing submitted — review required</h2>
<table cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
  <tr><td style="color:#666;padding-right:24px;">API name</td><td><strong>${esc(listing.name)}</strong></td></tr>
  <tr><td style="color:#666;">Category</td><td>${esc(listing.category)}</td></tr>
  <tr><td style="color:#666;">Provider email</td><td>${esc(provider.email)}</td></tr>
  <tr><td style="color:#666;">Provider name</td><td>${esc(provider.name)}</td></tr>
  <tr><td style="color:#666;">API URL</td><td><a href="${safeHref(listing.base_url)}">${esc(listing.base_url)}</a></td></tr>
  <tr><td style="color:#666;">Wallet address</td><td><code>${esc(provider.wallet_address)}</code></td></tr>
  <tr><td style="color:#666;">Price range</td><td>$${esc(listing.price_min)}–$${esc(listing.price_max)} USDC/request</td></tr>
  <tr><td style="color:#666;">Submitted</td><td>${new Date().toISOString()}</td></tr>
</table>
<p style="margin-top:24px;">
  <a href="https://payapi.market/admin" style="background:#1D4ED8;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none;font-family:sans-serif;font-size:14px;">Review in Admin</a>
</p>`,
        });
      } catch (emailErr) {
        // Email failure must not fail the submission — log and continue.
        console.error('[submit-listing] Resend error:', emailErr.message);
      }
    } else {
      console.log('[submit-listing] RESEND_API_KEY not set — skipping email notification');
    }
  }

  return res.status(200).json({ ok: true, provider, listing });
}
