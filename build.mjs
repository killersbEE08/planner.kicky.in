// Builds the website into public/ for Cloudflare Pages.
//   node build.mjs
// Each file in src/pages/ starts with a meta comment, for example:
//   <!--meta {"title": "Privacy policy", "description": "...", "path": "/privacy", "nav": "privacy"} -->
// The page body is wrapped in the shared header and footer below, the icons in src/icons/ are
// inlined as one SVG sprite, and src/assets/ plus src/static/ (_headers, _redirects) are copied over.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, 'public');
const SITE = 'https://planner.kicky.in';
const APP = 'https://app.kicky.in';
const VERSION = Date.now().toString(36);

// Icons: "Arrow-Right--Streamline-Lucide.svg" becomes <symbol id="i-arrow-right">.
const sprite = readdirSync(join(SRC, 'icons')).filter((f) => f.endsWith('.svg')).map((f) => {
  const id = 'i-' + f.split('--')[0].toLowerCase();
  const svg = readFileSync(join(SRC, 'icons', f), 'utf8');
  const shapes = svg.replace(/[\s\S]*?<\/desc>/, '').replace(/<\/svg>\s*$/, '').replace(/\s*stroke-width="[^"]*"/g, '').trim();
  return `<symbol id="${id}" viewBox="0 0 24 24">${shapes}</symbol>`;
}).join('');

const navLinks = [
  ['/#features', 'Features', 'features'],
  ['/#day', 'A day in Grove', 'day'],
  ['/#privacy', 'Privacy', 'privacy'],
  ['/#faq', 'FAQ', 'faq'],
];

const icon = (name, cls = '') => `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

const header = (nav) => `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="wrap">
    <div class="nav-pill">
      <a class="brand" href="/" aria-label="Grove Planner home"><img src="/assets/img/app-icon.svg" width="34" height="34" alt=""><span>Grove Planner</span></a>
      <nav class="nav-links" id="nav-links" aria-label="Main">
        ${navLinks.map(([href, label, key]) => `<a href="${href}"${nav === key ? ' aria-current="page"' : ''}>${label}</a>`).join('\n        ')}
        <a class="btn btn--primary mobile-cta" href="${APP}">Open the planner</a>
      </nav>
      <a class="btn btn--primary btn--sm nav-cta" href="${APP}">Open the planner</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links" data-nav-toggle>
        <span class="visually-hidden">Menu</span>${icon('menu', 'when-closed')}${icon('x', 'when-open')}
      </button>
    </div>
  </div>
</header>`;

const footer = () => `
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-brand">
        <a class="brand brand--light" href="/" aria-label="Grove Planner home"><img src="/assets/img/app-icon.svg" width="40" height="40" alt=""><span>Grove Planner</span></a>
        <p>The planner that grows with you. Made with care by One1 Eleven Devs.</p>
        <a class="footer-mail" href="mailto:hello@princelabs.me">${icon('mail')}hello@princelabs.me</a>
      </div>
      <nav class="footer-col" aria-label="Product">
        <h2>Product</h2>
        <a href="/#features">Features</a>
        <a href="/#day">A day in Grove</a>
        <a href="/#faq">FAQ</a>
        <a href="${APP}">Open the planner</a>
      </nav>
      <nav class="footer-col" aria-label="Legal">
        <h2>Legal</h2>
        <a href="/privacy">Privacy policy</a>
        <a href="/terms">Terms of service</a>
        <a href="/refund">Refund policy</a>
        <a href="/contact">Contact</a>
      </nav>
    </div>
    <div class="footer-bottom">
      <p>© 2026 One1 Eleven Devs. All rights reserved.</p>
      <p>Grove Planner is a product of One1 Eleven Devs.</p>
    </div>
  </div>
</footer>`;

const layout = (meta, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${meta.title === 'Grove Planner' ? meta.headTitle || 'Grove Planner' : meta.title + ' | Grove Planner'}</title>
<meta name="description" content="${meta.description}">
<link rel="canonical" href="${SITE}${meta.path}">
<meta name="theme-color" content="#f6f0e7">
<link rel="icon" href="/assets/img/app-icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/app-icon-192.png">
<meta property="og:site_name" content="Grove Planner">
<meta property="og:title" content="${meta.ogTitle || meta.title}">
<meta property="og:description" content="${meta.description}">
<meta property="og:url" content="${SITE}${meta.path}">
<meta property="og:image" content="${SITE}/assets/img/film-poster.jpg">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/fonts/instrument-serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
${meta.preload ? `<link rel="preload" as="image" href="${meta.preload}">\n` : ''}<link rel="stylesheet" href="/assets/site.css?v=${VERSION}">
<script>document.documentElement.classList.add('js');</script>
</head>
<body class="${meta.bodyClass || ''}">
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${sprite}</svg>
${header(meta.nav)}
${body.trim()}
${footer()}
<script src="/assets/site.js?v=${VERSION}" defer></script>
</body>
</html>
`;

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(SRC, 'assets'), join(OUT, 'assets'), { recursive: true });
if (existsSync(join(SRC, 'static'))) cpSync(join(SRC, 'static'), OUT, { recursive: true });

for (const f of readdirSync(join(SRC, 'pages')).filter((f) => f.endsWith('.html'))) {
  const raw = readFileSync(join(SRC, 'pages', f), 'utf8');
  const m = raw.match(/^<!--meta\s+([\s\S]*?)-->/);
  if (!m) throw new Error(`${f}: missing <!--meta {...} --> at the top`);
  const meta = JSON.parse(m[1]);
  const body = raw.slice(m[0].length).replaceAll('{{APP}}', APP).replace(/\{\{icon:([a-z0-9-]+)(?::([a-z -]+))?\}\}/g, (_, n, c) => icon(n, c || ''));
  writeFileSync(join(OUT, f), layout(meta, body));
  console.log('built', f);
}
