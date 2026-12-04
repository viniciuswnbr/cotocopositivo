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

  var WEEKS = [
    {
      title: 'Semana 1 (Dias 01–07) • Limpeza de Ruído & Âncora Matinal',
      days: [
        { day: 1, label: 'Dia 01 — Limpeza de Ruído & Prioridade Única', unlocked: true },
        { day: 2, label: 'Dia 02 — Jejum de Dopamina na 1ª Hora' },
        { day: 3, label: 'Dia 03 — Ambiente Sem Atrito' },
        { day: 4, label: 'Dia 04 — Regra dos 2 Minutos' },
        { day: 5, label: 'Dia 05 — Bloco Único de 25 Min' },
        { day: 6, label: 'Dia 06 — Higiene das Notificações' },
        { day: 7, label: 'Dia 07 — Revisão Semanal em 5 Min' }
      ]
    },
    {
      title: 'Semana 2 (Dias 08–14) • Foco Profundo & Execução Limpa',
      days: [
        { day: 8, label: 'Dia 08 — Corte de Multitarefa' },
        { day: 9, label: 'Dia 09 — Matriz de Energia Real' },
        { day: 10, label: 'Dia 10 — Dizer Não Sem Culpa' },
        { day: 11, label: 'Dia 11 — Lote de Mensagens (2 Janelas)' },
        { day: 12, label: 'Dia 12 — Clareza Antes do Almoço' },
        { day: 13, label: 'Dia 13 — Protocolo Anti-Procrastinação' },
        { day: 14, label: 'Dia 14 — Balanço de Metade da Jornada' }
      ]
    },
    {
      title: 'Semana 3 (Dias 15–21) • Estoicismo Aplicado & Calma Mental',
      days: [
        { day: 15, label: 'Dia 15 — Círculo de Controle Prático' },
        { day: 16, label: 'Dia 16 — Desarme da Ruminação' },
        { day: 17, label: 'Dia 17 — Respiração 4-6 sob Pressão' },
        { day: 18, label: 'Dia 18 — Gratidão Específica (Não Genérica)' },
        { day: 19, label: 'Dia 19 — Premeditação de Obstáculos' },
        { day: 20, label: 'Dia 20 — Silêncio Intencional (10 Min)' },
        { day: 21, label: 'Dia 21 — Fechamento da Neuroplasticidade' }
      ]
    },
    {
      title: 'Semana 4 (Dias 22–30) • Consolidação Automática & Constância',
      days: [
        { day: 22, label: 'Dia 22 — Desligamento Noturno Real' },
        { day: 23, label: 'Dia 23 — Sono Reparador Sem Telas' },
        { day: 24, label: 'Dia 24 — Auditoria de Hábitos Invisíveis' },
        { day: 25, label: 'Dia 25 — Foco Sob Demanda' },
        { day: 26, label: 'Dia 26 — Ritual de Transição Trabalho-Casa' },
        { day: 27, label: 'Dia 27 — Redução de Decisões Triviais' },
        { day: 28, label: 'Dia 28 — Sistema Mínimo Viável' },
        { day: 29, label: 'Dia 29 — Plano de Recaída Zero' },
        { day: 30, label: 'Dia 30 — Protocolo Vitalício Consolidado' }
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
        status.textContent = 'Salvo automaticamente neste navegador';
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
    if (label) label.textContent = done + ' de ' + keys.length + ' etapas concluídas (' + pct + '%)';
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
      h3.textContent = week.title;
      card.appendChild(h3);

      var list = document.createElement('div');
      list.className = 'days-grid';

      for (var d = 0; d < week.days.length; d += 1) {
        var item = week.days[d];
        var pill = document.createElement('div');
        pill.className = item.unlocked ? 'day-pill unlocked' : 'day-pill locked';
        pill.innerHTML =
          '<span class="day-icon" aria-hidden="true">' + (item.unlocked ? '✅' : '🔒') + '</span>' +
          '<span>' + item.label + '</span>';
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
  });
})();
