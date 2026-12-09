(function () {
  'use strict';

  var QUESTIONS = [
    {
      id: 'foco',
      topic: '1. Foco Contínuo',
      question: 'Quando você começa uma tarefa importante, quanto tempo consegue manter atenção sem checar o celular ou trocar de aba?',
      options: [
        { label: 'Menos de 5 minutos — me distraio quase na hora', points: 0 },
        { label: 'Entre 5 e 15 minutos, mas logo perco o fio', points: 1 },
        { label: 'Entre 20 e 40 minutos com algum esforço', points: 2 },
        { label: 'Mais de 45 minutos em bloco único e limpo', points: 3 }
      ]
    },
    {
      id: 'notificacoes',
      topic: '2. Sobrecarga de Notificações',
      question: 'Como você lida com mensagens, alertas e feeds logo na primeira hora do dia?',
      options: [
        { label: 'Abro tudo ainda na cama antes mesmo de levantar', points: 0 },
        { label: 'Checo várias vezes enquanto tomo café ou me arrumo', points: 1 },
        { label: 'Olho só o essencial, mas ainda sinto urgência artificial', points: 2 },
        { label: 'Mantenho notificações silenciadas até cumprir minha 1ª ação', points: 3 }
      ]
    },
    {
      id: 'sono',
      topic: '3. Sono & Despertar',
      question: 'Como sua mente acorda pela manhã na maioria dos dias da semana?',
      options: [
        { label: 'Exausta e já acelerada com pendências de ontem', points: 0 },
        { label: 'Pesada, precisando de muito café e scroll para engrenar', points: 1 },
        { label: 'Razoável, mas sem um ritual claro para começar', points: 2 },
        { label: 'Descansada e com direção clara nos primeiros 5 minutos', points: 3 }
      ]
    },
    {
      id: 'procrastinacao',
      topic: '4. Procrastinação & Atrito',
      question: 'Diante de uma tarefa que você sabe que é importante, mas dá trabalho, o que costuma acontecer?',
      options: [
        { label: 'Adio o dia inteiro e termino com culpa à noite', points: 0 },
        { label: 'Fico ocupado com tarefas pequenas para evitar a principal', points: 1 },
        { label: 'Começo tarde, depois de muita negociação mental', points: 2 },
        { label: 'Quebro em um passo de 2 minutos e começo imediatamente', points: 3 }
      ]
    },
    {
      id: 'prioridades',
      topic: '5. Clareza de Prioridades',
      question: 'Se alguém perguntar agora qual é a ÚNICA tarefa que faria seu dia valer a pena hoje, você sabe responder?',
      options: [
        { label: 'Não — tudo parece urgente ao mesmo tempo', points: 0 },
        { label: 'Tenho uma lista gigante com mais de 8 coisas', points: 1 },
        { label: 'Tenho uma ideia, mas acabo mudando no meio do dia', points: 2 },
        { label: 'Sim — sei exatamente qual é a prioridade única do dia', points: 3 }
      ]
    }
  ];

  var LEVELS = [
    {
      min: 0,
      max: 5,
      key: 'dispersa',
      title: 'Mente Dispersa',
      badge: 'NÍVEL 1 • ALERTA DE RUÍDO',
      summary: 'Sua atenção está sendo fatiada por notificações, urgências externas e falta de um ritual de abertura do dia. Você gasta mais energia decidindo o que fazer do que executando.',
      microAction: 'Micro-ação imediata: coloque o celular em outro cômodo por 25 minutos agora e escreva em um papel a ÚNICA tarefa que precisa sair hoje.',
      recommendedHref: '/desafio-30-dias',
      recommendedTitle: 'Próximo passo recomendado: Desafio 30 Dias de Clareza Mental',
      recommendedDesc: 'Estrutura sequencial de 30 dias com Planner PDF imprimível + 7 áudios matinais guiados (R$ 19,90 BRL).',
      recommendedCta: '✨ Ir para o Desafio 30 Dias (R$ 19,90)'
    },
    {
      min: 6,
      max: 10,
      key: 'sobrecarregada',
      title: 'Mente Sobrecarregada',
      badge: 'NÍVEL 2 • EXCESSO DE CARGA',
      summary: 'Você até entrega o que precisa, mas com custo mental alto. Há excesso de abas abertas na cabeça, decisões acumuladas e pouco espaço de silêncio entre uma demanda e outra.',
      microAction: 'Micro-ação imediata: corte 3 fontes de ruído hoje (grupos silenciados, alertas não essenciais) e faça uma descarga mental de 3 linhas antes de dormir.',
      recommendedHref: '/desafio-30-dias',
      recommendedTitle: 'Próximo passo recomendado: Desafio 30 Dias de Clareza Mental',
      recommendedDesc: 'Estrutura prática de 30 dias com Planner PDF imprimível + 7 áudios matinais para aliviar a sobrecarga mental (R$ 19,90 BRL).',
      recommendedCta: '✨ Ir para o Desafio 30 Dias (R$ 19,90)'
    },
    {
      min: 11,
      max: 15,
      key: 'ajuste',
      title: 'Mente em Ajuste',
      badge: 'NÍVEL 3 • BASE EM CONSTRUÇÃO',
      summary: 'Você já possui bons pilares de clareza, mas ainda oscila quando a rotina aperta. O próximo salto não é trabalhar mais horas — é blindar seus primeiros 5 minutos da manhã.',
      microAction: 'Micro-ação imediata: mantenha sua âncora matinal por 30 dias seguidos com registro visual para transformar esforço consciente em hábito automático.',
      recommendedHref: '/desafio-30-dias',
      recommendedTitle: 'Próximo passo recomendado: Desafio 30 Dias de Clareza Mental',
      recommendedDesc: 'Planner PDF imprimível com 30 missões de 5 minutos + 7 áudios matinais guiados para manter constância sem sobrecarga (R$ 19,90 BRL).',
      recommendedCta: '✨ Ir para o Desafio 30 Dias (R$ 19,90)'
    }
  ];

  var answers = {};

  function getEl(id) {
    return document.getElementById(id);
  }

  function getCheckoutHref() {
    var fallback = '/desafio-30-dias?utm_source=diagnostico_mental';
    if (window.COTOCO_FUNNEL && typeof window.COTOCO_FUNNEL.buildCheckoutUrl === 'function') {
      try {
        return window.COTOCO_FUNNEL.buildCheckoutUrl({
          defaults: {
            utm_source: 'diagnostico_mental',
            utm_medium: 'quiz_resultado',
            utm_campaign: 'desafio_30_dias'
          }
        });
      } catch (_err) {
        return fallback;
      }
    }
    return 'https://pay.hotmart.com/L108783003K?off=tjxbvq00&utm_source=diagnostico_mental';
  }

  function classifyScore(score) {
    for (var i = 0; i < LEVELS.length; i += 1) {
      if (score >= LEVELS[i].min && score <= LEVELS[i].max) {
        return LEVELS[i];
      }
    }
    return LEVELS[1];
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

  function renderDiagnosticCanvas(score, level) {
    var canvas = getEl('diag-canvas');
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

    // Faixa superior
    ctx.fillStyle = '#0284C7';
    ctx.font = '800 26px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('TERMÔMETRO DE CLAREZA MENTAL', 96, 132);

    ctx.fillStyle = 'rgba(8, 47, 73, 0.55)';
    ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('@cotocopositivo', W - 96, 132);
    ctx.textAlign = 'left';

    // Linha divisória
    ctx.strokeStyle = 'rgba(8, 47, 73, 0.12)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(96, 168);
    ctx.lineTo(W - 96, 168);
    ctx.stroke();

    // Badge do nível
    drawRoundedRect(ctx, 96, 212, 470, 56, 28);
    ctx.fillStyle = 'rgba(2, 132, 199, 0.1)';
    ctx.fill();
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#0284C7';
    ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(level.badge, 124, 248);

    // Título do diagnóstico
    ctx.fillStyle = '#082F49';
    ctx.font = '800 72px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(level.title, 96, 360);

    // Pontuação grande
    drawRoundedRect(ctx, 96, 412, W - 192, 190, 28);
    ctx.fillStyle = '#082F49';
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('ÍNDICE DE CLAREZA ATUAL', 136, 466);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 84px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(score + ' / 15', 136, 560);

    ctx.fillStyle = '#38BDF8';
    ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('Protocolo 5 min/dia', W - 136, 552);
    ctx.textAlign = 'left';

    // Diagnóstico direto
    ctx.fillStyle = '#0284C7';
    ctx.font = '800 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('DIAGNÓSTICO', 96, 672);

    ctx.fillStyle = '#082F49';
    ctx.font = '500 32px "Plus Jakarta Sans", system-ui, sans-serif';
    var summaryLines = wrapLines(ctx, level.summary, W - 192);
    var y = 724;
    for (var i = 0; i < summaryLines.length; i += 1) {
      ctx.fillText(summaryLines[i], 96, y);
      y += 46;
    }

    // Bloco Micro-ação
    var boxTop = Math.max(y + 32, 920);
    drawRoundedRect(ctx, 96, boxTop, W - 192, 230, 26);
    ctx.fillStyle = 'rgba(2, 132, 199, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.32)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#0284C7';
    ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('PRÓXIMO PASSO IMEDIATO', 132, boxTop + 52);

    ctx.fillStyle = '#082F49';
    ctx.font = '700 29px "Plus Jakarta Sans", system-ui, sans-serif';
    var actionLines = wrapLines(ctx, level.microAction, W - 264);
    var ay = boxTop + 100;
    for (var j = 0; j < actionLines.length; j += 1) {
      ctx.fillText(actionLines[j], 132, ay);
      ay += 40;
    }

    // Rodapé
    ctx.fillStyle = 'rgba(8, 47, 73, 0.65)';
    ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Faça o seu em cotocopositivo.vercel.app/diagnostico-mental', 96, H - 96);

    ctx.fillStyle = '#0284C7';
    ctx.font = '800 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('@cotocopositivo', W - 96, H - 96);
    ctx.textAlign = 'left';
  }

  function updateProgress() {
    var answeredCount = Object.keys(answers).length;
    var pct = Math.round((answeredCount / QUESTIONS.length) * 100);
    var fill = getEl('diag-progress-fill');
    var label = getEl('diag-progress-label');
    if (fill) fill.style.width = pct + '%';
    if (label) label.textContent = answeredCount + ' de ' + QUESTIONS.length + ' respondidas';

    var submitBtn = getEl('diag-submit-btn');
    if (submitBtn) {
      submitBtn.disabled = answeredCount < QUESTIONS.length;
    }
  }

  function renderQuestions() {
    var container = getEl('diag-questions');
    if (!container) return;
    container.innerHTML = '';

    for (var i = 0; i < QUESTIONS.length; i += 1) {
      (function (q) {
        var card = document.createElement('fieldset');
        card.className = 'question-card';

        var legend = document.createElement('legend');
        legend.className = 'question-topic';
        legend.textContent = q.topic;
        card.appendChild(legend);

        var title = document.createElement('p');
        title.className = 'question-text';
        title.textContent = q.question;
        card.appendChild(title);

        var list = document.createElement('div');
        list.className = 'options-list';

        for (var j = 0; j < q.options.length; j += 1) {
          (function (opt, idx) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'option-btn';
            btn.setAttribute('data-qid', q.id);
            btn.setAttribute('data-points', String(opt.points));
            btn.innerHTML =
              '<span class="option-dot" aria-hidden="true"></span>' +
              '<span>' + opt.label + '</span>';

            btn.addEventListener('click', function () {
              answers[q.id] = opt.points;
              var siblings = list.querySelectorAll('.option-btn');
              for (var s = 0; s < siblings.length; s += 1) {
                siblings[s].classList.remove('selected');
              }
              btn.classList.add('selected');
              updateProgress();
            });

            if (idx === -1) return;
            list.appendChild(btn);
          })(q.options[j], j);
        }

        card.appendChild(list);
        container.appendChild(card);
      })(QUESTIONS[i]);
    }
    updateProgress();
  }

  function showResult() {
    var total = 0;
    for (var i = 0; i < QUESTIONS.length; i += 1) {
      total += Number(answers[QUESTIONS[i].id] || 0);
    }

    var level = classifyScore(total);
    getEl('result-badge').textContent = level.badge;
    getEl('result-title').textContent = level.title + ' (' + total + '/15 pts)';
    getEl('result-summary').textContent = level.summary;
    getEl('result-micro').textContent = level.microAction;

    var cta = getEl('result-checkout-cta');
    var ctaTitle = getEl('result-cta-title');
    var ctaDesc = getEl('result-cta-desc');
    if (ctaTitle) ctaTitle.textContent = level.recommendedTitle;
    if (ctaDesc) ctaDesc.textContent = level.recommendedDesc;
    if (cta) {
      cta.setAttribute('href', level.recommendedHref || getCheckoutHref());
      cta.removeAttribute('target');
      cta.textContent = level.recommendedCta;
    }

    var resultSection = getEl('diag-result');
    if (resultSection) {
      resultSection.hidden = false;
      renderDiagnosticCanvas(total, level);
      resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function downloadCard() {
    var canvas = getEl('diag-canvas');
    if (!canvas) return;
    var link = document.createElement('a');
    link.download = 'diagnostico-clareza-cotocopositivo.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function resetQuiz() {
    answers = {};
    var buttons = document.querySelectorAll('.option-btn.selected');
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].classList.remove('selected');
    }
    var resultSection = getEl('diag-result');
    if (resultSection) resultSection.hidden = true;
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderQuestions();
    var submitBtn = getEl('diag-submit-btn');
    var downloadBtn = getEl('diag-download-btn');
    var resetBtn = getEl('diag-reset-btn');
    var cta = getEl('result-checkout-cta');

    if (cta) cta.setAttribute('href', getCheckoutHref());
    if (submitBtn) submitBtn.addEventListener('click', showResult);
    if (downloadBtn) downloadBtn.addEventListener('click', downloadCard);
    if (resetBtn) resetBtn.addEventListener('click', resetQuiz);
  });
})();
