import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { C, F, M } from '../theme';
import { getListingById, slugify } from '../lib/store';

export default function ListingDetailPage() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    getListingById(id).then(l => { setListing(l); setLoading(false); });
  }, [id]);

  function copy(text, key) {
    navigator.clipboard?.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  }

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
          <h1 style={{ color: C.t, fontSize: 28, fontWeight: 800, marginBottom: 16 }}>Listing not found</h1>
          <Link to="/marketplace" style={{ color: C.ac, fontSize: 14, textDecoration: 'none' }}>Back to marketplace</Link>
        </div>
      </PageShell>
    );
  }

  function priceRange(min, max) {
    const a = parseFloat(min), b = parseFloat(max);
    if (!isNaN(a) && !isNaN(b) && a === b) return `$${min}`;
    return `$${min}-$${max}`;
  }

  const provider = listing.providers;
  const provSlug = provider ? slugify(provider.name) : null;
  const sseUrl = listing.mcp_endpoint || `${listing.base_url}/mcp/sse`;
  const serverKey = listing.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const cfgJson = JSON.stringify({ mcpServers: { [serverKey]: { url: sseUrl } } }, null, 2);

  return (
    <PageShell>
      <div style={{ maxWidth: 920, margin: '0 auto', padding: '60px 32px' }}>
        {/* Breadcrumb */}
        <div style={{ fontSize: 12, color: C.tD, marginBottom: 32 }}>
          <Link to="/marketplace" style={{ color: C.tD, textDecoration: 'none' }}>Marketplace</Link>
          {provSlug && (
            <>
              <span style={{ margin: '0 8px' }}>›</span>
              <Link to={`/provider/${provSlug}`} style={{ color: C.tD, textDecoration: 'none' }}>{provider.name}</Link>
            </>
          )}
          <span style={{ margin: '0 8px' }}>›</span>
          <span style={{ color: C.tM }}>{listing.name}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr min(360px, 38%)', gap: 36, alignItems: 'start' }}>
          {/* Left column */}
          <div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
              <span style={{
                padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 600,
                background: listing.payment_verified ? 'rgba(16,185,129,0.12)' : 'rgba(255,255,255,0.04)',
                color: listing.payment_verified ? '#10B981' : C.tD, fontFamily: M,
                display: 'inline-flex', alignItems: 'center', gap: 5,
              }}>
                {listing.payment_verified && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />}
                {listing.payment_verified ? 'x402 verified' : 'Listed'}
              </span>
              <span style={{ padding: '3px 10px', borderRadius: 100, fontSize: 11, fontWeight: 600, background: C.acD, color: C.ac, fontFamily: M }}>
                {listing.category}
              </span>
            </div>

            <h1 style={{ margin: '0 0 8px', fontSize: 28, fontWeight: 800, color: C.t, fontFamily: F, letterSpacing: '-0.02em' }}>
              {listing.name}
            </h1>

            <div style={{ fontSize: 13, color: C.tD, marginBottom: 22 }}>
              by{' '}
              {provSlug ? (
                <Link to={`/provider/${provSlug}`} style={{ color: C.ac, textDecoration: 'none' }}>
                  {provider.name}
                </Link>
              ) : (
                <span style={{ color: C.tM }}>{provider?.name || 'provider'}</span>
              )}
              {provider?.company_name && (
                <span style={{ color: C.tD }}> · {provider.company_name}</span>
              )}
            </div>

            <p style={{ margin: '0 0 26px', fontSize: 15, color: C.tM, lineHeight: 1.7 }}>
              {listing.description}
            </p>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 30 }}>
              {[
                `${listing.endpoints_count || 0} endpoints`,
                ...(listing.payment_verified ? ['pay-per-call', 'x402'] : []),
                listing.network || 'Base',
              ].map(label => (
                <span key={label} style={{ padding: '4px 12px', borderRadius: 100, fontSize: 11, fontWeight: 600, background: C.acD, color: C.ac, fontFamily: M }}>
                  {label}
                </span>
              ))}
            </div>

            {/* Connect */}
            <div style={{ fontSize: 11, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 10 }}>
              Connect
            </div>
            {[
              { label: 'SSE Endpoint', value: sseUrl },
              { label: 'Base URL', value: listing.base_url },
            ].map(row => (
              <div
                key={row.label}
                onClick={() => copy(row.value, row.label)}
                style={{
                  background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 10,
                  padding: '10px 14px', marginBottom: 8, cursor: 'pointer',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: 10, color: C.tD, textTransform: 'uppercase', marginBottom: 3 }}>{row.label}</div>
                  <div style={{ fontSize: 12, color: C.ac, fontFamily: M, wordBreak: 'break-all' }}>{row.value}</div>
                </div>
                <span style={{ fontSize: 11, color: copied === row.label ? '#10B981' : C.tD, whiteSpace: 'nowrap', marginLeft: 10 }}>
                  {copied === row.label ? '✓ copied' : 'copy'}
                </span>
              </div>
            ))}

            <div style={{ fontSize: 11, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, margin: '20px 0 10px' }}>
              Claude Desktop config
            </div>
            <div
              onClick={() => copy(cfgJson, 'cfg')}
              style={{
                background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 10,
                padding: 14, cursor: 'pointer', fontFamily: M, fontSize: 12,
                color: C.t, lineHeight: 1.6, whiteSpace: 'pre',
              }}
            >
              {cfgJson}
              <div style={{ textAlign: 'right', fontSize: 11, color: copied === 'cfg' ? '#10B981' : C.tD, marginTop: 6 }}>
                {copied === 'cfg' ? '✓ copied' : 'click to copy'}
              </div>
            </div>
          </div>

          {/* Right column — payment info + provider link */}
          <div>
            <div style={{ background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 12, padding: '20px 20px', marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 14 }}>
                Payment
              </div>
              {[
                ['Protocol', 'x402'],
                ['Network', listing.network || 'Base'],
                ...(listing.payment_verified ? [['Price per request', priceRange(listing.price_min, listing.price_max)]] : []),
                ['Asset', 'USDC'],
                ['Platform fee', '3%'],
              ].map(([k, v], i, arr) => (
                <div key={k} style={{
                  display: 'flex', justifyContent: 'space-between', padding: '7px 0',
                  borderBottom: i < arr.length - 1 ? `1px solid ${C.bd}` : 'none',
                }}>
                  <span style={{ fontSize: 13, color: C.tM }}>{k}</span>
                  <span style={{ fontSize: 13, color: C.ac, fontFamily: M, fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>

            {provSlug && (
              <Link
                to={`/provider/${provSlug}`}
                style={{
                  display: 'block', padding: '12px 16px',
                  background: 'transparent', border: `1px solid ${C.bd}`,
                  borderRadius: 10, color: C.tM, fontSize: 13,
                  textDecoration: 'none', textAlign: 'center',
                  transition: 'border-color 0.15s',
                }}
              >
                View provider profile →
              </Link>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
