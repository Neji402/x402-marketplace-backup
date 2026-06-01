import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import SEOHead from '../components/SEOHead';
import { C, F, M } from '../theme';
import { supabase } from '../lib/supabase';
import { updateListing, updateProvider } from '../lib/store';

const STATUS_COLOR = { live: '#10B981', pending_review: '#F59E0B', paused: '#6B7280', rejected: '#EF4444' };
const HEALTH_COLOR = { healthy: '#10B981', degraded: '#F59E0B', down: '#EF4444', unknown: '#6B7280' };

const inputStyle = {
  width: '100%', background: C.sf, border: `1px solid ${C.bd}`, borderRadius: 8,
  padding: '10px 14px', color: C.t, fontSize: 14, outline: 'none',
  fontFamily: F, boxSizing: 'border-box',
};

function EditModal({ listing, provider, onSave, onClose }) {
  const [desc, setDesc] = useState(listing.description || '');
  const [email, setEmail] = useState(provider.email || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const [updatedListing, updatedProvider] = await Promise.all([
      updateListing(listing.id, { description: desc }),
      updateProvider(provider.id, { email }),
    ]);
    if (!updatedListing || !updatedProvider) {
      setError('Save failed. Please try again.');
      setSaving(false);
      return;
    }
    onSave({ updatedListing, updatedProvider });
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 24 }}>
      <div style={{ background: C.bg2, border: `1px solid ${C.bd}`, borderRadius: 14, padding: 28, width: '100%', maxWidth: 500 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: C.t, fontFamily: F }}>Edit listing</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: C.tD, fontSize: 22, cursor: 'pointer', lineHeight: 1, padding: '0 4px' }}>×</button>
        </div>
        <form onSubmit={handleSave}>
          <label style={{ display: 'block', fontSize: 11, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: 6 }}>Description</label>
          <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={4}
            style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6, marginBottom: 16 }} />
          <label style={{ display: 'block', fontSize: 11, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: 6 }}>Contact email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            style={{ ...inputStyle, marginBottom: 20 }} />
          {error && <p style={{ margin: '0 0 12px', fontSize: 13, color: '#EF4444' }}>{error}</p>}
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button type="button" onClick={onClose} style={{ padding: '9px 18px', borderRadius: 8, border: `1px solid ${C.bd}`, background: 'transparent', color: C.tM, fontSize: 13, cursor: 'pointer', fontFamily: F }}>Cancel</button>
            <button type="submit" disabled={saving} style={{ padding: '9px 18px', borderRadius: 8, border: 'none', background: '#1D4ED8', color: '#fff', fontSize: 13, fontWeight: 600, cursor: saving ? 'wait' : 'pointer', fontFamily: F, opacity: saving ? 0.6 : 1 }}>
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const GOLD = '#F59E0B';

function Dashboard({ provider: initProv, listings: initListings, onLogout, upgraded }) {
  const [provider, setProvider] = useState(initProv);
  const [listings, setListings] = useState(initListings);
  const [editTarget, setEditTarget] = useState(null);
  const [upgrading, setUpgrading] = useState(false);
  const [upgradeError, setUpgradeError] = useState(null);

  function handleEditSave({ updatedListing, updatedProvider }) {
    setListings(prev => prev.map(l => l.id === updatedListing.id ? updatedListing : l));
    setProvider(updatedProvider);
    setEditTarget(null);
  }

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

      {/* Upgrade success banner */}
      {upgraded && (
        <div style={{ background: 'rgba(16,185,129,0.10)', border: '1px solid rgba(16,185,129,0.30)', borderRadius: 10, padding: '14px 18px', marginBottom: 24, fontSize: 14, color: '#10B981', lineHeight: 1.5 }}>
          🎉 You're now a Featured provider! Your listings appear first in the marketplace.
        </div>
      )}

      {/* Header */}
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

      {/* Provider info strip */}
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

      {/* Upgrade CTA for free tier */}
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

      {/* Listings */}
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

                {/* Name + badges + edit button */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, gap: 12 }}>
                  <div>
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
                  <button
                    onClick={() => setEditTarget(l)}
                    style={{ padding: '7px 14px', borderRadius: 8, border: `1px solid ${C.bd}`, background: 'transparent', color: C.tM, fontSize: 12, cursor: 'pointer', fontFamily: F, flexShrink: 0 }}
                  >
                    Edit
                  </button>
                </div>

                {/* Stats grid */}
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

                {/* Base URL */}
                <div>
                  <div style={{ fontSize: 10, color: C.tD, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Base URL</div>
                  <code style={{ fontSize: 12, color: C.ac, fontFamily: M, wordBreak: 'break-all' }}>{l.base_url || '—'}</code>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editTarget && (
        <EditModal
          listing={editTarget}
          provider={provider}
          onSave={handleEditSave}
          onClose={() => setEditTarget(null)}
        />
      )}
    </div>
  );
}

