(function () {
  'use strict';

  var STORAGE_KEY = 'cotoco_dia1_gratis_v1';

  var DEFAULT_STATE = {
    checks: {
      manha_agua: false,
      manha_tarefa: false,
      tarde_ruido: false,
      noite_vitoria: false,
      noite_telas: false
    },
    unicaTarefa: '',
    vitoriaNoite: ''
  };

  function isEn() {
    return window.CotocoI18n && window.CotocoI18n.getLanguage() === 'en';
  }

  var WEEKS = [
    {
      title: 'Semana 1 (Dias 01–07) • Limpeza de Ruído & Âncora Matinal',
      titleEn: 'Week 1 (Days 01–07) • Noise Cleanup & Morning Anchor',
      days: [
        { day: 1, label: 'Dia 01 — Limpeza de Ruído & Prioridade Única', labelEn: 'Day 01 — Noise Cleanup & Single Priority', unlocked: true },
        { day: 2, label: 'Dia 02 — Jejum de Dopamina na 1ª Hora', labelEn: 'Day 02 — 1st-Hour Dopamine Fast' },
        { day: 3, label: 'Dia 03 — Ambiente Sem Atrito', labelEn: 'Day 03 — Friction-Free Environment' },
        { day: 4, label: 'Dia 04 — Regra dos 2 Minutos', labelEn: 'Day 04 — The 2-Minute Rule' },
        { day: 5, label: 'Dia 05 — Bloco Único de 25 Min', labelEn: 'Day 05 — Single 25-Min Focus Block' },
        { day: 6, label: 'Dia 06 — Higiene das Notificações', labelEn: 'Day 06 — Notification Hygiene' },
        { day: 7, label: 'Dia 07 — Revisão Semanal em 5 Min', labelEn: 'Day 07 — 5-Min Weekly Review' }
      ]
    },
    {
      title: 'Semana 2 (Dias 08–14) • Foco Profundo & Execução Limpa',
      titleEn: 'Week 2 (Days 08–14) • Deep Focus & Clean Execution',
      days: [
        { day: 8, label: 'Dia 08 — Corte de Multitarefa', labelEn: 'Day 08 — Cut Multitasking' },
        { day: 9, label: 'Dia 09 — Matriz de Energia Real', labelEn: 'Day 09 — Real Energy Matrix' },
        { day: 10, label: 'Dia 10 — Dizer Não Sem Culpa', labelEn: 'Day 10 — Say No Without Guilt' },
        { day: 11, label: 'Dia 11 — Lote de Mensagens (2 Janelas)', labelEn: 'Day 11 — Message Batching (2 Windows)' },
        { day: 12, label: 'Dia 12 — Clareza Antes do Almoço', labelEn: 'Day 12 — Clarity Before Lunch' },
        { day: 13, label: 'Dia 13 — Protocolo Anti-Procrastinação', labelEn: 'Day 13 — Anti-Procrastination Protocol' },
        { day: 14, label: 'Dia 14 — Balanço de Metade da Jornada', labelEn: 'Day 14 — Mid-Journey Check-In' }
      ]
    },
    {
      title: 'Semana 3 (Dias 15–21) • Estoicismo Aplicado & Calma Mental',
      titleEn: 'Week 3 (Days 15–21) • Applied Stoicism & Mental Calm',
      days: [
        { day: 15, label: 'Dia 15 — Círculo de Controle Prático', labelEn: 'Day 15 — Practical Circle of Control' },
        { day: 16, label: 'Dia 16 — Desarme da Ruminação', labelEn: 'Day 16 — Disarm Rumination' },
        { day: 17, label: 'Dia 17 — Respiração 4-6 sob Pressão', labelEn: 'Day 17 — 4-6 Breathing Under Pressure' },
        { day: 18, label: 'Dia 18 — Gratidão Específica (Não Genérica)', labelEn: 'Day 18 — Specific Gratitude (Not Generic)' },
        { day: 19, label: 'Dia 19 — Premeditação de Obstáculos', labelEn: 'Day 19 — Premeditation of Obstacles' },
        { day: 20, label: 'Dia 20 — Silêncio Intencional (10 Min)', labelEn: 'Day 20 — Intentional Silence (10 Min)' },
        { day: 21, label: 'Dia 21 — Fechamento da Neuroplasticidade', labelEn: 'Day 21 — Neuroplasticity Lock-In' }
      ]
    },
    {
      title: 'Semana 4 (Dias 22–30) • Consolidação Automática & Constância',
      titleEn: 'Week 4 (Days 22–30) • Automatic Consolidation & Consistency',
      days: [
        { day: 22, label: 'Dia 22 — Desligamento Noturno Real', labelEn: 'Day 22 — Real Night Shutdown' },
        { day: 23, label: 'Dia 23 — Sono Reparador Sem Telas', labelEn: 'Day 23 — Restorative Screen-Free Sleep' },
        { day: 24, label: 'Dia 24 — Auditoria de Hábitos Invisíveis', labelEn: 'Day 24 — Invisible Habits Audit' },
        { day: 25, label: 'Dia 25 — Foco Sob Demanda', labelEn: 'Day 25 — Focus On Demand' },
        { day: 26, label: 'Dia 26 — Ritual de Transição Trabalho-Casa', labelEn: 'Day 26 — Work-to-Home Transition Ritual' },
        { day: 27, label: 'Dia 27 — Redução de Decisões Triviais', labelEn: 'Day 27 — Reduce Trivial Decisions' },
        { day: 28, label: 'Dia 28 — Sistema Mínimo Viável', labelEn: 'Day 28 — Minimum Viable System' },
        { day: 29, label: 'Dia 29 — Plano de Recaída Zero', labelEn: 'Day 29 — Zero-Relapse Plan' },
        { day: 30, label: 'Dia 30 — Protocolo Vitalício Consolidado', labelEn: 'Day 30 — Lifetime Protocol Consolidated' }
      ]
    }
  ];

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      var parsed = JSON.parse(raw);
      return {
        checks: Object.assign({}, DEFAULT_STATE.checks, parsed.checks || {}),
        unicaTarefa: typeof parsed.unicaTarefa === 'string' ? parsed.unicaTarefa : '',
        vitoriaNoite: typeof parsed.vitoriaNoite === 'string' ? parsed.vitoriaNoite : ''
      };
    } catch (_err) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      var status = document.getElementById('dia1-save-status');
      if (status) {
        status.textContent = isEn() ? 'Auto-saved in this browser' : 'Salvo automaticamente neste navegador';
      }
    } catch (_err) {
      // Ignore storage quota errors
    }
  }

  function getCheckoutHref() {
    var fallback = '/desafio-30-dias?utm_source=dia_1_gratis';
    if (window.COTOCO_FUNNEL && typeof window.COTOCO_FUNNEL.buildCheckoutUrl === 'function') {
      try {
        return window.COTOCO_FUNNEL.buildCheckoutUrl({
          defaults: {
            utm_source: 'dia_1_gratis',
            utm_medium: 'amostra_viva',
            utm_campaign: 'desafio_30_dias'
          }
        });
      } catch (_err) {
        return fallback;
      }
    }
    return 'https://pay.hotmart.com/L108783003K?off=tjxbvq00&utm_source=dia_1_gratis';
  }

  function updateCompletionUI(state) {
    var keys = Object.keys(DEFAULT_STATE.checks);
    var done = 0;
    for (var i = 0; i < keys.length; i += 1) {
      if (state.checks[keys[i]]) done += 1;
    }
    var pct = Math.round((done / keys.length) * 100);
    var bar = document.getElementById('dia1-progress-fill');
    var label = document.getElementById('dia1-progress-label');
    if (bar) bar.style.width = pct + '%';
    if (label) label.textContent = isEn()
      ? done + ' of ' + keys.length + ' steps completed (' + pct + '%)'
      : done + ' de ' + keys.length + ' etapas concluídas (' + pct + '%)';
  }

  function renderLockedTrail() {
    var container = document.getElementById('trail-weeks');
    if (!container) return;
    container.innerHTML = '';

    for (var w = 0; w < WEEKS.length; w += 1) {
      var week = WEEKS[w];
      var card = document.createElement('section');
      card.className = 'week-card';

      var h3 = document.createElement('h3');
      h3.className = 'week-title';
      h3.textContent = isEn() ? week.titleEn : week.title;
      card.appendChild(h3);

      var list = document.createElement('div');
      list.className = 'days-grid';

      for (var d = 0; d < week.days.length; d += 1) {
        var item = week.days[d];
        var pill = document.createElement('div');
        pill.className = item.unlocked ? 'day-pill unlocked' : 'day-pill locked';
        pill.innerHTML =
          '<span class="day-icon" aria-hidden="true">' + (item.unlocked ? '✅' : '🔒') + '</span>' +
          '<span>' + (isEn() ? item.labelEn : item.label) + '</span>';
        list.appendChild(pill);
      }

      card.appendChild(list);
      container.appendChild(card);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var state = loadState();

    var checkboxes = document.querySelectorAll('[data-check-key]');
    for (var i = 0; i < checkboxes.length; i += 1) {
      (function (cb) {
        var key = cb.getAttribute('data-check-key');
        cb.checked = Boolean(state.checks[key]);
        cb.addEventListener('change', function () {
          state.checks[key] = cb.checked;
          saveState(state);
          updateCompletionUI(state);
        });
      })(checkboxes[i]);
    }

    var taskInput = document.getElementById('unica-tarefa-input');
    if (taskInput) {
      taskInput.value = state.unicaTarefa;
      taskInput.addEventListener('input', function () {
        state.unicaTarefa = taskInput.value;
        saveState(state);
      });
    }

    var victoryInput = document.getElementById('vitoria-noite-input');
    if (victoryInput) {
      victoryInput.value = state.vitoriaNoite;
      victoryInput.addEventListener('input', function () {
        state.vitoriaNoite = victoryInput.value;
        saveState(state);
      });
    }

    var resetBtn = document.getElementById('dia1-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        for (var j = 0; j < checkboxes.length; j += 1) {
          checkboxes[j].checked = false;
        }
        if (taskInput) taskInput.value = '';
        if (victoryInput) victoryInput.value = '';
        saveState(state);
        updateCompletionUI(state);
      });
    }

    var cta = document.getElementById('dia1-checkout-cta');
    if (cta) cta.setAttribute('href', getCheckoutHref());

    updateCompletionUI(state);
    renderLockedTrail();
    if (window.CotocoI18n && typeof window.CotocoI18n.onLanguageChange === 'function') {
      window.CotocoI18n.onLanguageChange(function () {
        updateCompletionUI(state);
        renderLockedTrail();
      });
    }
  });
})();
