import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import SEOHead from '../components/SEOHead';
import { C, F, M } from '../theme';


const SESSION_KEY = 'payapi_dashboard_session';
const PROVIDER_TOKEN_KEY = 'payapi_provider_token';

const STATUS_COLOR = { live: '#10B981', pending_review: '#F59E0B', paused: '#6B7280', rejected: '#EF4444' };
const HEALTH_COLOR = { healthy: '#10B981', degraded: '#F59E0B', down: '#EF4444', unknown: '#6B7280' };

const inputStyle = {
  width: '100%', background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 8,
  padding: '10px 14px', color: C.t, fontSize: 14, outline: 'none',
  fontFamily: F, boxSizing: 'border-box',
};

const GOLD = '#F59E0B';

function Dashboard({ provider: initProv, listings: initListings, onLogout, upgraded }) {
  const [provider] = useState(initProv);
  const [listings] = useState(initListings);
  const [upgrading, setUpgrading] = useState(false);
  const [upgradeError, setUpgradeError] = useState(null);

  async function handleUpgrade() {
    setUpgrading(true);
    setUpgradeError(null);
    try {
      const res = await fetch('/api/stripe-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: provider.email, provider_id: provider.id }),
      });
      const data = await res.json();
      if (data?.url) {
        window.location.href = data.url;
      } else {
        setUpgradeError('Could not start checkout. Please try again.');
        setUpgrading(false);
      }
    } catch {
      setUpgradeError('Network error. Please try again.');
      setUpgrading(false);
    }
  }

  const isFeatured = provider.tier === 'featured';

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 32px 80px' }}>

      {upgraded && (
        <div style={{ background: 'rgba(16,185,129,0.10)', border: '1px solid rgba(16,185,129,0.30)', borderRadius: 10, padding: '14px 18px', marginBottom: 24, fontSize: 14, color: '#10B981', lineHeight: 1.5 }}>
          🎉 You're now a Featured provider! Your listings appear first in the marketplace.
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 36 }}>
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: 26, fontWeight: 800, color: C.t, fontFamily: F }}>Provider Dashboard</h1>
          <p style={{ margin: 0, fontSize: 13, color: C.tD }}>{provider.email}</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to="/list" style={{ padding: '8px 16px', borderRadius: 8, border: `1px solid ${C.bd}`, background: 'transparent', color: C.tM, fontSize: 13, textDecoration: 'none', fontFamily: F }}>
            + Add API
          </Link>
          <button onClick={onLogout} style={{ padding: '8px 16px', borderRadius: 8, border: `1px solid ${C.bd}`, background: 'transparent', color: C.tD, fontSize: 13, cursor: 'pointer', fontFamily: F }}>
            Sign out
          </button>
        </div>
      </div>

      <div style={{ background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 10, padding: '14px 20px', marginBottom: isFeatured ? 16 : 12, display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 10, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>Name</div>
          <div style={{ fontSize: 13, color: C.t }}>{provider.name || '—'}</div>
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 10, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>Wallet address</div>
          <code style={{ fontSize: 12, color: C.tM, fontFamily: M, wordBreak: 'break-all' }}>{provider.wallet_address || '—'}</code>
        </div>
        <div>
          <div style={{ fontSize: 10, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>Tier</div>
          {isFeatured
            ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 10px', borderRadius: 100, fontSize: 12, fontWeight: 700, color: GOLD, background: `${GOLD}18`, fontFamily: M }}>★ Featured</span>
            : <div style={{ fontSize: 13, color: C.tD }}>Free</div>
          }
        </div>
      </div>

      {!isFeatured && (
        <div style={{ background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 10, padding: '16px 20px', marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.t, marginBottom: 2 }}>★ Upgrade to Featured — $49/mo</div>
            <div style={{ fontSize: 12, color: C.tD }}>First in marketplace results · Gold badge · Reduced 2.5% fee (keep 97.5%)</div>
          </div>
          <div>
            <button
              onClick={handleUpgrade}
              disabled={upgrading}
              style={{ padding: '8px 20px', borderRadius: 8, border: 'none', background: GOLD, color: '#000', fontSize: 13, fontWeight: 700, cursor: upgrading ? 'wait' : 'pointer', fontFamily: F, opacity: upgrading ? 0.7 : 1, whiteSpace: 'nowrap' }}
            >
              {upgrading ? 'Redirecting…' : 'Upgrade to Featured'}
            </button>
            {upgradeError && <div style={{ fontSize: 12, color: '#EF4444', marginTop: 6 }}>{upgradeError}</div>}
          </div>
        </div>
      )}

      {isFeatured && <div style={{ marginBottom: 28 }} />}

      <h2 style={{ margin: '0 0 14px', fontSize: 17, fontWeight: 700, color: C.t, fontFamily: F }}>Your APIs</h2>

      {listings.length === 0 ? (
        <div style={{ background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 10, padding: 32, textAlign: 'center' }}>
          <p style={{ margin: '0 0 12px', fontSize: 14, color: C.tM }}>No APIs listed yet.</p>
          <Link to="/list" style={{ color: C.ac, fontSize: 14 }}>List your first API →</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {listings.map(l => {
            const sc = STATUS_COLOR[l.status] || C.tD;
            const hc = HEALTH_COLOR[l.health_status || 'unknown'];
            return (
              <div key={l.id} style={{ background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 12, padding: '20px 22px' }}>

                {l.status === 'pending_review' && (
                  <div style={{ background: 'rgba(245,158,11,0.10)', border: '1px solid rgba(245,158,11,0.30)', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: '#F59E0B', lineHeight: 1.5 }}>
                    Your listing is pending review. We'll notify you at <strong>{provider.email}</strong> once it's approved.
                  </div>
                )}

                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: C.t, marginBottom: 8 }}>{l.name}</div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 9px', borderRadius: 100, fontSize: 11, fontWeight: 600, color: sc, background: `${sc}18`, fontFamily: M }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />
                      {l.status.replace('_', ' ')}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 9px', borderRadius: 100, fontSize: 11, fontWeight: 600, color: hc, background: `${hc}18`, fontFamily: M }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />
                      {l.health_status || 'unknown'}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10, marginBottom: 16 }}>
                  {[
                    ['Uptime', `${l.uptime_percentage ?? '—'}%`],
                    ['Total requests', (l.total_requests ?? 0).toLocaleString()],
                    ['Revenue (USDC)', `$${(l.total_revenue ?? 0).toFixed(2)}`],
                    ['Price / req', l.price_min != null ? `$${l.price_min}` : '—'],
                  ].map(([label, val]) => (
                    <div key={label} style={{ background: C.bg2, borderRadius: 8, padding: '10px 12px' }}>
                      <div style={{ fontSize: 10, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>{label}</div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: C.t, fontFamily: M }}>{val}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div style={{ fontSize: 10, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Base URL</div>
                  <code style={{ fontSize: 12, color: C.ac, fontFamily: M, wordBreak: 'break-all' }}>{l.base_url || '—'}</code>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

export default function DashboardPage() {
  const [view, setView] = useState('init'); // 'init' | 'form' | 'dashboard'
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [provider, setProvider] = useState(null);
  const [listings, setListings] = useState([]);
  const [upgraded, setUpgraded] = useState(false);

  async function loadProviderData(emailToLoad, token) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/get-provider', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ email: emailToLoad }),
      });
      const data = await res.json();
      if (!res.ok) {
        sessionStorage.removeItem(SESSION_KEY);
        sessionStorage.removeItem(PROVIDER_TOKEN_KEY);
        if (res.status === 401 || res.status === 403) {
          setError('Session expired. Please sign in again.');
        } else if (res.status === 404) {
          setError('No provider account found for that email.');
        } else {
          setError(data.error || 'Failed to load dashboard. Please try again.');
        }
        setView('form');
        return;
      }
      setProvider(data.provider);
      setListings(data.listings);
      const params = new URLSearchParams(window.location.search);
      if (params.get('upgraded') === 'true') {
        setUpgraded(true);
        window.history.replaceState(null, '', window.location.pathname);
      }
      setView('dashboard');
    } catch {
      setError('Network error. Please try again.');
      sessionStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(PROVIDER_TOKEN_KEY);
      setView('form');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const token = sessionStorage.getItem(PROVIDER_TOKEN_KEY);
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (token && saved) {
      try {
        const { email: savedEmail } = JSON.parse(saved);
        if (savedEmail) { loadProviderData(savedEmail, token); return; }
      } catch {}
    }
    setView('form');
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const trimmedEmail = email.trim().toLowerCase();
    try {
      const res = await fetch('/api/provider-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to sign in. Please try again.');
        setLoading(false);
        return;
      }
      if (!data.token) {
        setError('No provider account found for that email.');
        setLoading(false);
        return;
      }
      sessionStorage.setItem(PROVIDER_TOKEN_KEY, data.token);
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email: trimmedEmail }));
      await loadProviderData(trimmedEmail, data.token);
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  function handleLogout() {
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(PROVIDER_TOKEN_KEY);
    setProvider(null);
    setListings([]);
    setEmail('');
    setError(null);
    setView('form');
  }

  if (view === 'init') {
    return (
      <PageShell>
        <div style={{ padding: 80, textAlign: 'center', color: C.tD, fontSize: 14 }}>Loading…</div>
      </PageShell>
    );
  }

  if (view === 'dashboard' && provider) {
    return (
      <PageShell>
        <SEOHead title="Provider Dashboard | PayAPI Market" path="/dashboard" noindex />
        <Dashboard provider={provider} listings={listings} onLogout={handleLogout} upgraded={upgraded} />
      </PageShell>
    );
  }

  return (
    <PageShell>
      <SEOHead title="Provider Dashboard | PayAPI Market" path="/dashboard" noindex />
      <div style={{ maxWidth: 420, margin: '0 auto', padding: '80px 32px', textAlign: 'center' }}>
        <h1 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 700, color: C.t, fontFamily: F }}>Provider Dashboard</h1>
        <p style={{ margin: '0 0 28px', fontSize: 14, color: C.tM, lineHeight: 1.65 }}>
          Enter your provider email to view your listings and stats.
        </p>
        <form onSubmit={handleLogin}>
          <input
            style={{ ...inputStyle, marginBottom: 12 }}
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@company.com"
            autoFocus
            required
          />
          <button
            type="submit"
            disabled={loading || !email}
            style={{
              width: '100%', padding: '11px 0', borderRadius: 8, border: 'none',
              background: '#1D4ED8', color: '#fff', fontSize: 14, fontWeight: 600,
              cursor: loading ? 'wait' : 'pointer', fontFamily: F,
              opacity: loading || !email ? 0.6 : 1,
            }}
          >
            {loading ? 'Loading…' : 'Access dashboard'}
          </button>
        </form>
        {error && (
          <p style={{ margin: '14px 0 0', fontSize: 13, color: '#EF4444', lineHeight: 1.5 }}>{error}</p>
        )}
        <p style={{ marginTop: 24, fontSize: 13, color: C.tD }}>
          Don't have an account?{' '}
          <Link to="/list" style={{ color: C.ac }}>List your API →</Link>
        </p>
      </div>
    </PageShell>
  );
}