export default function DashboardPage() {
  const [view, setView] = useState('init'); // 'init' | 'form' | 'verify' | 'dashboard'
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [provider, setProvider] = useState(null);
  const [listings, setListings] = useState([]);
  const [upgraded, setUpgraded] = useState(false);
  const loadingRef = useRef(false);

  async function loadProviderData(accessToken, userEmail) {
    if (loadingRef.current) return;
    loadingRef.current = true;
    console.log('[dashboard] loadProviderData called with email:', userEmail);
    try {
      const res = await fetch('/api/get-provider', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${accessToken}` },
      });
      const data = await res.json();
      console.log('[dashboard] get-provider response:', res.status, data.error ?? `provider=${data.provider?.email}, listings=${data.listings?.length}`);
      if (!res.ok) {
        if (res.status === 401) {
          // Stale or expired token — sign out silently and show clean login form.
          if (supabase) await supabase.auth.signOut();
          setView('form');
        } else if (res.status === 404) {
          if (supabase) await supabase.auth.signOut();
          setAuthError('No provider account found for that email. Please list your API first.');
          setView('form');
        } else {
          setAuthError(data.error || 'Failed to load your dashboard. Please try again.');
          setView('form');
        }
        return;
      }
      setProvider(data.provider);
      setListings(data.listings);
      // Detect ?upgraded=true from Stripe success redirect and clean the URL.
      const params = new URLSearchParams(window.location.search);
      if (params.get('upgraded') === 'true') {
        setUpgraded(true);
        window.history.replaceState(null, '', window.location.pathname);
      }
      setView('dashboard');
    } finally {
      loadingRef.current = false;
    }
  }

  useEffect(() => {
    if (!supabase) {
      setView('form');
      return;
    }

    let mounted = true;

    async function init() {
      const { data: { session }, error } = await supabase.auth.getSession();
      console.log('[dashboard] getSession on mount — email:', session?.user?.email ?? 'none', '| error:', error?.message ?? 'none');
      if (!mounted) return;
      if (session?.access_token && session?.user?.email) {
        await loadProviderData(session.access_token, session.user.email);
      } else {
        setView('form');
      }
    }

    init();

    // Listen for subsequent auth events (sign-out, token refresh, new sign-in)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('[dashboard] onAuthStateChange — event:', event, '| email:', session?.user?.email ?? 'none');
      if (!mounted) return;
      if (event === 'SIGNED_OUT') {
        setProvider(null);
        setListings([]);
        setView('form');
      } else if (event === 'SIGNED_IN' && session?.access_token && session?.user?.email) {
        await loadProviderData(session.access_token, session.user.email);
      }
    });

    return () => { mounted = false; subscription.unsubscribe(); };
  }, []);

  async function handleSendLink(e) {
    e.preventDefault();
    if (!supabase) { setAuthError('Auth not configured.'); return; }
    setSending(true);
    setAuthError(null);

    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Request timed out. Please check your connection and try again.')), 10000)
    );

    try {
      const { error } = await Promise.race([
        supabase.auth.signInWithOtp({
          email: email.trim().toLowerCase(),
          options: { shouldCreateUser: false },
        }),
        timeout,
      ]);
      if (error) {
        setAuthError(error.message || 'Failed to send code. Please try again.');
      } else {
        setView('verify');
      }
    } catch (err) {
      setAuthError(err.message || 'Request timed out. Please try again.');
    } finally {
      setSending(false);
    }
  }

  async function handleVerifyCode(e) {
    e.preventDefault();
    if (!supabase) { setAuthError('Auth not configured.'); return; }
    setVerifying(true);
    setAuthError(null);
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: email.trim().toLowerCase(),
        token: code.trim(),
        type: 'email',
      });
      if (error) {
        setAuthError(error.message || 'Invalid code. Please try again.');
      } else if (data?.session?.access_token && data?.session?.user?.email) {
        await loadProviderData(data.session.access_token, data.session.user.email);
      } else {
        setAuthError('Verification failed. Please try again.');
      }
    } catch (err) {
      setAuthError(err.message || 'Verification failed. Please try again.');
    } finally {
      setVerifying(false);
    }
  }

  async function handleLogout() {
    if (supabase) await supabase.auth.signOut();
    setProvider(null);
    setListings([]);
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

  if (view === 'verify') {
    return (
      <PageShell>
        <SEOHead title="Enter your code | PayAPI Market" path="/dashboard" noindex />
        <div style={{ maxWidth: 420, margin: '0 auto', padding: '80px 32px', textAlign: 'center' }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(59,130,246,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 22 }}>✉</div>
          <h1 style={{ margin: '0 0 10px', fontSize: 22, fontWeight: 700, color: C.t, fontFamily: F }}>Enter your code</h1>
          <p style={{ margin: '0 0 24px', fontSize: 14, color: C.tM, lineHeight: 1.7 }}>
            We sent a 6-digit code to <strong style={{ color: C.t }}>{email}</strong>.
            Check your spam folder if it doesn't arrive within a minute.
          </p>
          <form onSubmit={handleVerifyCode}>
            <input
              style={{ ...inputStyle, marginBottom: 12, fontSize: 22, textAlign: 'center', fontFamily: M, letterSpacing: '0.25em' }}
              type="text"
              inputMode="numeric"
              value={code}
              onChange={e => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              autoFocus
              maxLength={6}
              required
            />
            <button
              type="submit"
              disabled={verifying || code.length < 6}
              style={{
                width: '100%', padding: '11px 0', borderRadius: 8, border: 'none',
                background: '#1D4ED8', color: '#fff', fontSize: 14, fontWeight: 600,
                cursor: verifying ? 'wait' : 'pointer', fontFamily: F,
                opacity: verifying || code.length < 6 ? 0.6 : 1,
              }}
            >
              {verifying ? 'Verifying…' : 'Verify code'}
            </button>
          </form>
          {authError && (
            <p style={{ margin: '14px 0 0', fontSize: 13, color: '#EF4444', lineHeight: 1.5 }}>{authError}</p>
          )}
          <div style={{ marginTop: 16, display: 'flex', gap: 16, justifyContent: 'center', fontSize: 13 }}>
            <button
              onClick={e => { setCode(''); setAuthError(null); handleSendLink(e); }}
              style={{ background: 'none', border: 'none', color: C.ac, cursor: 'pointer', fontFamily: F, textDecoration: 'underline', padding: 0 }}
            >
              Resend code
            </button>
            <button
              onClick={() => { setView('form'); setCode(''); setAuthError(null); }}
              style={{ background: 'none', border: 'none', color: C.tD, cursor: 'pointer', fontFamily: F, textDecoration: 'underline', padding: 0 }}
            >
              Use a different email
            </button>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <SEOHead title="Provider Dashboard | PayAPI Market" path="/dashboard" noindex />
      <div style={{ maxWidth: 420, margin: '0 auto', padding: '80px 32px', textAlign: 'center' }}>
        <h1 style={{ margin: '0 0 8px', fontSize: 24, fontWeight: 700, color: C.t, fontFamily: F }}>Provider Dashboard</h1>
        <p style={{ margin: '0 0 28px', fontSize: 14, color: C.tM, lineHeight: 1.65 }}>
          Enter your provider email to access your dashboard.<br />
          We'll send you a 6-digit code — no password needed.
        </p>
        <form onSubmit={handleSendLink}>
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
            disabled={sending || !email}
            style={{
              width: '100%', padding: '11px 0', borderRadius: 8, border: 'none',
              background: '#1D4ED8', color: '#fff', fontSize: 14, fontWeight: 600,
              cursor: sending ? 'wait' : 'pointer', fontFamily: F,
              opacity: sending || !email ? 0.6 : 1,
            }}
          >
            {sending ? 'Sending…' : 'Send code'}
          </button>
        </form>
        <p style={{ margin: '10px 0 0', fontSize: 12, color: C.tD, lineHeight: 1.6 }}>
          Check your spam folder if the code doesn't arrive. Add noreply@payapi.market to your contacts to ensure delivery.
        </p>
        {authError && (
          <p style={{ margin: '14px 0 0', fontSize: 13, color: '#EF4444', lineHeight: 1.5 }}>{authError}</p>
        )}
        <p style={{ marginTop: 24, fontSize: 13, color: C.tD }}>
          Don't have an account?{' '}
          <Link to="/list" style={{ color: C.ac }}>List your API →</Link>
        </p>
      </div>
    </PageShell>
  );
}
