(function () {
  'use strict';

  var STORAGE_KEY = 'cotoco_gerador_habito_v1';

  var PRESETS = [
    {
      id: 'sem-celular',
      label: 'Acordar sem celular',
      time: '07:00',
      micro: 'Beber 1 copo de água e abrir a janela antes de tocar no celular.'
    },
    {
      id: 'planejamento',
      label: '5 min de planejamento',
      time: '08:30',
      micro: 'Anotar em um papel a ÚNICA prioridade inegociável do dia.'
    },
    {
      id: 'leitura',
      label: 'Leitura diária',
      time: '21:30',
      micro: 'Ler 2 páginas de um livro físico com o celular em outro cômodo.'
    },
    {
      id: 'caminhada',
      label: 'Caminhada leve',
      time: '17:30',
      micro: 'Calçar o tênis e caminhar por 2 minutos sem metas de ritmo.'
    }
  ];

  var DAY_FOCUSES = [
    'Quebrar o atrito inicial',
    'Repetir no mesmo gatilho',
    'Blindar contra distrações',
    'Nunca falhar 2 dias seguidos',
    'Manter os 2 min mesmo sem energia',
    'Celebrar a constância',
    'Fechar a semana e revisar'
  ];

  var state = {
    presetId: 'sem-celular',
    habit: PRESETS[0].label,
    time: PRESETS[0].time,
    micro: PRESETS[0].micro,
    days: [false, false, false, false, false, false, false],
    generated: false
  };

  function getEl(id) {
    return document.getElementById(id);
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed.habit === 'string' && Array.isArray(parsed.days) && parsed.days.length === 7) {
        state = {
          presetId: parsed.presetId || 'custom',
          habit: parsed.habit,
          time: parsed.time || '07:00',
          micro: parsed.micro || '',
          days: parsed.days.map(Boolean),
          generated: Boolean(parsed.generated)
        };
        return true;
      }
    } catch (_err) {
      // ignore storage errors
    }
    return false;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // ignore storage errors
    }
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

  function countDone() {
    var total = 0;
    for (var i = 0; i < state.days.length; i += 1) {
      if (state.days[i]) total += 1;
    }
    return total;
  }

  function renderCanvas() {
    var canvas = getEl('habit-canvas');
    if (!canvas) return;
    var W = 1080;
    var H = 1350;
    canvas.width = W;
    canvas.height = H;

    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    // Moldura editorial minimalista
    ctx.strokeStyle = 'rgba(8, 47, 73, 0.14)';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 36);
    ctx.stroke();

    // Cabeçalho
    ctx.fillStyle = '#0284C7';
    ctx.font = '800 25px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('COMPROMISSO DE 7 DIAS', 96, 130);

    ctx.fillStyle = 'rgba(8, 47, 73, 0.55)';
    ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('@cotocopositivo', W - 96, 130);
    ctx.textAlign = 'left';

    ctx.strokeStyle = 'rgba(8, 47, 73, 0.12)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(96, 166);
    ctx.lineTo(W - 96, 166);
    ctx.stroke();

    // Badge horário gatilho
    drawRoundedRect(ctx, 96, 206, 360, 54, 27);
    ctx.fillStyle = 'rgba(2, 132, 199, 0.1)';
    ctx.fill();
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#0284C7';
    ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('GATILHO DIÁRIO • ' + (state.time || '07:00'), 126, 241);

    // Hábito âncora
    ctx.fillStyle = '#082F49';
    ctx.font = '800 58px "Plus Jakarta Sans", system-ui, sans-serif';
    var habitLines = wrapLines(ctx, state.habit, W - 192).slice(0, 2);
    var hy = 336;
    for (var i = 0; i < habitLines.length; i += 1) {
      ctx.fillText(habitLines[i], 96, hy);
      hy += 70;
    }

    // Bloco Micro-versão 2 minutos
    var microTop = Math.max(hy + 22, 460);
    drawRoundedRect(ctx, 96, microTop, W - 192, 210, 28);
    ctx.fillStyle = '#082F49';
    ctx.fill();

    ctx.fillStyle = '#38BDF8';
    ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('MICRO-VERSÃO DE 2 MINUTOS', 136, microTop + 54);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 31px "Plus Jakarta Sans", system-ui, sans-serif';
    var microLines = wrapLines(ctx, state.micro, W - 272).slice(0, 3);
    var my = microTop + 106;
    for (var m = 0; m < microLines.length; m += 1) {
      ctx.fillText(microLines[m], 136, my);
      my += 42;
    }

    // Tracker Visual 7 Dias
    var gridTop = microTop + 265;
    ctx.fillStyle = '#0284C7';
    ctx.font = '800 23px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('RASTREADOR VISUAL • SEMANA 01', 96, gridTop);

    var done = countDone();
    ctx.fillStyle = 'rgba(8, 47, 73, 0.7)';
    ctx.font = '700 23px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(done + ' / 7 dias concluídos', W - 96, gridTop);
    ctx.textAlign = 'left';

    var cellGap = 16;
    var totalW = W - 192;
    var cellW = (totalW - cellGap * 6) / 7;
    var cellY = gridTop + 34;
    var cellH = 152;

    for (var d = 0; d < 7; d += 1) {
      var cx = 96 + d * (cellW + cellGap);
      var isDone = Boolean(state.days[d]);
      drawRoundedRect(ctx, cx, cellY, cellW, cellH, 20);
      ctx.fillStyle = isDone ? '#0284C7' : 'rgba(2, 132, 199, 0.06)';
      ctx.fill();
      ctx.strokeStyle = isDone ? '#0284C7' : 'rgba(8, 47, 73, 0.16)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = isDone ? 'rgba(255,255,255,0.85)' : 'rgba(8, 47, 73, 0.6)';
      ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('DIA', cx + cellW / 2, cellY + 46);

      ctx.fillStyle = isDone ? '#FFFFFF' : '#082F49';
      ctx.font = '800 38px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('0' + (d + 1), cx + cellW / 2, cellY + 94);

      ctx.fillStyle = isDone ? '#FFFFFF' : '#0284C7';
      ctx.font = '800 26px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(isDone ? '✓' : '○', cx + cellW / 2, cellY + 132);
    }
    ctx.textAlign = 'left';

    // Frase de compromisso no rodapé
    var noteTop = cellY + cellH + 56;
    drawRoundedRect(ctx, 96, noteTop, W - 192, 128, 22);
    ctx.fillStyle = 'rgba(2, 132, 199, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.28)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#082F49';
    ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('“Consistência vence intensidade. Comece com 2 minutos.”', 132, noteTop + 74);

    // Rodapé
    ctx.fillStyle = 'rgba(8, 47, 73, 0.52)';
    ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('cotocopositivo.vercel.app/gerador-de-habito', 96, H - 94);
  }

  function renderPresets() {
    var container = getEl('preset-list');
    if (!container) return;
    container.innerHTML = '';

    PRESETS.forEach(function (preset) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-chip' + (state.presetId === preset.id ? ' is-active' : '');
      btn.textContent = preset.label;
      btn.addEventListener('click', function () {
        state.presetId = preset.id;
        state.habit = preset.label;
        state.time = preset.time;
        state.micro = preset.micro;
        syncInputs();
        renderPresets();
      });
      container.appendChild(btn);
    });

    var customBtn = document.createElement('button');
    customBtn.type = 'button';
    customBtn.className = 'preset-chip' + (state.presetId === 'custom' ? ' is-active' : '');
    customBtn.textContent = '+ Campo livre';
    customBtn.addEventListener('click', function () {
      state.presetId = 'custom';
      renderPresets();
      var habitInput = getEl('habit-name');
      if (habitInput) {
        habitInput.focus();
        habitInput.select();
      }
    });
    container.appendChild(customBtn);
  }

  function syncInputs() {
    var habitInput = getEl('habit-name');
    var timeInput = getEl('habit-time');
    var microInput = getEl('habit-micro');
    if (habitInput) habitInput.value = state.habit;
    if (timeInput) timeInput.value = state.time;
    if (microInput) microInput.value = state.micro;
  }

  function renderTracker() {
    var grid = getEl('tracker-grid');
    if (!grid) return;
    grid.innerHTML = '';

    for (var i = 0; i < 7; i += 1) {
      (function (idx) {
        var isDone = Boolean(state.days[idx]);
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'day-card' + (isDone ? ' is-done' : '');
        card.setAttribute('aria-pressed', isDone ? 'true' : 'false');

        var top = document.createElement('div');
        top.className = 'day-top';

        var num = document.createElement('span');
        num.className = 'day-num';
        num.textContent = 'Dia 0' + (idx + 1);

        var status = document.createElement('span');
        status.className = 'day-check';
        status.textContent = isDone ? '✓ Feito' : 'Marcar';

        top.appendChild(num);
        top.appendChild(status);

        var focus = document.createElement('p');
        focus.className = 'day-focus';
        focus.textContent = DAY_FOCUSES[idx];

        card.appendChild(top);
        card.appendChild(focus);

        card.addEventListener('click', function () {
          state.days[idx] = !state.days[idx];
          saveState();
          renderPlan();
        });

        grid.appendChild(card);
      })(i);
    }
  }

  function renderPlan() {
    var planSection = getEl('plan-section');
    if (!planSection) return;
    if (!state.generated) {
      planSection.classList.add('is-hidden');
      return;
    }

    planSection.classList.remove('is-hidden');
    var summaryHabit = getEl('plan-summary-habit');
    var summaryTime = getEl('plan-summary-time');
    var summaryMicro = getEl('plan-summary-micro');
    var progressLabel = getEl('plan-progress-label');
    var progressFill = getEl('plan-progress-fill');

    if (summaryHabit) summaryHabit.textContent = state.habit;
    if (summaryTime) summaryTime.textContent = state.time || '07:00';
    if (summaryMicro) summaryMicro.textContent = state.micro;

    var done = countDone();
    if (progressLabel) progressLabel.textContent = done + ' de 7 dias concluídos';
    if (progressFill) progressFill.style.width = Math.round((done / 7) * 100) + '%';

    renderTracker();
    renderCanvas();
  }

  function handleGenerate(event) {
    if (event) event.preventDefault();
    var habitInput = getEl('habit-name');
    var timeInput = getEl('habit-time');
    var microInput = getEl('habit-micro');

    var habitVal = habitInput ? habitInput.value.trim() : '';
    var timeVal = timeInput ? timeInput.value.trim() : '';
    var microVal = microInput ? microInput.value.trim() : '';

    state.habit = habitVal || PRESETS[0].label;
    state.time = timeVal || '07:00';
    state.micro = microVal || 'Executar a versão mínima de 2 minutos logo após o gatilho.';
    state.generated = true;

    saveState();
    renderPlan();

    var planSection = getEl('plan-section');
    if (planSection) {
      planSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleDownloadPng() {
    var canvas = getEl('habit-canvas');
    if (!canvas) return;
    renderCanvas();
    var link = document.createElement('a');
    link.download = 'plano-habito-7-dias-cotocopositivo.png';
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleReset() {
    state.days = [false, false, false, false, false, false, false];
    saveState();
    renderPlan();
  }

  function init() {
    var hadSaved = loadState();
    renderPresets();
    syncInputs();

    var habitInput = getEl('habit-name');
    if (habitInput) {
      habitInput.addEventListener('input', function () {
        state.presetId = 'custom';
        renderPresets();
      });
    }

    var timeChips = document.querySelectorAll('[data-time-preset]');
    for (var i = 0; i < timeChips.length; i += 1) {
      timeChips[i].addEventListener('click', function () {
        var val = this.getAttribute('data-time-preset');
        var timeInput = getEl('habit-time');
        if (timeInput && val) {
          timeInput.value = val;
        }
      });
    }

    var form = getEl('habit-form');
    if (form) form.addEventListener('submit', handleGenerate);

    var downloadBtn = getEl('habit-download-btn');
    if (downloadBtn) downloadBtn.addEventListener('click', handleDownloadPng);

    var resetBtn = getEl('habit-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', handleReset);

    if (hadSaved && state.generated) {
      renderPlan();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
