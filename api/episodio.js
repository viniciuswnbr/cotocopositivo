const fs = require('fs');
const path = require('path');

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

module.exports = (req, res) => {
  const rawEpParam = req.query && req.query.ep;
  const hasExplicitEp = rawEpParam !== undefined && String(rawEpParam).trim() !== '';
  const epNum = hasExplicitEp ? parseInt(String(rawEpParam), 10) : 63;
  const numStr = Number.isFinite(epNum) ? String(epNum).padStart(3, '0') : '063';

  let episode = null;
  try {
    const indexPath = path.join(process.cwd(), 'public', 'data', 'ia-explica', 'index.json');
    const raw = fs.readFileSync(indexPath, 'utf8');
    const data = JSON.parse(raw);
    const list = Array.isArray(data.episodios) ? data.episodios : [];
    episode = hasExplicitEp
      ? (Number.isFinite(epNum) ? list.find((e) => Number(e.numero) === epNum) || null : null)
      : (list[0] || null);
  } catch (_) {
    episode = null;
  }

  const baseUrl = 'https://cotocopositivo.vercel.app';
  const isIaExplica = Boolean(episode);
  const title = isIaExplica
    ? `IA Explica #${numStr}: ${episode.titulo} — @cotocopositivo`
    : `Reflexão #${numStr} — @cotocopositivo`;
  const description = isIaExplica && episode.resumo
    ? episode.resumo
    : isIaExplica
      ? 'Neurociência, IA e positividade prática em 3 níveis + quiz interativo no portal @cotocopositivo.'
      : 'Reflexão diária de neurociência aplicada e positividade prática — @cotocopositivo.';
  const imageUrl = isIaExplica
    ? `${baseUrl}/public/brand/series/thumb-ia-explica-v3.jpg`
    : `${baseUrl}/public/brand/series/thumb-reflexoes-v3.jpg`;
  const imageWidth = 1280;
  const imageHeight = 720;
  const canonicalUrl = `${baseUrl}/episodio?ep=${numStr}`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=600');
  res.status(200).send(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="CotocoPositivo">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:image" content="${escapeHtml(imageUrl)}">
  <meta property="og:image:width" content="${imageWidth}">
  <meta property="og:image:height" content="${imageHeight}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(imageUrl)}">
  <meta http-equiv="refresh" content="0;url=/episodio.html?ep=${escapeHtml(numStr)}">
</head>
<body style="background:#06121A;color:#FFFFFF;font-family:system-ui,sans-serif;padding:32px;text-align:center;">
  <h1>${escapeHtml(title)}</h1>
  <p>${escapeHtml(description)}</p>
  <p><a href="/episodio.html?ep=${escapeHtml(numStr)}" style="color:#7FE3E0;">Abrir episódio no portal @cotocopositivo</a></p>
</body>
</html>`);
};
