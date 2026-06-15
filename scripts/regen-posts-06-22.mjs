#!/usr/bin/env node
/**
 * Regenerates post-06.png through post-22.png for PayAPI Market LinkedIn June 2026
 */
import { chromium } from 'playwright';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, '..', 'linkedin-june-2026');

// Design tokens
const BG1  = '#06080D';
const BG2  = '#0A0E14';
const BG3  = '#0D1117';
const CYAN = '#00D4FF';
const GRN  = '#00E68A';
const GOLD = '#F59E0B';
const W    = '#FFFFFF';
const SEC  = '#94A3B8';
const BD   = '#1E2433';
const F    = `system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif`;
const M    = `'SF Mono',Menlo,'Courier New',monospace`;

function page(inner, pageBg = BG1) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
*{box-sizing:border-box;margin:0;padding:0;}
body{width:1200px;height:1200px;overflow:hidden;background:${pageBg};font-family:${F};color:${W};}
</style></head><body><div style="position:relative;width:1200px;height:1200px;overflow:hidden;">${inner}</div></body></html>`;
}

function bw(col = SEC) {
  return `<div style="position:absolute;bottom:40px;right:56px;font-size:18px;font-weight:600;color:${col};letter-spacing:0.04em;font-family:${F};">payapi.market</div>`;
}

// ─── Posts ────────────────────────────────────────────────────────────────────

const posts = [

// ── 06  Split-screen — Katsushi multichain x402 ──────────────────────────────
{ id: '06', html: page(`
<div style="width:1200px;height:1200px;display:flex;flex-direction:column;background:${BG1};">
  <div style="padding:40px 60px 28px;border-bottom:1px solid ${BD};">
    <div style="font-size:12px;color:${CYAN};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:10px;">Multichain Proof</div>
    <h1 style="font-size:44px;font-weight:900;color:${W};letter-spacing:-0.025em;line-height:1.1;">Katsushi proved multichain x402</h1>
  </div>
  <div style="display:flex;flex:1;">
    <div style="flex:1;background:linear-gradient(160deg,#05101F 0%,#071828 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:52px;border-right:1px solid ${BD};">
      <div style="width:88px;height:88px;border-radius:50%;background:${CYAN};display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:900;color:#000;margin-bottom:28px;">B</div>
      <div style="font-size:38px;font-weight:900;color:${CYAN};margin-bottom:12px;">USDC on Base</div>
      <div style="font-size:18px;color:${SEC};text-align:center;line-height:1.7;margin-bottom:32px;">Coinbase Layer 2<br/>Sub-cent gas<br/>Sub-second finality</div>
      <div style="background:rgba(0,212,255,0.1);border:1px solid rgba(0,212,255,0.3);padding:10px 22px;border-radius:100px;">
        <span style="font-size:14px;font-weight:700;color:${CYAN};">&#x2714; Live &amp; paying</span>
      </div>
    </div>
    <div style="flex:1;background:linear-gradient(160deg,#0A0820 0%,#110A2E 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:52px;">
      <div style="width:88px;height:88px;border-radius:50%;background:#8247E5;display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:900;color:#fff;margin-bottom:28px;">P</div>
      <div style="font-size:38px;font-weight:900;color:#A855F7;margin-bottom:12px;">JPYC on Polygon</div>
      <div style="font-size:18px;color:${SEC};text-align:center;line-height:1.7;margin-bottom:32px;">Polygon PoS<br/>Japanese yen stablecoin<br/>Sub-second finality</div>
      <div style="background:rgba(168,85,247,0.1);border:1px solid rgba(168,85,247,0.3);padding:10px 22px;border-radius:100px;">
        <span style="font-size:14px;font-weight:700;color:#A855F7;">&#x2714; Live &amp; paying</span>
      </div>
    </div>
  </div>
  <div style="padding:22px 60px;background:rgba(255,255,255,0.025);border-top:1px solid ${BD};display:flex;align-items:center;justify-content:center;gap:12px;">
    <span style="font-size:22px;font-weight:700;color:${W};">Same API, two chains.</span>
    <span style="font-size:22px;color:${SEC};">x402 is chain-agnostic by design.</span>
  </div>
  ${bw()}
