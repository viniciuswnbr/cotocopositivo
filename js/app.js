/**
 * js/app.js — Portal @cotocopositivo (ES6+ Vanilla)
 * Termômetro de Impacto, Vitrine IA Explica, Leitor Sincronizado,
 * Quiz Relâmpago + Card Colecionável, Resumo de Bolso (1080x1920) e Biblioteca.
 */

const INDEX_URL = '/public/data/ia-explica/index.json';
const DATA_DIR = '/public/data/ia-explica/';
const NEWSLETTER_ENDPOINT = ''; // Opcional: cole aqui sua URL Formspree ou Web3Forms

let episodesCache = [];
let activeTheme = 'Todos';

function isEnLang() {
  return window.CotocoI18n && window.CotocoI18n.getLanguage() === 'en';
}
function tr(pt, en) {
  return isEnLang() ? en : pt;
}
const THEME_EN_MAP = {
  'Todos': 'All',
  'Neurociência': 'Neuroscience',
  'IA & Produtividade': 'AI & Productivity',
  'Hábitos & Foco': 'Habits & Focus',
  'Bem-Estar Digital': 'Digital Well-Being',
  'Energia': 'Energy',
  'Água': 'Water',
  'Sustentabilidade': 'Sustainability'
};
function translateTheme(theme) {
  if (!isEnLang()) return theme;
  return THEME_EN_MAP[theme] || theme;
}
function getEpTitle(ep) {
  if (isEnLang() && ep && ep.titulo_en) return ep.titulo_en;
  return (ep && ep.titulo) || '';
}
function getEpResumo(ep) {
  if (isEnLang() && ep && ep.resumo_en) return ep.resumo_en;
  return (ep && ep.resumo) || '';
}
function getEpTema(ep) {
  if (isEnLang() && ep && ep.tema_en) return ep.tema_en;
  return translateTheme((ep && ep.tema) || '');
}
function getEpVisual(ep) {
  if (isEnLang() && ep && ep.estilo_visual_en) return ep.estilo_visual_en;
  return (ep && ep.estilo_visual) || '';
}
let portalSearchQuery = '';
let librarySearchQuery = '';
let ytPlayerInstance = null;
let ytPollInterval = null;
let syncTimerInterval = null;

document.addEventListener('DOMContentLoaded', () => {
  initPwaRegistration();
  initMobileNav();
  initUtmTracking();
  initGamification();
  initPositiveStatus();
  initCookieBanner();
  initSearchInputs();
  initOracle();
  initRandomGameButton();
  initDailyDose();
  initNewsletter();
  initBookClubPoll();
  initCommunityStoryForm();
  initIaTabs();
  loadPortalData();
  loadToolsCount();
  if (window.CotocoI18n && typeof window.CotocoI18n.onLanguageChange === 'function') {
    window.CotocoI18n.onLanguageChange(() => {
      renderHeaderRankBar();
      if (typeof window.__cotocoRenderPoll === 'function') window.__cotocoRenderPoll();
      if (!episodesCache.length) return;
      const featured = document.getElementById('ia-featured-episode');
      const filters = document.getElementById('ia-theme-filters');
      const grid = document.getElementById('ia-episodes-grid');
      const libFilters = document.getElementById('library-category-filters');
      const libGrid = document.getElementById('library-books-grid');
      const deckGrid = document.getElementById('ia-deck-grid');
      const featuredEp = getFeaturedEpisode(episodesCache);
      if (featured && featuredEp) renderFeaturedEpisode(featured, featuredEp);
      if (filters) renderThemeFilters(filters, episodesCache);
      if (grid) renderEpisodesGrid(grid, episodesCache);
      if (libFilters) initLibraryCategoryFilters(episodesCache);
      if (libGrid) renderLibraryShelf(libGrid, episodesCache);
      if (deckGrid) renderDeckGrid(deckGrid, episodesCache);
    });
  }
});

function initPwaRegistration() {
  if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
}

async function loadToolsCount() {
  const countEls = document.querySelectorAll('[data-tools-count]');
  const mkGamesEl = document.getElementById('mk-games');
  if (!countEls.length && !mkGamesEl) return;

  try {
    const res = await fetch('/public/data/tools.json');
    if (!res.ok) return;
    const data = await res.json();
    const toolsCount = Array.isArray(data.ferramentas)
      ? data.ferramentas.length
      : Number(data.total_ferramentas) || 12;
    const totalEcosystem = Number(data.total_ecossistema_jogos_e_desafio) || toolsCount + 1;

    countEls.forEach((el) => {
      el.textContent = String(toolsCount);
    });
    if (mkGamesEl) {
      mkGamesEl.textContent = String(toolsCount);
    }
  } catch (_) {
    // Mantém fallback estático do HTML se offline ou file://
  }
}

function initSearchInputs() {
  const portalSearch = document.getElementById('portal-search-input');
  if (portalSearch) {
    portalSearch.addEventListener('input', () => {
      portalSearchQuery = portalSearch.value.trim().toLowerCase();
      const grid = document.getElementById('ia-episodes-grid');
      if (grid && episodesCache.length) renderEpisodesGrid(grid, episodesCache);
    });
  }
  const libSearch = document.getElementById('library-search-input');
  if (libSearch) {
    libSearch.addEventListener('input', () => {
      librarySearchQuery = libSearch.value.trim().toLowerCase();
      const libGrid = document.getElementById('library-books-grid');
      if (libGrid && episodesCache.length) renderLibraryShelf(libGrid, episodesCache);
    });
  }
}

function initCookieBanner() {
  const KEY = 'cotoco_cookie_consent_v1';
  try {
    if (localStorage.getItem(KEY)) return;
  } catch (_) {
    return;
  }
  const banner = document.createElement('div');
  banner.id = 'cotoco-cookie-banner';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Aviso de cookies e privacidade');
  banner.style.cssText = 'position:fixed;bottom:16px;left:16px;right:16px;max-width:720px;margin:0 auto;z-index:9999;background:rgba(16,23,38,0.96);border:1px solid rgba(0,240,255,0.35);border-radius:14px;padding:14px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 12px 32px rgba(0,0,0,0.45);backdrop-filter:blur(12px);color:#F8FAFC;font-size:0.85rem;';
  banner.innerHTML = `
    <div style="flex:1;min-width:220px;">
      Usamos cookies e armazenamento local para salvar seu progresso, pontos e melhorar sua experiência. Veja nossa <a href="/privacidade" style="color:#00F0FF;text-decoration:underline;">Política de Privacidade</a>.
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button type="button" id="cookie-accept-btn" class="btn btn-sm" style="padding:7px 14px;">Aceitar</button>
    </div>
  `;
  document.body.appendChild(banner);
  document.getElementById('cookie-accept-btn')?.addEventListener('click', () => {
    try { localStorage.setItem(KEY, 'accepted'); } catch (_) {}
    banner.remove();
  });
}

function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });
}

function initPositiveStatus() {
  const streakEl = document.getElementById('streak-counter-display');
  const coinsEl = document.getElementById('user-coins-display');
  if (!streakEl || !coinsEl) return;

  const streak = Number(localStorage.getItem('cotoco_streak') || 1);
  const coins = Number(localStorage.getItem('cotoco_coins') || 100);
  streakEl.textContent = String(streak);
  coinsEl.textContent = String(coins);
}

function addPositiveCoins(amount) {
  const current = Number(localStorage.getItem('cotoco_coins') || 100);
  const updated = current + amount;
  localStorage.setItem('cotoco_coins', String(updated));
  const coinsEl = document.getElementById('user-coins-display');
  if (coinsEl) coinsEl.textContent = String(updated);
}

function initRandomGameButton() {
  const btn = document.getElementById('random-game-btn');
  if (!btn) return;
  const games = [
    'ferramentas/stop.html',
    'ferramentas/forca.html',
    'ferramentas/memoria.html',
    'ferramentas/quiz.html',
    'ferramentas/game.html',
    'ferramentas/magic.html',
    'ferramentas/simulacao.html',
    'ferramentas/cacapalavras.html',
    'ferramentas/biscoito.html',
    'ferramentas/wordle.html',
    'ferramentas/catcher.html',
    'ferramentas/roleta.html'
  ];
  btn.addEventListener('click', () => {
    const picked = games[Math.floor(Math.random() * games.length)];
    window.location.href = picked;
  });
}

function initOracle() {
  const input = document.getElementById('oracle-input');
  const btn = document.getElementById('oracle-btn');
  const box = document.getElementById('oracle-result-box');
  const text = document.getElementById('oracle-text');
  if (!input || !btn || !box || !text) return;

  const respostas = [
    {
      keys: ['ansios', 'nervos', 'preocup', 'medo', 'pânico'],
      msg: 'Protocolo Calma Imediata: inspire por 4s, segure 4s e solte por 6s (3 ciclos). Depois, abra o Momento Mágico para ancorar o foco no presente.'
    },
    {
      keys: ['cansad', 'exaust', 'sono', 'sem energia', 'desanim'],
      msg: 'Recarga Bio-Tech: beba 300ml de água, olhe para a luz natural por 2 minutos e execute uma microação de 90 segundos sem cobrança.'
    },
    {
      keys: ['foco', 'distra', 'mente cheia', 'procrastin', 'pressa'],
      msg: 'Modo Foco Único: escolha apenas UMA tarefa de 5 minutos agora. Silencie notificações e use o Termo Positivo como aquecimento cognitivo.'
    },
    {
      keys: ['insegur', 'triste', 'sozinho', 'culpa'],
      msg: 'Reenquadramento Positivo: lembre-se de que progresso não exige perfeição. Registre uma pequena vitória de hoje no Mural da Comunidade.'
    }
  ];

  const consult = () => {
    const q = input.value.toLowerCase().trim();
    const match = respostas.find((r) => r.keys.some((k) => q.includes(k)));
    text.textContent = match
      ? match.msg
      : 'Calibração Neural Cotoco Positivo: faça uma pausa consciente de 60 segundos, organize sua próxima prioridade em 1 frase curta e escolha um dos jogos interativos do portal para renovar sua dopamina limpa.';
    box.style.display = 'block';
  };

  btn.addEventListener('click', consult);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') consult();
  });
}

/* ==========================================================================
   Carregamento Unificado de index.json (Home + Biblioteca)
   ========================================================================== */
function updateEpisodeCountElements(count) {
  const value = String(count);
  const epCountEl = document.getElementById('ecosystem-episodes-count');
  if (epCountEl) epCountEl.textContent = value;
  const mkEl = document.getElementById('mk-episodes');
  if (mkEl) mkEl.textContent = value;
  document.querySelectorAll('[data-episodes-count]').forEach((el) => {
    el.textContent = value;
  });
}

