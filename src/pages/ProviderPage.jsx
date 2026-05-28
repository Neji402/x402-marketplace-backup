import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import { C, F, M } from '../theme';
import { getProviderBySlug, getLiveListingsByProvider } from '../lib/store';

export default function ProviderPage() {
  const { slug } = useParams();
  const [provider, setProvider] = useState(null);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const prov = await getProviderBySlug(slug);
      if (!prov) { setLoading(false); return; }
      setProvider(prov);
      const ls = await getLiveListingsByProvider(prov.id);
      setListings(ls);
      setLoading(false);
    }
    load();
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

  if (!provider) {
    return (
      <PageShell>
        <div style={{ maxWidth: 860, margin: '0 auto', padding: '80px 32px', textAlign: 'center' }}>
          <h1 style={{ color: C.t, fontSize: 28, fontWeight: 800, marginBottom: 16 }}>Provider not found</h1>
          <Link to="/marketplace" style={{ color: C.ac, fontSize: 14, textDecoration: 'none' }}>Back to marketplace</Link>
        </div>
      </PageShell>
    );
  }

  const totalEndpoints = listings.reduce((s, l) => s + (l.endpoints_count || 0), 0);

  return (
    <PageShell>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '60px 32px' }}>
        {/* Breadcrumb */}
        <div style={{ fontSize: 12, color: C.tD, marginBottom: 32 }}>
          <Link to="/marketplace" style={{ color: C.tD, textDecoration: 'none' }}>Marketplace</Link>
          <span style={{ margin: '0 8px' }}>›</span>
          <span>{provider.name}</span>
        </div>

        {/* Provider header */}
        <div style={{ marginBottom: 44 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20, flexWrap: 'wrap' }}>
            <div style={{
              width: 60, height: 60, borderRadius: 14,
              background: C.sf, border: `1px solid ${C.bd}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, fontWeight: 800, color: C.ac, fontFamily: M, flexShrink: 0,
            }}>
              {provider.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: 30, fontWeight: 800, color: C.t, fontFamily: F, letterSpacing: '-0.02em' }}>
                {provider.name}
              </h1>
              {provider.company_name && (
                <div style={{ fontSize: 14, color: C.tM, marginTop: 4 }}>{provider.company_name}</div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
            {[
              { v: listings.length, l: listings.length === 1 ? 'API' : 'APIs' },
              { v: totalEndpoints, l: totalEndpoints === 1 ? 'Endpoint' : 'Endpoints' },
              { v: 'Base', l: 'Network' },
            ].map(s => (
              <div key={s.l}>
                <div style={{ fontSize: 22, fontWeight: 700, color: C.t, fontFamily: M }}>{s.v}</div>
                <div style={{ fontSize: 11, color: C.tD, marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Live APIs section */}
        <div style={{ marginBottom: 12, fontSize: 11, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
          Live APIs
        </div>

        {listings.length === 0 ? (
          <p style={{ color: C.tM, fontSize: 14 }}>No live APIs at this time.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 16 }}>
            {listings.map(l => <ListingCard key={l.id} listing={l} />)}
          </div>
        )}
      </div>
    </PageShell>
  );
}

function priceRange(min, max) {
  const a = parseFloat(min), b = parseFloat(max);
  if (!isNaN(a) && !isNaN(b) && a === b) return `$${min}`;
  return `$${min}-$${max}`;
}

function ListingCard({ listing }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={`/marketplace/${listing.id}`}
      style={{ textDecoration: 'none', display: 'block' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{
        background: C.sf,
        border: `1px solid ${hovered ? C.bdH : C.bd}`,
        borderRadius: 10, padding: '22px 24px',
        transition: 'border-color 0.15s',
        height: '100%', boxSizing: 'border-box',
      }}>
        <h3 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 600, color: C.t, fontFamily: F }}>{listing.name}</h3>
        <p style={{ margin: '0 0 10px', fontSize: 13, color: C.tM, lineHeight: 1.55 }}>
          {listing.description}
        </p>
        <div style={{ marginBottom: 10 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, color: listing.payment_verified ? '#10B981' : C.tD }}>
            {listing.payment_verified && <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#10B981', display: 'inline-block' }} />}
            {listing.payment_verified ? 'x402 verified' : 'Listed'}
          </span>
        </div>
        <div style={{ fontSize: 12, color: C.tD, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <span>{listing.endpoints_count || 0} endpoints</span>
          {listing.payment_verified && (
            <>
              <span style={{ color: C.bdH }}>·</span>
              <span>{priceRange(listing.price_min, listing.price_max)}</span>
            </>
          )}
          <span style={{ color: C.bdH }}>·</span>
          <span style={{ color: C.ac, fontSize: 11, fontWeight: 500 }}>View details →</span>
        </div>
      </div>
    </Link>
  );
}
