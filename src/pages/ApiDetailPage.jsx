import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import SEOHead from '../components/SEOHead';
import { C, F, M } from '../theme';
import { getAllListings, slugify } from '../lib/store';
import { SEED_APIS } from '../lib/seed-apis';

const HEALTH_COLOR = { healthy: '#10B981', degraded: '#F59E0B', down: '#EF4444', unknown: '#6B7280' };

function CopyBlock({ label, code }) {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 11, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: 8 }}>{label}</div>
      <div
        onClick={() => { navigator.clipboard?.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
        style={{ background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 10, padding: '14px 16px', cursor: 'pointer', position: 'relative' }}
      >
        <pre style={{ margin: 0, fontFamily: M, fontSize: 12, color: C.tM, lineHeight: 1.7, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>{code}</pre>
        <span style={{ position: 'absolute', top: 10, right: 12, fontSize: 11, color: copied ? '#10B981' : C.tD }}>
          {copied ? '✓ copied' : 'copy'}
        </span>
      </div>
    </div>
  );
}

function pythonSnippet(listing) {
  const price = listing.price_min != null ? `$${listing.price_min}` : '$0.001';
  return `import httpx

# ${listing.name}
# Each call costs ${price} USDC on Base via x402

url = "${listing.base_url}"

# First request returns 402 with payment requirement
response = httpx.get(url)

if response.status_code == 402:
    import base64, json
    raw = response.headers.get("payment-required", "")
    challenge = json.loads(base64.b64decode(raw + "=="))
    pay_to  = challenge["accepts"][0]["payTo"]
    amount  = challenge["accepts"][0]["amount"]
    print(f"Pay {int(amount)/1e6:.4f} USDC to {pay_to}")

    # Sign and attach payment header with your x402 client
    # e.g. x402-python: pip install x402
    from x402.client import X402Client
    client = X402Client(private_key="0xYOUR_KEY")
    paid = client.fetch(url)
    data = paid.json()
    print(data)`;
}

function jsSnippet(listing) {
  const price = listing.price_min != null ? `$${listing.price_min}` : '$0.001';
  return `// ${listing.name}
// Each call costs ${price} USDC on Base via x402
// npm install x402-fetch

import { wrapFetchWithPayment } from 'x402-fetch';
import { privateKeyToAccount } from 'viem/accounts';

const account = privateKeyToAccount('0xYOUR_PRIVATE_KEY');
const fetch402 = wrapFetchWithPayment(fetch, account);

const response = await fetch402('${listing.base_url}');
const data = await response.json();
console.log(data);`;
}

export default function ApiDetailPage() {
  const { slug } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check seed (hardcoded) APIs first — they're not in Supabase
    console.log('[ApiDetailPage] slug from URL:', slug);
    console.log('[ApiDetailPage] seed slugs:', SEED_APIS.map(a => slugify(a.name)));
    const seed = SEED_APIS.find(a => slugify(a.name) === slug);
    console.log('[ApiDetailPage] seed match:', seed ? seed.name : 'none');
    if (seed) {
      const parts = seed.pr.replace(/\$/g, '').split('–');
      setListing({
        name: seed.name,
        description: seed.desc,
        category: seed.cat,
        base_url: seed.url,
        mcp_endpoint: seed.sse,
        endpoints_count: seed.ep,
        price_min: parts[0],
        price_max: parts[parts.length - 1],
        uptime_percentage: seed.up,
        avg_latency_ms: seed.ms,
        payment_verified: seed.vf,
        health_status: 'unknown',
        network: seed.net,
        providers: { name: seed.by },
      });
      setLoading(false);
      return;
    }
    // Fall back to Supabase for provider-submitted listings
    getAllListings().then(rows => {
      const found = rows.find(l => slugify(l.name) === slug);
      setListing(found || null);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <PageShell>
        <div style={{ maxWidth: 860, margin: '0 auto', padding: '80px 32px', textAlign: 'center', color: C.tD, fontSize: 14 }}>
          Loading...
        </div>
      </PageShell>
    );
  }

  if (!listing) {
    return (
      <PageShell>
        <div style={{ maxWidth: 860, margin: '0 auto', padding: '80px 32px', textAlign: 'center' }}>
          <h1 style={{ color: C.t, fontSize: 28, fontWeight: 800, marginBottom: 12 }}>API not found</h1>
          <p style={{ color: C.tM, fontSize: 15, marginBottom: 24 }}>This listing may have been removed or the URL is incorrect.</p>
          <Link to="/marketplace" style={{ color: C.ac, fontSize: 14, textDecoration: 'none' }}>← Back to marketplace</Link>
        </div>
      </PageShell>
    );
  }

  const SITE_URL = 'https://payapi.market';
  const provider = listing.providers;
  const provSlug = provider ? slugify(provider.name) : null;
  const hs = listing.health_status || 'unknown';
  const healthColor = HEALTH_COLOR[hs] || HEALTH_COLOR.unknown;
  const priceRange = listing.price_min != null && listing.price_max != null
    ? (parseFloat(listing.price_min) === parseFloat(listing.price_max)
      ? `$${listing.price_min} USDC/request`
      : `$${listing.price_min}–$${listing.price_max} USDC/request`)
    : null;

  const pageUrl = `${SITE_URL}/api/${slug}`;
  const metaTitle = `${listing.name} API | PayAPI Market`;
  const metaDesc = listing.description
    ? listing.description.slice(0, 155) + (listing.description.length > 155 ? '…' : '')
    : `${listing.name} — pay-per-call API on PayAPI Market. ${priceRange || 'Pay per request in USDC via x402.'}`;

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Marketplace', item: `${SITE_URL}/marketplace` },
    ...(provSlug ? [{ '@type': 'ListItem', position: 3, name: provider.name, item: `${SITE_URL}/provider/${provSlug}` }] : []),
    { '@type': 'ListItem', position: provSlug ? 4 : 3, name: listing.name, item: pageUrl },
  ];

  const schemaLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: listing.name,
      description: listing.description || '',
      url: pageUrl,
      category: listing.category || 'Data',
      brand: {
        '@type': 'Brand',
        name: provider?.name || 'PayAPI Market',
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'USD',
        price: listing.price_min || '0.001',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: listing.price_min || '0.001',
          priceCurrency: 'USD',
          unitText: 'per API request',
        },
        availability: 'https://schema.org/InStock',
        seller: { '@type': 'Organization', name: 'PayAPI Market', url: SITE_URL },
      },
    },
  ];

  return (
    <PageShell>
      <SEOHead
        title={metaTitle}
        description={metaDesc}
        path={`/api/${slug}`}
        jsonLd={schemaLd}
      />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '56px 32px 80px' }}>

        {/* Breadcrumb */}
        <div style={{ fontSize: 12, color: C.tD, marginBottom: 36, display: 'flex', gap: 6, alignItems: 'center' }}>
          <Link to="/marketplace" style={{ color: C.tD, textDecoration: 'none' }}>Marketplace</Link>
          {provSlug && (
            <><span>›</span><Link to={`/provider/${provSlug}`} style={{ color: C.tD, textDecoration: 'none' }}>{provider.name}</Link></>
          )}
          <span>›</span>
          <span style={{ color: C.tM }}>{listing.name}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr min(340px, 38%)', gap: 40, alignItems: 'start' }}>

          {/* ── Left column ── */}
          <div>
            {/* Badges */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
              {listing.payment_verified && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 600, background: 'rgba(16,185,129,0.12)', color: '#10B981', fontFamily: M }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />
                  x402 verified
                </span>
              )}
              <span style={{ padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 600, background: 'rgba(59,130,246,0.10)', color: C.ac, fontFamily: M }}>
                {listing.category || 'Data'}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 600, background: `${healthColor}18`, color: healthColor, fontFamily: M }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />
                {hs}
              </span>
            </div>

            {/* Title */}
            <h1 style={{ margin: '0 0 8px', fontSize: 30, fontWeight: 800, color: C.t, fontFamily: F, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              {listing.name}
            </h1>

            {/* Provider */}
            {provider && (
              <div style={{ fontSize: 13, color: C.tD, marginBottom: 20 }}>
                by{' '}
                {provSlug
                  ? <Link to={`/provider/${provSlug}`} style={{ color: C.ac, textDecoration: 'none' }}>{provider.name}</Link>
                  : <span style={{ color: C.tM }}>{provider.name}</span>}
                {provider.company_name && <span> · {provider.company_name}</span>}
              </div>
            )}

            {/* Description */}
            <p style={{ margin: '0 0 28px', fontSize: 15, color: C.tM, lineHeight: 1.75 }}>
              {listing.description}
            </p>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 32, padding: '16px 20px', background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 10 }}>
              {[
                ['Endpoints', `${listing.endpoints_count || 0}`],
                ['Uptime', `${listing.uptime_percentage ?? 99.5}%`],
                ['Latency', `${listing.avg_latency_ms ?? '—'}ms`],
                ['Network', listing.network || 'Base'],
              ].map(([label, value]) => (
                <div key={label}>
                  <div style={{ fontSize: 11, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: C.t, fontFamily: M }}>{value}</div>
                </div>
              ))}
              {/* Health dot aligned right */}
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: healthColor, display: 'inline-block' }} />
                <span style={{ fontSize: 12, color: healthColor, fontWeight: 600 }}>{hs}</span>
              </div>
            </div>

            {/* Base URL */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 11, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: 8 }}>Base URL</div>
              <div style={{ background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 10, padding: '10px 14px' }}>
                <code style={{ fontFamily: M, fontSize: 13, color: C.ac, wordBreak: 'break-all' }}>{listing.base_url}</code>
              </div>
            </div>

            {/* Code snippets */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.t, marginBottom: 16 }}>How to call this API with x402</div>
              <CopyBlock label="Python" code={pythonSnippet(listing)} />
              <CopyBlock label="JavaScript" code={jsSnippet(listing)} />
            </div>
          </div>

          {/* ── Right column ── */}
          <div style={{ position: 'sticky', top: 32 }}>
            {/* Payment card */}
            <div style={{ background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 12, padding: '20px 22px', marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: 16 }}>Payment</div>
              {[
                ['Protocol', 'x402'],
                ['Network', listing.network || 'Base'],
                ...(priceRange ? [['Price', priceRange]] : []),
                ['Asset', 'USDC'],
                ['Platform fee', '3%'],
              ].map(([k, v], i, arr) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: i < arr.length - 1 ? `1px solid ${C.bd}` : 'none' }}>
                  <span style={{ fontSize: 13, color: C.tM }}>{k}</span>
                  <span style={{ fontSize: 13, color: C.ac, fontFamily: M, fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>

            {/* Provider link */}
            {provSlug && (
              <Link to={`/provider/${provSlug}`} style={{ display: 'block', padding: '12px 16px', background: 'transparent', border: `1px solid ${C.bd}`, borderRadius: 10, color: C.tM, fontSize: 13, textDecoration: 'none', textAlign: 'center', marginBottom: 12 }}>
                View provider profile →
              </Link>
            )}

            {/* MCP endpoint if available */}
            {listing.mcp_endpoint && (
              <div style={{ background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 10, padding: '14px 16px', marginBottom: 12 }}>
                <div style={{ fontSize: 11, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: 8 }}>MCP Endpoint</div>
                <code style={{ fontFamily: M, fontSize: 11, color: C.ac, wordBreak: 'break-all', lineHeight: 1.6 }}>{listing.mcp_endpoint}</code>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div style={{ marginTop: 56, padding: '32px 36px', background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 14, textAlign: 'center' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 800, color: C.t }}>Got data agents would pay for?</h2>
          <p style={{ margin: '0 0 20px', fontSize: 14, color: C.tM, lineHeight: 1.6 }}>
            List your own API on PayAPI Market. Free to start. Keep 97% of revenue.
          </p>
          <Link to="/list" style={{ display: 'inline-block', padding: '12px 28px', borderRadius: 10, background: '#1D4ED8', color: '#fff', fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>
            List your API — free →
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
