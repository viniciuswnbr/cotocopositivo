import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);

const failures = [];
let checksPassed = 0;

function assert(condition, message) {
  if (condition) {
    checksPassed += 1;
    console.log(`  [PASS] ${message}`);
  } else {
    failures.push(message);
    console.error(`  [FAIL] ${message}`);
  }
}

function loadVercelRewrites() {
  const vercelPath = path.join(ROOT, 'vercel.json');
  if (!fs.existsSync(vercelPath)) return [];
  try {
    const cfg = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
    return Array.isArray(cfg.rewrites) ? cfg.rewrites : [];
  } catch {
    return [];
  }
}

const VERCEL_REWRITES = loadVercelRewrites();

function resolveDirectPath(clean) {
  if (!clean || clean === '/') {
    return path.join(ROOT, 'index.html');
  }
  const rel = clean.startsWith('/') ? clean.slice(1) : clean;
  const direct = path.join(ROOT, rel);
  if (fs.existsSync(direct)) {
    const stat = fs.statSync(direct);
    if (stat.isFile()) return direct;
    const nestedIndex = path.join(direct, 'index.html');
    if (fs.existsSync(nestedIndex)) return nestedIndex;
  }
  if (!path.extname(direct) && fs.existsSync(`${direct}.html`)) {
    return `${direct}.html`;
  }
  return null;
}

function resolveInternalPath(rawRef) {
  const clean = rawRef.split('#')[0].split('?')[0].trim();
  const directMatch = resolveDirectPath(clean);
  if (directMatch) {
    return directMatch;
  }
  const normalized = clean.startsWith('/') ? clean : `/${clean}`;
  for (const rule of VERCEL_REWRITES) {
    if (!rule || typeof rule.source !== 'string' || typeof rule.destination !== 'string') {
      continue;
    }
    if (rule.source === normalized && !rule.destination.includes(':')) {
      const destMatch = resolveDirectPath(rule.destination);
      if (destMatch) return destMatch;
    }
  }
  return null;
}

console.log('=== @cotocopositivo Funnel E2E Audit ===\n');

// 1. Validate vercel.json
console.log('1. Validating vercel.json & core config...');
const vercelPath = path.join(ROOT, 'vercel.json');
assert(fs.existsSync(vercelPath), 'vercel.json exists');
if (fs.existsSync(vercelPath)) {
  const vercelCfg = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
  assert(vercelCfg.cleanUrls === true, 'vercel.json has cleanUrls: true');
}

// 2. Validate funnel-config.js & UTM propagation
console.log('\n2. Validating config/funnel-config.js & UTM propagation...');
const configPath = path.join(ROOT, 'config', 'funnel-config.js');
assert(fs.existsSync(configPath), 'config/funnel-config.js exists');
if (fs.existsSync(configPath)) {
  const funnelConfig = require(configPath);
  assert(
    typeof funnelConfig.CHECKOUT_DESAFIO_URL === 'string' &&
      funnelConfig.CHECKOUT_DESAFIO_URL.startsWith('https://'),
    'CHECKOUT_DESAFIO_URL is configured as HTTPS URL'
  );
  assert(
    typeof funnelConfig.HOTMART_ALFABETO_URL === 'string' &&
      funnelConfig.HOTMART_ALFABETO_URL === 'https://pay.hotmart.com/V108876948L?checkoutMode=10',
    'HOTMART_ALFABETO_URL is configured as official V108876948L?checkoutMode=10'
  );
  const alfabetoGiftUrl = funnelConfig.buildCheckoutUrl({
    baseUrl: funnelConfig.HOTMART_ALFABETO_URL,
    sck: 'alfabeto_presente'
  });
  assert(
    alfabetoGiftUrl.includes('V108876948L') &&
      alfabetoGiftUrl.includes('checkoutMode=10') &&
      alfabetoGiftUrl.includes('sck=alfabeto_presente'),
    'buildCheckoutUrl preserves checkoutMode=10 and sck=alfabeto_presente for Alfabeto gift flow'
  );
  const utmUrl = funnelConfig.buildCheckoutUrl({
    search: '?utm_source=youtube&utm_medium=shorts&utm_campaign=clareza_2026'
  });
  const parsedUtm = new URL(utmUrl);
  assert(
    parsedUtm.searchParams.get('utm_source') === 'youtube' &&
      parsedUtm.searchParams.get('utm_medium') === 'shorts' &&
      parsedUtm.searchParams.get('utm_campaign') === 'clareza_2026',
    'buildCheckoutUrl propagates utm_source, utm_medium, and utm_campaign'
  );
}

