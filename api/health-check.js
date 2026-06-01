// Vercel Cron: runs every 5 minutes to ping each live listing's /health endpoint.
// GET /api/health-check
//
// Requires:
//   VITE_SUPABASE_URL        — Supabase project URL
//   SUPABASE_SERVICE_ROLE_KEY — bypasses RLS for server-side updates
//   CRON_SECRET               — Vercel sends this as Authorization: Bearer <secret>

import { createClient } from '@supabase/supabase-js';

const HEALTH_COLORS = { healthy: '🟢', degraded: '🟡', down: '🔴' };

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  // CRON_SECRET guard — prevents random visitors from triggering checks.
  // Vercel cron automatically sends Authorization: Bearer <CRON_SECRET>.
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const auth = req.headers.authorization;
    if (auth !== `Bearer ${cronSecret}`) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const serviceKey  = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    return res.status(500).json({ error: 'SUPABASE_SERVICE_ROLE_KEY not configured' });
  }

  const supabase = createClient(supabaseUrl, serviceKey);

  const { data: listings, error } = await supabase
    .from('api_listings')
    .select('id, name, base_url, uptime_percentage')
    .eq('status', 'live');

  if (error) return res.status(500).json({ error: `DB read failed: ${error.message}` });
  if (!listings?.length) return res.status(200).json({ ok: true, checked: 0, message: 'No live listings' });

  const results = await Promise.allSettled(listings.map(async (listing) => {
    const origin = new URL(listing.base_url).origin;
    let health_status = 'down';
    let statusCode = null;
    let latencyMs = null;
    let url = `${origin}/health`;

    async function ping(target) {
      const controller = new AbortController();
      const tid = setTimeout(() => controller.abort(), 5000);
      const t0 = Date.now();
      try {
        const response = await fetch(target, {
          signal: controller.signal,
          headers: { 'User-Agent': 'PayAPI-HealthCheck/1.0' },
        });
        clearTimeout(tid);
        return { status: response.status, latency: Date.now() - t0 };
      } catch (err) {
        clearTimeout(tid);
        return { status: err.name === 'AbortError' ? 'timeout' : 'error', latency: Date.now() - t0 };
      }
    }

    // Try /health first
    const healthResult = await ping(`${origin}/health`);
    statusCode = healthResult.status;
    latencyMs  = healthResult.latency;

    if (typeof statusCode === 'number' && statusCode >= 200 && statusCode < 300) {
      health_status = 'healthy';
    } else if (statusCode === 404) {
      // /health not implemented — fall back to root URL
      url = origin;
      const rootResult = await ping(origin);
      statusCode = rootResult.status;
      latencyMs  = rootResult.latency;

      if (typeof statusCode === 'number' && statusCode >= 200 && statusCode < 300) {
        health_status = 'healthy';
      } else if (statusCode === 'timeout') {
        health_status = 'degraded';
      } else {
        health_status = typeof statusCode === 'number' && statusCode >= 500 ? 'down' : 'degraded';
      }
    } else if (statusCode === 'timeout') {
      health_status = 'degraded';
    } else {
      health_status = typeof statusCode === 'number' && statusCode >= 500 ? 'down' : 'degraded';
    }

    // Decaying moving average: weights last check at 5%, history at 95%.
    // Converges to true availability over ~20 checks without needing history storage.
    const current = parseFloat(listing.uptime_percentage) || 99.5;
    const sample  = health_status === 'healthy' ? 100 : 0;
    const new_uptime = Math.round((current * 0.95 + sample * 0.05) * 10) / 10;

    const updates = {
      health_status,
      uptime_percentage: new_uptime,
      updated_at: new Date().toISOString(),
    };
    if (latencyMs !== null) updates.avg_latency_ms = latencyMs;

    await supabase.from('api_listings').update(updates).eq('id', listing.id);

    console.log(`[health-check] ${HEALTH_COLORS[health_status]||'⚫'} ${listing.name} → ${health_status} (HTTP ${statusCode ?? 'timeout'}, ${latencyMs ?? '—'}ms, uptime ${new_uptime}%)`);
    return { id: listing.id, name: listing.name, url, health_status, statusCode, latencyMs, uptime: new_uptime };
  }));

  const summary = results.map(r =>
    r.status === 'fulfilled' ? r.value : { error: String(r.reason) }
  );
  const counts = summary.reduce((acc, r) => {
    const k = r.health_status || 'error';
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});

  return res.status(200).json({
    ok: true,
    checked: listings.length,
    timestamp: new Date().toISOString(),
    summary: counts,
    results: summary,
  });
}
