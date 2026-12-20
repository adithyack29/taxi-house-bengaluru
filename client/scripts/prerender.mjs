/**
 * Build step: writes a static HTML file for every SEO page (areas index + one per service area),
 * with that page's own <title>, meta description, canonical and Open Graph tags, plus a sitemap.
 * Run after `vite build` and the SSR build (see package.json "build").
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');
const SITE = 'https://www.taxihousebengaluru.com';

const { render, pages } = await import(pathToFileURL(ssrEntry).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
// Home is written back into index.html below, so the template must be the fresh vite output.
if (!template.includes('<div id="root"></div>')) throw new Error('prerender: dist/index.html is already prerendered; run vite build first');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setHead(html, { title, description, path: p }) {
  const url = `${SITE}${p}`;
  const swaps = [
    [/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`],
    [/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`],
    [/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`],
    [/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${esc(title)}$2`],
    [/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`],
    [/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`],
    [/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${esc(title)}$2`],
    [/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`],
  ];
  for (const [re, rep] of swaps) {
    if (!re.test(html)) throw new Error(`prerender: index.html is missing ${re}`);
    html = html.replace(re, rep);
  }
  return html;
}

const list = pages();
let count = 0;
// "/" is prerendered into index.html, so keep the empty shell for every client-only route
// (/book, /booking-confirmed, /admin …): vercel.json rewrites unknown paths to /app.
fs.writeFileSync(path.join(dist, 'app.html'), template);
for (const page of list) {
  const body = await render(page.path);
  let html = setHead(template, page).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  // noindex pages (/404) get a robots tag and no canonical.
  if (page.noindex) {
    html = html.replace('</title>', '</title>\n    <meta name="robots" content="noindex" />')
      .replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, '');
  }
  // /taxi-service-in-x is served from taxi-service-in-x.html (vercel.json cleanUrls; vite preview does the same).
  // /404 → dist/404.html, which Vercel serves (with status 404) for any path that has no file.
  const file = path.join(dist, page.path === '/' ? 'index.html' : `${page.path.replace(/^\//, '')}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  count += 1;
}

// Sitemap: public pages + every prerendered page except noindex ones (/404).
// /explore is noindex (a poster gallery), so it stays out of the sitemap.
// No <lastmod>: it was the build date on every URL, which tells Google nothing, so Google learns to ignore it.
const STATIC = ['/', '/airport', '/tariff', '/contact', '/services', '/about', '/terms-and-conditions', '/refund-policy'];
const indexable = list.filter((p) => !p.noindex).map((p) => p.path);
const urls = [...new Set([...STATIC, ...indexable])]
  .map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n');
fs.writeFileSync(path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

console.log(`prerender: wrote ${count} pages + sitemap (${new Set([...STATIC, ...indexable]).size} URLs)`);
