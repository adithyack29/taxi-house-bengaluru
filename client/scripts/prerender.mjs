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

// ---------------------------------------------------------------- preloads
// Each page family's code is lazy-loaded by the router, so the browser only finds it after the main
// script runs. Listing it in the HTML lets it download in parallel with the main script.
const manifestPath = path.join(dist, '.vite', 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const closure = (keys) => {
  const seen = new Set();
  const stack = [...keys];
  while (stack.length) {
    const k = stack.pop();
    if (seen.has(k) || !manifest[k]) continue;
    seen.add(k);
    stack.push(...(manifest[k].imports || []));
  }
  return seen;
};
const entryKeys = closure(Object.keys(manifest).filter((k) => manifest[k].isEntry));
import { EXTRA_AIRPORT_AREA_SLUGS } from '../src/data/seo/extra-airport-areas.js';
const EXTRA_AIRPORT_SET = new Set(EXTRA_AIRPORT_AREA_SLUGS);
const FAMILY_MODULES = [
  [/^\/taxi-service-in-/, ['src/pages/AreaRoute.jsx']],
  [/^\/(airport-taxi-from|tempo-traveller-bangalore-to)-[a-z0-9-]+$/, ['src/pages/ExtraRoute.jsx']],
  [/^\/guides(\/[a-z0-9-]+)?$/, ['src/pages/LandingRoute.jsx', 'src/pages/GuidePage.jsx']],
  [/^\/(routes-directory|bus-rental-bangalore-to-|innova-crysta-bangalore-to-|bangalore-airport-to-|taxi-at-|taxi-to-)/, ['src/pages/ProgrammaticSeoPage.jsx']],
  [/^\/(?!bangalore-)[a-z0-9-]+-to-[a-z0-9-]+-cab$/, ['src/pages/ProgrammaticSeoPage.jsx']],
  [/^\/(bus-rental|21-seater-mini-bus-rental|40-seater-bus-rental|50-seater-bus-rental|wedding-bus-rental|corporate-bus-rental|school-college-trip-bus-rental|kia-carens-rental|innova-rental|swift-dzire-rental|toyota-etios-rental|maruti-ertiga-rental|outstation-suv-rental|family-tour-cab-packages|pilgrimage-cab-packages|weekend-cab-packages|employee-transport-cab-service|railway-station-taxi|tech-park-taxi|hospital-taxi)-bangalore$/, ['src/pages/ProgrammaticSeoPage.jsx']],
  [/^\/(bangalore-to-(karnataka|tamil-nadu|kerala|andhra-pradesh)-cabs|(hill-station|temple-tour|beach-trip|wildlife-safari|heritage-tour|one-day-trip)-cabs-from-bangalore|waterfall-trips-from-bangalore)$/, ['src/pages/ProgrammaticSeoPage.jsx']],
  [/^\/(bangalore-to-(mysore-ooty-coorg-tour|dharmasthala-kukke-subramanya|udupi-murudeshwar-gokarna|belur-halebidu-shravanabelagola|tirupati-srikalahasti-kanipakam|kodaikanal-munnar-tour|hampi-badami-aihole-pattadakal|chikmagalur-kemmangundi-tour)-cab|(ksr-bengaluru-majestic-railway-station|yeshwanthpur-railway-station|smvt-baiyappanahalli-railway-station|kr-puram-railway-station|bengaluru-cantonment-railway-station|kengeri-railway-station|whitefield-railway-station|majestic-bus-stand-kempegowda|shantinagar-bus-stand|madiwala-bus-stand)-taxi)$/, ['src/pages/ProgrammaticSeoPage.jsx']],
  [/^\/(bangalore-to-[a-z0-9-]+-cab|[a-z0-9-]+-bangalore)$/, ['src/pages/LandingRoute.jsx']],
  [/^\/tariff$/, ['src/pages/Tariff.jsx']],
  [/^\/airport$/, ['src/pages/Airport.jsx']],
  [/^\/contact$/, ['src/pages/Contact.jsx']],
  [/^\/about$/, ['src/pages/About.jsx']],
  [/^\/services$/, ['src/pages/Services.jsx']],
  [/^\/areas$/, ['src/pages/Areas.jsx']],
  [/^\/terms-and-conditions$/, ['src/pages/TermsAndConditions.jsx']],
  [/^\/refund-policy$/, ['src/pages/RefundPolicy.jsx']],
];
function familyPreloads(p) {
  if (p.startsWith('/airport-taxi-from-') && EXTRA_AIRPORT_SET.has(p.slice(19))) {
    const files = [...closure(['src/pages/ProgrammaticSeoPage.jsx'])].filter((k) => !entryKeys.has(k)).map((k) => manifest[k].file);
    return files.map((f) => `    <link rel="modulepreload" crossorigin href="/${f}">\n`).join('');
  }
  const hit = FAMILY_MODULES.find(([re]) => re.test(p));
  if (!hit) return '';
  const files = [...closure(hit[1])].filter((k) => !entryKeys.has(k)).map((k) => manifest[k].file);
  return files.map((f) => `    <link rel="modulepreload" crossorigin href="/${f}">\n`).join('');
}
// The two fonts used above the fold (body text and headings), so text settles in its final font sooner.
const fontFiles = fs.readdirSync(path.join(dist, 'assets'))
  .filter((f) => /^(instrument-sans-400-700|archivo-800)-[\w-]+\.woff2$/.test(f));
const fontPreloads = fontFiles
  .map((f) => `    <link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin>\n`).join('');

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
const withFonts = (html) => html.replace('</head>', `${fontPreloads}  </head>`);
fs.writeFileSync(path.join(dist, 'app.html'), withFonts(template));
for (const page of list) {
  const body = await render(page.path);
  let html = setHead(template, page).replace('<div id="root"></div>', `<div id="root">${body}</div>`)
    .replace('</head>', `${fontPreloads}${familyPreloads(page.path)}  </head>`);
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

// The manifest was only needed here; it should not be deployed.
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true });

console.log(`prerender: wrote ${count} pages + sitemap (${new Set([...STATIC, ...indexable]).size} URLs)`);