async function loadPortalData() {
  const featuredContainer = document.getElementById('ia-featured-episode');
  const gridContainer = document.getElementById('ia-episodes-grid');
  const filterBar = document.getElementById('ia-theme-filters');
  const libraryGrid = document.getElementById('library-books-grid');
  const hasCountEl = Boolean(
    document.getElementById('ecosystem-episodes-count') ||
    document.getElementById('mk-episodes') ||
    document.querySelector('[data-episodes-count]')
  );

  if (!featuredContainer && !libraryGrid && !hasCountEl) return;

  try {
    const res = await fetch(INDEX_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    episodesCache = Array.isArray(data.episodios) ? data.episodios : [];
    updateEpisodeCountElements(episodesCache.length);
    if (window.CotocoI18n && typeof window.CotocoI18n.onLanguageChange === 'function') {
      window.CotocoI18n.onLanguageChange(() => updateEpisodeCountElements(episodesCache.length));
    }

    if (featuredContainer && gridContainer && filterBar) {
      if (episodesCache.length === 0) {
        featuredContainer.innerHTML = '<p class="section-subtitle">Nenhum episódio publicado ainda.</p>';
      } else {
        const latest = getFeaturedEpisode(episodesCache);
        await renderFeaturedEpisode(featuredContainer, latest);
        renderThemeFilters(filterBar, episodesCache);
        renderEpisodesGrid(gridContainer, episodesCache);
        const deckGrid = document.getElementById('ia-deck-grid');
        if (deckGrid) renderDeckGrid(deckGrid, episodesCache);
      }
    }

    if (libraryGrid) {
      await hydrateLibraryBooks(episodesCache);
      initLibraryCategoryFilters(episodesCache);
      renderLibraryShelf(libraryGrid, episodesCache);
    }
  } catch (err) {
    console.error('Erro ao carregar portal IA Explica:', err);
    const fallbackHtml = `
      <div class="glass-card-subtle">
        <p style="color: var(--gold); font-weight: 700;">Não foi possível carregar os episódios no momento.</p>
        <p class="section-subtitle">Verifique sua conexão e tente atualizar a página em instantes.</p>
      </div>
    `;
    if (featuredContainer) featuredContainer.innerHTML = fallbackHtml;
    if (libraryGrid) libraryGrid.innerHTML = fallbackHtml;
  }
}

/* ==========================================================================
   Episódio em Destaque + Leitor Sincronizado + Quiz Relâmpago
   ========================================================================== */
async function hydrateLibraryBooks(episodes) {
  const missing = episodes.filter((ep) => !(ep.livro_apoio && ep.livro_apoio.titulo) && ep.arquivo);
  if (missing.length === 0) return;
  await Promise.all(
    missing.map(async (ep) => {
      const detailed = await fetchEpisodeDetail(ep);
      if (detailed && detailed.livro_apoio) ep.livro_apoio = detailed.livro_apoio;
      if (detailed && detailed.ferramenta_treino && !ep.ferramenta_treino) {
        ep.ferramenta_treino = detailed.ferramenta_treino;
      }
    })
  );
}

async function fetchEpisodeDetail(ep) {
  if (!ep || !ep.arquivo) return null;
  try {
    const res = await fetch(`${DATA_DIR}${ep.arquivo}`);
    if (res.ok) return await res.json();
  } catch (_) {
    return null;
  }
  return null;
}

function getFeaturedEpisode(episodes) {
  if (!Array.isArray(episodes) || episodes.length === 0) return null;
  const publicEp = episodes.find((ep) => {
    const vid = String((ep && ep.youtube_video_id) || '').trim();
    return Boolean(vid) && ep.video_publico !== false;
  });
  return publicEp || episodes[0];
}

async function renderFeaturedEpisode(container, ep) {
  const numStr = String(ep.numero).padStart(3, '0');
  const detailed = await fetchEpisodeDetail(ep);
  const blocks = buildReaderBlocks(ep, detailed);
  const trainUrl = (ep.ferramenta_treino && ep.ferramenta_treino.url) || 'jogos.html';
  const trainName = (ep.ferramenta_treino && ep.ferramenta_treino.nome) || 'Mini-Game Positivo';

  container.innerHTML = `
    <div class="featured-episode" style="margin-bottom: 0;">
      <div>
        ${String(ep.youtube_video_id || '').trim() ? `
        <div class="video-wrapper">
          <iframe
            id="yt-featured-player"
            src="https://www.youtube.com/embed/${encodeURIComponent(String(ep.youtube_video_id).trim())}?enablejsapi=1&rel=0"
            title="IA Explica #${numStr} - ${escapeHtml(ep.titulo)}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen>
          </iframe>
        </div>
        ` : ''}
      </div>
      <div>
        <div class="ep-meta-row">
          <span class="badge badge-gold">${tr('🔥 Mais Recente', '🔥 Latest')} • EP #${numStr}</span>
          <span class="badge">${escapeHtml(getEpTema(ep))}</span>
          <span class="badge badge-emerald">${escapeHtml(getEpVisual(ep))}</span>
        </div>
        <div class="ep-author-badge">
          <img src="/public/brand/foto-perfil-v3-final.jpg" alt="Shev — @cotocopositivo" class="ep-author-avatar" width="32" height="32" onerror="this.onerror=null;this.src='/public/brand/foto-perfil-1080x1080.jpg';">
          <span class="wordmark-v3">@cotocopositivo</span>
        </div>
        <h3 style="font-size: 1.45rem; line-height: 1.25; margin-bottom: 10px;">
          ${escapeHtml(getEpTitle(ep))}
        </h3>
        ${isEnLang() && ep.titulo_en ? `<div style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 8px;">Original (PT-BR): ${escapeHtml(ep.titulo)} • Video in Portuguese</div>` : ''}
        <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 16px;">
          ${escapeHtml(getEpResumo(ep))}
        </p>
        <div class="card-actions-row">
          <button class="btn btn-sm" id="toggle-reader-btn">${tr('📖 Modo Leitor Sincronizado', '📖 Synced Reader Mode')}</button>
          <button class="btn btn-gold btn-sm" id="featured-pocket-btn">${tr('📱 Resumo de Bolso (1080x1920)', '📱 Pocket Summary (1080x1920)')}</button>
          <button class="btn btn-ghost btn-sm" id="featured-levels-btn">${tr('🧠 3 Níveis & Livro', '🧠 3 Levels & Book')}</button>
        </div>
        <div class="card-actions-row" style="margin-top: 10px;">
          <a href="${escapeHtml(trainUrl)}" class="btn btn-emerald btn-sm">${tr('🎮 Treinar essa habilidade agora', '🎮 Practice this skill now')} (${escapeHtml(trainName)})</a>
          <a href="episodio.html?ep=${numStr}" class="btn btn-ghost btn-sm">${tr('🔗 Página do Episódio', '🔗 Episode Page')}</a>
          <a href="teleprompter.html?ep=${ep.numero}" class="btn btn-ghost btn-sm" data-ep-track="${ep.numero}">🎙️ Teleprompter</a>
        </div>
      </div>
    </div>

    ${buildCounterfactualHtml(ep, detailed, 'featured-cf')}

    <!-- PAINEL DO LEITOR SINCRONIZADO -->
    <div id="reader-sync-panel" class="reader-sync-panel" aria-label="${tr('Leitor Sincronizado do Episódio', 'Episode Synced Reader')}">
      <div class="reader-controls">
        <div>
          <span class="badge">${tr('📖 LEITOR SINCRONIZADO', '📖 SYNCED READER')}</span>
          <span style="font-size: 0.82rem; color: var(--text-muted); margin-left: 8px;">${tr('Acompanhe os blocos da história enquanto o vídeo toca', 'Follow the story blocks while the video plays')}</span>
        </div>
        <div class="card-actions-row">
          <button class="btn btn-emerald btn-sm" id="reader-autosync-btn">${tr('▶ Auto-Avançar Blocos', '▶ Auto-Advance Blocks')}</button>
          <button class="btn btn-ghost btn-sm" id="reader-close-btn">${tr('Fechar', 'Close')}</button>
        </div>
      </div>
      <div class="reader-blocks-list" id="reader-blocks-list">
        ${blocks
          .map(
            (b, idx) => `
          <div class="reader-block ${idx === 0 ? 'active' : ''}" data-block-idx="${idx}" data-time="${b.tempo_seg || 0}">
            <div class="reader-block-tag">${escapeHtml(b.bloco)}</div>
            <div class="reader-block-text">${escapeHtml(b.fala)}</div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    <!-- QUIZ RELÂMPAGO DE 3 PERGUNTAS (EPISÓDIO EM DESTAQUE) -->
    <div id="featured-quiz-container"></div>
  `;

  initSyncReaderControls(blocks);
  initCounterfactualControls(container);

  const levelsBtn = document.getElementById('featured-levels-btn');
  if (levelsBtn) levelsBtn.addEventListener('click', () => openEpisodeModal(ep));

  const pocketBtn = document.getElementById('featured-pocket-btn');
  if (pocketBtn) pocketBtn.addEventListener('click', () => downloadPocketSummary(ep, detailed));

  const quizContainer = document.getElementById('featured-quiz-container');
  if (quizContainer) renderQuizSection(quizContainer, ep, detailed);
}

function buildReaderBlocks(ep, detailed) {
  if (detailed && Array.isArray(detailed.roteiro_teleprompter) && detailed.roteiro_teleprompter.length > 0) {
    return detailed.roteiro_teleprompter.map((item, idx) =>
      typeof item === 'string'
        ? { bloco: `BLOCO ${String(idx + 1).padStart(2, '0')}`, tempo_seg: idx * 7, fala: item }
        : item
    );
  }
  const niveis = (detailed && detailed.niveis) || ep.niveis || {};
  const ini = typeof niveis.iniciante === 'object' ? niveis.iniciante.texto : niveis.iniciante;
  const sab = typeof niveis.sabio === 'object' ? niveis.sabio.texto : niveis.sabio;
  const mes = typeof niveis.mestre_positivo === 'object' ? niveis.mestre_positivo.texto : niveis.mestre_positivo;
  return [
    { bloco: 'ABERTURA', tempo_seg: 0, fala: ep.resumo || ep.titulo },
    { bloco: 'NÍVEL 1 • INICIANTE', tempo_seg: 25, fala: ini || '' },
    { bloco: 'NÍVEL 2 • SÁBIO', tempo_seg: 65, fala: sab || '' },
    { bloco: 'NÍVEL 3 • MESTRE POSITIVO', tempo_seg: 120, fala: mes || '' }
  ];
}

function initSyncReaderControls(blocks) {
  const panel = document.getElementById('reader-sync-panel');
  const toggleBtn = document.getElementById('toggle-reader-btn');
  const closeBtn = document.getElementById('reader-close-btn');
  const autoBtn = document.getElementById('reader-autosync-btn');
  const blockEls = Array.from(document.querySelectorAll('#reader-blocks-list .reader-block'));
  if (!panel || !toggleBtn) return;

  let currentIndex = 0;

  const setActiveBlock = (idx) => {
    currentIndex = Math.max(0, Math.min(blocks.length - 1, idx));
    blockEls.forEach((el, i) => el.classList.toggle('active', i === currentIndex));
    if (blockEls[currentIndex]) {
      blockEls[currentIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  toggleBtn.addEventListener('click', () => {
    panel.classList.toggle('open');
    if (panel.classList.contains('open')) {
      initYouTubeSyncListener(blocks, setActiveBlock);
      if (episodesCache[0]) {
        trackEpisodeClick(episodesCache[0], 'leitor_sincronizado');
        awardEpisodeXp(episodesCache[0].numero);
        unlockCardForEpisode(episodesCache[0].numero, true);
      }
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      panel.classList.remove('open');
      stopAutoSync(autoBtn);
    });
  }

  blockEls.forEach((el, idx) => {
    el.addEventListener('click', () => {
      setActiveBlock(idx);
      const sec = Number(el.getAttribute('data-time') || 0);
      if (ytPlayerInstance && typeof ytPlayerInstance.seekTo === 'function') {
        ytPlayerInstance.seekTo(sec, true);
      }
    });
  });

  if (autoBtn) {
    autoBtn.addEventListener('click', () => {
      if (syncTimerInterval) {
        stopAutoSync(autoBtn);
      } else {
        autoBtn.textContent = '⏸ Pausar Auto-Avanço';
        syncTimerInterval = setInterval(() => {
          setActiveBlock((currentIndex + 1) % blocks.length);
        }, 7000);
      }
    });
  }
}

function stopAutoSync(autoBtn) {
  if (syncTimerInterval) {
    clearInterval(syncTimerInterval);
    syncTimerInterval = null;
  }
  if (autoBtn) autoBtn.textContent = '▶ Auto-Avançar Blocos';
}

function initYouTubeSyncListener(blocks, setActiveBlock) {
  if (ytPollInterval) return;
  if (!window.YT) {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }
  const attach = () => {
    if (!window.YT || !window.YT.Player || ytPlayerInstance) return;
    ytPlayerInstance = new window.YT.Player('yt-featured-player', {
      events: {
        onStateChange: (event) => {
          if (event.data === window.YT.PlayerState.PLAYING) {
            clearInterval(ytPollInterval);
            ytPollInterval = setInterval(() => {
              if (!ytPlayerInstance || typeof ytPlayerInstance.getCurrentTime !== 'function') return;
              const t = ytPlayerInstance.getCurrentTime();
              let found = 0;
              blocks.forEach((b, i) => {
                if (t >= (b.tempo_seg || 0)) found = i;
              });
              setActiveBlock(found);
            }, 900);
          } else {
            clearInterval(ytPollInterval);
            ytPollInterval = null;
          }
        }
      }
    });
  };
  if (window.YT && window.YT.Player) {
    attach();
  } else {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      attach();
    };
  }
}

/* ==========================================================================
   Filtros & Grid de Episódios
   ========================================================================== */
function renderThemeFilters(container, episodes) {
  const themes = ['Todos', ...new Set(episodes.map((e) => e.tema).filter(Boolean))];
  container.innerHTML = themes
    .map(
      (t) =>
        `<button class="filter-chip ${t === activeTheme ? 'active' : ''}" data-theme="${escapeHtml(t)}">${escapeHtml(translateTheme(t))}</button>`
    )
    .join('');

  container.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeTheme = chip.getAttribute('data-theme');
      renderThemeFilters(container, episodes);
      const grid = document.getElementById('ia-episodes-grid');
      if (grid) renderEpisodesGrid(grid, episodes);
    });
  });
}

function renderEpisodesGrid(container, episodes) {
  let filtered =
    activeTheme === 'Todos'
      ? episodes
      : episodes.filter((e) => e.tema === activeTheme);
  if (portalSearchQuery) {
    filtered = filtered.filter((e) => {
      const hay = `${e.titulo || ''} ${e.tema || ''} ${e.resumo || ''} ${e.livro_titulo || ''}`.toLowerCase();
      return hay.includes(portalSearchQuery);
    });
  }

  if (filtered.length === 0) {
    container.innerHTML = `<p class="section-subtitle">${tr('Nenhum episódio encontrado para este tema.', 'No episodes found for this topic.')}</p>`;
    return;
  }

  container.innerHTML = filtered
    .map((ep) => {
      const numStr = String(ep.numero).padStart(3, '0');
      const trainUrl = (ep.ferramenta_treino && ep.ferramenta_treino.url) || 'jogos.html';
      return `
        <article class="glass-card-subtle episode-card">
          <div>
            <div class="ep-meta-row">
              <span class="badge badge-gold">EP #${numStr}</span>
              <span class="badge">${escapeHtml(getEpTema(ep))}</span>
            </div>
            <div class="ep-author-badge">
              <img src="/public/brand/foto-perfil-v3-final.jpg" alt="Shev — @cotocopositivo" class="ep-author-avatar" width="32" height="32" onerror="this.onerror=null;this.src='/public/brand/foto-perfil-1080x1080.jpg';">
              <span class="wordmark-v3">@cotocopositivo</span>
            </div>
            <h3>${escapeHtml(getEpTitle(ep))}</h3>
            ${isEnLang() && ep.titulo_en ? `<div style="font-size: 0.74rem; color: var(--text-muted); margin-top: 4px;">PT: ${escapeHtml(ep.titulo)}</div>` : ''}
            <p style="margin-top: 8px;">${escapeHtml(getEpResumo(ep))}</p>
          </div>
          <div>
            <div style="font-size: 0.78rem; color: var(--emerald); font-weight: 700; margin-bottom: 10px;">
              🎨 ${escapeHtml(getEpVisual(ep))} • ⏱️ ${escapeHtml(ep.duracao || '')}
            </div>
            <div class="card-actions-row" style="padding-top: 10px; border-top: 1px solid var(--border-subtle);">
              <button class="btn btn-sm" data-ep="${ep.numero}">${tr('3 Níveis & Quiz', '3 Levels & Quiz')}</button>
              <button class="btn btn-gold btn-sm" data-pocket="${ep.numero}">📱 1080x1920</button>
              <a href="${escapeHtml(trainUrl)}" class="btn btn-emerald btn-sm">${tr('🎮 Treinar essa habilidade agora', '🎮 Practice this skill now')}</a>
              <a href="teleprompter.html?ep=${ep.numero}" class="btn btn-ghost btn-sm">🎙️ Teleprompter</a>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('button[data-ep]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const num = Number(btn.getAttribute('data-ep'));
      const ep = episodesCache.find((item) => item.numero === num);
      if (ep) openEpisodeModal(ep);
    });
  });

  container.querySelectorAll('button[data-pocket]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const num = Number(btn.getAttribute('data-pocket'));
      const ep = episodesCache.find((item) => item.numero === num);
      if (!ep) return;
      const detailed = await fetchEpisodeDetail(ep);
      downloadPocketSummary(ep, detailed);
    });
  });
}

/* ==========================================================================
   Modal 3 Níveis + Quiz Relâmpago + Card Colecionável
   ========================================================================== */
async function openEpisodeModal(ep) {
  const modal = document.getElementById('episode-modal');
  const body = document.getElementById('episode-modal-body');
  if (!modal || !body) return;

  trackEpisodeClick(ep, 'modal_3_niveis');
  awardEpisodeXp(ep.numero);
  unlockCardForEpisode(ep.numero, true);

  modal.classList.add('open');
  body.innerHTML = `<p style="color: var(--cyan);">${tr('Carregando os 3 Níveis e Quiz do episódio...', 'Loading the 3 Levels and Episode Quiz...')}</p>`;

  const detailed = await fetchEpisodeDetail(ep);
  const niveis = (isEnLang() && detailed && detailed.niveis_en) || (isEnLang() && ep.niveis_en) || (detailed && detailed.niveis) || ep.niveis || {};
  const livro = (detailed && detailed.livro_apoio) || ep.livro_apoio || null;
  const numStr = String(ep.numero).padStart(3, '0');
  const trainUrl = (ep.ferramenta_treino && ep.ferramenta_treino.url) || 'jogos.html';

  const iniText = typeof niveis.iniciante === 'object' ? niveis.iniciante.texto : niveis.iniciante;
  const sabText = typeof niveis.sabio === 'object' ? niveis.sabio.texto : niveis.sabio;
  const mesText = typeof niveis.mestre_positivo === 'object' ? niveis.mestre_positivo.texto : niveis.mestre_positivo;

  body.innerHTML = `
    <div class="ep-meta-row">
      <span class="badge badge-gold">IA Explica #${numStr}</span>
      <span class="badge">${escapeHtml(getEpTema(ep))}</span>
      <span class="badge badge-emerald">${escapeHtml(getEpVisual(ep))}</span>
    </div>
    <h2 style="font-size: 1.35rem; margin-bottom: 16px;">${escapeHtml(getEpTitle(ep))}</h2>

    <div class="level-box">
      <h4 style="color: var(--cyan);">${tr('🌱 Nível 1 • Iniciante', '🌱 Level 1 • Beginner')}</h4>
      <p>${escapeHtml(iniText || tr('Resumo em preparação.', 'Summary in preparation.'))}</p>
    </div>

    <div class="level-box sabio">
      <h4 style="color: var(--emerald);">${tr('🦉 Nível 2 • Sábio', '🦉 Level 2 • Sage')}</h4>
      <p>${escapeHtml(sabText || tr('Resumo em preparação.', 'Summary in preparation.'))}</p>
    </div>

    <div class="level-box mestre">
      <h4 style="color: var(--gold);">${tr('⚡ Nível 3 • Mestre Positivo', '⚡ Level 3 • Positive Master')}</h4>
      <p>${escapeHtml(mesText || tr('Resumo em preparação.', 'Summary in preparation.'))}</p>
    </div>

    ${buildCounterfactualHtml(ep, detailed, 'modal-cf')}

    ${
      livro
        ? `
      <div class="book-banner">
        <div>
          <div style="font-size: 0.74rem; font-weight: 800; color: var(--gold); letter-spacing: 0.08em;">${tr('📚 LIVRO RECOMENDADO', '📚 RECOMMENDED BOOK')}</div>
          <div style="font-weight: 800; font-size: 1.02rem; margin-top: 2px;">${escapeHtml(livro.titulo)}</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">${escapeHtml(livro.autor || '')}</div>
        </div>
        <a href="${escapeHtml(livro.url)}" target="_blank" rel="noopener" class="btn btn-gold btn-sm" data-track-book="${escapeHtml(livro.titulo)}" data-track-author="${escapeHtml(livro.autor || '')}" data-track-ep="${ep.numero}">
          ${tr('Ver na', 'View on')} ${escapeHtml(livro.plataforma || 'Amazon')} ↗
        </a>
      </div>
    `
        : ''
    }

    <div class="card-actions-row" style="margin-top: 18px;">
      <button class="btn btn-gold btn-sm" id="modal-pocket-btn">${tr('📱 Baixar Resumo de Bolso (1080x1920)', '📱 Download Pocket Summary (1080x1920)')}</button>
      <a href="${escapeHtml(trainUrl)}" class="btn btn-emerald btn-sm">${tr('🎮 Treinar essa habilidade agora', '🎮 Practice this skill now')}</a>
      <a href="teleprompter.html?ep=${ep.numero}" class="btn btn-sm">🎙️ Teleprompter</a>
      ${String(ep.youtube_video_id || '').trim() ? `<a href="https://www.youtube.com/watch?v=${encodeURIComponent(String(ep.youtube_video_id).trim())}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">▶ YouTube</a>` : ''}
    </div>

    <div id="modal-quiz-container"></div>
  `;

  const pocketBtn = document.getElementById('modal-pocket-btn');
  if (pocketBtn) pocketBtn.addEventListener('click', () => downloadPocketSummary(ep, detailed));

  initCounterfactualControls(body);

  const quizContainer = document.getElementById('modal-quiz-container');
  if (quizContainer) renderQuizSection(quizContainer, ep, detailed);
}

/* ==========================================================================
   Quiz Relâmpago (3 Perguntas) + Card Colecionável Digital
   ========================================================================== */
function getSavedQuizState(epNum) {
  try {
    const all = JSON.parse(localStorage.getItem('cotoco_quiz_state_v1') || '{}');
    return all[String(epNum)] || null;
  } catch (_) {
    return null;
  }
}

function saveQuizState(epNum, quizState) {
  try {
    const all = JSON.parse(localStorage.getItem('cotoco_quiz_state_v1') || '{}');
    if (quizState === null) {
      delete all[String(epNum)];
    } else {
      all[String(epNum)] = quizState;
    }
    localStorage.setItem('cotoco_quiz_state_v1', JSON.stringify(all));
  } catch (_) {}
}

function renderQuizSection(container, ep, detailed) {
  const questions = (detailed && detailed.quiz_questions) || ep.quiz_questions || [];
  if (questions.length === 0) {
    container.innerHTML = '';
    return;
  }

  const numStr = String(ep.numero).padStart(3, '0');
  const persisted = getSavedQuizState(ep.numero);
  const state = {
    answered: persisted && persisted.answers ? Object.keys(persisted.answers).length : 0,
    correct: persisted && typeof persisted.correct === 'number' ? persisted.correct : 0,
    answers: (persisted && persisted.answers) ? { ...persisted.answers } : {}
  };

  container.innerHTML = `
    <div class="quiz-box">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
        <div>
          <span class="badge badge-gold">${tr('⚡ QUIZ RELÂMPAGO', '⚡ LIGHTNING QUIZ')} • EP #${numStr}</span>
          <h4 style="margin-top: 6px; font-size: 1.05rem;">${tr('Responda 3 perguntas para desbloquear seu Card Colecionável Digital', 'Answer 3 questions to unlock your Digital Collectible Card')}</h4>
        </div>
        <span class="stat-pill stat-pill-cyan" data-quiz-score>0 / ${questions.length} ${tr('acertos', 'correct')}</span>
      </div>

      <div class="quiz-questions-list">
        ${questions
          .map(
            (q, qIdx) => {
              const qText = (isEnLang() && q.pergunta_en) ? q.pergunta_en : q.pergunta;
              const qOpts = (isEnLang() && Array.isArray(q.opcoes_en))
                ? q.opcoes_en
                : (isEnLang() && Array.isArray(q.alternativas_en))
                  ? q.alternativas_en
                  : (Array.isArray(q.opcoes) ? q.opcoes : Array.isArray(q.alternativas) ? q.alternativas : []);
              return `
          <div class="quiz-question-card" data-q="${qIdx}">
            <div style="font-weight: 700; font-size: 0.94rem;">${qIdx + 1}. ${escapeHtml(qText)}</div>
            <div class="quiz-options">
              ${qOpts
                .map(
                  (opt, oIdx) =>
                    `<button class="quiz-option" data-q="${qIdx}" data-opt="${oIdx}">${escapeHtml(opt)}</button>`
                )
                .join('')}
            </div>
            <div class="quiz-feedback" data-feedback="${qIdx}"></div>
          </div>
        `;
            }
          )
          .join('')}
      </div>

      <div class="quiz-result-area" style="margin-top: 14px;"></div>
    </div>
  `;

  const scoreBadge = container.querySelector('[data-quiz-score]');
  const resultArea = container.querySelector('.quiz-result-area');

  function applyQuestionAnswer(qIdx, optIdx, persist) {
    const qCard = container.querySelector(`.quiz-question-card[data-q="${qIdx}"]`);
    if (!qCard || qCard.dataset.done === '1') return;

    qCard.dataset.done = '1';
    const qData = questions[qIdx];
    const correctIdx = typeof qData.correta === 'number' ? qData.correta : qData.resposta_correta;
    const isRight = optIdx === correctIdx;

    if (persist) {
      state.answered += 1;
      if (isRight) state.correct += 1;
      state.answers[String(qIdx)] = optIdx;
      saveQuizState(ep.numero, { answers: state.answers, correct: state.correct });
    }

    qCard.querySelectorAll('.quiz-option').forEach((b, idx) => {
      b.disabled = true;
      if (idx === correctIdx) b.classList.add('correct');
      else if (idx === optIdx && !isRight) b.classList.add('wrong');
    });

    const fb = qCard.querySelector(`[data-feedback="${qIdx}"]`);
    if (fb) {
      const expText = (isEnLang() && qData.explicacao_en) ? qData.explicacao_en : (qData.explicacao || '');
      fb.textContent = `${isRight ? tr('✅ Correto!', '✅ Correct!') : tr('💡 Quase!', '💡 Almost!')} ${expText}`;
      fb.style.color = isRight ? 'var(--emerald)' : 'var(--gold)';
    }
  }

  // Restaurar estado salvo para sincronizar Home, Modal e Página do Episódio
  Object.keys(state.answers).forEach((qKey) => {
    applyQuestionAnswer(Number(qKey), Number(state.answers[qKey]), false);
  });
  if (scoreBadge) scoreBadge.textContent = `${state.correct} / ${questions.length} ${tr('acertos', 'correct')}`;
  if (state.answered === questions.length) {
    showQuizOutcome(resultArea, ep, state.correct, questions.length, () => {
      saveQuizState(ep.numero, null);
      renderQuizSection(container, ep, detailed);
    });
  }

  container.querySelectorAll('.quiz-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qIdx = Number(btn.getAttribute('data-q'));
      const optIdx = Number(btn.getAttribute('data-opt'));
      applyQuestionAnswer(qIdx, optIdx, true);

      if (scoreBadge) scoreBadge.textContent = `${state.correct} / ${questions.length} ${tr('acertos', 'correct')}`;

      if (state.answered === questions.length) {
        showQuizOutcome(resultArea, ep, state.correct, questions.length, () => {
          saveQuizState(ep.numero, null);
          renderQuizSection(container, ep, detailed);
        });
      }
    });
  });
}

function showQuizOutcome(resultArea, ep, correct, total, onRetry) {
  if (correct >= 2) {
    const newlyUnlocked = unlockCardForEpisode(ep.numero, false);
    if (newlyUnlocked) {
      addPositiveCoins(20);
    }
    awardQuizXp(ep.numero);

    const svgMarkup = buildCollectibleSvg(ep);
    resultArea.innerHTML = `
      <div class="collectible-wrap">
        <div style="flex: 1; min-width: 220px;">
          <span class="badge badge-emerald">${tr('🏆 CARD COLECIONÁVEL DESBLOQUEADO!', '🏆 COLLECTIBLE CARD UNLOCKED!')}</span>
          <h4 style="margin: 8px 0 6px; font-size: 1.1rem;">${tr(`Você acertou ${correct} de ${total} perguntas!`, `You got ${correct} out of ${total} questions right!`)}</h4>
          <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 12px;">
            ${tr(`+20 Moedas Positivas creditadas. Baixe seu Card Colecionável Digital do episódio #${String(ep.numero).padStart(3, '0')}.`, `+20 Positive Coins credited. Download your Digital Collectible Card for episode #${String(ep.numero).padStart(3, '0')}.`)}
          </p>
          <div class="card-actions-row">
            <button class="btn btn-gold btn-sm" data-dl-card-png>${tr('⬇️ Baixar Card (PNG)', '⬇️ Download Card (PNG)')}</button>
            <button class="btn btn-ghost btn-sm" data-dl-card-svg>${tr('⬇️ Baixar Vetor (SVG)', '⬇️ Download Vector (SVG)')}</button>
          </div>
        </div>
        <div class="collectible-preview">${svgMarkup}</div>
      </div>
    `;

    resultArea.querySelector('[data-dl-card-png]').addEventListener('click', () => {
      downloadSvgAsPng(svgMarkup, `card-cotocopositivo-ep-${String(ep.numero).padStart(3, '0')}.png`, 600, 820);
    });
    resultArea.querySelector('[data-dl-card-svg]').addEventListener('click', () => {
      const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
      triggerDownload(URL.createObjectURL(blob), `card-cotocopositivo-ep-${String(ep.numero).padStart(3, '0')}.svg`);
    });
  } else {
    resultArea.innerHTML = `
      <div class="glass-card-subtle" style="border-color: rgba(255, 215, 0, 0.35);">
        <p style="font-weight: 700; color: var(--gold);">${tr(`Você acertou ${correct} de ${total}. Acerte pelo menos 2 para desbloquear o Card Colecionável!`, `You got ${correct} out of ${total}. Get at least 2 right to unlock the Collectible Card!`)}</p>
        <button class="btn btn-sm" style="margin-top: 10px;" data-retry-quiz>${tr('🔄 Tentar Novamente', '🔄 Try Again')}</button>
      </div>
    `;
    resultArea.querySelector('[data-retry-quiz]').addEventListener('click', onRetry);
  }
}

function buildCollectibleSvg(ep) {
  const numStr = String(ep.numero).padStart(3, '0');
  const safeTitle = escapeHtml(ep.titulo).slice(0, 56);
  const safeTheme = escapeHtml(ep.tema || 'IA Explica');
  const safeBook = escapeHtml((ep.livro_apoio && ep.livro_apoio.titulo) || ep.livro_titulo || 'Curadoria Cotoco Positivo');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 492" width="100%" height="auto">
    <defs>
      <linearGradient id="cardBg_${numStr}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0A0E17"/>
        <stop offset="55%" stop-color="#111C33"/>
        <stop offset="100%" stop-color="#0A1424"/>
      </linearGradient>
      <linearGradient id="cardBorder_${numStr}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#00F0FF"/>
        <stop offset="50%" stop-color="#10B981"/>
        <stop offset="100%" stop-color="#FFD700"/>
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="352" height="484" rx="22" fill="url(#cardBg_${numStr})" stroke="url(#cardBorder_${numStr})" stroke-width="4"/>
    <rect x="20" y="20" width="142" height="28" rx="14" fill="rgba(255,215,0,0.16)" stroke="#FFD700" stroke-width="1.2"/>
    <text x="91" y="38" fill="#FFD700" font-family="system-ui,sans-serif" font-size="12" font-weight="800" text-anchor="middle">IA EXPLICA #${numStr}</text>
    <rect x="218" y="20" width="122" height="28" rx="14" fill="rgba(16,185,129,0.16)" stroke="#10B981" stroke-width="1.2"/>
    <text x="279" y="38" fill="#10B981" font-family="system-ui,sans-serif" font-size="11" font-weight="800" text-anchor="middle">DESBLOQUEADO</text>

    <!-- Mascote Robótico Vetorial @cotocopositivo -->
    <g transform="translate(80, 56) scale(0.9)">
      <path d="M110 30C100 16 88 21 92 7C106 9 110 21 110 30Z" fill="#10B981"/>
      <path d="M110 30C120 16 132 21 128 7C114 9 110 21 110 30Z" fill="#34D399"/>
      <circle cx="110" cy="32" r="6" fill="#FFD700"/>
      <line x1="110" y1="36" x2="110" y2="54" stroke="#00F0FF" stroke-width="4" stroke-linecap="round"/>
      <rect x="60" y="54" width="100" height="72" rx="26" fill="#152036" stroke="#00F0FF" stroke-width="3.5"/>
      <rect x="70" y="64" width="80" height="50" rx="16" fill="#0A0E17" stroke="#00F0FF" stroke-width="2"/>
      <ellipse cx="90" cy="86" rx="8" ry="10" fill="#00F0FF"/>
      <ellipse cx="130" cy="86" rx="8" ry="10" fill="#00F0FF"/>
      <path d="M98 99Q110 108 122 99" stroke="#10B981" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <rect x="68" y="136" width="84" height="62" rx="22" fill="#152036" stroke="#00F0FF" stroke-width="3.5"/>
      <rect x="88" y="150" width="44" height="28" rx="9" fill="#0A0E17" stroke="#10B981" stroke-width="2"/>
      <polygon points="112,154 103,165 110,165 107,174 118,162 111,162" fill="#FFD700"/>
      <path d="M152 150L174 134L184 114" stroke="#00F0FF" stroke-width="5" stroke-linecap="round"/>
      <circle cx="185" cy="110" r="9" fill="#10B981" stroke="#00F0FF" stroke-width="2"/>
    </g>

    <rect x="22" y="256" width="316" height="170" rx="16" fill="rgba(10,14,23,0.78)" stroke="rgba(0,240,255,0.3)" stroke-width="1.5"/>
    <text x="180" y="286" fill="#00F0FF" font-family="system-ui,sans-serif" font-size="12" font-weight="800" text-anchor="middle">${safeTheme.toUpperCase()}</text>
    <foreignObject x="34" y="296" width="292" height="72">
      <div xmlns="http://www.w3.org/1999/xhtml" style="color:#F8FAFC;font-family:system-ui,sans-serif;font-size:15px;font-weight:800;line-height:1.3;text-align:center;">
        ${safeTitle}
      </div>
    </foreignObject>
    <text x="180" y="390" fill="#94A3B8" font-family="system-ui,sans-serif" font-size="11" text-anchor="middle">LIVRO DE APOIO</text>
    <text x="180" y="410" fill="#FFD700" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle">${safeBook}</text>

    <text x="180" y="460" fill="#94A3B8" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle">@cotocopositivo • Card Colecionável</text>
  </svg>`;
}

function downloadSvgAsPng(svgString, filename, width, height) {
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);
    URL.revokeObjectURL(url);
    canvas.toBlob((blob) => {
      if (blob) triggerDownload(URL.createObjectURL(blob), filename);
    }, 'image/png');
  };
  img.src = url;
}

/* ==========================================================================
   Resumo de Bolso (1080x1920) via HTML5 Canvas
   ========================================================================== */
function downloadPocketSummary(ep, detailed) {
  awardPocketXp(ep.numero);
  trackEpisodeClick(ep, 'resumo_bolso');
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');

  // Fundo escuro futurista
  const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
  bg.addColorStop(0, '#0A0E17');
  bg.addColorStop(0.5, '#0F172A');
  bg.addColorStop(1, '#080C14');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1920);

  // Moldura neon
  ctx.strokeStyle = '#00F0FF';
  ctx.lineWidth = 4;
  roundRect(ctx, 32, 32, 1016, 1856, 36, false, true);

  // Cabeçalho
  ctx.fillStyle = '#FFD700';
  ctx.font = '800 28px system-ui, sans-serif';
  ctx.fillText(`@COTOCOPOSITIVO • IA EXPLICA #${String(ep.numero).padStart(3, '0')}`, 72, 104);

  // Mascote robótico minimalista no canto superior direito
  drawCanvasMascot(ctx, 880, 74, 0.72);

  // Título do Episódio
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '900 44px system-ui, sans-serif';
  let y = wrapCanvasText(ctx, ep.titulo, 72, 178, 760, 54);

  // Seção 3 Níveis
  y += 30;
  ctx.fillStyle = '#00F0FF';
  ctx.font = '800 28px system-ui, sans-serif';
  ctx.fillText('OS 3 NÍVEIS DO EPISÓDIO', 72, y);
  y += 24;

  const niveis = (detailed && detailed.niveis) || ep.niveis || {};
  const levelItems = [
    { label: 'NIVEL 1 • INICIANTE', color: '#00F0FF', text: typeof niveis.iniciante === 'object' ? niveis.iniciante.texto : niveis.iniciante },
    { label: 'NÍVEL 2 • SÁBIO', color: '#10B981', text: typeof niveis.sabio === 'object' ? niveis.sabio.texto : niveis.sabio },
    { label: 'NÍVEL 3 • MESTRE POSITIVO', color: '#FFD700', text: typeof niveis.mestre_positivo === 'object' ? niveis.mestre_positivo.texto : niveis.mestre_positivo }
  ];

  levelItems.forEach((item) => {
    ctx.fillStyle = 'rgba(16, 23, 38, 0.9)';
    ctx.strokeStyle = item.color;
    ctx.lineWidth = 3;
    roundRect(ctx, 72, y, 936, 200, 20, true, true);

    ctx.fillStyle = item.color;
    ctx.font = '800 24px system-ui, sans-serif';
    ctx.fillText(item.label, 100, y + 42);

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '500 24px system-ui, sans-serif';
    wrapCanvasText(ctx, item.text || '', 100, y + 84, 880, 32, 3);
    y += 220;
  });

  // Seção 4 Pilares do Livro
  y += 24;
  const livro = (detailed && detailed.livro_apoio) || ep.livro_apoio || {};
  const pilares = Array.isArray(livro.pilares) && livro.pilares.length > 0
    ? livro.pilares
    : [
        '1. Clareza de intenção e ambiente favorável.',
        '2. Microações consistentes de 2 minutos.',
        '3. Feedback imediato com dopamina limpa.',
        '4. Revisão diária com foco no essencial.'
      ];

  ctx.fillStyle = '#FFD700';
  ctx.font = '800 28px system-ui, sans-serif';
  ctx.fillText(`OS 4 PILARES DO LIVRO: ${(livro.titulo || 'Curadoria').toUpperCase()}`, 72, y);
  y += 24;

  pilares.slice(0, 4).forEach((pilar) => {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.strokeStyle = 'rgba(255, 215, 0, 0.45)';
    ctx.lineWidth = 2;
    roundRect(ctx, 72, y, 936, 118, 16, true, true);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 25px system-ui, sans-serif';
    wrapCanvasText(ctx, pilar, 100, y + 48, 880, 34, 2);
    y += 136;
  });

  // Rodapé
  ctx.fillStyle = '#94A3B8';
  ctx.font = '700 24px system-ui, sans-serif';
  ctx.fillText('RESUMO DE BOLSO • PORTAL @COTOCOPOSITIVO • NEUROCIÊNCIA & IA', 72, 1848);

  canvas.toBlob((blob) => {
    if (blob) {
      triggerDownload(
        URL.createObjectURL(blob),
        `resumo-bolso-ep-${String(ep.numero).padStart(3, '0')}-1080x1920.png`
      );
    }
  }, 'image/png');
}

