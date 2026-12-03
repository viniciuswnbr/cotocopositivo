(function () {
  'use strict';

  var PALETTE = {
    bg: '#FFFFFF',
    deep: '#082F49',
    accent: '#0284C7'
  };

  var FORMATS = {
    stories: { width: 1080, height: 1920, label: 'Stories' },
    feed: { width: 1080, height: 1350, label: 'Feed' }
  };

  var FALLBACK_REFLECTIONS = [
    {
      vitoria: 'Troquei a pressa por um micro-passo consciente hoje',
      habito: 'Regra dos 2 minutos para destravar a mente',
      clareza: 9,
      palavra: 'CONSTÂNCIA'
    },
    {
      vitoria: 'Escolhi responder com lucidez em vez de reagir no automático',
      habito: 'Pausa de 3 respirações antes de decisões importantes',
      clareza: 8,
      palavra: 'PRESENÇA'
    },
    {
      vitoria: 'Fechei o dia celebrando o progresso real, não a perfeição',
      habito: 'Registro diário de uma pequena vitória',
      clareza: 9,
      palavra: 'CLAREZA'
    }
  ];

  var state = {
    step: 0,
    format: 'stories',
    vitoria: 'Mantive minha rotina de foco e calma nesta semana',
    habito: 'Leitura de 15 minutos longe das telas',
    clareza: 8,
    palavra: 'CONSISTÊNCIA',
    sourceLabel: 'Retrospectiva Pessoal'
  };

  function getEl(id) {
    return document.getElementById(id);
  }

  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [''];
    var lines = [];
    var current = words[0];

    for (var i = 1; i < words.length; i += 1) {
      var candidate = current + ' ' + words[i];
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function getCurrentMonthLabel() {
    try {
      return new Date()
        .toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
        .toUpperCase();
    } catch (_err) {
      return 'RETROSPECTIVA';
    }
  }

  function renderCard() {
    var canvas = getEl('wrapped-canvas');
    if (!canvas) return;
    var fmt = FORMATS[state.format] || FORMATS.stories;
    canvas.width = fmt.width;
    canvas.height = fmt.height;

    var ctx = canvas.getContext('2d');
    var W = fmt.width;
    var H = fmt.height;
    var isStories = state.format === 'stories';
    var padX = 88;
    var contentW = W - padX * 2;
    var fontStack = "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";

    // Fundo branco puro obrigatório (#FFFFFF)
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, W, H);

    // Moldura minimalista em azul profundo e barra superior em azul vibrante
    ctx.fillStyle = PALETTE.accent;
    ctx.fillRect(0, 0, W, 14);

    ctx.strokeStyle = PALETTE.deep;
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 36, 42, W - 72, H - 84, 36);
    ctx.stroke();

    // Cabeçalho do cartão
    var y = isStories ? 132 : 106;
    ctx.fillStyle = PALETTE.accent;
    drawRoundedRect(ctx, padX, y, 320, 48, 24);
    ctx.fill();

    ctx.fillStyle = PALETTE.bg;
    ctx.font = '700 22px ' + fontStack;
    ctx.textBaseline = 'middle';
    ctx.fillText('WRAPPED DE CLAREZA', padX + 26, y + 25);

    ctx.fillStyle = PALETTE.deep;
    ctx.font = '600 22px ' + fontStack;
    ctx.textAlign = 'right';
    ctx.fillText(getCurrentMonthLabel(), W - padX, y + 25);
    ctx.textAlign = 'left';

    // Título principal
    y += isStories ? 104 : 84;
    ctx.fillStyle = PALETTE.deep;
    ctx.font = '800 ' + (isStories ? 64 : 54) + 'px ' + fontStack;
    ctx.textBaseline = 'top';
    ctx.fillText('Minha Semana', padX, y);
    y += isStories ? 76 : 64;
    ctx.fillStyle = PALETTE.accent;
    ctx.fillText('em Perspectiva.', padX, y);

    y += isStories ? 94 : 74;
    ctx.fillStyle = PALETTE.accent;
    ctx.fillRect(padX, y, 120, 6);

    // Bloco 1: Principal vitória
    y += isStories ? 64 : 44;
    ctx.fillStyle = PALETTE.accent;
    ctx.font = '700 22px ' + fontStack;
    ctx.fillText('01 · PRINCIPAL VITÓRIA DA SEMANA', padX, y);

    y += 42;
    ctx.fillStyle = PALETTE.deep;
    ctx.font = '700 ' + (isStories ? 40 : 34) + 'px ' + fontStack;
    var vitoriaLines = wrapLines(ctx, state.vitoria || '—', contentW).slice(0, 3);
    var lineH1 = isStories ? 52 : 44;
    for (var i = 0; i < vitoriaLines.length; i += 1) {
      ctx.fillText(vitoriaLines[i], padX, y + i * lineH1);
    }
    y += vitoriaLines.length * lineH1 + (isStories ? 38 : 26);

    ctx.fillStyle = PALETTE.deep;
    ctx.fillRect(padX, y, contentW, 2);

    // Bloco 2: Hábito fortalecedor
    y += isStories ? 48 : 34;
    ctx.fillStyle = PALETTE.accent;
    ctx.font = '700 22px ' + fontStack;
    ctx.fillText('02 · HÁBITO QUE MAIS ME FORTALECEU', padX, y);

    y += 42;
    ctx.fillStyle = PALETTE.deep;
    ctx.font = '700 ' + (isStories ? 38 : 32) + 'px ' + fontStack;
    var habitoLines = wrapLines(ctx, state.habito || '—', contentW).slice(0, 3);
    var lineH2 = isStories ? 50 : 42;
    for (var j = 0; j < habitoLines.length; j += 1) {
      ctx.fillText(habitoLines[j], padX, y + j * lineH2);
    }
    y += habitoLines.length * lineH2 + (isStories ? 38 : 26);

    ctx.fillStyle = PALETTE.deep;
    ctx.fillRect(padX, y, contentW, 2);

    // Bloco 3: Nota de clareza mental 1-10
    y += isStories ? 48 : 34;
    ctx.fillStyle = PALETTE.accent;
    ctx.font = '700 22px ' + fontStack;
    ctx.fillText('03 · ÍNDICE DE CLAREZA MENTAL', padX, y);

    y += 46;
    var score = Math.max(1, Math.min(10, Number(state.clareza) || 8));
    var segGap = 12;
    var segAreaW = contentW - 180;
    var segW = (segAreaW - segGap * 9) / 10;
    var segH = isStories ? 34 : 28;

    for (var s = 1; s <= 10; s += 1) {
      var sx = padX + (s - 1) * (segW + segGap);
      if (s <= score) {
        ctx.fillStyle = PALETTE.accent;
        drawRoundedRect(ctx, sx, y, segW, segH, 8);
        ctx.fill();
      } else {
        ctx.strokeStyle = PALETTE.deep;
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, sx, y, segW, segH, 8);
        ctx.stroke();
      }
    }

    ctx.fillStyle = PALETTE.deep;
    ctx.font = '800 ' + (isStories ? 52 : 44) + 'px ' + fontStack;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(score + '/10', W - padX, y + segH / 2);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    // Bloco 4: Palavra-guia em destaque (#082F49 + #FFFFFF + #0284C7)
    var boxH = isStories ? 220 : 176;
    var boxY = H - (isStories ? 410 : 320);
    ctx.fillStyle = PALETTE.deep;
    drawRoundedRect(ctx, padX, boxY, contentW, boxH, 28);
    ctx.fill();

    ctx.fillStyle = PALETTE.accent;
    drawRoundedRect(ctx, padX, boxY, 16, boxH, 8);
    ctx.fill();

    ctx.fillStyle = PALETTE.bg;
    ctx.font = '700 21px ' + fontStack;
    ctx.fillText('04 · PALAVRA-GUIA PARA O PRÓXIMO MÊS', padX + 46, boxY + (isStories ? 44 : 32));

    var word = String(state.palavra || 'CLAREZA').trim().toUpperCase();
    var wordFontSize = word.length > 14 ? (isStories ? 48 : 42) : (isStories ? 64 : 54);
    ctx.fillStyle = PALETTE.bg;
    ctx.font = '800 ' + wordFontSize + 'px ' + fontStack;
    ctx.fillText(word, padX + 46, boxY + (isStories ? 98 : 76));

    // Assinatura discreta @cotocopositivo
    var footerY = H - 120;
    ctx.fillStyle = PALETTE.deep;
    ctx.font = '700 28px ' + fontStack;
    ctx.fillText('@cotocopositivo', padX, footerY);

    ctx.fillStyle = PALETTE.accent;
    ctx.font = '600 22px ' + fontStack;
    ctx.textAlign = 'right';
    ctx.fillText('cotocopositivo.vercel.app/wrapped', W - padX, footerY + 4);
    ctx.textAlign = 'left';
  }

  function syncUiFromState() {
    var inVitoria = getEl('input-vitoria');
    var inHabito = getEl('input-habito');
    var inPalavra = getEl('input-palavra');

    if (inVitoria && inVitoria.value !== state.vitoria) inVitoria.value = state.vitoria;
    if (inHabito && inHabito.value !== state.habito) inHabito.value = state.habito;
    if (inPalavra && inPalavra.value !== state.palavra) inPalavra.value = state.palavra;

    getEl('mini-vitoria').textContent = state.vitoria || '—';
    getEl('mini-habito').textContent = state.habito || '—';
    getEl('mini-clareza').textContent = state.clareza + ' / 10';
    getEl('mini-palavra').textContent = (state.palavra || '—').toUpperCase();

    var scoreButtons = document.querySelectorAll('.score-btn');
    for (var i = 0; i < scoreButtons.length; i += 1) {
      var val = Number(scoreButtons[i].getAttribute('data-score'));
      scoreButtons[i].classList.toggle('selected', val === Number(state.clareza));
    }

    var cards = document.querySelectorAll('.question-card');
    for (var c = 0; c < cards.length; c += 1) {
      cards[c].classList.toggle('active', c === state.step);
    }

    var dots = document.querySelectorAll('.step-dot');
    for (var d = 0; d < dots.length; d += 1) {
      dots[d].classList.toggle('active', d === state.step);
      dots[d].classList.toggle('done', d < state.step);
    }

    getEl('step-counter').textContent = 'Pergunta ' + (state.step + 1) + ' de 4';
    getEl('btn-prev').disabled = state.step === 0;
    getEl('btn-next').textContent = state.step === 3 ? 'Atualizar Cartão ✓' : 'Próxima →';

    var downloadBtn = getEl('btn-download');
    if (downloadBtn) {
      downloadBtn.textContent =
        state.format === 'stories'
          ? '📥 Baixar Cartão para Stories'
          : '📥 Baixar Cartão para Feed';
    }

    renderCard();
  }

  function buildShareUrl() {
    var params = new URLSearchParams();
    if (state.vitoria) params.set('vitoria', state.vitoria);
    if (state.habito) params.set('habito', state.habito);
    params.set('clareza', String(state.clareza));
    if (state.palavra) params.set('palavra', state.palavra);
    return window.location.origin + '/wrapped?' + params.toString();
  }

  function setStatus(msg) {
    var el = getEl('status-msg');
    if (!el) return;
    el.textContent = msg;
    if (msg) {
      setTimeout(function () {
        if (el.textContent === msg) el.textContent = '';
      }, 3600);
    }
  }

  function loadQueryParams() {
    var params = new URLSearchParams(window.location.search);
    if (params.has('vitoria')) state.vitoria = params.get('vitoria').slice(0, 90);
    if (params.has('habito')) state.habito = params.get('habito').slice(0, 80);
    if (params.has('clareza')) {
      var n = parseInt(params.get('clareza'), 10);
      if (n >= 1 && n <= 10) state.clareza = n;
    }
    if (params.has('palavra')) state.palavra = params.get('palavra').slice(0, 24);
  }

  function generateFromTodayReflection() {
    var hintEl = getEl('today-source-hint');
    if (hintEl) hintEl.textContent = 'Buscando reflexão de hoje...';

    fetch('/public/data/ia-explica/index.json')
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        var list = Array.isArray(data && data.episodios) ? data.episodios : [];
        if (!list.length) throw new Error('Sem episódios');
        var dayIndex = new Date().getDate() % list.length;
        var ep = list[dayIndex] || list[0];
        var microAction =
          (ep.niveis && ep.niveis.iniciante) ||
          ep.resumo ||
          'Pratiquei uma microação de 2 minutos com presença.';

        state.vitoria = ep.titulo ? ep.titulo.slice(0, 90) : FALLBACK_REFLECTIONS[0].vitoria;
        state.habito = microAction.split('.')[0].slice(0, 80);
        state.clareza = 9;
        state.palavra = (ep.tema || 'CLAREZA').split(/\s+/)[0].toUpperCase().slice(0, 24);
        state.step = 3;
        syncUiFromState();

        if (hintEl) hintEl.textContent = 'Gerado com IA Explica #' + ep.numero;
        setStatus('Cartão gerado com a Reflexão de Hoje!');
      })
      .catch(function () {
        var idx = new Date().getDate() % FALLBACK_REFLECTIONS.length;
        var item = FALLBACK_REFLECTIONS[idx];
        state.vitoria = item.vitoria;
        state.habito = item.habito;
        state.clareza = item.clareza;
        state.palavra = item.palavra;
        state.step = 3;
        syncUiFromState();
        if (hintEl) hintEl.textContent = 'Gerado com a curadoria diária @cotocopositivo';
        setStatus('Cartão gerado com a Reflexão de Hoje!');
      });
  }

  function revealTripwireOffer() {
    var card = getEl('tripwire-offer');
    if (!card) return;
    var checkoutBtn = getEl('tripwire-checkout-btn');
    if (checkoutBtn) {
      var checkoutUrl =
        typeof window.COTOCO_FUNNEL !== 'undefined' &&
        typeof window.COTOCO_FUNNEL.buildCheckoutUrl === 'function'
          ? window.COTOCO_FUNNEL.buildCheckoutUrl({
              defaults: {
                utm_source: 'cotocopositivo',
                utm_medium: 'wrapped_post_download',
                utm_campaign: 'desafio_30_dias'
              }
            })
          : '/desafio-30-dias';
      checkoutBtn.setAttribute('href', checkoutUrl);
    }

    if (card.hasAttribute('hidden')) {
      card.removeAttribute('hidden');
      requestAnimationFrame(function () {
        card.classList.add('is-visible');
      });
      setTimeout(function () {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 180);
    }
  }

  function downloadCard() {
    var canvas = getEl('wrapped-canvas');
    if (!canvas) return;
    var fileName =
      state.format === 'stories'
        ? 'cotocopositivo-wrapped-stories.png'
        : 'cotocopositivo-wrapped-feed.png';

    var triggerLink = function (href) {
      var a = document.createElement('a');
      a.href = href;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };

    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob(function (blob) {
        if (!blob) {
          triggerLink(canvas.toDataURL('image/png'));
          setStatus('Cartão salvo em PNG (' + FORMATS[state.format].label + ')!');
          revealTripwireOffer();
          return;
        }
        var url = URL.createObjectURL(blob);
        triggerLink(url);
        setTimeout(function () {
          URL.revokeObjectURL(url);
        }, 2000);
        setStatus('Cartão salvo em PNG (' + FORMATS[state.format].label + ')!');
        revealTripwireOffer();
      }, 'image/png');
    } else {
      triggerLink(canvas.toDataURL('image/png'));
      setStatus('Cartão salvo em PNG!');
      revealTripwireOffer();
    }
  }

  function shareCard() {
    var canvas = getEl('wrapped-canvas');
    var shareUrl = buildShareUrl();
    var shareText =
      'Meu Wrapped @cotocopositivo — Clareza ' +
      state.clareza +
      '/10 · Palavra-guia: ' +
      String(state.palavra || 'CLAREZA').toUpperCase() +
      '. Crie o seu:';

    var fallbackShare = function () {
      var wpp = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(shareText + ' ' + shareUrl);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).catch(function () {});
      }
      window.open(wpp, '_blank', 'noopener');
      setStatus('Link copiado e pronto para compartilhar!');
    };

    if (navigator.share && canvas && typeof canvas.toBlob === 'function') {
      canvas.toBlob(function (blob) {
        if (blob && typeof File === 'function') {
          var file = new File([blob], 'cotocopositivo-wrapped.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            navigator
              .share({
                title: 'Meu Wrapped @cotocopositivo',
                text: shareText,
                url: shareUrl,
                files: [file]
              })
              .then(function () {
                setStatus('Cartão compartilhado!');
              })
              .catch(function () {
                fallbackShare();
              });
            return;
          }
        }
        navigator
          .share({
            title: 'Meu Wrapped @cotocopositivo',
            text: shareText,
            url: shareUrl
          })
          .catch(function () {
            fallbackShare();
          });
      }, 'image/png');
      return;
    }

    fallbackShare();
  }

  function initScoreButtons() {
    var grid = getEl('score-grid');
    if (!grid) return;
    for (var n = 1; n <= 10; n += 1) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'score-btn';
      btn.setAttribute('data-score', String(n));
      btn.textContent = String(n);
      btn.addEventListener('click', (function (scoreVal) {
        return function () {
          state.clareza = scoreVal;
          syncUiFromState();
        };
      })(n));
      grid.appendChild(btn);
    }
  }

  function bindEvents() {
    getEl('input-vitoria').addEventListener('input', function (e) {
      state.vitoria = e.target.value;
      syncUiFromState();
    });

    getEl('input-habito').addEventListener('input', function (e) {
      state.habito = e.target.value;
      syncUiFromState();
    });

    getEl('input-palavra').addEventListener('input', function (e) {
      state.palavra = e.target.value;
      syncUiFromState();
    });

    var chipGroups = document.querySelectorAll('.chips');
    for (var i = 0; i < chipGroups.length; i += 1) {
      chipGroups[i].addEventListener('click', function (e) {
        var btn = e.target.closest('.chip');
        if (!btn) return;
        var targetId = this.getAttribute('data-target');
        var input = getEl(targetId);
        if (!input) return;
        input.value = btn.textContent.trim();
        input.dispatchEvent(new Event('input'));
      });
    }

    var dots = document.querySelectorAll('.step-dot');
    for (var d = 0; d < dots.length; d += 1) {
      dots[d].addEventListener('click', function () {
        state.step = Number(this.getAttribute('data-step'));
        syncUiFromState();
      });
    }

    var jumps = document.querySelectorAll('.mini-stat');
    for (var j = 0; j < jumps.length; j += 1) {
      jumps[j].addEventListener('click', function () {
        state.step = Number(this.getAttribute('data-jump'));
        syncUiFromState();
      });
    }

    getEl('btn-prev').addEventListener('click', function () {
      if (state.step > 0) {
        state.step -= 1;
        syncUiFromState();
      }
    });

    getEl('btn-next').addEventListener('click', function () {
      if (state.step < 3) {
        state.step += 1;
      } else {
        setStatus('Cartão atualizado com suas respostas!');
      }
      syncUiFromState();
    });

    var formatTabs = document.querySelectorAll('.format-tab');
    for (var f = 0; f < formatTabs.length; f += 1) {
      formatTabs[f].addEventListener('click', function () {
        for (var k = 0; k < formatTabs.length; k += 1) {
          formatTabs[k].classList.remove('active');
          formatTabs[k].setAttribute('aria-selected', 'false');
        }
        this.classList.add('active');
        this.setAttribute('aria-selected', 'true');
        state.format = this.getAttribute('data-format') || 'stories';
        syncUiFromState();
      });
    }

    getEl('btn-today-reflection').addEventListener('click', generateFromTodayReflection);
    getEl('btn-download').addEventListener('click', downloadCard);
    getEl('btn-share').addEventListener('click', shareCard);
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadQueryParams();
    initScoreButtons();
    bindEvents();
    syncUiFromState();
  });
})();
