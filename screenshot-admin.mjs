import { chromium } from 'playwright';

const BASE_URL = 'https://www.payapi.market';
const DIR = './screenshots';

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  await page.goto(`${BASE_URL}/admin`);
  await page.waitForLoadState('networkidle');
  await page.fill('input[type="password"]', 'payapi2026');
  await page.click('button[type="submit"]');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);

  // All Listings tab — full page scroll
  const allTab = page.locator('button').filter({ hasText: /All Listings/ }).first();
  await allTab.click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${DIR}/all-listings-full.png`, fullPage: true });
  console.log('Full all-listings captured');

  // Also dump all listing names + URLs from the DOM
  const listings = await page.evaluate(() => {
    const cards = document.querySelectorAll('div[style*="border-radius: 10px"]');
    return Array.from(cards).map(card => {
      const name = card.querySelector('div[style*="font-weight: 600"]')?.innerText || '';
      const links = Array.from(card.querySelectorAll('a')).map(a => a.href);
      const byLine = card.querySelector('div[style*="font-size: 12px"]')?.innerText || '';
      return { name, byLine, links };
    });
  });
  console.log('\nLISTINGS FOUND:');
  listings.forEach((l, i) => console.log(`${i+1}. ${l.name}\n   ${l.byLine}\n   ${l.links.join(' | ')}`));

  await browser.close();
}

main().catch(console.error);