function drawCanvasMascot(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#152036';
  ctx.strokeStyle = '#00F0FF';
  ctx.lineWidth = 4;
  roundRect(ctx, 0, 20, 110, 80, 24, true, true);
  ctx.fillStyle = '#0A0E17';
  roundRect(ctx, 12, 32, 86, 54, 16, true, true);
  ctx.fillStyle = '#00F0FF';
  ctx.beginPath();
  ctx.arc(36, 56, 8, 0, Math.PI * 2);
  ctx.arc(74, 56, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(55, 66, 14, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 10) {
  const words = String(text).split(/\s+/);
  let line = '';
  let lineCount = 0;

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = words[i];
      y += lineHeight;
      lineCount += 1;
      if (lineCount >= maxLines - 1) break;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }
  return y;
}

function triggerDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* ==========================================================================
   Estante Automática de Livros (/biblioteca.html)
   ========================================================================== */
let activeBookCategory = 'Todos';

function getBookCategory(ep) {
  if (ep.livro_apoio && ep.livro_apoio.categoria) return ep.livro_apoio.categoria;
  const tema = (ep.tema || '').toLowerCase();
  if (tema.includes('hábit') || tema.includes('foco')) return 'Hábitos';
  if (tema.includes('inov') || tema.includes('ia')) return 'Inovação';
  if (tema.includes('bio')) return 'Biografias';
  return 'Mentalidade';
}

function translateBookCategory(cat) {
  if (!isEnLang()) return cat;
  const map = {
    Todos: 'All',
    Mentalidade: 'Mindset',
    'Hábitos': 'Habits',
    'Inovação': 'Innovation',
    Biografias: 'Biographies'
  };
  return map[cat] || cat;
}

function initLibraryCategoryFilters(episodes) {
  const filterBar = document.getElementById('library-category-filters');
  const libraryGrid = document.getElementById('library-books-grid');
  if (!filterBar || !libraryGrid) return;

  const categories = ['Todos', 'Mentalidade', 'Hábitos', 'Inovação', 'Biografias'];
  filterBar.innerHTML = categories
    .map(
      (c) =>
        `<button class="filter-chip ${c === activeBookCategory ? 'active' : ''}" data-book-cat="${escapeHtml(c)}">${escapeHtml(translateBookCategory(c))}</button>`
    )
    .join('');

  filterBar.querySelectorAll('[data-book-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeBookCategory = btn.getAttribute('data-book-cat');
      initLibraryCategoryFilters(episodes);
      renderLibraryShelf(libraryGrid, episodes);
    });
  });
}