</div>
`) },

// ── 07  Icon grid — Your hidden data has buyers ───────────────────────────────
{ id: '07', html: page(`
<div style="width:1200px;height:1200px;background:${BG2};display:flex;flex-direction:column;align-items:center;justify-content:center;padding:72px 80px;">
  <div style="font-size:12px;color:${GRN};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:14px;">For Providers</div>
  <h1 style="font-size:58px;font-weight:900;color:${W};letter-spacing:-0.025em;text-align:center;line-height:1.1;margin-bottom:48px;">Your hidden data<br/>has buyers.</h1>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;width:100%;max-width:920px;">
    ${[
      { icon:'&#x1F4BC;', role:'Recruiter',  desc:'Years of salary benchmarks, role demand curves, hiring cycles by sector.',     col:CYAN },
      { icon:'&#x1F3E0;', role:'Surveyor',   desc:'Local sold prices, EPC ratings, planning history — street by street.',          col:GRN  },
      { icon:'&#x2696;',  role:'Lawyer',     desc:'Case law patterns, tribunal decisions, filing frequency by firm.',              col:GOLD },
      { icon:'&#x1F9EE;', role:'Accountant', desc:'Benchmark margins, filing deadlines, Companies House signal data.',             col:W    },
    ].map(({icon,role,desc,col}) => `
    <div style="background:rgba(255,255,255,0.04);border:1px solid ${BD};border-radius:16px;padding:32px 28px;border-top:2px solid ${col};">
      <div style="font-size:44px;margin-bottom:14px;">${icon}</div>
      <div style="font-size:24px;font-weight:800;color:${col};margin-bottom:8px;">${role}</div>
      <div style="font-size:16px;color:${SEC};line-height:1.55;">${desc}</div>
    </div>`).join('')}
  </div>
  <p style="margin-top:40px;font-size:21px;color:${SEC};text-align:center;">AI agents are paying for what you already have.</p>
  ${bw()}
</div>
`, BG2) },

// ── 08  Split screen — OAuth vs x402 ─────────────────────────────────────────
{ id: '08', html: page(`
<div style="width:1200px;height:1200px;display:flex;flex-direction:column;background:${BG1};">
  <div style="background:${BG3};padding:32px 60px;border-bottom:1px solid ${BD};text-align:center;">
    <h1 style="font-size:44px;font-weight:900;color:${W};letter-spacing:-0.025em;">Two protocols. One era.</h1>
  </div>
  <div style="display:flex;flex:1;">
    <div style="flex:1;background:#09090B;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:52px 48px;border-right:1px solid ${BD};">
      <div style="font-size:72px;margin-bottom:22px;">&#x1F464;</div>
      <div style="font-size:30px;font-weight:800;color:#4B5563;margin-bottom:10px;">OAuth</div>
      <div style="font-size:19px;font-weight:600;color:#374151;margin-bottom:32px;">Built for humans</div>
      <div style="display:flex;flex-direction:column;gap:10px;width:100%;">
        ${['Consent screen','Login flow','Refresh tokens','Session management','User identity'].map(s=>`
        <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.05);border-radius:8px;padding:11px 16px;font-size:16px;color:#374151;">&#x2718; ${s}</div>`).join('')}
      </div>
    </div>
    <div style="flex:1;background:linear-gradient(160deg,#031A14 0%,#051C16 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:52px 48px;">
      <div style="font-size:72px;margin-bottom:22px;">&#x1F916;</div>
      <div style="font-size:30px;font-weight:800;color:${GRN};margin-bottom:10px;">x402</div>
      <div style="font-size:19px;font-weight:600;color:${GRN};opacity:0.75;margin-bottom:32px;">Built for machines</div>
      <div style="display:flex;flex-direction:column;gap:10px;width:100%;">
        ${['No consent screen','No login flow','No tokens to rotate','No session state','Wallet = identity'].map(s=>`
        <div style="background:rgba(0,230,138,0.06);border:1px solid rgba(0,230,138,0.18);border-radius:8px;padding:11px 16px;font-size:16px;color:${GRN};">&#x2714; ${s}</div>`).join('')}
      </div>
    </div>
  </div>
  ${bw()}
