'use strict';

const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://cotocopositivo.vercel.app';

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadEpisodes() {
  try {
    const indexPath = path.join(process.cwd(), 'public', 'data', 'ia-explica', 'index.json');
    const raw = fs.readFileSync(indexPath, 'utf8');
    const data = JSON.parse(raw);
    return Array.isArray(data.episodios) ? data.episodios : [];
  } catch (_) {
    return [];
  }
}

module.exports = (req, res) => {
  const query = req.query || {};
  const hasExplicitType = query.type !== undefined && String(query.type).trim() !== '';
  const type = String(query.type || 'reflexao').toLowerCase();

  let title = '@cotocopositivo — Neurociência, IA & Positividade Prática';
  let description = 'Ferramentas práticas de clareza mental, hábitos e reflexões do ecossistema @cotocopositivo.';
  let imageUrl = `${BASE_URL}/public/brand/og-default.jpg`;
  let imageWidth = 1200;
  let imageHeight = 630;
  let canonicalUrl = `${BASE_URL}/`;
  let redirectUrl = '/';

  if (type === 'wrapped') {
    const palavra = String(query.palavra || '').trim().toUpperCase();
    const vitoria = String(query.vitoria || '').trim();
    const habito = String(query.habito || '').trim();
    const clarezaNum = parseInt(String(query.clareza || ''), 10);
    const hasScore = !Number.isNaN(clarezaNum) && clarezaNum >= 1 && clarezaNum <= 10;

    if (palavra || vitoria || hasScore) {
      const parts = ['Meu Wrapped @cotocopositivo'];
      if (palavra) parts.push(`Palavra-guia: ${palavra}`);
      if (hasScore) parts.push(`Clareza ${clarezaNum}/10`);
      title = parts.join(' · ');

      const descParts = [];
      if (vitoria) descParts.push(`Vitória: ${vitoria}`);
      if (habito) descParts.push(`Hábito: ${habito}`);
      descParts.push('Gere seu cartão minimalista em 1 minuto.');
      description = descParts.join(' · ');
    } else {
      title = 'Wrapped @cotocopositivo — Sua Retrospectiva de Clareza & Hábitos';
      description = 'Responda 4 perguntas rápidas ou use a Reflexão de Hoje para gerar seu cartão minimalista para Stories e Feed.';
    }

    canonicalUrl = `${BASE_URL}/wrapped`;
    redirectUrl = '/wrapped';
  } else {
    const rawId = String(query.id || query.ep || '').replace(/\D/g, '');
    const hasExplicitId = rawId !== '';
    const epNum = hasExplicitId ? parseInt(rawId, 10) : 63;
    const numStr = Number.isFinite(epNum) ? String(epNum).padStart(3, '0') : '063';
    const list = loadEpisodes();
    const episode = hasExplicitId
      ? (Number.isFinite(epNum) ? list.find((e) => Number(e.numero) === epNum) || null : null)
      : (list[0] || null);

    const isIaExplica = type === 'ia-explica' || (!hasExplicitType && Boolean(episode));
    const seriesLabel = isIaExplica ? 'IA Explica' : 'Reflexão';

    if (episode) {
      title = `${seriesLabel} #${numStr}: ${episode.titulo} — @cotocopositivo`;
      description =
        episode.resumo ||
        (episode.niveis && episode.niveis.iniciante) ||
        description;
    } else {
      title = `${seriesLabel} #${numStr} — @cotocopositivo`;
    }

    imageUrl = isIaExplica
      ? `${BASE_URL}/public/brand/series/thumb-ia-explica-v3.jpg`
      : `${BASE_URL}/public/brand/series/thumb-reflexoes-v3.jpg`;
    imageWidth = 1280;
    imageHeight = 720;
    canonicalUrl = isIaExplica ? `${BASE_URL}/episodio?ep=${numStr}` : `${BASE_URL}/reflexao/${numStr}`;
    redirectUrl = `/episodio.html?ep=${numStr}`;
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=600');
  res.status(200).send(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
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
  <meta http-equiv="refresh" content="0;url=${escapeHtml(redirectUrl)}">
</head>
<body style="background:#06121A;color:#FFFFFF;font-family:Inter,system-ui,sans-serif;padding:32px;text-align:center;">
  <h1>${escapeHtml(title)}</h1>
  <p>${escapeHtml(description)}</p>
  <p><a href="${escapeHtml(redirectUrl)}" style="color:#7FE3E0;font-weight:700;">Abrir no @cotocopositivo</a></p>
</body>
</html>`);
};
