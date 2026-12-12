import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BASE_URL = 'https://cotocopositivo.vercel.app';

const PAGES = [
  {
    src: 'index.html',
    ptUrl: `${BASE_URL}/`,
    enFile: 'en/index.html',
    enUrl: `${BASE_URL}/en`,
    enTitle: '@cotocopositivo — Official Portal • Neuroscience, AI Explains & Well-Being',
    enDesc: 'Official @cotocopositivo ecosystem portal: IA Explica, positivity tools, applied neuroscience, and practical guides.'
  },
  {
    src: 'desafio-30-dias.html',
    ptUrl: `${BASE_URL}/desafio-30-dias`,
    enFile: 'en/desafio-30-dias.html',
    enUrl: `${BASE_URL}/en/desafio-30-dias`,
    enTitle: 'Desafio 30 Dias de Clareza Mental — @cotocopositivo',
    enDesc: 'Practical 5-minute morning protocol: printable A4 PDF Planner + 7 guided audios. Lifetime access for R$ 19,90 (BRL).'
  },
  {
    src: 'diagnostico-mental.html',
    ptUrl: `${BASE_URL}/diagnostico-mental`,
    enFile: 'en/diagnostico-mental.html',
    enUrl: `${BASE_URL}/en/diagnostico-mental`,
    enTitle: '60-Second Mental Clarity Thermometer — @cotocopositivo',
    enDesc: 'Take the 5-question 60s diagnosis on focus, notifications, sleep, procrastination, and priorities.'
  },
  {
    src: 'dia-1-gratis.html',
    ptUrl: `${BASE_URL}/dia-1-gratis`,
    enFile: 'en/dia-1-gratis.html',
    enUrl: `${BASE_URL}/en/dia-1-gratis`,
    enTitle: 'Free Day 01 — Noise Cleanup & Single Priority • @cotocopositivo',
    enDesc: 'Try Day 01 of the mental clarity protocol directly in your browser for free, no sign-up required.'
  },
  {
    src: 'ofertas.html',
    ptUrl: `${BASE_URL}/ofertas`,
    enFile: 'en/ofertas.html',
    enUrl: `${BASE_URL}/en/ofertas`,
    enTitle: 'Official Offers & Protocols — @cotocopositivo',
    enDesc: 'Explore official @cotocopositivo protocols in BRL: Desafio 30 Dias (R$ 19,90), free 60s thermometer, and Day 01 sample.'
  },
  {
    src: 'biblioteca.html',
    ptUrl: `${BASE_URL}/biblioteca`,
    enFile: 'en/biblioteca.html',
    enUrl: `${BASE_URL}/en/biblioteca`,
    enTitle: 'Official Library & 4 Pillars — @cotocopositivo',
    enDesc: 'Curated books from IA Explica episodes with 4 practical pillars, book club poll, and community story suggestions.'
  },
  {
    src: 'sobre-midia-kit.html',
    ptUrl: `${BASE_URL}/sobre-midia-kit`,
    enFile: 'en/sobre-midia-kit.html',
    enUrl: `${BASE_URL}/en/sobre-midia-kit`,
    enTitle: 'About & Media Kit — @cotocopositivo',
    enDesc: 'Meet the creator of CotocoPositivo, portal metrics, and download official Media Kit assets.'
  }
];

function injectHreflang(html, ptUrl, enUrl) {
  const cleaned = html.replace(/<link\s+rel="alternate"\s+hreflang="[^"]+"\s+href="[^"]+"\s*\/?>\r?\n?/gi, '');
  const tags = [
    `  <link rel="alternate" hreflang="pt-BR" href="${ptUrl}">`,
    `  <link rel="alternate" hreflang="en" href="${enUrl}">`,
    `  <link rel="alternate" hreflang="x-default" href="${ptUrl}">`
  ].join('\n');
  return cleaned.replace(/<\/head>/i, `${tags}\n</head>`);
}

fs.mkdirSync(path.join(ROOT, 'en'), { recursive: true });

for (const page of PAGES) {
  const srcPath = path.join(ROOT, page.src);
  const origPtHtml = fs.readFileSync(srcPath, 'utf8');
  const ptHtml = injectHreflang(origPtHtml, page.ptUrl, page.enUrl);
  if (!origPtHtml.includes('hreflang="pt-BR"') && ptHtml !== origPtHtml) {
    fs.writeFileSync(srcPath, ptHtml, 'utf8');
  }

  let enHtml = ptHtml
    .replace(/<html\s+lang="pt-BR"/i, '<html lang="en"')
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${page.enTitle}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${page.enDesc}">`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${page.enUrl}">`)
    .replace(/href="(css|js|assets|public|config)\//g, 'href="/$1/')
    .replace(/src="(css|js|assets|public|config)\//g, 'src="/$1/')
    .replace(/href="manifest\.json"/g, 'href="/manifest.json"')
    .replace(/href="(jogos|teleprompter|comunidade|ebook)\.html"/g, 'href="/$1"')
    .replace(/<\/head>/i, `  <script>try{localStorage.setItem('cotoco_lang','en');}catch(_e){}</script>\n</head>`);

  const outPath = path.join(ROOT, page.enFile);
  fs.writeFileSync(outPath, enHtml, 'utf8');
  console.log(`Generated ${page.enFile}`);
}

// Update sitemap.xml
const sitemapPath = path.join(ROOT, 'sitemap.xml');
let sitemap = fs.readFileSync(sitemapPath, 'utf8');
const today = '2026-12-10';
let added = 0;
for (const page of PAGES) {
  if (!sitemap.includes(`<loc>${page.enUrl}</loc>`)) {
    const entry = `  <url>\n    <loc>${page.enUrl}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
    sitemap = sitemap.replace('</urlset>', `${entry}</urlset>`);
    added += 1;
  }
}
fs.writeFileSync(sitemapPath, sitemap, 'utf8');
console.log(`Updated sitemap.xml (+${added} EN URLs)`);