function renderLibraryShelf(container, episodes) {
  const allBooks = episodes.filter((ep) => ep.livro_apoio && ep.livro_apoio.titulo);
  let books =
    activeBookCategory === 'Todos'
      ? allBooks
      : allBooks.filter((ep) => getBookCategory(ep) === activeBookCategory);
  if (librarySearchQuery) {
    books = books.filter((ep) => {
      const l = ep.livro_apoio || {};
      const hay = `${l.titulo || ''} ${l.autor || ''} ${ep.tema || ''} ${ep.titulo || ''}`.toLowerCase();
      return hay.includes(librarySearchQuery);
    });
  }

  if (books.length === 0) {
    container.innerHTML = `<p class="section-subtitle">${tr('Nenhum livro encontrado nesta categoria no momento.', 'No books found in this category right now.')}</p>`;
    renderRelatedBooksShelf(allBooks[0], allBooks);
    return;
  }

  container.innerHTML = books
    .map((ep) => {
      const livro = ep.livro_apoio;
      const cat = getBookCategory(ep);
      const numStr = String(ep.numero).padStart(3, '0');
      const pilares = (isEnLang() && Array.isArray(livro.pilares_en) && livro.pilares_en.length)
        ? livro.pilares_en
        : (Array.isArray(livro.pilares) ? livro.pilares : []);
      const trainUrl = (ep.ferramenta_treino && ep.ferramenta_treino.url) || 'jogos.html';

      return `
        <article class="glass-card-subtle book-card">
          <div>
            <div class="book-cover-header">
              <div class="book-cover-top">
                <div style="display:flex;align-items:center;gap:8px;">
                  <img src="/public/brand/foto-perfil-1080x1080.jpg" alt="Shev — @cotocopositivo" class="ep-author-avatar" width="32" height="32">
                  <span class="badge badge-gold">EP #${numStr}</span>
                </div>
                <span class="badge badge-emerald">${escapeHtml(translateBookCategory(cat))}</span>
              </div>
              <div class="book-cover-title">${escapeHtml(getEpTitle(ep))}</div>
              <div class="book-cover-author">
                📚 ${tr('Obra:', 'Book:')} ${escapeHtml(livro.titulo)} — ${tr('Autor:', 'Author:')} ${escapeHtml(livro.autor || tr('Autor recomendado', 'Recommended author'))}
              </div>
            </div>
            <div class="ep-meta-row">
              <span class="badge">👤 ${tr('Pessoa em destaque:', 'Featured person:')} ${escapeHtml(getEpTema(ep))}</span>
            </div>

            <div style="font-size: 0.74rem; font-weight: 800; color: var(--cyan); letter-spacing: 0.08em; margin-top: 10px;">
              ${tr('OS 4 PILARES DA OBRA', 'THE 4 PILLARS OF THE BOOK')}
            </div>
            <ul class="pillars-list">
              ${pilares.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
            </ul>
          </div>

          <div class="card-actions-row" style="padding-top: 12px; border-top: 1px solid var(--border-subtle);">
            <a href="${escapeHtml(livro.url)}" target="_blank" rel="noopener" class="btn btn-gold btn-sm" data-track-book="${escapeHtml(livro.titulo)}" data-track-author="${escapeHtml(livro.autor || '')}" data-track-ep="${ep.numero}">
              ${tr('Comprar na', 'Buy on')} ${escapeHtml(livro.plataforma || 'Amazon')} ↗
            </a>
            <button class="btn btn-sm" data-lib-related="${ep.numero}">${tr('✨ Similares', '✨ Similar')}</button>
            <button class="btn btn-ghost btn-sm" data-lib-pocket="${ep.numero}">${tr('📱 Bolso', '📱 Pocket')}</button>
            <a href="${escapeHtml(trainUrl)}" class="btn btn-emerald btn-sm">${tr('🎮 Treinar', '🎮 Practice')}</a>
          </div>
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('button[data-lib-pocket]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const num = Number(btn.getAttribute('data-lib-pocket'));
      const ep = episodesCache.find((item) => item.numero === num);
      if (!ep) return;
      const detailed = await fetchEpisodeDetail(ep);
      downloadPocketSummary(ep, detailed);
    });
  });

  container.querySelectorAll('button[data-lib-related]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const num = Number(btn.getAttribute('data-lib-related'));
      const ep = allBooks.find((item) => item.numero === num);
      if (ep) renderRelatedBooksShelf(ep, allBooks);
    });
  });

  renderRelatedBooksShelf(books[0], allBooks);
}

/* ==========================================================================
   Eventos do Modal & Utilitários
   ========================================================================== */
document.addEventListener('click', (e) => {
  const modal = document.getElementById('episode-modal');
  if (!modal) return;
  if (e.target.id === 'episode-modal' || e.target.id === 'episode-modal-close') {
    modal.classList.remove('open');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('episode-modal');
    if (modal) modal.classList.remove('open');
  }
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ==========================================================================
   1. Rastreamento UTM & Cliques em Episódios/Livros (LocalStorage + Export)
   ========================================================================== */
const ANALYTICS_KEY = 'cotoco_analytics_v1';

function getAnalyticsStore() {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        utmSources: parsed.utmSources || {},
        utmHistory: Array.isArray(parsed.utmHistory) ? parsed.utmHistory : [],
        episodeClicks: parsed.episodeClicks || {},
        bookClicks: parsed.bookClicks || {}
      };
    }
  } catch (_) {}
  return { utmSources: {}, utmHistory: [], episodeClicks: {}, bookClicks: {} };
}

function saveAnalyticsStore(store) {
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(store));
  } catch (_) {}
}

function initUtmTracking() {
  const params = new URLSearchParams(window.location.search);
  const utmSource = (params.get('utm_source') || '').trim().toLowerCase();
  const utmMedium = (params.get('utm_medium') || '').trim().toLowerCase();

  if (utmSource) {
    const sessionFlag = `cotoco_utm_logged_${utmSource}`;
    if (!sessionStorage.getItem(sessionFlag)) {
      const store = getAnalyticsStore();
      store.utmSources[utmSource] = (store.utmSources[utmSource] || 0) + 1;
      store.utmHistory.unshift({
        source: utmSource,
        medium: utmMedium || 'direct',
        path: window.location.pathname,
        ts: new Date().toISOString()
      });
      store.utmHistory = store.utmHistory.slice(0, 200);
      saveAnalyticsStore(store);
      sessionStorage.setItem(sessionFlag, '1');
    }
  }

  // Deep link ?ep=56 abre o episódio automaticamente quando carregado
  const epParam = Number(params.get('ep'));
  if (epParam > 0) {
    const waitAndOpen = setInterval(() => {
      if (episodesCache.length > 0) {
        clearInterval(waitAndOpen);
        const found = episodesCache.find((e) => e.numero === epParam);
        if (found) openEpisodeModal(found);
      }
    }, 150);
    setTimeout(() => clearInterval(waitAndOpen), 5000);
  }
}

function trackEpisodeClick(ep, action = 'view') {
  if (!ep || !ep.numero) return;
  const store = getAnalyticsStore();
  const key = String(ep.numero);
  const prev = store.episodeClicks[key] || {
    numero: ep.numero,
    titulo: ep.titulo || `Episódio #${ep.numero}`,
    tema: ep.tema || 'Geral',
    clicks: 0
  };
  prev.clicks += 1;
  prev.lastAction = action;
  prev.lastAt = new Date().toISOString();
  store.episodeClicks[key] = prev;
  saveAnalyticsStore(store);
}

function trackBookClick(titulo, autor = '', epNum = null) {
  if (!titulo) return;
  const store = getAnalyticsStore();
  const prev = store.bookClicks[titulo] || {
    titulo,
    autor,
    ep: epNum,
    clicks: 0
  };
  prev.clicks += 1;
  prev.lastAt = new Date().toISOString();
  store.bookClicks[titulo] = prev;
  saveAnalyticsStore(store);
}

document.addEventListener('click', (e) => {
  const bookLink = e.target.closest('[data-track-book]');
  if (bookLink) {
    trackBookClick(
      bookLink.getAttribute('data-track-book'),
      bookLink.getAttribute('data-track-author') || '',
      Number(bookLink.getAttribute('data-track-ep')) || null
    );
  }
  const epLink = e.target.closest('[data-ep-track]');
  if (epLink) {
    const num = Number(epLink.getAttribute('data-ep-track'));
    const ep = episodesCache.find((item) => item.numero === num);
    if (ep) trackEpisodeClick(ep, 'teleprompter');
  }
});

window.CotocoAnalytics = {
  get: getAnalyticsStore,
  exportLog() {
    const payload = {
      exportedAt: new Date().toISOString(),
      ...getAnalyticsStore()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    triggerDownload(URL.createObjectURL(blob), `cotoco-analytics-${new Date().toISOString().slice(0, 10)}.json`);
  },
  reset() {
    localStorage.removeItem(ANALYTICS_KEY);
  },
  seedDemo() {
    const demo = {
      utmSources: {
        youtube: 42,
        instagram: 28,
        spotify_ia: 19,
        spotify_reflexoes: 11,
        facebook: 9
      },
      utmHistory: [
        { source: 'youtube', medium: 'bio_desc', path: '/', ts: new Date().toISOString() },
        { source: 'instagram', medium: 'bio', path: '/', ts: new Date().toISOString() }
      ],
      episodeClicks: {
        '56': { numero: 56, titulo: 'Como a Neuroplasticidade e a IA Reprogramam Hábitos em 21 Dias', tema: 'Neurociência', clicks: 34 },
        '55': { numero: 55, titulo: 'Rápido e Devagar: Como Evitar Vieses Cognitivos Usando Prompts Críticos', tema: 'IA & Produtividade', clicks: 27 },
        '54': { numero: 54, titulo: 'A Única Coisa: Foco Profundo Contra a Sobrecarga Digital', tema: 'Hábitos & Foco', clicks: 21 },
        '53': { numero: 53, titulo: 'Higiene da Dopamina: Recarregando a Mente sem Telas', tema: 'Bem-Estar Digital', clicks: 15 }
      },
      bookClicks: {
        'Hábitos Atômicos': { titulo: 'Hábitos Atômicos', autor: 'James Clear', ep: 56, clicks: 18 },
        'Rápido e Devagar: Duas Formas de Pensar': { titulo: 'Rápido e Devagar: Duas Formas de Pensar', autor: 'Daniel Kahneman', ep: 55, clicks: 14 },
        'A Única Coisa': { titulo: 'A Única Coisa', autor: 'Gary Keller', ep: 54, clicks: 11 },
        'Nação Dopamina': { titulo: 'Nação Dopamina', autor: 'Anna Lembke', ep: 53, clicks: 9 }
      }
    };
    saveAnalyticsStore(demo);
    return demo;
  }
};

/* ==========================================================================
   2. Gamificação de Patentes no Cabeçalho (LocalStorage)
   ========================================================================== */
const XP_KEY = 'cotoco_xp_points';

function getRankInfo(pts) {
  if (pts >= 150) {
    return { name: tr('Mestre Positivo', 'Positive Master'), icon: '👑', min: 150, next: null, pct: 100 };
  }
  if (pts >= 80) {
    return { name: tr('Sábio', 'Sage'), icon: '🦉', min: 80, next: 150, nextName: tr('Mestre Positivo', 'Positive Master'), pct: Math.round(((pts - 80) / 70) * 100) };
  }
  if (pts >= 30) {
    return { name: tr('Iniciante', 'Beginner'), icon: '⚡', min: 30, next: 80, nextName: tr('Sábio', 'Sage'), pct: Math.round(((pts - 30) / 50) * 100) };
  }
  return { name: tr('Visitante', 'Visitor'), icon: '🌱', min: 0, next: 30, nextName: tr('Iniciante', 'Beginner'), pct: Math.round((pts / 30) * 100) };
}

function initGamification() {
  const nav = document.querySelector('.nav-bar');
  if (!nav) return;

  let bar = document.getElementById('header-rank-bar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'header-rank-bar';
    bar.className = 'header-rank-bar';
    bar.setAttribute('aria-label', tr('Progresso de Patente no Portal', 'Portal Rank Progress'));
    nav.insertAdjacentElement('afterend', bar);
  }
  renderHeaderRankBar();
}

function renderHeaderRankBar() {
  const bar = document.getElementById('header-rank-bar');
  if (!bar) return;
  bar.setAttribute('aria-label', tr('Progresso de Patente no Portal', 'Portal Rank Progress'));

  const pts = Number(localStorage.getItem(XP_KEY) || 0);
  const rank = getRankInfo(pts);
  const nextLabel = rank.next
    ? tr(`Faltam ${rank.next - pts} pts para ${rank.nextName}`, `${rank.next - pts} pts left to ${rank.nextName}`)
    : tr('Patente Máxima Alcançada!', 'Max Rank Reached!');

  const certButtonHtml = pts >= 150
    ? `<a href="/certificado.html" class="rank-cert-btn">${tr('🏆 Emitir Certificado Mestre Positivo', '🏆 Claim Positive Master Certificate')}</a>`
    : '';

  bar.innerHTML = `
    <div class="rank-identity">
      <span class="rank-badge-pill">${rank.icon} ${rank.name}</span>
      <span style="color: var(--cyan);">${pts} pts</span>
    </div>
    <div class="rank-progress-wrap">
      <div class="rank-track" role="progressbar" aria-valuenow="${rank.pct}" aria-valuemin="0" aria-valuemax="100">
        <div class="rank-fill" style="width: ${Math.max(4, rank.pct)}%;"></div>
      </div>
      <span class="rank-next-label">${nextLabel}</span>
    </div>
    ${certButtonHtml}
  `;
}

function awardXpPoints(amount, reason = '') {
  const prevPts = Number(localStorage.getItem(XP_KEY) || 0);
  const prevRank = getRankInfo(prevPts).name;
  const nextPts = prevPts + amount;
  localStorage.setItem(XP_KEY, String(nextPts));
  renderHeaderRankBar();

  const newRank = getRankInfo(nextPts);
  if (newRank.name !== prevRank) {
    showCotocoToast(`🎉 Subiu de patente: ${newRank.icon} ${newRank.name}! (+${amount} pts)`);
  } else if (reason) {
    showCotocoToast(`+${amount} pts (${reason}) • Total: ${nextPts} pts`);
  }
}

function awardEpisodeXp(epNum) {
  const key = 'cotoco_xp_eps';
  const list = JSON.parse(localStorage.getItem(key) || '[]');
  if (!list.includes(epNum)) {
    list.push(epNum);
    localStorage.setItem(key, JSON.stringify(list));
    awardXpPoints(15, `Episódio #${epNum}`);
  }
}

function awardQuizXp(epNum) {
  const key = 'cotoco_xp_quizzes';
  const list = JSON.parse(localStorage.getItem(key) || '[]');
  if (!list.includes(epNum)) {
    list.push(epNum);
    localStorage.setItem(key, JSON.stringify(list));
    awardXpPoints(25, `Quiz EP #${epNum}`);
  }
}

function awardPocketXp(epNum) {
  const key = 'cotoco_xp_pockets';
  const list = JSON.parse(localStorage.getItem(key) || '[]');
  if (!list.includes(epNum)) {
    list.push(epNum);
    localStorage.setItem(key, JSON.stringify(list));
    awardXpPoints(10, `Resumo de Bolso #${epNum}`);
  }
}

function showCotocoToast(msg) {
  let toast = document.getElementById('cotoco-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cotoco-toast';
    toast.className = 'cotoco-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__cotocoToastTimer);
  window.__cotocoToastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ==========================================================================
   3. Botão "Dose Diária de Positividade" na Home
   ========================================================================== */
function initDailyDose() {
  const btn = document.getElementById('daily-dose-btn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    if (episodesCache.length === 0) {
      try {
        const res = await fetch(INDEX_URL);
        if (res.ok) {
          const data = await res.json();
          episodesCache = Array.isArray(data.episodios) ? data.episodios : [];
    const epCountEl = document.getElementById('ecosystem-episodes-count');
    if (epCountEl) epCountEl.textContent = String(episodesCache.length);
        }
      } catch (_) {}
    }
    if (episodesCache.length === 0) {
      showCotocoToast('Não foi possível sortear um episódio agora.');
      return;
    }
    const picked = episodesCache[Math.floor(Math.random() * episodesCache.length)];
    openDailyDoseModal(picked);
  });
}

function openDailyDoseModal(ep) {
  const modal = document.getElementById('episode-modal');
  const body = document.getElementById('episode-modal-body');
  if (!modal || !body) return;

  trackEpisodeClick(ep, 'dose_diaria');
  awardEpisodeXp(ep.numero);

  const numStr = String(ep.numero).padStart(3, '0');
  const niveis = ep.niveis || {};
  const historia = ep.resumo || (typeof niveis.iniciante === 'object' ? niveis.iniciante.texto : niveis.iniciante) || '';
  const dicaMestre = (typeof niveis.mestre_positivo === 'object' ? niveis.mestre_positivo.texto : niveis.mestre_positivo) || '';
  const portalUrl = `${window.location.origin}/?ep=${ep.numero}`;
  const shareText = `✨ Dose Diária @cotocopositivo (EP #${numStr}): "${ep.titulo}" — Dica do Mestre Positivo: ${dicaMestre} Acesse: ${portalUrl}`;

  modal.classList.add('open');
  body.innerHTML = `
    <div class="dose-card-animated">
      <div class="ep-meta-row">
        <span class="badge badge-gold">✨ DOSE DIÁRIA DE POSITIVIDADE</span>
        <span class="badge">EP #${numStr} • ${escapeHtml(ep.tema)}</span>
      </div>

      <h2 style="font-size: 1.38rem; margin-bottom: 12px; color: var(--text-main);">
        ${escapeHtml(ep.titulo)}
      </h2>

      <div class="level-box" style="margin-bottom: 12px;">
        <h4 style="color: var(--cyan);">📖 História Resumida</h4>
        <p>${escapeHtml(historia)}</p>
      </div>

      <div class="dose-master-tip">
        <div style="font-size: 0.76rem; font-weight: 800; color: var(--gold); letter-spacing: 0.08em; margin-bottom: 4px;">
          👑 DICA PRÁTICA DO MESTRE POSITIVO
        </div>
        <p style="font-size: 0.95rem; color: var(--text-main); line-height: 1.55;">
          ${escapeHtml(dicaMestre)}
        </p>
      </div>

      <div class="card-actions-row" style="margin-top: 16px;">
        <button class="btn btn-gold btn-sm" id="dose-copy-btn">📋 Copiar Dose + Link</button>
        <a href="https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}" target="_blank" rel="noopener" class="btn btn-emerald btn-sm">💬 Compartilhar no WhatsApp</a>
        <button class="btn btn-sm" id="dose-reroll-btn">🎲 Sortear Outra Dose</button>
        <button class="btn btn-ghost btn-sm" id="dose-open-full-btn">🧠 Ver 3 Níveis & Quiz</button>
      </div>
      <p id="dose-copy-feedback" style="font-size: 0.82rem; color: var(--emerald); margin-top: 8px; min-height: 18px; font-weight: 700;"></p>
    </div>
  `;

  const copyBtn = document.getElementById('dose-copy-btn');
  const fbEl = document.getElementById('dose-copy-feedback');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(shareText);
        if (fbEl) fbEl.textContent = '✅ Dose Diária e link copiados para a área de transferência!';
      } catch (_) {
        if (fbEl) fbEl.textContent = `🔗 Link: ${portalUrl}`;
      }
    });
  }

  const rerollBtn = document.getElementById('dose-reroll-btn');
  if (rerollBtn) {
    rerollBtn.addEventListener('click', () => {
      const others = episodesCache.filter((e) => e.numero !== ep.numero);
      const pool = others.length > 0 ? others : episodesCache;
      openDailyDoseModal(pool[Math.floor(Math.random() * pool.length)]);
    });
  }

  const fullBtn = document.getElementById('dose-open-full-btn');
  if (fullBtn) {
    fullBtn.addEventListener('click', () => openEpisodeModal(ep));
  }
}

