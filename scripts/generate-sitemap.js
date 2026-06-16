#!/usr/bin/env node
// Generates public/sitemap.xml for PayAPI Market.
// Run: node scripts/generate-sitemap.js
// Integrate into build: add `"prebuild": "node scripts/generate-sitemap.js"` to package.json scripts.

import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const SITE_URL = 'https://payapi.market';
const TODAY = new Date().toISOString().slice(0, 10);

function slugify(name = '') {
  return String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function getProviderSlugs() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  const supabase = createClient(url, key);
  const { data } = await supabase
    .from('api_listings')
    .select('providers(name)')
    .eq('status', 'live');
  if (!data) return [];
  const seen = new Set();
  const slugs = [];
  for (const row of data) {
    if (!row.providers?.name) continue;
    const slug = slugify(row.providers.name);
    if (!seen.has(slug)) { seen.add(slug); slugs.push(slug); }
  }
  return slugs;
}

async function getLiveListings() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  const supabase = createClient(url, key);
  const { data } = await supabase
    .from('api_listings')
    .select('name, updated_at')
    .eq('status', 'live');
  if (!data) return [];
  return data.map(l => ({
    slug: slugify(l.name),
    updated: (l.updated_at || TODAY).slice(0, 10),
  }));
}

// Public, prerendered, indexable routes only.
// /list, /dashboard, /login, /admin are intentionally excluded — they are
// interactive SPA routes blocked by robots.txt and shouldn't be in the sitemap.
const STATIC_ROUTES = [
  { path: '/', priority: 1.0, changefreq: 'daily' },
  { path: '/marketplace', priority: 0.9, changefreq: 'daily' },
  { path: '/pricing', priority: 0.9, changefreq: 'weekly' },
  { path: '/about', priority: 0.7, changefreq: 'monthly' },
  { path: '/calculator', priority: 0.8, changefreq: 'weekly' },
  { path: '/blog', priority: 0.8, changefreq: 'weekly' },
  { path: '/providers', priority: 0.9, changefreq: 'weekly' },
  { path: '/agents', priority: 0.9, changefreq: 'weekly' },
  { path: '/developers', priority: 0.8, changefreq: 'weekly' },
  { path: '/enterprises', priority: 0.8, changefreq: 'weekly' },
];

const BLOG_POSTS = [
  { slug: 'the-week-payapi-started-telling-the-truth', updated: '2026-05-31' },
  { slug: 'what-is-the-x402-protocol', updated: '2026-03-10' },
  { slug: 'x402-vs-api-keys-vs-oauth', updated: '2026-03-17' },
  { slug: 'how-to-list-your-api-in-10-minutes', updated: '2026-03-24' },
  { slug: 'ai-agent-economics-2026', updated: '2026-03-31' },
  { slug: 'payapi-market-vs-rapidapi', updated: '2026-04-07' },
  { slug: 'how-ai-agents-pay-using-blockchain', updated: '2026-04-14' },
  { slug: 'why-domain-experts-will-replace-api-developers', updated: '2026-04-21' },
  { slug: 'x402-from-coinbase-to-linux-foundation', updated: '2026-04-28' },
];

// Hardcoded seed API slugs (Chet's 11 APIs — not in Supabase)
const SEED_API_SLUGS = [
  'uk-data-api',
  'email-verification-api',
  'company-enrichment-api',
  'postcode-address-lookup-api',
  'currency-crypto-api',
  'screenshot-pdf-capture-api',
  'dns-domain-intelligence-api',
  'web-scraper-content-extractor-api',
  'ip-geolocation-api',
  'qr-code-api',
  'uk-hmo-licence-api',
];

function urlEntry({ path, priority, changefreq, lastmod = TODAY }) {
  return `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority.toFixed(1)}</priority>
  </url>`;
}

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, '..', 'public', 'sitemap.xml');

const [providerSlugs, liveListings] = await Promise.all([getProviderSlugs(), getLiveListings()]);

const entries = [
  ...STATIC_ROUTES.map(urlEntry),
  ...BLOG_POSTS.map(({ slug, updated }) => urlEntry({
    path: `/blog/${slug}`,
    priority: 0.7,
    changefreq: 'monthly',
    lastmod: updated,
  })),
  ...SEED_API_SLUGS.map(slug => urlEntry({
    path: `/api/${slug}`,
    priority: 0.8,
    changefreq: 'weekly',
  })),
  ...liveListings.map(({ slug, updated }) => urlEntry({
    path: `/api/${slug}`,
    priority: 0.8,
    changefreq: 'weekly',
    lastmod: updated,
  })),
  ...providerSlugs.map(slug => urlEntry({
    path: `/provider/${slug}`,
    priority: 0.8,
    changefreq: 'weekly',
  })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, xml, 'utf-8');

console.log(`✓ Sitemap written to ${outPath} (${entries.length} URLs: ${BLOG_POSTS.length} blog, ${SEED_API_SLUGS.length} seed APIs, ${liveListings.length} live listings, ${providerSlugs.length} providers)`);
