// Checks every link, asset and #anchor in dist/. Add --external to also request outside URLs.
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/data/site.ts';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
const pages = (await readdir(dist, { recursive: true })).filter((file) => file.endsWith('.html'));
const html = new Map(
  await Promise.all(
    pages.map(async (page) => [page, await readFile(path.join(dist, page), 'utf8')]),
  ),
);
const problems = [];
const external = new Set();
let checked = 0;

for (const [page, source] of html) {
  const pageUrl = new URL(page.replace(/index\.html$/, ''), site.origin + site.basePath);
  for (const [, raw] of source.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(raw.replaceAll('&amp;', '&'), pageUrl);
    checked += 1;
    if (url.protocol === 'mailto:') continue;
    if (url.origin !== site.origin) {
      external.add(url.href);
      continue;
    }
    if (!url.pathname.startsWith(site.basePath)) {
      problems.push(`${page}: ${raw} is outside the base path`);
      continue;
    }
    const relative = decodeURIComponent(url.pathname.slice(site.basePath.length));
    const file = relative === '' || relative.endsWith('/') ? `${relative}index.html` : relative;
    if (!existsSync(path.join(dist, file))) problems.push(`${page}: ${raw} does not exist`);
    else if (url.hash && !html.get(file)?.includes(`id="${url.hash.slice(1)}"`)) {
      problems.push(`${page}: ${raw} has no matching element`);
    }
  }
}

if (process.argv.includes('--external')) {
  await Promise.all(
    [...external].map(async (url) => {
      const status = await fetch(url, { signal: AbortSignal.timeout(15000) }).then(
        (response) => response.status,
        (error) => error.message,
      );
      console.log(`${status} ${url}`);
      if (status === 404 || status === 410) problems.push(`${url} returned ${status}`);
    }),
  );
}

console.log(`Checked ${checked} links on ${pages.length} pages, ${external.size} external URLs`);
if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
