#!/usr/bin/env node
/**
 * Generates 22 x 1200x1200 LinkedIn infographics for PayAPI Market — June 2026
 * Output: /linkedin-june-2026/post-01.png ... post-22.png
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, '..', 'linkedin-june-2026');
mkdirSync(OUT, { recursive: true });

// ─── Design tokens ───────────────────────────────────────────────────────────
const bg   = '#080D1A';
const card = '#0D1424';
const blue = '#1D4ED8';
const lb   = '#3B82F6';
const xlb  = '#60A5FA';
const grn  = '#10B981';
const yel  = '#F59E0B';
const red  = '#EF4444';
const pur  = '#8B5CF6';
const t    = '#F0F4FF';
const tm   = '#B8C4D0';
const td   = '#6B7280';
const bd   = '#1F2937';
const F    = `system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif`;
const M    = `'SF Mono',Menlo,'Courier New',monospace`;

// Wraps inner HTML in a 1200x1200 page shell
function page(inner, pageBg = bg) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
*{box-sizing:border-box;margin:0;padding:0;}
body{width:1200px;height:1200px;overflow:hidden;background:${pageBg};font-family:${F};color:${t};}
</style></head><body><div style="position:relative;width:1200px;height:1200px;overflow:hidden;">${inner}</div></body></html>`;
}

// Brand watermark
function bw(color = td) {
  return `<div style="position:absolute;bottom:44px;right:60px;font-size:19px;font-weight:700;color:${color};letter-spacing:0.04em;font-family:${F};">payapi.market</div>`;
}

// ─── 22 posts ────────────────────────────────────────────────────────────────
const posts = [

// ── 01  Bold typography — What is x402? ──────────────────────────────────────
{ id: '01', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(140deg,#080D1A 0%,#0F1E40 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px;text-align:center;position:relative;overflow:hidden;">
  <div style="position:absolute;top:-180px;right:-180px;width:620px;height:620px;border-radius:50%;background:radial-gradient(circle,rgba(29,78,216,0.22) 0%,transparent 70%);"></div>
  <div style="position:absolute;bottom:-120px;left:-120px;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(16,185,129,0.13) 0%,transparent 70%);"></div>
  <div style="display:inline-flex;align-items:center;gap:8px;font-size:14px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;border:1px solid rgba(96,165,250,0.3);padding:8px 22px;border-radius:100px;background:rgba(96,165,250,0.07);margin-bottom:36px;">
    <span style="width:7px;height:7px;border-radius:50%;background:${xlb};display:inline-block;"></span>
    x402 Protocol
  </div>
  <div style="font-size:256px;font-weight:900;line-height:0.88;letter-spacing:-0.06em;background:linear-gradient(135deg,${blue} 10%,${xlb} 55%,${grn} 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:36px;">402</div>
  <h1 style="font-size:50px;font-weight:800;color:${t};line-height:1.2;letter-spacing:-0.025em;margin-bottom:26px;max-width:900px;">The HTTP status code that<br/>powers the agent economy</h1>
  <p style="font-size:21px;color:${tm};max-width:760px;line-height:1.65;">Instead of API keys, the server says <strong style="color:${t};font-weight:700;">"pay me"</strong>. The AI agent pays $0.001 USDC on Base and gets the data. No signup. No monthly fee. Under 1 second.</p>
  ${bw()}
</div>
`) },

// ── 02  Terminal mockup — The 402 flow ───────────────────────────────────────
{ id: '02', html: page(`
<div style="width:1200px;height:1200px;background:#050810;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:64px 72px;gap:36px;">
  <div style="width:100%;max-width:1020px;border-radius:16px;border:1px solid ${bd};box-shadow:0 32px 80px rgba(0,0,0,0.7);overflow:hidden;background:#0A0D16;">
    <div style="display:flex;align-items:center;padding:13px 18px;background:rgba(255,255,255,0.025);border-bottom:1px solid rgba(255,255,255,0.06);">
      <div style="display:flex;gap:7px;"><span style="width:12px;height:12px;border-radius:50%;background:#FF5F56;"></span><span style="width:12px;height:12px;border-radius:50%;background:#FFBD2E;"></span><span style="width:12px;height:12px;border-radius:50%;background:#27C93F;"></span></div>
      <span style="margin:0 auto;font-size:12px;color:rgba(255,255,255,0.38);font-family:${M};">agent@payapi.market — x402 flow</span>
    </div>
    <div style="padding:32px 36px;font-family:${M};font-size:17px;line-height:2.1;color:#E4E8EE;">
      <div><span style="color:${xlb};font-weight:700;">$ </span>curl https://api.payapi.market/postcode/SW1A1AA</div>
      <div style="margin-top:4px;"><span style="color:${red};font-weight:700;">HTTP 402 Payment Required</span></div>
      <div style="color:rgba(228,232,238,0.5);font-size:15px;">{ "amount": "0.001", "currency": "USDC", "chain": "base", "to": "0xABC..." }</div>
      <div style="margin-top:14px;"><span style="color:${xlb};">&#8250; </span><span style="color:${tm};">Agent signs &amp; submits USDC transfer on Base...</span></div>
      <div><span style="color:${xlb};">&#8250; </span><span style="color:${tm};">Server verifies on-chain payment (0.8s)...</span></div>
      <div style="margin-top:4px;"><span style="color:${grn};font-weight:700;">HTTP 200 OK</span></div>
      <div style="color:rgba(228,232,238,0.5);font-size:15px;">{ "postcode": "SW1A 1AA", "city": "London", "latitude": 51.50, "longitude": -0.14 }</div>
    </div>
  </div>
  <div style="text-align:center;">
    <h2 style="font-size:38px;font-weight:800;color:${t};margin-bottom:10px;">The full x402 flow in &lt;1 second</h2>
    <p style="font-size:19px;color:${tm};">Request &#8594; 402 &#8594; Agent pays &#8594; 200 OK &#8594; Data. No API keys. No accounts.</p>
  </div>
  ${bw()}
</div>
`) },

// ── 03  Comparison table — x402 vs API Keys vs OAuth ─────────────────────────
{ id: '03', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(160deg,#080D1A 0%,#090E18 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 72px;">
  <div style="text-align:center;margin-bottom:40px;">
    <div style="font-size:13px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:14px;">Authentication Showdown</div>
    <h1 style="font-size:52px;font-weight:900;color:${t};letter-spacing:-0.025em;line-height:1.1;">x402 vs API Keys vs OAuth</h1>
  </div>
  <div style="width:100%;max-width:1060px;border-radius:14px;overflow:hidden;border:1px solid ${bd};">
    <div style="display:grid;grid-template-columns:240px 1fr 1fr 1fr;background:${card};">
      <div style="padding:16px 22px;border-right:1px solid ${bd};"></div>
      <div style="padding:16px 22px;font-size:16px;font-weight:800;color:${xlb};border-right:1px solid ${bd};text-align:center;">x402</div>
      <div style="padding:16px 22px;font-size:16px;font-weight:700;color:${tm};border-right:1px solid ${bd};text-align:center;">API Keys</div>
      <div style="padding:16px 22px;font-size:16px;font-weight:700;color:${tm};text-align:center;">OAuth</div>
    </div>
    ${[
      ['Signup required',     '&#x2718; None',          '&#x2714; Required',     '&#x2714; Required'],
      ['Payment model',       'Per request (USDC)',      'Monthly / credit',      'Monthly / enterprise'],
      ['Auth method',         'Wallet signature',        'Header token',          'Bearer token'],
      ['Works for AI agents', '&#x2714; Native',         '&#x2718; Awkward',      '&#x2718; Complex'],
      ['Settlement time',     '&lt;1 second',            '30+ days invoicing',    '30+ days invoicing'],
      ['Provider share',      '97%',                     '~80%',                  '~75%'],
      ['Chargebacks',         '&#x2714; None (on-chain)','&#x2718; Possible',     '&#x2718; Disputes'],
    ].map((row, i) => `
    <div style="display:grid;grid-template-columns:240px 1fr 1fr 1fr;background:${i%2===0?'#090E1A':card};border-top:1px solid ${bd};">
      <div style="padding:15px 22px;font-size:15px;font-weight:600;color:${tm};border-right:1px solid ${bd};">${row[0]}</div>
      <div style="padding:15px 22px;font-size:15px;color:${grn};font-weight:600;border-right:1px solid ${bd};text-align:center;">${row[1]}</div>
      <div style="padding:15px 22px;font-size:15px;color:${td};border-right:1px solid ${bd};text-align:center;">${row[2]}</div>
      <div style="padding:15px 22px;font-size:15px;color:${td};text-align:center;">${row[3]}</div>
    </div>`).join('')}
  </div>
  ${bw()}
</div>
`) },

// ── 04  Big number — 97% revenue share ───────────────────────────────────────
{ id: '04', html: page(`
<div style="width:1200px;height:1200px;background:#050810;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:80px;position:relative;overflow:hidden;">
  <svg style="position:absolute;top:0;left:0;width:100%;height:100%;opacity:0.05;" xmlns="http://www.w3.org/2000/svg">
    ${Array.from({length:13},(_,i)=>`<line x1="${i*100}" y1="0" x2="${i*100}" y2="1200" stroke="${lb}" stroke-width="1"/>`).join('')}
    ${Array.from({length:13},(_,i)=>`<line x1="0" y1="${i*100}" x2="1200" y2="${i*100}" stroke="${lb}" stroke-width="1"/>`).join('')}
  </svg>
  <div style="font-size:300px;font-weight:900;line-height:0.85;letter-spacing:-0.06em;color:transparent;background:linear-gradient(135deg,${blue} 0%,${xlb} 60%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:20px;">97%</div>
  <h1 style="font-size:54px;font-weight:800;color:${t};letter-spacing:-0.025em;line-height:1.2;margin-bottom:16px;">of every payment goes<br/>to the API provider</h1>
  <div style="width:80px;height:4px;background:linear-gradient(90deg,${blue},${grn});border-radius:2px;margin:0 auto 28px;"></div>
  <p style="font-size:22px;color:${tm};max-width:680px;line-height:1.65;margin-bottom:52px;">You built the data. You should keep almost all of the money. PayAPI Market takes just 3%.</p>
  <div style="display:flex;gap:52px;">
    <div style="text-align:center;"><div style="font-size:40px;font-weight:800;color:${grn};">97%</div><div style="font-size:13px;color:${td};margin-top:4px;text-transform:uppercase;letter-spacing:0.08em;">PayAPI Market</div></div>
    <div style="width:1px;background:${bd};"></div>
    <div style="text-align:center;"><div style="font-size:40px;font-weight:800;color:${td};">~80%</div><div style="font-size:13px;color:${td};margin-top:4px;text-transform:uppercase;letter-spacing:0.08em;">RapidAPI (est.)</div></div>
    <div style="width:1px;background:${bd};"></div>
    <div style="text-align:center;"><div style="font-size:40px;font-weight:800;color:${td};">~70%</div><div style="font-size:13px;color:${td};margin-top:4px;text-transform:uppercase;letter-spacing:0.08em;">AWS Marketplace</div></div>
  </div>
  ${bw()}
</div>
`) },

// ── 05  Numbered list — List your API in 5 steps ─────────────────────────────
{ id: '05', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(160deg,${bg} 0%,#0A1020 100%);display:flex;flex-direction:column;padding:68px 80px;">
  <div style="margin-bottom:48px;">
    <div style="font-size:13px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:14px;">Quick Start</div>
    <h1 style="font-size:60px;font-weight:900;color:${t};letter-spacing:-0.025em;line-height:1.05;">List your API<br/><span style="color:${xlb};">in 5 steps</span></h1>
  </div>
  <div style="display:flex;flex-direction:column;gap:18px;flex:1;">
    ${[
      ['01', 'Go to payapi.market/list',     'Free. No credit card. No waiting.',                            blue],
      ['02', 'Describe your API',             'Name, description, endpoints, pricing. Takes 5 minutes.',      lb],
      ['03', 'Set your price per request',    'Recommended $0.001–$0.01 per call. You decide.',               pur],
      ['04', 'Connect your USDC wallet',      'Payments land directly. Base network. No KYC.',                grn],
      ['05', "You're live. Agents find you.", 'Appears in the marketplace and MCP manifest immediately.',     yel],
    ].map(([n,title,sub,col]) => `
    <div style="display:flex;align-items:center;gap:24px;background:rgba(255,255,255,0.03);border:1px solid ${bd};border-radius:14px;padding:20px 26px;border-left:3px solid ${col};">
      <div style="font-size:48px;font-weight:900;color:${col};font-family:${M};min-width:68px;text-align:center;line-height:1;opacity:0.9;">${n}</div>
      <div><div style="font-size:22px;font-weight:700;color:${t};margin-bottom:4px;">${title}</div><div style="font-size:16px;color:${tm};">${sub}</div></div>
    </div>`).join('')}
  </div>
  ${bw()}
</div>
`) },

// ── 06  Stats dashboard — By the numbers ─────────────────────────────────────
{ id: '06', html: page(`
<div style="width:1200px;height:1200px;background:#080D1A;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:68px 80px;">
  <div style="font-size:13px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:12px;">June 2026</div>
  <h1 style="font-size:54px;font-weight:900;color:${t};letter-spacing:-0.025em;text-align:center;margin-bottom:52px;">PayAPI Market<br/>by the numbers</h1>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;width:100%;max-width:1000px;">
    ${[
      { n:'22+',    l:'Live APIs',        sub:'Ready right now',               col:lb  },
      { n:'160+',   l:'Endpoints',        sub:'Across all categories',          col:grn },
      { n:'$0.001', l:'Starting price',   sub:'Per API request in USDC',        col:pur },
      { n:'3%',     l:'Platform fee',     sub:'You keep 97% of every payment',  col:yel },
      { n:'&lt;1s', l:'Settlement time',  sub:'USDC on Base, final',            col:xlb },
      { n:'Free',   l:'To list',          sub:'No monthly fee on basic tier',   col:grn },
    ].map(({n,l,sub,col}) => `
    <div style="background:${card};border:1px solid ${bd};border-radius:14px;padding:32px 30px;border-top:3px solid ${col};">
      <div style="font-size:58px;font-weight:900;color:${col};letter-spacing:-0.04em;line-height:1;margin-bottom:8px;">${n}</div>
      <div style="font-size:19px;font-weight:700;color:${t};margin-bottom:4px;">${l}</div>
      <div style="font-size:13px;color:${td};">${sub}</div>
    </div>`).join('')}
  </div>
  ${bw()}
</div>
`) },

// ── 07  Question card — Why pay per call? ────────────────────────────────────
{ id: '07', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(145deg,#060B16 0%,#0D1830 50%,#080D1A 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px;text-align:center;position:relative;overflow:hidden;">
  <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:800px;height:800px;border-radius:50%;background:radial-gradient(circle,rgba(29,78,216,0.07) 0%,transparent 70%);"></div>
  <div style="font-size:130px;font-weight:900;color:${blue};opacity:0.55;margin-bottom:-10px;line-height:1;">?</div>
  <h1 style="font-size:50px;font-weight:900;color:${t};letter-spacing:-0.025em;line-height:1.2;margin-bottom:36px;max-width:900px;position:relative;">Why do AI agents need<br/>pay-per-call APIs?</h1>
  <div style="display:flex;flex-direction:column;gap:14px;width:100%;max-width:900px;text-align:left;position:relative;">
    ${[
      ['&#x26A1;', 'Agents make thousands of micro-requests. Monthly subscriptions are overkill — most capacity goes to waste.', yel],
      ['&#x1F511;', 'API keys are a security liability. A wallet signature is cryptographic proof that cannot be stolen or leaked.', xlb],
      ['&#x1F4B0;', 'Pay-per-use aligns incentives perfectly. Providers earn when their API is genuinely useful. Not for shelf space.', grn],
    ].map(([icon,text,col]) => `
    <div style="display:flex;align-items:flex-start;gap:18px;background:rgba(255,255,255,0.04);border:1px solid ${bd};border-radius:12px;padding:20px 26px;">
      <span style="font-size:26px;color:${col};min-width:34px;">${icon}</span>
      <p style="font-size:19px;color:${tm};line-height:1.55;">${text}</p>
    </div>`).join('')}
  </div>
  ${bw()}
</div>
`) },

// ── 08  Split screen — PayAPI Market vs RapidAPI ──────────────────────────────
{ id: '08', html: page(`
<div style="width:1200px;height:1200px;display:flex;flex-direction:column;">
  <div style="background:${card};padding:32px 60px;border-bottom:1px solid ${bd};text-align:center;">
    <h1 style="font-size:46px;font-weight:900;color:${t};letter-spacing:-0.025em;">PayAPI Market vs RapidAPI</h1>
  </div>
  <div style="display:flex;flex:1;">
    <div style="flex:1;background:linear-gradient(160deg,#0A1428 0%,#0D1D3A 100%);padding:48px 50px;display:flex;flex-direction:column;border-right:1px solid ${bd};">
      <div style="display:inline-flex;align-items:center;gap:10px;background:rgba(29,78,216,0.14);border:1px solid rgba(29,78,216,0.4);padding:8px 18px;border-radius:100px;margin-bottom:28px;width:fit-content;">
        <span style="width:8px;height:8px;border-radius:50%;background:${grn};"></span>
        <span style="font-size:14px;font-weight:700;color:${xlb};">PayAPI Market</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:15px;">
        ${['&#x2714; x402 pay-per-request (USDC)','&#x2714; No API keys needed','&#x2714; Settlement in &lt;1 second','&#x2714; Built for AI agents natively','&#x2714; Providers keep 97%','&#x2714; No chargebacks (on-chain)','&#x2714; Free to list — always'].map(s=>`<div style="font-size:19px;color:${grn};font-weight:600;">${s}</div>`).join('')}
      </div>
    </div>
    <div style="flex:1;background:${bg};padding:48px 50px;display:flex;flex-direction:column;">
      <div style="display:inline-flex;align-items:center;gap:10px;background:rgba(107,114,128,0.1);border:1px solid rgba(107,114,128,0.28);padding:8px 18px;border-radius:100px;margin-bottom:28px;width:fit-content;">
        <span style="width:8px;height:8px;border-radius:50%;background:${td};"></span>
        <span style="font-size:14px;font-weight:700;color:${td};">RapidAPI</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:15px;">
        ${['&#x2718; Monthly subscription model','&#x2718; API keys (security risk)','&#x2718; Monthly invoicing (30+ days)','&#x2718; Built for human developers','&#x2718; Providers keep ~80%','&#x2718; Chargebacks and disputes','&#x2718; Listing fees may apply'].map(s=>`<div style="font-size:19px;color:${td};font-weight:600;">${s}</div>`).join('')}
      </div>
    </div>
  </div>
  ${bw()}
</div>
`) },

// ── 09  Step diagram — Turn data into USDC ───────────────────────────────────
{ id: '09', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(150deg,#070C18 0%,#0B1426 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:68px 80px;">
  <div style="font-size:13px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:14px;">For API Providers</div>
  <h1 style="font-size:54px;font-weight:900;color:${t};letter-spacing:-0.025em;text-align:center;margin-bottom:52px;line-height:1.15;">Turn your data into<br/><span style="color:${grn};">USDC income</span></h1>
  <div style="display:flex;align-items:stretch;gap:0;width:100%;max-width:1060px;">
    ${[
      { n:'1', title:'You have data',        sub:'Property, legal, medical, finance — anything with specialist value', col:lb  },
      { n:'2', title:'Wrap it in an API',    sub:'One REST endpoint. We handle auth, payments, and discovery.',        col:pur },
      { n:'3', title:'List on PayAPI',       sub:'Free. Set your own price per call. Live in minutes.',                col:grn },
      { n:'4', title:'Earn USDC',            sub:'Agents pay automatically. Direct to your wallet. Passive income.',   col:yel },
    ].map(({n,title,sub,col},i,arr) => `
    <div style="display:flex;align-items:center;flex:1;">
      <div style="flex:1;background:rgba(255,255,255,0.03);border:1px solid ${bd};border-radius:16px;padding:28px 18px;text-align:center;border-top:3px solid ${col};">
        <div style="width:48px;height:48px;border-radius:50%;background:${col};color:#fff;font-size:22px;font-weight:800;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">${n}</div>
        <div style="font-size:19px;font-weight:700;color:${t};margin-bottom:8px;">${title}</div>
        <div style="font-size:14px;color:${td};line-height:1.5;">${sub}</div>
      </div>
      ${i<arr.length-1?`<div style="font-size:26px;color:${td};padding:0 8px;flex-shrink:0;">&#8594;</div>`:''}
    </div>`).join('')}
  </div>
  <p style="margin-top:48px;font-size:20px;color:${tm};text-align:center;max-width:700px;">No payment processor. No invoicing. No KYC. Just a wallet address and an HTTP endpoint.</p>
  ${bw()}
</div>
`) },

// ── 10  Quote card — Building in public ──────────────────────────────────────
{ id: '10', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(135deg,#060B16 0%,#0A1220 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px;text-align:center;position:relative;overflow:hidden;">
  <div style="position:absolute;top:50px;left:50px;font-size:200px;font-weight:900;color:rgba(96,165,250,0.06);line-height:1;font-family:Georgia,serif;user-select:none;">"</div>
  <div style="position:absolute;bottom:60px;right:50px;font-size:200px;font-weight:900;color:rgba(96,165,250,0.06);line-height:1;font-family:Georgia,serif;user-select:none;">"</div>
  <div style="max-width:860px;position:relative;">
    <blockquote style="font-size:36px;font-weight:700;color:${t};line-height:1.45;letter-spacing:-0.015em;margin-bottom:48px;font-style:italic;">"I built 11 APIs covering UK property data, companies, and geocoding. Once live on PayAPI Market, AI agents started calling them automatically. First USDC payment landed within hours of going live."</blockquote>
    <div style="display:flex;align-items:center;justify-content:center;gap:20px;">
      <div style="width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,${blue},${grn});display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;color:#fff;">C</div>
      <div style="text-align:left;">
        <div style="font-size:20px;font-weight:700;color:${t};">Chet Parker</div>
        <div style="font-size:15px;color:${td};">Founder, PayAPI Market — Built in 2026</div>
      </div>
    </div>
  </div>
  ${bw()}
</div>
`) },

// ── 11  Code snippet — What a 402 response looks like ────────────────────────
{ id: '11', html: page(`
<div style="width:1200px;height:1200px;background:#050810;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:64px 72px;gap:36px;">
  <div style="text-align:center;">
    <div style="font-size:13px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:12px;">For Developers</div>
    <h1 style="font-size:48px;font-weight:900;color:${t};letter-spacing:-0.025em;">What a 402 response<br/>actually looks like</h1>
  </div>
  <div style="display:flex;gap:20px;width:100%;max-width:1060px;">
    <div style="flex:1;border-radius:12px;overflow:hidden;border:1px solid ${bd};">
      <div style="background:${card};padding:11px 18px;font-size:11px;color:${td};font-family:${M};letter-spacing:0.05em;border-bottom:1px solid ${bd};">1. REQUEST</div>
      <div style="background:#0A0D16;padding:22px 20px;font-family:${M};font-size:15px;line-height:1.85;color:#E4E8EE;">
        <div><span style="color:${xlb};">GET</span> /postcode/SW1A1AA</div>
        <div style="color:rgba(228,232,238,0.45);">Host: api.payapi.market</div>
        <div style="color:rgba(228,232,238,0.45);">Accept: application/json</div>
      </div>
    </div>
    <div style="flex:1;border-radius:12px;overflow:hidden;border:1px solid rgba(239,68,68,0.3);">
      <div style="background:rgba(239,68,68,0.1);padding:11px 18px;font-size:11px;color:${red};font-family:${M};letter-spacing:0.05em;border-bottom:1px solid rgba(239,68,68,0.2);">2. 402 PAYMENT REQUIRED</div>
      <div style="background:#0A0D16;padding:22px 20px;font-family:${M};font-size:14px;line-height:1.85;color:#E4E8EE;">
        <div><span style="color:${xlb};">"amount":</span> <span style="color:${grn};">"0.001"</span></div>
        <div><span style="color:${xlb};">"currency":</span> <span style="color:${grn};">"USDC"</span></div>
        <div><span style="color:${xlb};">"network":</span> <span style="color:${grn};">"base"</span></div>
        <div><span style="color:${xlb};">"to":</span> <span style="color:${tm};">"0xABC...123"</span></div>
        <div><span style="color:${xlb};">"expires":</span> <span style="color:${tm};">"2026-06-..."</span></div>
      </div>
    </div>
    <div style="flex:1;border-radius:12px;overflow:hidden;border:1px solid rgba(16,185,129,0.3);">
      <div style="background:rgba(16,185,129,0.09);padding:11px 18px;font-size:11px;color:${grn};font-family:${M};letter-spacing:0.05em;border-bottom:1px solid rgba(16,185,129,0.2);">3. 200 OK (after payment)</div>
      <div style="background:#0A0D16;padding:22px 20px;font-family:${M};font-size:14px;line-height:1.85;color:#E4E8EE;">
        <div><span style="color:${xlb};">"postcode":</span> <span style="color:${grn};">"SW1A 1AA"</span></div>
        <div><span style="color:${xlb};">"city":</span> <span style="color:${grn};">"London"</span></div>
        <div><span style="color:${xlb};">"lat":</span> <span style="color:${grn};">51.5014</span></div>
        <div><span style="color:${xlb};">"lng":</span> <span style="color:${grn};">-0.1419</span></div>
        <div><span style="color:${xlb};">"country":</span> <span style="color:${grn};">"GB"</span></div>
      </div>
    </div>
  </div>
  <p style="font-size:19px;color:${tm};text-align:center;max-width:860px;">The agent pays once per request, gets the data, and moves on. No token to manage. No quota to track. No subscription to renew.</p>
  ${bw()}
</div>
`) },

// ── 12  Feature grid — 22+ APIs ───────────────────────────────────────────────
{ id: '12', html: page(`
<div style="width:1200px;height:1200px;background:#080D1A;display:flex;flex-direction:column;padding:60px 72px;">
  <div style="margin-bottom:36px;">
    <div style="font-size:13px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:10px;">The Marketplace</div>
    <h1 style="font-size:50px;font-weight:900;color:${t};letter-spacing:-0.025em;">22+ APIs ready for<br/>your AI agent</h1>
  </div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;flex:1;">
    ${[
      { cat:'Property',    apis:['Land Registry','EPC Ratings','HMO Licences','Flood Risk'],           col:lb,   icon:'&#127968;' },
      { cat:'Company Data',apis:['Companies House','Officers','Tech Stack','Email Patterns'],           col:pur,  icon:'&#127970;' },
      { cat:'Location',    apis:['Postcode Lookup','IP Geolocation','Address Search','Council Info'],   col:grn,  icon:'&#127757;' },
      { cat:'Finance',     apis:['FX Rates','Crypto Prices','Historical Data','Currency Convert'],      col:yel,  icon:'&#128178;' },
      { cat:'Verification',apis:['Email SMTP','MX Check','Disposable Detect','Quality Score'],         col:red,  icon:'&#9989;'   },
      { cat:'Intelligence',apis:['DNS Records','WHOIS Lookup','SSL Details','Subdomain Recon'],        col:xlb,  icon:'&#128270;' },
      { cat:'Web',         apis:['Page Scraper','Link Extract','Metadata','Structured Data'],          col:'#F472B6', icon:'&#128196;' },
      { cat:'Tools',       apis:['Screenshot','PDF Render','QR Generate','QR Decode'],                col:'#34D399', icon:'&#128295;' },
    ].map(({cat,apis,col,icon}) => `
    <div style="background:${card};border:1px solid ${bd};border-radius:12px;padding:18px 16px;border-top:2px solid ${col};">
      <div style="font-size:22px;margin-bottom:7px;">${icon}</div>
      <div style="font-size:15px;font-weight:800;color:${t};margin-bottom:10px;">${cat}</div>
      ${apis.map(a=>`<div style="font-size:12px;color:${td};line-height:1.7;">&#8250; ${a}</div>`).join('')}
    </div>`).join('')}
  </div>
  ${bw()}
</div>
`) },

// ── 13  Timeline — From idea to live API ─────────────────────────────────────
{ id: '13', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(150deg,#070C18 0%,#0A1220 100%);display:flex;flex-direction:column;align-items:center;padding:68px 80px;">
  <div style="text-align:center;margin-bottom:48px;">
    <div style="font-size:13px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:12px;">Timeline</div>
    <h1 style="font-size:54px;font-weight:900;color:${t};letter-spacing:-0.025em;line-height:1.1;">From idea to live API<br/><span style="color:${xlb};">in under an hour</span></h1>
  </div>
  <div style="display:flex;flex-direction:column;gap:0;width:100%;max-width:820px;position:relative;">
    <div style="position:absolute;left:31px;top:40px;bottom:40px;width:2px;background:linear-gradient(to bottom,${blue},${grn});border-radius:1px;"></div>
    ${[
      { time:'T+0m',     title:'Decide to list',        desc:'You have data with specialist value. Someone will pay for it.',           col:lb  },
      { time:'T+5m',     title:'Fill the listing form', desc:'Name, description, endpoint URL, price per call, USDC wallet address.',  col:pur },
      { time:'T+10m',    title:'Listing is live',       desc:'Visible in marketplace. In the MCP manifest. AI agents can discover you.',col:xlb },
      { time:'T+?',      title:'First 402 payment',     desc:'An AI agent finds your API, pays USDC automatically. You earn.',         col:grn },
      { time:'Ongoing',  title:'Passive USDC income',   desc:'You sleep. Agents call. USDC accumulates directly in your wallet.',       col:yel },
    ].map(({time,title,desc,col}) => `
    <div style="display:flex;gap:28px;align-items:flex-start;padding:0 0 24px;">
      <div style="width:64px;height:64px;min-width:64px;border-radius:50%;background:${col};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:#fff;font-family:${M};text-align:center;line-height:1.2;padding:4px;z-index:1;">${time}</div>
      <div style="background:rgba(255,255,255,0.03);border:1px solid ${bd};border-radius:12px;padding:16px 20px;flex:1;">
        <div style="font-size:20px;font-weight:700;color:${t};margin-bottom:4px;">${title}</div>
        <div style="font-size:15px;color:${tm};">${desc}</div>
      </div>
    </div>`).join('')}
  </div>
  ${bw()}
</div>
`) },

// ── 14  Headline + bullets — Free to list ────────────────────────────────────
{ id: '14', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(155deg,#070B16 0%,#0C1422 50%,#070B16 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px;position:relative;overflow:hidden;">
  <div style="position:absolute;top:0;left:0;right:0;height:5px;background:linear-gradient(90deg,${blue} 0%,${grn} 50%,${pur} 100%);"></div>
  <div style="max-width:960px;width:100%;">
    <div style="font-size:14px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:18px;">Free tier</div>
    <h1 style="font-size:80px;font-weight:900;color:${t};letter-spacing:-0.03em;line-height:1.0;margin-bottom:12px;">Free to list.</h1>
    <h2 style="font-size:64px;font-weight:800;color:${grn};letter-spacing:-0.025em;margin-bottom:36px;">Keep 97%.</h2>
    <div style="width:80px;height:3px;background:${blue};border-radius:2px;margin-bottom:40px;"></div>
    <div style="display:flex;flex-direction:column;gap:14px;">
      ${[
        ['&#x2714;','No monthly listing fee. Ever.',                               grn],
        ['&#x2714;','No credit card to sign up.',                                  grn],
        ['&#x2714;','3% platform fee only when you earn.',                         grn],
        ['&#x2714;','USDC paid directly to your wallet.',                          grn],
        ['&#x2714;','MCP discovery included — agents find you automatically.',     grn],
        ['&#x2714;','Upgrade to Featured: gold badge + first placement ($49/mo).', xlb],
      ].map(([icon,text,col]) => `
      <div style="display:flex;align-items:center;gap:16px;">
        <span style="font-size:20px;color:${col};min-width:24px;">${icon}</span>
        <span style="font-size:21px;color:${tm};font-weight:500;">${text}</span>
      </div>`).join('')}
    </div>
  </div>
  ${bw()}
</div>
`) },

// ── 15  Dark atmospheric — The agent economy ─────────────────────────────────
{ id: '15', html: page(`
<div style="width:1200px;height:1200px;position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:#030608;">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 30% 40%,rgba(29,78,216,0.28) 0%,transparent 60%),radial-gradient(ellipse at 72% 68%,rgba(16,185,129,0.18) 0%,transparent 55%),radial-gradient(ellipse at 50% 10%,rgba(139,92,246,0.14) 0%,transparent 50%);"></div>
  <svg style="position:absolute;inset:0;" xmlns="http://www.w3.org/2000/svg" width="1200" height="1200">
    ${Array.from({length:80},(_,i)=>{const x=(i*137.5)%1200,y=(i*97.3)%1200,r=0.6+Math.abs(Math.sin(i))*1.4;return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="rgba(255,255,255,${(0.15+Math.abs(Math.cos(i))*0.45).toFixed(2)})"/>`;}).join('')}
  </svg>
  <div style="position:relative;z-index:1;padding:80px;">
    <div style="font-size:14px;color:rgba(96,165,250,0.88);letter-spacing:0.2em;text-transform:uppercase;font-weight:700;margin-bottom:24px;">2026 &amp; Beyond</div>
    <h1 style="font-size:74px;font-weight:900;color:#FFFFFF;letter-spacing:-0.03em;line-height:1.02;margin-bottom:24px;">The agent economy<br/>is already here.</h1>
    <p style="font-size:25px;color:rgba(255,255,255,0.68);max-width:780px;margin:0 auto 44px;line-height:1.55;">AI agents are making millions of API calls every day. They don't need logins. They don't need subscriptions. They just need to pay per request.</p>
    <div style="display:inline-flex;align-items:center;gap:12px;background:rgba(29,78,216,0.22);border:1px solid rgba(96,165,250,0.38);padding:16px 36px;border-radius:100px;">
      <span style="width:10px;height:10px;border-radius:50%;background:${grn};"></span>
      <span style="font-size:20px;font-weight:700;color:#FFFFFF;">PayAPI Market is where they buy.</span>
    </div>
  </div>
  ${bw('rgba(255,255,255,0.32)')}
</div>
`) },

// ── 16  Blueprint — How x402 works (technical) ───────────────────────────────
{ id: '16', html: page(`
<div style="width:1200px;height:1200px;background:#060A12;display:flex;flex-direction:column;padding:60px 72px;position:relative;overflow:hidden;">
  <svg style="position:absolute;inset:0;opacity:0.04;" xmlns="http://www.w3.org/2000/svg">
    ${Array.from({length:25},(_,i)=>`<line x1="${i*50}" y1="0" x2="${i*50}" y2="1200" stroke="${lb}" stroke-width="1"/><line x1="0" y1="${i*50}" x2="1200" y2="${i*50}" stroke="${lb}" stroke-width="1"/>`).join('')}
  </svg>
  <div style="font-size:13px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:10px;">Technical Overview</div>
  <h1 style="font-size:50px;font-weight:900;color:${t};letter-spacing:-0.025em;margin-bottom:40px;">How x402 works</h1>
  <div style="display:flex;align-items:center;gap:10px;margin-bottom:28px;flex-wrap:nowrap;">
    ${[
      { box:'AI Agent',   detail:'Claude / custom',     col:xlb },
      { box:'API Server', detail:'Returns HTTP 402',     col:red },
      { box:'Base Chain', detail:'USDC transfer',        col:pur },
      { box:'API Server', detail:'Verifies on-chain',    col:grn },
      { box:'AI Agent',   detail:'Gets the data',        col:xlb },
    ].map(({box,detail,col},i,arr) => `
    <div style="display:flex;align-items:center;flex:1;">
      <div style="flex:1;background:rgba(255,255,255,0.03);border:1px solid ${col};border-radius:10px;padding:16px 10px;text-align:center;">
        <div style="font-size:15px;font-weight:800;color:${t};margin-bottom:3px;">${box}</div>
        <div style="font-size:12px;color:${td};">${detail}</div>
      </div>
      ${i<arr.length-1?`<div style="font-size:18px;color:${td};padding:0 5px;flex-shrink:0;">&#8594;</div>`:''}
    </div>`).join('')}
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;flex:1;">
    ${[
      { title:'402 Payment Object', code:`{\n  "amount": "0.001",\n  "currency": "USDC",\n  "network": "base",\n  "to": "0xProvider"\n}`, col:red },
      { title:'Agent Retry Header', code:`X-Payment: {\n  "txHash": "0x...",\n  "signature": "...",\n  "payer": "0xAgent"\n}`,            col:xlb },
      { title:'Settlement Layer',   code:`Chain: Base (L2 Ethereum)\nFinality: under 1 second\nCurrency: USDC (ERC-20)\nGas: ~$0.0001`, col:pur },
      { title:'Provider Revenue',   code:`Total paid: $0.001\nPlatform fee: 3% ($0.00003)\nProvider keeps: 97%\nSettles: immediately`,   col:grn },
    ].map(({title,code,col}) => `
    <div style="background:rgba(255,255,255,0.025);border:1px solid ${bd};border-radius:12px;overflow:hidden;">
      <div style="background:rgba(255,255,255,0.04);padding:9px 16px;font-size:11px;font-weight:700;color:${col};border-bottom:1px solid ${bd};letter-spacing:0.05em;">${title}</div>
      <pre style="padding:14px 16px;font-family:${M};font-size:13px;color:${tm};line-height:1.65;white-space:pre-wrap;">${code}</pre>
    </div>`).join('')}
  </div>
  ${bw()}
</div>
`) },

// ── 17  Minimal pricing — Two tiers ──────────────────────────────────────────
{ id: '17', html: page(`
<div style="width:1200px;height:1200px;background:#080D1A;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:68px 80px;">
  <div style="text-align:center;margin-bottom:52px;">
    <div style="font-size:13px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:12px;">Pricing</div>
    <h1 style="font-size:58px;font-weight:900;color:${t};letter-spacing:-0.025em;line-height:1.1;">Simple pricing.<br/>No surprises.</h1>
  </div>
  <div style="display:flex;gap:24px;width:100%;max-width:1000px;">
    <div style="flex:1;background:${card};border:1px solid ${bd};border-radius:20px;padding:40px 38px;">
      <div style="font-size:15px;font-weight:700;color:${td};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:18px;">Free</div>
      <div style="font-size:68px;font-weight:900;color:${t};letter-spacing:-0.04em;line-height:1;margin-bottom:6px;">$0</div>
      <div style="font-size:15px;color:${td};margin-bottom:28px;">per month, always</div>
      <div style="height:1px;background:${bd};margin-bottom:24px;"></div>
      ${['Unlimited API listings','USDC payments to your wallet','3% platform fee on earnings','MCP discovery included','No credit card required'].map(f=>`<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;"><span style="color:${grn};font-size:16px;">&#x2714;</span><span style="font-size:17px;color:${tm};">${f}</span></div>`).join('')}
    </div>
    <div style="flex:1;background:linear-gradient(145deg,#0D1B3E 0%,#0F2050 100%);border:2px solid ${blue};border-radius:20px;padding:40px 38px;position:relative;overflow:hidden;">
      <div style="position:absolute;top:-24px;right:-24px;width:100px;height:100px;border-radius:50%;background:radial-gradient(circle,rgba(29,78,216,0.38) 0%,transparent 70%);"></div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
        <div style="font-size:15px;font-weight:700;color:${xlb};text-transform:uppercase;letter-spacing:0.1em;">Featured</div>
        <span style="background:${yel};color:#000;font-size:11px;font-weight:800;padding:3px 10px;border-radius:100px;letter-spacing:0.06em;">GOLD BADGE</span>
      </div>
      <div style="font-size:68px;font-weight:900;color:${t};letter-spacing:-0.04em;line-height:1;margin-bottom:6px;">$49</div>
      <div style="font-size:15px;color:${td};margin-bottom:28px;">per month</div>
      <div style="height:1px;background:rgba(255,255,255,0.08);margin-bottom:24px;"></div>
      ${['Everything in Free','2.5% fee (save 0.5% vs Free)','&#x1F947; Gold verified badge','First placement in search results','Priority in MCP manifest'].map(f=>`<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;"><span style="color:${yel};font-size:16px;">&#x2714;</span><span style="font-size:17px;color:${tm};">${f}</span></div>`).join('')}
    </div>
  </div>
  <p style="margin-top:32px;font-size:17px;color:${td};text-align:center;">Free for buyers — AI agents just pay per request in USDC.</p>
  ${bw()}
</div>
`) },

// ── 18  Neon glow — &lt;1s settlement on Base ─────────────────────────────────
{ id: '18', html: page(`
<div style="width:1200px;height:1200px;background:#02050A;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;overflow:hidden;padding:80px;">
  <div style="position:absolute;width:720px;height:720px;border-radius:50%;border:1px solid rgba(16,185,129,0.12);top:50%;left:50%;transform:translate(-50%,-50%);"></div>
  <div style="position:absolute;width:520px;height:520px;border-radius:50%;border:1px solid rgba(16,185,129,0.18);top:50%;left:50%;transform:translate(-50%,-50%);"></div>
  <div style="position:absolute;width:320px;height:320px;border-radius:50%;border:1px solid rgba(16,185,129,0.28);top:50%;left:50%;transform:translate(-50%,-50%);"></div>
  <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(16,185,129,0.22) 0%,transparent 70%);"></div>
  <div style="position:relative;z-index:1;">
    <div style="font-size:14px;color:rgba(16,185,129,0.88);letter-spacing:0.2em;text-transform:uppercase;font-weight:700;margin-bottom:24px;">Base Network</div>
    <div style="font-size:192px;font-weight:900;letter-spacing:-0.07em;line-height:0.88;color:transparent;background:linear-gradient(135deg,${grn} 0%,#34D399 60%,#6EE7B7 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:14px;">&lt;1s</div>
    <h1 style="font-size:50px;font-weight:900;color:#FFFFFF;letter-spacing:-0.025em;line-height:1.2;margin-bottom:24px;">USDC settlement<br/>on Base</h1>
    <p style="font-size:21px;color:rgba(255,255,255,0.62);max-width:680px;margin:0 auto 44px;line-height:1.55;">Payments clear before the response returns. No waiting for invoices. No 30-day payment terms. USDC is in your wallet before the JSON arrives.</p>
    <div style="display:flex;justify-content:center;gap:18px;">
      ${[['Chain','Base L2'],['Currency','USDC'],['Gas cost','~$0.0001'],['Finality','Final']].map(([l,v])=>`
      <div style="background:rgba(16,185,129,0.09);border:1px solid rgba(16,185,129,0.28);padding:12px 20px;border-radius:10px;">
        <div style="font-size:10px;color:rgba(16,185,129,0.65);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:3px;">${l}</div>
        <div style="font-size:16px;font-weight:700;color:${grn};">${v}</div>
      </div>`).join('')}
    </div>
  </div>
  ${bw('rgba(16,185,129,0.45)')}
</div>
`) },

// ── 19  Magazine cover — Launch announcement ──────────────────────────────────
{ id: '19', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(160deg,#040810 0%,#0A1428 60%,#040810 100%);display:flex;flex-direction:column;position:relative;overflow:hidden;">
  <div style="background:${blue};padding:14px 60px;display:flex;align-items:center;justify-content:space-between;">
    <span style="font-size:14px;font-weight:800;color:#fff;letter-spacing:0.08em;text-transform:uppercase;">PayAPI Market</span>
    <span style="font-size:13px;color:rgba(255,255,255,0.72);letter-spacing:0.06em;">JUNE 2026 EDITION</span>
  </div>
  <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:56px 80px;text-align:center;position:relative;">
    <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(29,78,216,0.16) 0%,transparent 70%);"></div>
    <div style="display:inline-flex;align-items:center;gap:10px;margin-bottom:22px;position:relative;">
      <span style="width:40px;height:1px;background:${xlb};"></span>
      <span style="font-size:14px;color:${xlb};font-weight:700;letter-spacing:0.15em;text-transform:uppercase;">Now Live</span>
      <span style="width:40px;height:1px;background:${xlb};"></span>
    </div>
    <h1 style="font-size:86px;font-weight:900;color:${t};letter-spacing:-0.04em;line-height:0.93;margin-bottom:22px;position:relative;">The UK's<br/><span style="color:${xlb};">x402</span><br/>Marketplace</h1>
    <p style="font-size:24px;color:${tm};max-width:740px;margin:0 auto 40px;line-height:1.5;position:relative;">22+ live APIs. 160+ endpoints. Pay-per-call in USDC. For AI agents, by developers.</p>
    <div style="display:flex;gap:40px;position:relative;">
      ${[['22+','Live APIs'],['£0','To list'],['97%','Provider share'],['&lt;1s','Settlement']].map(([n,l])=>`
      <div style="text-align:center;">
        <div style="font-size:38px;font-weight:900;color:${t};letter-spacing:-0.03em;">${n}</div>
        <div style="font-size:12px;color:${td};text-transform:uppercase;letter-spacing:0.1em;margin-top:4px;">${l}</div>
      </div>`).join('')}
    </div>
  </div>
  <div style="background:rgba(255,255,255,0.03);border-top:1px solid ${bd};padding:14px 60px;display:flex;align-items:center;justify-content:space-between;">
    <span style="font-size:13px;color:${td};">payapi.market</span>
    <span style="font-size:13px;color:${td};">List free · Keep 97% · USDC on Base</span>
  </div>
</div>
`) },

// ── 20  Data viz — Revenue potential bar chart ───────────────────────────────
{ id: '20', html: page(`
<div style="width:1200px;height:1200px;background:#080D1A;display:flex;flex-direction:column;padding:68px 80px;">
  <div style="margin-bottom:40px;">
    <div style="font-size:13px;color:${xlb};letter-spacing:0.18em;text-transform:uppercase;font-weight:700;margin-bottom:10px;">Revenue Calculator</div>
    <h1 style="font-size:50px;font-weight:900;color:${t};letter-spacing:-0.025em;">Your API revenue potential</h1>
    <p style="font-size:17px;color:${tm};margin-top:10px;">At $0.002/request · 97% provider share · Monthly projection</p>
  </div>
  <div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;">
    <div style="display:flex;align-items:flex-end;gap:20px;height:480px;padding-bottom:44px;border-bottom:1px solid ${bd};">
      ${[
        { label:'1K/day',   monthly:'~$58',    pct:12,  col:lb  },
        { label:'5K/day',   monthly:'~$291',   pct:25,  col:pur },
        { label:'10K/day',  monthly:'~$583',   pct:40,  col:xlb },
        { label:'25K/day',  monthly:'~$1,457', pct:58,  col:grn },
        { label:'50K/day',  monthly:'~$2,913', pct:75,  col:yel },
        { label:'100K/day', monthly:'~$5,826', pct:90,  col:'#F472B6' },
      ].map(({label,monthly,pct,col}) => `
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;">
        <div style="font-size:15px;font-weight:700;color:${col};text-align:center;">${monthly}</div>
        <div style="width:100%;height:${Math.round(pct*4.3)}px;background:${col};border-radius:8px 8px 0 0;opacity:0.85;position:relative;overflow:hidden;">
          <div style="position:absolute;inset:0;background:linear-gradient(to bottom,rgba(255,255,255,0.12),transparent);border-radius:8px 8px 0 0;"></div>
        </div>
        <div style="font-size:12px;color:${td};text-align:center;">${label}</div>
      </div>`).join('')}
    </div>
    <div style="padding-top:14px;font-size:13px;color:${td};text-align:center;">Daily requests &#8594; Monthly USDC revenue</div>
  </div>
  <p style="margin-top:22px;font-size:15px;color:${td};text-align:center;">Try your own numbers at payapi.market/calculator</p>
  ${bw()}
</div>
`) },

// ── 21  Checklist — Featured tier ────────────────────────────────────────────
{ id: '21', html: page(`
<div style="width:1200px;height:1200px;background:linear-gradient(150deg,#050B1A 0%,#0A1530 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:68px 80px;position:relative;overflow:hidden;">
  <div style="position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,${yel},#FCD34D,${yel});"></div>
  <div style="position:absolute;top:-100px;right:-100px;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(245,158,11,0.1) 0%,transparent 70%);"></div>
  <div style="max-width:920px;width:100%;">
    <div style="display:inline-flex;align-items:center;gap:10px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.38);padding:10px 22px;border-radius:100px;margin-bottom:24px;">
      <span style="font-size:18px;">&#x1F947;</span>
      <span style="font-size:15px;font-weight:700;color:${yel};letter-spacing:0.05em;text-transform:uppercase;">Featured Tier</span>
    </div>
    <h1 style="font-size:56px;font-weight:900;color:${t};letter-spacing:-0.025em;line-height:1.1;margin-bottom:10px;">Everything you get<br/>for $49/month</h1>
    <p style="font-size:19px;color:${tm};margin-bottom:40px;">When your API is earning, Featured pays for itself fast.</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
      ${[
        ['Gold verified badge on your listing',              yel],
        ['Always-first placement in search results',         yel],
        ['2.5% fee — save 0.5% vs the Free tier',           grn],
        ['Priority position in MCP manifest',               xlb],
        ['Higher USDC kept on every payment',               grn],
        ['Signals trust and authority to AI agents',        pur],
        ['Featured prominently in marketplace header',      yel],
        ['All features from the Free tier included',        td ],
      ].map(([text,col]) => `
      <div style="display:flex;align-items:flex-start;gap:12px;background:rgba(255,255,255,0.03);border:1px solid ${bd};border-radius:10px;padding:16px 18px;">
        <span style="font-size:16px;color:${col};min-width:20px;margin-top:2px;">&#x2714;</span>
        <span style="font-size:16px;color:${tm};line-height:1.4;">${text}</span>
      </div>`).join('')}
    </div>
    <div style="margin-top:28px;background:rgba(245,158,11,0.07);border:1px solid rgba(245,158,11,0.22);border-radius:12px;padding:18px 26px;text-align:center;">
      <span style="font-size:16px;color:${tm};">Break-even: just </span>
      <span style="font-size:20px;font-weight:800;color:${yel};">2,040 requests/month</span>
      <span style="font-size:16px;color:${tm};"> at $0.002 covers the Featured fee.</span>
    </div>
  </div>
  ${bw()}
</div>
`) },

// ── 22  CTA announcement — Join the marketplace ───────────────────────────────
{ id: '22', html: page(`
<div style="width:1200px;height:1200px;background:#050810;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:80px;position:relative;overflow:hidden;">
  <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 25% 35%,rgba(29,78,216,0.26) 0%,transparent 55%),radial-gradient(ellipse at 75% 65%,rgba(16,185,129,0.18) 0%,transparent 55%),radial-gradient(ellipse at 50% 88%,rgba(139,92,246,0.13) 0%,transparent 50%);"></div>
  <div style="position:absolute;inset:32px;border:1px solid rgba(255,255,255,0.035);border-radius:24px;pointer-events:none;"></div>
  <div style="position:relative;z-index:1;max-width:900px;">
    <div style="display:inline-flex;align-items:center;gap:10px;background:rgba(16,185,129,0.11);border:1px solid rgba(16,185,129,0.32);padding:10px 24px;border-radius:100px;margin-bottom:36px;">
      <span style="width:9px;height:9px;border-radius:50%;background:${grn};box-shadow:0 0 8px rgba(16,185,129,0.7);"></span>
      <span style="font-size:14px;font-weight:700;color:${grn};letter-spacing:0.1em;text-transform:uppercase;">Live Now — June 2026</span>
    </div>
    <h1 style="font-size:78px;font-weight:900;color:${t};letter-spacing:-0.035em;line-height:0.98;margin-bottom:26px;">Your data deserves<br/>to <span style="color:${xlb};">earn.</span></h1>
    <p style="font-size:23px;color:${tm};max-width:700px;margin:0 auto 48px;line-height:1.55;">List your API free. 5 minutes. Keep 97% of every USDC payment from AI agents worldwide.</p>
    <div style="display:inline-flex;align-items:center;gap:12px;background:${blue};padding:20px 48px;border-radius:14px;box-shadow:0 8px 32px rgba(29,78,216,0.38),0 0 0 1px rgba(255,255,255,0.05);margin-bottom:52px;">
      <span style="font-size:22px;font-weight:800;color:#FFFFFF;">List your API — it's free</span>
      <span style="font-size:22px;color:rgba(255,255,255,0.68);">&#8594;</span>
    </div>
    <div style="display:flex;justify-content:center;gap:36px;">
      ${[['&#x2714;','No credit card'],['&#x2714;','5-minute setup'],['&#x2714;','97% revenue share'],['&#x2714;','USDC on Base']].map(([icon,text])=>`
      <div style="display:flex;align-items:center;gap:8px;">
        <span style="color:${grn};font-size:16px;">${icon}</span>
        <span style="font-size:16px;color:${tm};font-weight:600;">${text}</span>
      </div>`).join('')}
    </div>
  </div>
  <div style="position:absolute;bottom:44px;left:50%;transform:translateX(-50%);font-size:20px;font-weight:700;color:${td};letter-spacing:0.04em;">payapi.market</div>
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
console.log(`\n✅  ${posts.length} infographics written to ${OUT}`);