/* ==========================================================================
   4. Biblioteca: Newsletter Própria + PDF Especial & Enquete Clube do Livro
   ========================================================================== */
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const statusEl = document.getElementById('newsletter-status');
  if (!form || !emailInput || !statusEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      statusEl.style.color = 'var(--gold)';
      statusEl.textContent = '⚠️ Digite um e-mail válido para liberar o Pack em PDF.';
      return;
    }

    const leads = JSON.parse(localStorage.getItem('cotoco_newsletter_leads') || '[]');
    if (!leads.some((l) => l.email === email)) {
      leads.push({ email, ts: new Date().toISOString() });
      localStorage.setItem('cotoco_newsletter_leads', JSON.stringify(leads));
    }

    if (NEWSLETTER_ENDPOINT) {
      try {
        await fetch(NEWSLETTER_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email, source: 'biblioteca_pack_10_aprendizados' })
        });
      } catch (_) {}
    }

    const pdfBlob = generateMestresPdfBlob();
    triggerDownload(URL.createObjectURL(pdfBlob), 'pack-10-aprendizados-mestres-positivos.pdf');
    statusEl.style.color = 'var(--emerald)';
    statusEl.textContent = `✅ E-mail (${email}) registrado! O download do seu Pack em PDF começou agora.`;
    emailInput.value = '';
    awardXpPoints(10, 'Pack Mestres Positivos');
  });
}