</div>
`) },

// ── 09  Terminal — Health monitoring ─────────────────────────────────────────
{ id: '09', html: page(`
<div style="width:1200px;height:1200px;background:${BG1};display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 72px;gap:28px;">
  <div style="text-align:center;">
    <div style="font-size:12px;color:${GRN};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:10px;">New Feature</div>
    <h1 style="font-size:50px;font-weight:900;color:${W};letter-spacing:-0.025em;line-height:1.1;">Real-time health monitoring shipped.</h1>
    <p style="font-size:19px;color:${SEC};margin-top:10px;">Every 5 minutes. Every listing.</p>
  </div>
  <div style="width:100%;max-width:960px;border-radius:14px;overflow:hidden;border:1px solid ${BD};background:#050810;">
    <div style="display:flex;align-items:center;padding:12px 18px;background:rgba(255,255,255,0.025);border-bottom:1px solid rgba(255,255,255,0.06);">
      <div style="display:flex;gap:7px;"><span style="width:12px;height:12px;border-radius:50%;background:#FF5F56;"></span><span style="width:12px;height:12px;border-radius:50%;background:#FFBD2E;"></span><span style="width:12px;height:12px;border-radius:50%;background:#27C93F;"></span></div>
      <span style="margin:0 auto;font-size:12px;color:rgba(255,255,255,0.3);font-family:${M};">payapi.market — health monitor — last run 2 min ago</span>
    </div>
    <div style="padding:24px 28px;font-family:${M};font-size:15px;display:flex;flex-direction:column;gap:10px;">
      ${[
        { ep:'/postcode/SW1A1AA',    ms:22,   ok:true  },
        { ep:'/company/lookup',       ms:31,   ok:true  },
        { ep:'/currency/rates',       ms:18,   ok:true  },
        { ep:'/screenshot/capture',  ms:445,  ok:true  },
        { ep:'/email/verify',         ms:107,  ok:true  },
        { ep:'/dns/lookup',           ms:8,    ok:true  },
        { ep:'/ip/geolocate',         ms:14,   ok:true  },
        { ep:'/hmo/licence',          ms:0,    ok:false },
      ].map(({ep,ms,ok}) => `
      <div style="display:flex;align-items:center;gap:14px;padding:10px 14px;background:rgba(255,255,255,0.02);border-radius:6px;">
        <span style="font-size:10px;color:${ok?'#00E68A':'#EF4444'};">&#x25CF;</span>
        <span style="color:${SEC};flex:1;font-size:14px;">api.payapi.market${ep}</span>
        ${ok
          ? `<span style="color:${ms>300?GOLD:GRN};font-weight:600;">${ms}ms</span><span style="color:#00E68A;margin-left:12px;font-size:12px;">&#x2714; OK</span>`
          : `<span style="color:#EF4444;font-weight:600;">timeout</span><span style="color:#EF4444;margin-left:12px;font-size:12px;">&#x2718; FAIL</span>`}
      </div>`).join('')}
    </div>
  </div>
  ${bw()}
</div>
`) },

