import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const BASE_URL = 'https://cotocopositivo.vercel.app';
const INDEX_PATH = path.join(ROOT, 'public', 'data', 'ia-explica', 'index.json');
const SITEMAP_PATH = path.join(ROOT, 'sitemap.xml');

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function parseUrlEntries(xml) {
  const entries = [];
  const regex = /<url>\s*([\s\S]*?)\s*<\/url>/g;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    const block = match[1];
    const getTag = (tag) => {
      const m = block.match(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`));
      return m ? m[1].trim() : '';
    };
    const loc = getTag('loc');
    if (!loc) continue;
    entries.push({
      loc,
      lastmod: getTag('lastmod') || new Date().toISOString().slice(0, 10),
      changefreq: getTag('changefreq') || 'monthly',
      priority: getTag('priority') || '0.8',
    });
  }
  return entries;
}

const indexData = JSON.parse(fs.readFileSync(INDEX_PATH, 'utf8'));
const episodes = Array.isArray(indexData.episodios) ? indexData.episodios : [];
const existingXml = fs.existsSync(SITEMAP_PATH) ? fs.readFileSync(SITEMAP_PATH, 'utf8') : '';
const entries = parseUrlEntries(existingXml);
const byLoc = new Map(entries.map((e) => [e.loc, e]));

const homeLoc = `${BASE_URL}/`;
if (byLoc.has(homeLoc) && indexData.atualizado_em) {
  byLoc.get(homeLoc).lastmod = indexData.atualizado_em;
}

for (const ep of episodes) {
  const numStr = String(ep.numero).padStart(3, '0');
  const epLoc = `${BASE_URL}/reflexao/${numStr}`;
  const lastmod = ep.data || indexData.atualizado_em || new Date().toISOString().slice(0, 10);
  if (!byLoc.has(epLoc)) {
    byLoc.set(epLoc, {
      loc: epLoc,
      lastmod,
      changefreq: 'monthly',
      priority: '0.85',
    });
  } else {
    byLoc.get(epLoc).lastmod = lastmod;
  }
}

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
];

for (const entry of byLoc.values()) {
  xmlLines.push('  <url>');
  xmlLines.push(`    <loc>${escapeXml(entry.loc)}</loc>`);
  xmlLines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
  xmlLines.push(`    <changefreq>${escapeXml(entry.changefreq)}</changefreq>`);
  xmlLines.push(`    <priority>${escapeXml(entry.priority)}</priority>`);
  xmlLines.push('  </url>');
}

xmlLines.push('</urlset>');
fs.writeFileSync(SITEMAP_PATH, xmlLines.join('\n') + '\n', 'utf8');
console.log(`Sitemap atualizado com ${byLoc.size} URLs (${episodes.length} episódios).`);