function generateMestresPdfBlob() {
  const lines = [
    '@COTOCOPOSITIVO - PACK ESPECIAL DO CLUBE DO LIVRO',
    'OS 10 MAIORES APRENDIZADOS DOS MESTRES POSITIVOS',
    '----------------------------------------------------------------',
    '1. Microacoes de 2 minutos vencem a inercia do cortex pre-frontal.',
    '2. Mielinizacao: repeticao diaria transforma esforco em piloto automatico.',
    '3. Sistema 1 vs Sistema 2: use prompts criticos antes de decidir no impulso.',
    '4. A Unica Coisa: proteja seu primeiro bloco matinal de foco profundo.',
    '5. Efeito Domino: uma prioridade alinhada simplifica todas as outras.',
    '6. Higiene da Dopamina: pausas sem telas recalibram seus receptores D2.',
    '7. Arquitetura de Ambiente: alto atrito para distracao, baixo atrito para habitos.',
    '8. Ancora Matinal: luz solar natural nos primeiros 15 minutos do dia.',
    '9. Feedback Limpo: celebre pequenas vitorias para fixar circuitos neurais.',
    '10. Clareza com IA: use a IA como espelho socratico, nao como ruido.',
    '----------------------------------------------------------------',
    'Portal Oficial: https://cotocopositivo.vercel.app'
  ];

  const sanitizePdfText = (t) => t.replace(/[()\\]/g, '\\$&');
  let streamContent = 'BT\n/F1 14 Tf\n50 770 Td\n';
  lines.forEach((line, idx) => {
    const fontSize = idx === 0 ? 15 : idx === 1 ? 12 : 10;
    streamContent += `/F1 ${fontSize} Tf\n(${sanitizePdfText(line)}) Tj\n0 -24 Td\n`;
  });
  streamContent += 'ET';

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += obj;
  });

  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
  return new Blob([pdf], { type: 'application/pdf' });
}

