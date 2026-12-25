// Turns React Router's output into a folder GitHub Pages can serve directly:
// flattens the base path, adds 404.html, sitemap.xml and robots.txt, and gives every
// page a Content Security Policy that lists the hashes of its own inline scripts.
import { createHash } from 'node:crypto';
import { cp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/data/site.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const client = path.join(root, 'build/client');
const dist = path.join(root, 'dist');
const baseFolder = site.basePath.replaceAll('/', '');

await rm(dist, { recursive: true, force: true });
await cp(client, dist, {
  recursive: true,
  filter: (source) => !baseFolder || source !== path.join(client, baseFolder),
});
if (baseFolder) await cp(path.join(client, baseFolder), dist, { recursive: true });

await cp(path.join(dist, '404/index.html'), path.join(dist, '404.html'));
await rm(path.join(dist, '404'), { recursive: true });
await rm(path.join(dist, '__spa-fallback.html'), { force: true });

await rm(path.join(dist, 'documents/.gitkeep'), { force: true });

const files = await readdir(dist, { recursive: true });
const pages = files.filter((file) => file.endsWith('.html'));

for (const page of pages) {
  const file = path.join(dist, page);
  const html = await readFile(file, 'utf8');
  const hashes = [
    ...html.matchAll(/<script(?![^>]*\ssrc=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g),
  ].map(([, code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`);
  const policy = [
    "default-src 'none'",
    `script-src 'self' ${[...new Set(hashes)].join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://api.github.com",
    "manifest-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
  const charset = /<meta charSet="utf-8"\/>/i;
  if (!charset.test(html)) throw new Error(`No charset tag found in ${page}`);
  await writeFile(
    file,
    html.replace(
      charset,
      (tag) => `${tag}<meta http-equiv="Content-Security-Policy" content="${policy}"/>`,
    ),
  );
}

const siteUrl = `${site.origin}${site.basePath}`;
const urls = pages
  .filter((page) => page.endsWith('index.html'))
  .map(
    (page) =>
      siteUrl +
      page
        .split(path.sep)
        .join('/')
        .replace(/index\.html$/, ''),
  )
  .sort();
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`,
);
await writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
);
await writeFile(path.join(dist, '.nojekyll'), '');

console.log(`dist/ ready: ${pages.length} pages, ${urls.length} sitemap entries`);