// 3. Validate funnel pages
console.log('\n3. Validating funnel HTML pages, SEO tags, and internal links...');
const FUNNEL_PAGES = [
  { route: '/', file: 'index.html', expectedCanonical: 'https://cotocopositivo.vercel.app/' },
  { route: '/wrapped', file: 'wrapped.html', expectedCanonical: 'https://cotocopositivo.vercel.app/wrapped' },
  { route: '/desafio-30-dias', file: 'desafio-30-dias.html', expectedCanonical: 'https://cotocopositivo.vercel.app/desafio-30-dias' },
  { route: '/alfabeto-da-gratidao', file: 'alfabeto-da-gratidao.html', expectedCanonical: 'https://cotocopositivo.vercel.app/alfabeto-da-gratidao' },
  { route: '/alfabeto-da-gratidao/acesso', file: 'alfabeto-da-gratidao/acesso.html', expectedCanonical: 'https://cotocopositivo.vercel.app/alfabeto-da-gratidao/acesso' },
  { route: '/ofertas', file: 'ofertas.html', expectedCanonical: 'https://cotocopositivo.vercel.app/ofertas' },
  { route: '/privacidade', file: 'privacidade.html', expectedCanonical: 'https://cotocopositivo.vercel.app/privacidade' },
  { route: '/termos', file: 'termos.html', expectedCanonical: 'https://cotocopositivo.vercel.app/termos' },
  { route: '/contato', file: 'contato.html', expectedCanonical: 'https://cotocopositivo.vercel.app/contato' },
  { route: '/obrigado-desafio', file: 'obrigado-desafio.html', expectedCanonical: 'https://cotocopositivo.vercel.app/obrigado-desafio' },
  { route: '/perguntas', file: 'perguntas.html', expectedCanonical: 'https://cotocopositivo.vercel.app/perguntas' }
];

for (const page of FUNNEL_PAGES) {
  const filePath = path.join(ROOT, page.file);
  assert(fs.existsSync(filePath), `${page.route} (${page.file}) exists`);
  if (!fs.existsSync(filePath)) continue;

  const html = fs.readFileSync(filePath, 'utf8');
  assert(/<!DOCTYPE html>/i.test(html) && /<\/html>/i.test(html), `${page.file} has valid HTML document shell`);
  assert(
    new RegExp(`<link\\s+rel=["']canonical["']\\s+href=["']${page.expectedCanonical}["']`, 'i').test(html),
    `${page.file} has canonical link (${page.expectedCanonical})`
  );
  assert(
    /<meta\s+property=["']og:title["']\s+content=["'][^"']+["']/i.test(html),
    `${page.file} has og:title meta tag`
  );

  // Check internal links & scripts
  const attrRegex = /(?:href|src)=["']([^"']+)["']/gi;
  let match;
  const broken = [];
  while ((match = attrRegex.exec(html)) !== null) {
    const ref = match[1];
    if (
      !ref ||
      ref.startsWith('http://') ||
      ref.startsWith('https://') ||
      ref.startsWith('mailto:') ||
      ref.startsWith('tel:') ||
      ref.startsWith('#') ||
      ref.startsWith('data:')
    ) {
      continue;
    }
    const resolved = resolveInternalPath(ref);
    if (!resolved) {
      broken.push(ref);
    }
  }
  assert(
    broken.length === 0,
    `${page.file} has no broken internal links${broken.length ? ` (broken: ${broken.join(', ')})` : ''}`
  );
}

// 4. Validate FAQPage schema in perguntas.html
console.log('\n4. Validating FAQPage JSON-LD in perguntas.html...');
const perguntasHtml = fs.readFileSync(path.join(ROOT, 'perguntas.html'), 'utf8');
const ldMatch = perguntasHtml.match(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
assert(Boolean(ldMatch), 'perguntas.html contains JSON-LD script block');
if (ldMatch) {
  const schema = JSON.parse(ldMatch[1]);
  assert(schema['@type'] === 'FAQPage', 'JSON-LD @type is FAQPage');
  assert(
    Array.isArray(schema.mainEntity) && schema.mainEntity.length === 6,
    'FAQPage mainEntity contains all 6 questions'
  );
}

// 5. Validate post-download tripwire wiring in /wrapped
console.log('\n5. Validating post-download tripwire in /wrapped...');
const wrappedHtml = fs.readFileSync(path.join(ROOT, 'wrapped.html'), 'utf8');
const wrappedJs = fs.readFileSync(path.join(ROOT, 'js', 'wrapped.js'), 'utf8');
assert(wrappedHtml.includes('id="tripwire-offer"'), 'wrapped.html contains #tripwire-offer');
assert(wrappedHtml.includes('id="tripwire-checkout-btn"'), 'wrapped.html contains #tripwire-checkout-btn');
assert(wrappedHtml.includes('/config/funnel-config.js'), 'wrapped.html loads /config/funnel-config.js');
assert(wrappedJs.includes('revealTripwireOffer'), 'js/wrapped.js invokes revealTripwireOffer on download');

console.log(`\nSummary: ${checksPassed} passed, ${failures.length} failed.`);
if (failures.length > 0) {
  process.exit(1);
}
process.exit(0);