function initBookClubPoll() {
  const container = document.getElementById('book-club-poll');
  const totalEl = document.getElementById('poll-total-votes');
  if (!container) return;

  const POLL_KEY = 'cotoco_book_poll_v1';
  const USER_VOTE_KEY = 'cotoco_book_user_vote';
  const books = [
    {
      id: 'essencialismo',
      title: 'Essencialismo',
      titleEn: 'Essencialismo (Essentialism)',
      author: 'Greg McKeown',
      desc: 'A disciplinada busca por menos para fazer apenas o que realmente importa.',
      descEn: 'The disciplined pursuit of less to focus only on what truly matters.'
    },
    {
      id: 'meditacoes',
      title: 'Meditações',
      titleEn: 'Meditações (Meditations)',
      author: 'Marco Aurélio',
      desc: 'Estoicismo prático para manter serenidade, foco e clareza sob pressão.',
      descEn: 'Practical stoicism to stay calm, focused, and clear under pressure.'
    },
    {
      id: 'poder_agora',
      title: 'O Poder do Agora',
      titleEn: 'O Poder do Agora (The Power of Now)',
      author: 'Eckhart Tolle',
      desc: 'Como silenciar o ruído mental e ancorar sua energia no momento presente.',
      descEn: 'How to silence mental noise and anchor your energy in the present moment.'
    }
  ];

  const loadVotes = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(POLL_KEY) || 'null');
      if (saved && typeof saved === 'object') return saved;
    } catch (_) {}
    return { essencialismo: 14, meditacoes: 11, poder_agora: 9 };
  };

  const render = () => {
    const votes = loadVotes();
    const userVote = localStorage.getItem(USER_VOTE_KEY);
    const total = books.reduce((sum, b) => sum + (votes[b.id] || 0), 0);
    if (totalEl) totalEl.textContent = `${total} ${tr('votos', 'votes')}`;

    container.innerHTML = books
      .map((b) => {
        const count = votes[b.id] || 0;
        const pct = total > 0 ? Math.round((count / total) * 100) : 0;
        const isVoted = userVote === b.id;
        return `
          <div class="poll-option-card ${isVoted ? 'voted' : ''}">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span class="badge ${isVoted ? 'badge-emerald' : 'badge-gold'}">${pct}%</span>
                <span style="font-size:0.78rem;color:var(--text-muted);">${count} ${tr('votos', 'votes')}</span>
              </div>
              <h3 style="font-size:1.08rem;margin:10px 0 4px;">${escapeHtml(isEnLang() && b.titleEn ? b.titleEn : b.title)}</h3>
              <div style="font-size:0.82rem;color:var(--cyan);font-weight:700;margin-bottom:6px;">${escapeHtml(b.author)}</div>
              <p style="font-size:0.84rem;color:var(--text-muted);">${escapeHtml(isEnLang() ? b.descEn : b.desc)}</p>
            </div>
            <div>
              <div class="poll-bar-track" style="margin-bottom:10px;">
                <div class="poll-bar-fill" style="width:${pct}%;"></div>
              </div>
              <button class="btn ${isVoted ? 'btn-emerald' : 'btn-sm'} btn-sm" style="width:100%;" data-poll-vote="${b.id}">
                ${isVoted ? tr('✓ Seu Voto Atual', '✓ Your Current Vote') : tr('Votar neste Livro', 'Vote for this Book')}
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('[data-poll-vote]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-poll-vote');
        const currentVotes = loadVotes();
        const prevVote = localStorage.getItem(USER_VOTE_KEY);
        if (prevVote && prevVote !== chosen && currentVotes[prevVote] > 0) {
          currentVotes[prevVote] -= 1;
        }
        if (prevVote !== chosen) {
          currentVotes[chosen] = (currentVotes[chosen] || 0) + 1;
          localStorage.setItem(POLL_KEY, JSON.stringify(currentVotes));
          localStorage.setItem(USER_VOTE_KEY, chosen);
          showCotocoToast(tr('🗳️ Voto registrado no Clube do Livro!', '🗳️ Vote recorded in the Book Club!'));
        }
        render();
      });
    });
  };

  window.__cotocoRenderPoll = render;
  render();
}


/* ==========================================================================
   ONDA 2: Comparador Contrafactual, Deck Super Trunfo, Biblioteca Inteligente
   & Sugestão de Histórias da Comunidade
   ========================================================================== */
function getCounterfactualData(ep, detailed) {
  const cf = (detailed && detailed.counterfactual) || ep.counterfactual;
  if (cf) {
    const sem = isEnLang()
      ? (cf.sem_en || cf.without_invention_en || cf.sem || cf.without_invention)
      : (cf.sem || cf.without_invention);
    const com = isEnLang()
      ? (cf.com_en || cf.with_invention_en || cf.com || cf.with_invention)
      : (cf.com || cf.with_invention);
    if (sem && com) {
      return {
        titulo_sem: isEnLang() ? (cf.titulo_sem_en || 'The World Without This Invention') : (cf.titulo_sem || 'O Mundo Sem Essa Invenção'),
        sem,
        titulo_com: isEnLang() ? (cf.titulo_com_en || 'The Real Impact Achieved') : (cf.titulo_com || 'O Impacto Real Alcançado'),
        com
      };
    }
  }
  return {
    titulo_sem: tr('O Mundo Sem Essa Invenção', 'The World Without This Invention'),
    sem: tr(
      `Sem os princípios de ${ep.tema || 'neurociência aplicada'} deste episódio, dependeríamos apenas de tentativa e erro, com maior desgaste emocional e sobrecarga mental.`,
      `Without the principles of ${getEpTema(ep) || 'applied neuroscience'} from this episode, we would rely only on trial and error, with greater emotional wear and mental overload.`
    ),
    titulo_com: tr('O Impacto Real Alcançado', 'The Real Impact Achieved'),
    com: tr(
      `Aplicando o protocolo prático do EP #${String(ep.numero).padStart(3, '0')}, transformamos conhecimento científico em microações diárias de alto impacto positivo.`,
      `Applying the practical protocol from EP #${String(ep.numero).padStart(3, '0')}, we turn scientific knowledge into high-impact positive daily micro-actions.`
    )
  };
}

function buildCounterfactualHtml(ep, detailed, uid = 'cf') {
  const cf = getCounterfactualData(ep, detailed);
  return `
    <div class="counterfactual-card" data-cf-root="${uid}">
      <div class="counterfactual-header">
        <div>
          <span class="badge">${tr('⚖️ CENÁRIO CONTRAFACTUAL', '⚖️ COUNTERFACTUAL SCENARIO')}</span>
          <h4 style="font-size: 1.02rem; margin-top: 6px;">${tr('E Se Não Tivesse Acontecido?', 'What If It Had Never Happened?')}</h4>
        </div>
        <div class="counterfactual-toggle-btns">
          <button type="button" class="cf-mode-btn" data-cf-btn="sem">${tr('🌪️ Mundo Sem', '🌪️ World Without')}</button>
          <button type="button" class="cf-mode-btn active-emerald" data-cf-btn="com">${tr('🚀 Impacto Real', '🚀 Real Impact')}</button>
        </div>
      </div>

      <div class="counterfactual-stage">
        <div class="cf-panel cf-panel-coral" data-cf-panel="sem" style="display: none;">
          <div style="font-size: 0.78rem; font-weight: 800; color: #FDA4AF; letter-spacing: 0.06em; margin-bottom: 6px;">
            🌪️ ${escapeHtml(cf.titulo_sem || tr('O MUNDO SEM ESSA INVENÇÃO', 'THE WORLD WITHOUT THIS INVENTION')).toUpperCase()}
          </div>
          <p style="font-size: 0.92rem; color: var(--text-main); line-height: 1.55;">${escapeHtml(cf.sem)}</p>
        </div>
        <div class="cf-panel cf-panel-emerald" data-cf-panel="com">
          <div style="font-size: 0.78rem; font-weight: 800; color: var(--gold); letter-spacing: 0.06em; margin-bottom: 6px;">
            🚀 ${escapeHtml(cf.titulo_com || tr('O IMPACTO REAL ALCANÇADO', 'THE REAL IMPACT ACHIEVED')).toUpperCase()}
          </div>
          <p style="font-size: 0.92rem; color: var(--text-main); line-height: 1.55;">${escapeHtml(cf.com)}</p>
        </div>
      </div>

      <div class="cf-slider-wrap">
        <span style="font-size: 0.76rem; color: #FDA4AF; font-weight: 700;">${tr('Sem', 'Without')}</span>
        <input type="range" min="0" max="100" value="100" class="cf-range-slider" data-cf-slider aria-label="${tr('Alternar entre Mundo Sem e Impacto Real', 'Toggle between World Without and Real Impact')}">
        <span style="font-size: 0.76rem; color: var(--emerald); font-weight: 700;">${tr('Impacto', 'Impact')}</span>
      </div>
    </div>
  `;
}