// ── 10  Quote card — Andy ────────────────────────────────────────────────────
{ id: '10', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(135deg,#060B16 0%,#0A1220 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px;text-align:center;position:relative;overflow:hidden;">
  <div style="position:absolute;top:50px;left:50px;font-size:200px;font-weight:900;color:rgba(0,212,255,0.06);line-height:1;font-family:Georgia,serif;user-select:none;">"</div>
  <div style="position:absolute;bottom:60px;right:50px;font-size:200px;font-weight:900;color:rgba(0,212,255,0.06);line-height:1;font-family:Georgia,serif;user-select:none;">"</div>
  <div style="max-width:860px;position:relative;">
    <blockquote style="font-size:40px;font-weight:700;color:${W};line-height:1.45;letter-spacing:-0.015em;margin-bottom:48px;font-style:italic;">"Andy didn't email to complain. He explained the convention. I shipped the fix that afternoon."</blockquote>
    <div style="font-size:15px;color:${SEC};text-align:center;">Founder, payapi.market</div>
  </div>
  ${bw()}
</div>
`) },

// ── 11  Numbered list — 3 things x402 needs ──────────────────────────────────
{ id: '11', html: page(`
<div style="width:1200px;height:1200px;background:${BG2};display:flex;flex-direction:column;padding:72px 80px;">
  <div style="margin-bottom:52px;">
    <div style="font-size:12px;color:${CYAN};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:14px;">Protocol Checklist</div>
    <h1 style="font-size:62px;font-weight:900;color:${W};letter-spacing:-0.025em;line-height:1.05;">The 3 things<br/>x402 needs.</h1>
  </div>
  <div style="display:flex;flex-direction:column;gap:24px;flex:1;justify-content:center;">
    ${[
      { n:'1', title:'Stablecoin with sub-second settlement', badge:'USDC', col:GRN  },
      { n:'2', title:'Open protocol',                         badge:'HTTP 402', col:CYAN },
      { n:'3', title:'Discoverability for agents',            badge:'MCP + marketplaces', col:GOLD },
    ].map(({n,title,badge,col}) => `
    <div style="display:flex;align-items:center;gap:28px;background:rgba(255,255,255,0.03);border:1px solid ${col}30;border-radius:16px;padding:28px 32px;border-left:4px solid ${col};">
      <div style="font-size:60px;font-weight:900;color:${col};font-family:${M};min-width:72px;text-align:center;line-height:1;opacity:0.6;">${n}</div>
      <div style="flex:1;">
        <div style="font-size:26px;font-weight:700;color:${W};margin-bottom:6px;">${title}</div>
        <div style="display:inline-block;background:${col}20;border:1px solid ${col}50;padding:4px 14px;border-radius:100px;font-size:15px;color:${col};font-weight:600;">${badge}</div>
      </div>
      <div style="font-size:32px;color:${col};">&#x2714;</div>
    </div>`).join('')}
  </div>
  <p style="margin-top:40px;font-size:18px;color:${SEC};">All three exist. The infrastructure is ready.</p>
  ${bw()}
</div>
`, BG2) },

// ── 12  Brutalist numbered list — 7 UK data APIs ─────────────────────────────
{ id: '12', html: page(`
<div style="width:1200px;height:1200px;background:#F2F2EE;display:flex;flex-direction:column;padding:72px 80px;font-family:${F};">
  <div style="border-bottom:5px solid #000;padding-bottom:22px;margin-bottom:36px;">
    <div style="font-size:11px;font-weight:800;color:#666;letter-spacing:0.22em;text-transform:uppercase;margin-bottom:12px;">Opportunity List — UK</div>
    <h1 style="font-size:52px;font-weight:900;color:#000;letter-spacing:-0.03em;line-height:1.05;">7 UK data APIs<br/>nobody has built yet.</h1>
  </div>
  <div style="display:flex;flex-direction:column;gap:0;flex:1;">
    ${[
      'Council planning by address',
      'HMO licence by postcode',
      'SDLT including all reliefs',
      'Building safety register',
      'Leasehold ground rent',
      'Commercial EPC by UPRN',
      'Trademark status by class',
    ].map((item, i) => `
    <div style="display:flex;align-items:center;gap:0;${i===0?'border-top:2px solid #000;':''}border-bottom:2px solid #000;padding:15px 0;">
      <div style="font-size:56px;font-weight:900;color:#000;min-width:90px;line-height:1;opacity:0.1;text-align:right;padding-right:20px;">${i+1}</div>
      <div style="font-size:25px;font-weight:700;color:#000;flex:1;">${item}</div>
      <div style="font-size:11px;font-weight:800;color:#AAA;font-family:${M};letter-spacing:0.1em;">UNCLAIMED</div>
    </div>`).join('')}
  </div>
  <div style="margin-top:24px;display:flex;align-items:center;justify-content:space-between;">
    <span style="font-size:16px;font-weight:700;color:#000;">Each one earns USDC per call.</span>
    <span style="font-size:14px;font-weight:700;color:#666;letter-spacing:0.05em;">payapi.market</span>
  </div>
</div>
`, '#F2F2EE') },

// ── 13  Big number — 60 endpoints, TensorFeed ────────────────────────────────
{ id: '13', html: page(`
<div style="width:1200px;height:1200px;background:#06080D;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:80px;position:relative;overflow:hidden;">
  <svg style="position:absolute;inset:0;opacity:0.04;" xmlns="http://www.w3.org/2000/svg">
    ${Array.from({length:13},(_,i)=>`<line x1="${i*100}" y1="0" x2="${i*100}" y2="1200" stroke="${CYAN}" stroke-width="1"/>`).join('')}
    ${Array.from({length:13},(_,i)=>`<line x1="0" y1="${i*100}" x2="1200" y2="${i*100}" stroke="${CYAN}" stroke-width="1"/>`).join('')}
  </svg>
  <div style="position:relative;z-index:1;">
    <div style="font-size:12px;color:${CYAN};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:16px;">New Record</div>
    <div style="font-size:340px;font-weight:900;letter-spacing:-0.09em;line-height:0.84;color:transparent;background:linear-gradient(135deg,${CYAN} 0%,#7EE8FF 60%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:24px;">60</div>
    <h1 style="font-size:44px;font-weight:800;color:${W};letter-spacing:-0.025em;line-height:1.2;margin-bottom:16px;">endpoints from one provider<br/>— TensorFeed.</h1>
    <div style="width:80px;height:4px;background:${CYAN};border-radius:2px;margin:0 auto 20px;"></div>
    <p style="font-size:20px;color:${SEC};max-width:620px;line-height:1.6;">Highest endpoint count on the marketplace.</p>
  </div>
  ${bw()}
</div>
`) },

// ── 14  UI mockup — Search and filters shipped ───────────────────────────────
{ id: '14', html: page(`
<div style="width:1200px;height:1200px;background:${BG2};display:flex;flex-direction:column;padding:60px 72px;">
  <div style="margin-bottom:36px;">
    <div style="font-size:12px;color:${GRN};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:10px;">New Feature</div>
    <h1 style="font-size:52px;font-weight:900;color:${W};letter-spacing:-0.025em;">Search and filters shipped.</h1>
    <p style="font-size:19px;color:${SEC};margin-top:8px;">24 APIs. Now findable.</p>
  </div>
  <div style="background:#0A0D16;border-radius:14px;overflow:hidden;border:1px solid ${BD};flex:1;display:flex;flex-direction:column;">
    <div style="background:#101520;padding:12px 18px;display:flex;align-items:center;gap:10px;border-bottom:1px solid ${BD};">
      <div style="display:flex;gap:6px;"><span style="width:11px;height:11px;border-radius:50%;background:#FF5F56;"></span><span style="width:11px;height:11px;border-radius:50%;background:#FFBD2E;"></span><span style="width:11px;height:11px;border-radius:50%;background:#27C93F;"></span></div>
      <div style="flex:1;background:rgba(255,255,255,0.05);border-radius:6px;padding:6px 14px;font-size:13px;color:rgba(255,255,255,0.35);font-family:${M};">payapi.market/marketplace</div>
    </div>
    <div style="padding:36px 40px;display:flex;flex-direction:column;gap:24px;flex:1;">
      <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:15px 20px;display:flex;align-items:center;gap:10px;">
        <span style="font-size:17px;color:${SEC};">&#x1F50D;</span>
        <span style="font-size:17px;color:rgba(255,255,255,0.3);">Search 24 APIs...</span>
      </div>
      <div style="display:flex;gap:10px;">
        ${[['All',CYAN,true],['Data','',false],['Tools','',false],['Verification','',false],['Intelligence','',false],['Finance','',false]].map(([l,a,active]) => `
        <div style="padding:8px 18px;border-radius:100px;${active?`background:${CYAN};color:#000;font-weight:700;font-size:14px;`:`background:rgba(255,255,255,0.05);border:1px solid ${BD};color:${SEC};font-size:14px;`}">${l}</div>`).join('')}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;flex:1;">
        ${[
          {name:'UK Data API',          cat:'Data',         price:'$0.001', n:24,  col:CYAN },
          {name:'Email Verify API',     cat:'Verification', price:'$0.001', n:4,   col:GRN  },
          {name:'Company Enrichment',   cat:'Intelligence', price:'$0.003', n:6,   col:GOLD },
          {name:'Currency &amp; Crypto',cat:'Finance',      price:'$0.001', n:5,   col:'#A78BFA'},
          {name:'DNS Intelligence',     cat:'Intelligence', price:'$0.002', n:5,   col:CYAN },
          {name:'IP Geolocation',       cat:'Data',         price:'$0.001', n:4,   col:GRN  },
        ].map(({name,cat,price,n,col}) => `
        <div style="background:rgba(255,255,255,0.03);border:1px solid ${BD};border-radius:10px;padding:16px;border-top:2px solid ${col};">
          <div style="font-size:14px;font-weight:700;color:${W};margin-bottom:3px;">${name}</div>
          <div style="font-size:11px;color:${col};margin-bottom:10px;">${cat}</div>
          <div style="display:flex;justify-content:space-between;"><span style="font-size:12px;color:${SEC};">${n} endpoints</span><span style="font-size:12px;font-weight:700;color:${GRN};">${price}</span></div>
        </div>`).join('')}
      </div>
    </div>
  </div>
  ${bw()}
</div>
`, BG2) },

// ── 15  Stats dashboard — Month 2 ────────────────────────────────────────────
{ id: '15', html: page(`
<div style="width:1200px;height:1200px;background:${BG3};display:flex;flex-direction:column;align-items:center;justify-content:center;padding:68px 80px;">
  <div style="font-size:12px;color:${GOLD};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:12px;">PayAPI Market Growth</div>
  <h1 style="font-size:56px;font-weight:900;color:${W};letter-spacing:-0.025em;text-align:center;margin-bottom:48px;">Month 2 — by the numbers</h1>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;width:100%;max-width:1040px;margin-bottom:20px;">
    ${[
      { n:'24', l:'Live APIs',       sub:'Up from 11 at launch',       col:CYAN },
      { n:'7',  l:'Providers',       sub:'5 joined in Month 2',         col:GRN  },
      { n:'9',  l:'Self-onboarded',  sub:'Without any help from me',    col:GOLD },
    ].map(({n,l,sub,col}) => `
    <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.06);border-radius:20px;padding:40px 28px;text-align:center;border-top:3px solid ${col};">
      <div style="font-size:96px;font-weight:900;color:${col};letter-spacing:-0.05em;line-height:1;margin-bottom:10px;">${n}</div>
      <div style="font-size:22px;font-weight:700;color:${W};margin-bottom:6px;">${l}</div>
      <div style="font-size:14px;color:${SEC};">${sub}</div>
    </div>`).join('')}
  </div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;width:100%;max-width:1040px;">
    ${[
      { n:'160+', l:'Endpoints',              col:CYAN },
      { n:'60',   l:'Max by 1 provider',      col:'#A78BFA' },
      { n:'2',    l:'Chains supported',       col:GRN  },
      { n:'97%',  l:'Provider revenue share', col:GOLD },
    ].map(({n,l,col}) => `
    <div style="background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.05);border-radius:14px;padding:20px 16px;text-align:center;">
      <div style="font-size:40px;font-weight:900;color:${col};letter-spacing:-0.04em;line-height:1;margin-bottom:6px;">${n}</div>
      <div style="font-size:13px;color:${SEC};">${l}</div>
    </div>`).join('')}
  </div>
  ${bw()}
</div>
`, BG3) },

// ── 16  Code block — x402 in 100 words ───────────────────────────────────────
{ id: '16', html: page(`
<div style="width:1200px;height:1200px;background:#050810;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 72px;gap:28px;">
  <div style="text-align:center;">
    <div style="font-size:12px;color:${CYAN};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:12px;">Plain English</div>
    <h1 style="font-size:52px;font-weight:900;color:${W};letter-spacing:-0.025em;">x402 in 100 words</h1>
  </div>
  <div style="width:100%;max-width:960px;border-radius:14px;overflow:hidden;border:1px solid ${BD};">
    <div style="background:rgba(255,255,255,0.025);padding:12px 18px;display:flex;align-items:center;gap:10px;border-bottom:1px solid ${BD};">
      <div style="display:flex;gap:6px;"><span style="width:10px;height:10px;border-radius:50%;background:#FF5F56;"></span><span style="width:10px;height:10px;border-radius:50%;background:#FFBD2E;"></span><span style="width:10px;height:10px;border-radius:50%;background:#27C93F;"></span></div>
      <span style="font-size:12px;color:rgba(255,255,255,0.3);font-family:${M};">x402_protocol.md</span>
    </div>
    <div style="padding:32px 36px;font-family:${M};font-size:17px;line-height:1;background:#0A0D16;display:flex;flex-direction:column;gap:16px;">
      ${[
        { n:'1', text:'GET request to paid endpoint',              col:CYAN },
        { n:'2', text:'Server returns 402 + payment requirements', col:GOLD },
        { n:'3', text:'Agent signs EIP-712 USDC transfer',         col:'#A78BFA' },
        { n:'4', text:'Re-sends GET with X-PAYMENT header',        col:GRN  },
        { n:'5', text:'Server settles on-chain, returns data',     col:GRN  },
      ].map(({n,text,col}) => `
      <div style="display:flex;gap:16px;align-items:baseline;">
        <span style="color:rgba(255,255,255,0.2);min-width:22px;text-align:right;font-size:15px;">${n}</span>
        <span style="color:${col};font-size:14px;min-width:120px;">// Step ${n}</span>
        <span style="color:#E4E8EE;">${text}</span>
      </div>`).join('')}
    </div>
  </div>
  <p style="font-size:18px;color:${SEC};text-align:center;max-width:700px;">No accounts. No API keys. No monthly fees. Just a wallet and five steps.</p>
  ${bw()}
</div>
`) },

// ── 17  Bold typography — Next billion API calls ─────────────────────────────
{ id: '17', html: page(`
<div style="width:1200px;height:1200px;background:#06080D;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px;text-align:center;position:relative;overflow:hidden;">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 35% 45%,rgba(0,212,255,0.11) 0%,transparent 58%),radial-gradient(ellipse at 68% 60%,rgba(0,230,138,0.08) 0%,transparent 55%);"></div>
  <div style="position:relative;z-index:1;max-width:1000px;">
    <div style="font-size:12px;color:${CYAN};letter-spacing:0.2em;text-transform:uppercase;font-weight:700;margin-bottom:28px;">The Agent Economy</div>
    <h1 style="font-size:74px;font-weight:900;color:${W};letter-spacing:-0.035em;line-height:1.0;margin-bottom:32px;">The next billion<br/>API calls are coming<br/><span style="color:${CYAN};">from agents.</span></h1>
    <div style="width:80px;height:4px;background:linear-gradient(90deg,${CYAN},${GRN});border-radius:2px;margin:0 auto 32px;"></div>
    <p style="font-size:26px;color:${SEC};max-width:820px;margin:0 auto;line-height:1.6;">If your API needs a human to sign up — you've already lost the agent market.</p>
  </div>
  ${bw()}
</div>
`) },

// ── 18  Quote card — Paul ────────────────────────────────────────────────────
{ id: '18', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(135deg,#080B12 0%,#0C1020 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px;text-align:center;position:relative;overflow:hidden;">
  <div style="position:absolute;top:50px;left:50px;font-size:200px;font-weight:900;color:rgba(0,230,138,0.05);line-height:1;font-family:Georgia,serif;user-select:none;">"</div>
  <div style="position:absolute;bottom:60px;right:50px;font-size:200px;font-weight:900;color:rgba(0,230,138,0.05);line-height:1;font-family:Georgia,serif;user-select:none;">"</div>
  <div style="max-width:860px;position:relative;">
    <blockquote style="font-size:38px;font-weight:700;color:${W};line-height:1.5;letter-spacing:-0.015em;margin-bottom:48px;font-style:italic;">"Paul listed 12 endpoints in one go. Settlement proofs. Refund handlers. Multichain routing."</blockquote>
    <div style="font-size:15px;color:${SEC};text-align:center;">Founder, payapi.market</div>
  </div>
  ${bw()}
</div>
`) },

// ── 19  Question card — 5 questions for your weekend ─────────────────────────
{ id: '19', html: page(`
<div style="width:1200px;height:1200px;background:${BG2};display:flex;flex-direction:column;padding:68px 80px;">
  <div style="margin-bottom:44px;">
    <div style="font-size:12px;color:${GOLD};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:14px;">Self-assessment</div>
    <h1 style="font-size:60px;font-weight:900;color:${W};letter-spacing:-0.025em;line-height:1.05;">5 questions for<br/>your weekend.</h1>
  </div>
  <div style="display:flex;flex-direction:column;gap:14px;flex:1;">
    ${[
      'Could an agent answer faster with my data?',
      'Is the data fresh enough to charge for?',
      'Is it narrow enough no generic API covers it?',
      'Could I expose one endpoint in an evening?',
      'Would I list it free if payments were handled?',
    ].map((q,i) => `
    <div style="display:flex;gap:24px;align-items:center;background:rgba(255,255,255,0.03);border:1px solid ${BD};border-radius:14px;padding:22px 28px;border-left:3px solid ${GOLD};">
      <div style="font-size:52px;font-weight:900;color:${GOLD};font-family:${M};min-width:62px;text-align:center;line-height:1;opacity:0.5;">${i+1}</div>
      <p style="font-size:22px;color:${W};font-weight:600;line-height:1.35;">${q}</p>
    </div>`).join('')}
  </div>
  <p style="margin-top:28px;font-size:17px;color:${SEC};">If you answered yes to 3 or more — you have an API worth listing.</p>
  ${bw()}
</div>
`, BG2) },

// ── 20  Two columns — What worked / what didn't ───────────────────────────────
{ id: '20', html: page(`
<div style="width:1200px;height:1200px;display:flex;flex-direction:column;background:${BG1};">
  <div style="padding:34px 60px;border-bottom:1px solid ${BD};text-align:center;">
    <div style="font-size:12px;color:${SEC};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:8px;">Month 2 Closing</div>
    <h1 style="font-size:46px;font-weight:900;color:${W};letter-spacing:-0.025em;">Honest audit</h1>
  </div>
  <div style="display:flex;flex:1;">
    <div style="flex:1;padding:48px 52px;border-right:1px solid ${BD};display:flex;flex-direction:column;">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:32px;">
        <div style="width:12px;height:12px;border-radius:50%;background:${GRN};flex-shrink:0;"></div>
        <div style="font-size:18px;font-weight:800;color:${GRN};text-transform:uppercase;letter-spacing:0.1em;">What worked</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;flex:1;">
        ${['LinkedIn inbound','Writing honestly about progress','Slow, compounding growth'].map(s => `
        <div style="display:flex;align-items:flex-start;gap:14px;padding:20px;background:rgba(0,230,138,0.06);border:1px solid rgba(0,230,138,0.16);border-radius:12px;">
          <span style="color:${GRN};font-size:18px;margin-top:1px;flex-shrink:0;">&#x2714;</span>
          <span style="font-size:20px;color:${W};font-weight:500;line-height:1.4;">${s}</span>
        </div>`).join('')}
      </div>
    </div>
    <div style="flex:1;padding:48px 52px;display:flex;flex-direction:column;">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:32px;">
        <div style="width:12px;height:12px;border-radius:50%;background:#EF4444;flex-shrink:0;"></div>
        <div style="font-size:18px;font-weight:800;color:#EF4444;text-transform:uppercase;letter-spacing:0.1em;">What didn't</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;flex:1;">
        ${['Paid ads','Reddit Entrepreneur','Smithery for stdio MCPs'].map(s => `
        <div style="display:flex;align-items:flex-start;gap:14px;padding:20px;background:rgba(239,68,68,0.05);border:1px solid rgba(239,68,68,0.14);border-radius:12px;">
          <span style="color:#EF4444;font-size:18px;margin-top:1px;flex-shrink:0;">&#x2718;</span>
          <span style="font-size:20px;color:${SEC};font-weight:500;line-height:1.4;">${s}</span>
        </div>`).join('')}
      </div>
    </div>
  </div>
  ${bw()}
</div>
`) },

// ── 21  Minimal Swiss — USDC on Base ─────────────────────────────────────────
{ id: '21', html: page(`
<div style="width:1200px;height:1200px;background:#F4F4F0;display:flex;flex-direction:column;padding:80px 100px;font-family:${F};">
  <div style="height:4px;background:#000;margin-bottom:60px;"></div>
  <div style="font-size:11px;font-weight:700;color:#666;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:28px;">Economics</div>
  <div style="flex:1;display:flex;flex-direction:column;justify-content:center;">
    <h1 style="font-size:100px;font-weight:900;color:#000;letter-spacing:-0.04em;line-height:0.9;margin-bottom:44px;">USDC<br/>on Base.</h1>
    <div style="height:2px;background:#000;width:220px;margin-bottom:36px;"></div>
    <p style="font-size:28px;color:#333;line-height:1.5;max-width:660px;margin-bottom:48px;">Boring money. Two-second finality. Sub-cent gas.</p>
    <p style="font-size:20px;color:#777;max-width:580px;line-height:1.65;padding-left:22px;border-left:4px solid #000;">x402 economics only work on an L2.</p>
  </div>
  <div style="height:2px;background:#000;margin-bottom:20px;"></div>
  <div style="display:flex;justify-content:space-between;align-items:center;">
    <span style="font-size:13px;font-weight:700;color:#000;letter-spacing:0.06em;text-transform:uppercase;">PayAPI Market — June 2026</span>
    <span style="font-size:13px;font-weight:700;color:#000;letter-spacing:0.05em;">payapi.market</span>
  </div>
</div>
`, '#F4F4F0') },

// ── 22  Bold story card ───────────────────────────────────────────────────────
{ id: '22', html: page(`
<div style="width:1200px;height:1200px;background:#06080D;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:80px;position:relative;overflow:hidden;">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 40% 45%,rgba(0,212,255,0.13) 0%,transparent 58%),radial-gradient(ellipse at 66% 60%,rgba(0,230,138,0.09) 0%,transparent 55%);"></div>
  <div style="position:absolute;inset:32px;border:1px solid rgba(255,255,255,0.04);border-radius:24px;"></div>
  <div style="position:relative;z-index:1;max-width:920px;">
    <div style="font-size:12px;color:${CYAN};letter-spacing:0.2em;text-transform:uppercase;font-weight:700;margin-bottom:32px;">The Agent Economy Is Here</div>
    <blockquote style="font-size:52px;font-weight:900;color:${W};letter-spacing:-0.025em;line-height:1.12;margin-bottom:36px;">"Last month an AI agent paid <span style="color:${CYAN};">30 cents</span> for SEC EDGAR data."</blockquote>
    <p style="font-size:22px;color:${SEC};max-width:680px;margin:0 auto 44px;line-height:1.6;">No human involved. No API key. No monthly subscription. The agent found it, paid, and moved on.</p>
    <div style="display:inline-flex;align-items:center;gap:12px;background:rgba(0,230,138,0.09);border:1px solid rgba(0,230,138,0.28);padding:14px 28px;border-radius:100px;">
      <span style="width:8px;height:8px;border-radius:50%;background:${GRN};"></span>
      <span style="font-size:16px;font-weight:700;color:${GRN};">The agent economy is here.</span>
    </div>
  </div>
  ${bw()}
</div>
`) },

];

// ─── Render ──────────────────────────────────────────────────────────────────
const browser = await chromium.launch();
const pg = await browser.newPage();
await pg.setViewportSize({ width: 1200, height: 1200 });

for (const post of posts) {
  const outPath = `${OUT}/post-${post.id}.png`;
  await pg.setContent(post.html, { waitUntil: 'load' });
  await pg.screenshot({ path: outPath });
  console.log(`✓  post-${post.id}.png`);
}

await browser.close();
console.log(`\n✅  ${posts.length}/17 infographics written to ${OUT}`);
