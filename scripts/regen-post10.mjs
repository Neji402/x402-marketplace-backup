#!/usr/bin/env node
import { chromium } from 'playwright';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, '..', 'linkedin-june-2026');

const bg  = '#080D1A';
const t   = '#F0F4FF';
const td  = '#6B7280';
const bd  = '#1F2937';
const xlb = '#60A5FA';
const F   = `system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif`;

function page(inner) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>
*{box-sizing:border-box;margin:0;padding:0;}
body{width:1200px;height:1200px;overflow:hidden;background:${bg};font-family:${F};color:${t};}
</style></head><body><div style="position:relative;width:1200px;height:1200px;overflow:hidden;">${inner}</div></body></html>`;
}

const html = page(`
<div style="width:1200px;height:1200px;background:linear-gradient(135deg,#060B16 0%,#0A1220 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px;text-align:center;position:relative;overflow:hidden;">
  <div style="position:absolute;top:50px;left:50px;font-size:200px;font-weight:900;color:rgba(96,165,250,0.06);line-height:1;font-family:Georgia,serif;user-select:none;">"</div>
  <div style="position:absolute;bottom:60px;right:50px;font-size:200px;font-weight:900;color:rgba(96,165,250,0.06);line-height:1;font-family:Georgia,serif;user-select:none;">"</div>
  <div style="max-width:860px;position:relative;">
    <blockquote style="font-size:36px;font-weight:700;color:${t};line-height:1.45;letter-spacing:-0.015em;margin-bottom:48px;font-style:italic;">"I built 11 APIs covering UK property data, companies, and geocoding. Once live on PayAPI Market, AI agents started calling them automatically. First USDC payment landed within hours of going live."</blockquote>
    <div style="font-size:15px;color:${td};text-align:center;">Founder, PayAPI Market</div>
  </div>
  <div style="position:absolute;bottom:44px;right:60px;font-size:19px;font-weight:700;color:${td};letter-spacing:0.04em;font-family:${F};">payapi.market</div>
</div>
`);

const browser = await chromium.launch();
const pg = await browser.newPage();
await pg.setViewportSize({ width: 1200, height: 1200 });
await pg.setContent(html, { waitUntil: 'load' });
await pg.screenshot({ path: `${OUT}/post-10.png` });
await browser.close();
console.log('✓  post-10.png regenerated');