function initCounterfactualControls(scopeEl) {
  if (!scopeEl) return;
  scopeEl.querySelectorAll('[data-cf-root]').forEach((root) => {
    const semPanel = root.querySelector('[data-cf-panel="sem"]');
    const comPanel = root.querySelector('[data-cf-panel="com"]');
    const btnSem = root.querySelector('[data-cf-btn="sem"]');
    const btnCom = root.querySelector('[data-cf-btn="com"]');
    const slider = root.querySelector('[data-cf-slider]');

    const setMode = (showCom) => {
      if (semPanel) semPanel.style.display = showCom ? 'none' : 'block';
      if (comPanel) comPanel.style.display = showCom ? 'block' : 'none';
      if (btnSem) btnSem.classList.toggle('active-coral', !showCom);
      if (btnCom) btnCom.classList.toggle('active-emerald', showCom);
      if (slider) slider.value = showCom ? '100' : '0';
    };

    if (btnSem) btnSem.addEventListener('click', () => setMode(false));
    if (btnCom) btnCom.addEventListener('click', () => setMode(true));
    if (slider) {
      slider.addEventListener('input', () => {
        setMode(Number(slider.value) >= 50);
      });
    }
  });
}

function getCardData(ep) {
  const card = ep.collector_card || {};
  return {
    nome: card.nome || card.inventor_name || `Guardião EP #${String(ep.numero).padStart(3, '0')}`,
    inventor: card.inventor || card.inventor_name || (ep.livro_apoio && ep.livro_apoio.autor) || '@cotocopositivo',
    raridade: card.raridade || card.rarity || 'Rara',
    criatividade: Number(card.criatividade ?? card.creativity ?? 88),
    persistencia: Number(card.persistencia ?? card.persistence ?? 90),
    impacto_social: Number(card.impacto_social ?? card.social_impact ?? 92)
  };
}

function unlockCardForEpisode(epNum, silent = false) {
  const unlocked = JSON.parse(localStorage.getItem('cotoco_unlocked_cards') || '[]');
  if (!unlocked.includes(epNum)) {
    unlocked.push(epNum);
    localStorage.setItem('cotoco_unlocked_cards', JSON.stringify(unlocked));
    const deckGrid = document.getElementById('ia-deck-grid');
    if (deckGrid && episodesCache.length > 0) renderDeckGrid(deckGrid, episodesCache);
    if (!silent) showCotocoToast(`🃏 Carta do EP #${String(epNum).padStart(3, '0')} adicionada ao Meu Deck!`);
    return true;
  }
  return false;
}

function initIaTabs() {
  const tabBtns = document.querySelectorAll('[data-ia-tab]');
  const episodesPane = document.getElementById('ia-tab-episodios');
  const deckPane = document.getElementById('ia-tab-deck');
  if (tabBtns.length === 0 || !episodesPane || !deckPane) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-ia-tab');
      tabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      episodesPane.style.display = target === 'episodios' ? 'block' : 'none';
      deckPane.style.display = target === 'deck' ? 'block' : 'none';
      if (target === 'deck') {
        const deckGrid = document.getElementById('ia-deck-grid');
        if (deckGrid && episodesCache.length > 0) renderDeckGrid(deckGrid, episodesCache);
      }
    });
  });
}

function buildMiniMascotSvg() {
  return `<svg width="68" height="68" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="110" cy="32" r="6" fill="#FFD700"/>
    <line x1="110" y1="36" x2="110" y2="54" stroke="#00F0FF" stroke-width="4" stroke-linecap="round"/>
    <rect x="60" y="54" width="100" height="72" rx="26" fill="#152036" stroke="#00F0FF" stroke-width="4"/>
    <rect x="70" y="64" width="80" height="50" rx="16" fill="#0A0E17" stroke="#00F0FF" stroke-width="2"/>
    <ellipse cx="90" cy="86" rx="8" ry="10" fill="#00F0FF"/>
    <ellipse cx="130" cy="86" rx="8" ry="10" fill="#00F0FF"/>
    <path d="M98 99Q110 108 122 99" stroke="#10B981" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="68" y="136" width="84" height="60" rx="22" fill="#152036" stroke="#00F0FF" stroke-width="4"/>
    <polygon points="112,152 103,164 110,164 107,174 118,161 111,161" fill="#FFD700"/>
    <path d="M152 150L174 134L184 114" stroke="#00F0FF" stroke-width="5" stroke-linecap="round"/>
    <circle cx="185" cy="110" r="9" fill="#10B981" stroke="#00F0FF" stroke-width="2"/>
  </svg>`;
}

function renderDeckGrid(container, episodes) {
  const unlocked = JSON.parse(localStorage.getItem('cotoco_unlocked_cards') || '[]');
  const countEl = document.getElementById('deck-count-badge');
  if (countEl) countEl.textContent = `${unlocked.length}/${episodes.length}`;

  container.innerHTML = episodes
    .map((ep) => {
      const isUnlocked = unlocked.includes(ep.numero);
      const numStr = String(ep.numero).padStart(3, '0');
      const card = getCardData(ep);

      if (!isUnlocked) {
        return `
          <article class="trunfo-card locked">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge">EP #${numStr}</span>
              <span style="font-size:0.75rem;color:var(--text-muted);font-weight:700;">🔒 Bloqueada</span>
            </div>
            <div class="trunfo-avatar-wrap">${buildMiniMascotSvg()}</div>
            <div>
              <h4 style="font-size:1rem;color:var(--text-muted);">Carta Misteriosa #${numStr}</h4>
              <p style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">
                Conclua a leitura ou o quiz do episódio "${escapeHtml(ep.titulo.slice(0, 42))}..." para desbloquear.
              </p>
            </div>
            <button class="btn btn-ghost btn-sm" data-deck-open="${ep.numero}">🧠 Ler & Desbloquear</button>
          </article>
        `;
      }

      return `
        <article class="trunfo-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="badge badge-gold">EP #${numStr} • ${escapeHtml(card.raridade)}</span>
            <span class="badge badge-emerald">✓ Conquistada</span>
          </div>
          <div class="trunfo-avatar-wrap">${buildMiniMascotSvg()}</div>
          <div>
            <h4 style="font-size:1.05rem;color:var(--gold);">${escapeHtml(card.nome)}</h4>
            <div style="font-size:0.8rem;color:var(--cyan);font-weight:700;">${escapeHtml(card.inventor)}</div>
          </div>
          <div class="trunfo-stats">
            <div class="trunfo-stat-row">
              <div class="trunfo-stat-label"><span>Criatividade</span><span>${card.criatividade}</span></div>
              <div class="trunfo-stat-bar"><div class="trunfo-stat-fill" style="width:${card.criatividade}%;"></div></div>
            </div>
            <div class="trunfo-stat-row">
              <div class="trunfo-stat-label"><span>Persistência</span><span>${card.persistencia}</span></div>
              <div class="trunfo-stat-bar"><div class="trunfo-stat-fill" style="width:${card.persistencia}%;"></div></div>
            </div>
            <div class="trunfo-stat-row">
              <div class="trunfo-stat-label"><span>Impacto Social</span><span>${card.impacto_social}</span></div>
              <div class="trunfo-stat-bar"><div class="trunfo-stat-fill" style="width:${card.impacto_social}%;"></div></div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('[data-deck-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const num = Number(btn.getAttribute('data-deck-open'));
      const ep = episodesCache.find((e) => e.numero === num);
      if (ep) openEpisodeModal(ep);
    });
  });
}

function renderRelatedBooksShelf(baseEp, allBooks) {
  const shelf = document.getElementById('related-books-shelf');
  if (!shelf || !baseEp || !baseEp.livro_apoio) return;

  const baseCat = getBookCategory(baseEp);
  const baseBookTitle = (baseEp.livro_apoio.titulo || '').trim().toLowerCase();
  const seenBooks = new Set([baseBookTitle]);
  const deduped = (list) =>
    list.filter((e) => {
      const key = ((e.livro_apoio && e.livro_apoio.titulo) || '').trim().toLowerCase();
      if (!key || seenBooks.has(key)) return false;
      seenBooks.add(key);
      return true;
    });
  const sameCat = deduped(allBooks.filter((e) => e.numero !== baseEp.numero && getBookCategory(e) === baseCat));
  const fallbackPool = deduped(allBooks.filter((e) => e.numero !== baseEp.numero));
  const related = [...sameCat, ...fallbackPool].slice(0, 3);

  shelf.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
      <div>
        <span class="badge badge-gold">${tr('✨ QUEM LEU', '✨ READERS OF')} "${escapeHtml(baseEp.livro_apoio.titulo.toUpperCase())}" ${tr('TAMBÉM GOSTOU', 'ALSO LIKED')}</span>
        <p class="section-subtitle" style="font-size:0.86rem;margin-top:4px;">
          ${tr('Cruzamento automático na categoria', 'Automatic match in category')} <strong>${escapeHtml(translateBookCategory(baseCat))}</strong> ${tr('com links afiliados oficiais:', 'with official affiliate links:')}
        </p>
      </div>
    </div>
    <div class="related-books-grid">
      ${related
        .map((ep) => {
          const l = ep.livro_apoio;
          return `
            <div class="glass-card-subtle" style="padding:14px;">
              <span class="badge badge-emerald">${escapeHtml(translateBookCategory(getBookCategory(ep)))}</span>
              <h4 style="font-size:1rem;margin:8px 0 4px;">${escapeHtml(l.titulo)}</h4>
              <div style="font-size:0.82rem;color:var(--gold);margin-bottom:10px;">${escapeHtml(l.autor || '')}</div>
              <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener" class="btn btn-gold btn-sm" data-track-book="${escapeHtml(l.titulo)}" data-track-author="${escapeHtml(l.autor || '')}" data-track-ep="${ep.numero}">
                ${tr('Ver na', 'View on')} ${escapeHtml(l.plataforma || 'Amazon')} ↗
              </a>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function initCommunityStoryForm() {
  const form = document.getElementById('community-story-form');
  const statusEl = document.getElementById('community-story-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = (document.getElementById('story-title')?.value || '').trim();
    const reference = (document.getElementById('story-reference')?.value || '').trim();
    const category = (document.getElementById('story-category')?.value || 'Inovação').trim();
    const reason = (document.getElementById('story-reason')?.value || '').trim();
    const author = (document.getElementById('story-author')?.value || 'Comunidade @cotocopositivo').trim();

    if (title.length < 5 || reference.length < 3 || reason.length < 10) {
      statusEl.style.color = 'var(--gold)';
      statusEl.textContent = '⚠️ Preencha o título (mín. 5 caracteres), referência e motivo inspirador (mín. 10 caracteres).';
      return;
    }

    const KEY = 'cotoco_community_suggestions';
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    const item = {
      id: `sug_${Date.now()}`,
      tema: category,
      titulo_sugerido: title,
      prioridade: 'alta',
      livro_referencia: reference,
      motivo_comunidade: reason,
      autor_sugestao: author,
      status: 'pendente_aprovacao',
      criado_em: new Date().toISOString()
    };
    list.unshift(item);
    localStorage.setItem(KEY, JSON.stringify(list));

    statusEl.style.color = 'var(--emerald)';
    statusEl.textContent = '✅ História positiva enviada para a curadoria! Ela já está pronta para aprovação em 1 clique no /admin.';
    form.reset();
    awardXpPoints(15, 'Sugestão da Comunidade');
  });
}
