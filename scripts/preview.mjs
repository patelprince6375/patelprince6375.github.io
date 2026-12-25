// Serves dist/ the way GitHub Pages does: under the base path, with 404.html for unknown URLs.
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/data/site.ts';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
const port = Number(process.env.PORT ?? 4173);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

async function resolveFile(pathname) {
  if (!pathname.startsWith(site.basePath)) return null;
  const file = path.join(dist, pathname.slice(site.basePath.length));
  if (file !== dist && !file.startsWith(dist + path.sep)) return null;
  const info = await stat(file).catch(() => null);
  if (info?.isDirectory()) {
    if (!pathname.endsWith('/')) return { redirect: `${pathname}/` };
    const index = path.join(file, 'index.html');
    return (await stat(index).catch(() => null)) ? { file: index } : null;
  }
  return info ? { file } : null;
}

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost');
    const found = await resolveFile(decodeURIComponent(pathname));
    if (found?.redirect) {
      response.writeHead(301, { Location: found.redirect }).end();
      return;
    }
    const file = found?.file ?? path.join(dist, '404.html');
    const type = types[path.extname(file)] ?? 'application/octet-stream';
    response.writeHead(found ? 200 : 404, { 'Content-Type': type }).end(await readFile(file));
  } catch {
    response.writeHead(400).end('Bad request');
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`http://localhost:${port}${site.basePath}`);
});
