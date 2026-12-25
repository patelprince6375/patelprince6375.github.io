// Renders public/images/og.png from the profile data. Run it again if the name or title changes.
import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const local = (file) => fileURLToPath(new URL(`../${file}`, import.meta.url));
const profileSource = await readFile(local('src/data/profile.ts'), 'utf8');
const field = (name) => {
  const match = profileSource.match(new RegExp(`\\b${name}: '([^']+)'`));
  if (!match) throw new Error(`Missing profile field: ${name}`);
  return match[1];
};
const font = await readFile(
  local(
    'node_modules/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2',
  ),
  'base64',
);

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<!doctype html><style>
@font-face { font-family: Plex; src: url(data:font/woff2;base64,${font}); font-weight: 100 700; }
body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 72px 80px; display: flex;
  flex-direction: column; justify-content: space-between; font-family: Plex; color: #e5ebf2;
  background: linear-gradient(#15202c 1px, transparent 1px) 0 0 / 30px 30px,
    linear-gradient(90deg, #15202c 1px, transparent 1px) 0 0 / 30px 30px, #0b1118; }
h1 { font-size: 92px; line-height: 1; letter-spacing: -.02em; margin: 0 0 24px; font-weight: 600; }
p { font-size: 38px; margin: 0; } .accent { width: 120px; height: 8px; background: #5cc8ba; }
.meta { color: #9dabbc; font-size: 28px; }
</style><div class="accent"></div><div><h1>${field('name')}</h1><p>${field('title')}</p></div>
<p class="meta">SaaS, Backend Architecture, DevOps, AI Integration</p>`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: local('public/images/og.png') });
await browser.close();
