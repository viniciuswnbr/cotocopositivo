import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const GUIAS_DIR = path.join(ROOT, 'guias');
const SITEMAP_PATH = path.join(ROOT, 'sitemap.xml');
const BASE_URL = 'https://cotocopositivo.vercel.app';

const GUIDES = [
  {
    slug: 'como-vencer-a-procrastinacao-cronica',
    eyebrow: 'Procrastinação & Ação',
    title: 'Como Vencer a Procrastinação Crônica Sem Força de Vontade',
    lead: 'Quando adiar vira padrão diário, o problema não é falta de caráter — é excesso de atrito mental e ausência de micro-compromissos.',
    summary: 'Quebre a paralisia definindo um único bloco de 10 minutos sem celular e com critério claro de conclusão.',
    problemTitle: 'Por que a procrastinação se repete mesmo com prazos curtos',
    problemText: 'O cérebro evita tarefas em que o resultado parece distante ou o risco de errar gera desconforto. Sem um primeiro passo óbvio, você busca alívio em tarefas fáceis ou redes sociais.',
    steps: [
      ['1. Reduza a meta ao primeiro movimento', 'Escreva em um papel a menor ação visível possível: abrir a planilha, enviar 1 e-mail ou revisar 1 parágrafo.'],
      ['2. Crie uma barreira física de 20 segundos', 'Deixe o celular em outro cômodo ou em modo avião antes de iniciar o bloco.'],
      ['3. Use um timer curto de 15 minutos', 'Comprometa-se apenas com os primeiros 15 minutos; depois deles você decide se continua.']
    ],
    faqs: [
      ['Procrastinação crônica tem solução prática?', 'Sim. Substituir grandes metas abstratas por blocos curtos de execução diária reduz a resistência emocional em poucos dias.'],
      ['Qual ferramenta usar para manter consistência?', 'Um protocolo estruturado com checklists diários ajuda a tirar o peso da decisão toda manhã.']
    ]
  },
  {
    slug: 'disciplina-matinal-sem-acordar-as-5h',
    eyebrow: 'Disciplina Matinal',
    title: 'Disciplina Matinal Realista Sem Precisar Acordar às 5h da Manhã',
    lead: 'Você não precisa de um ritual de duas horas ao amanhecer. Precisa proteger os primeiros 20 minutos do dia contra o ruído.',
    summary: 'Disciplina matinal nasce de previsibilidade: água, luz natural, zero notificações e uma prioridade definida na noite anterior.',
    problemTitle: 'O erro que destrói sua manhã nos primeiros 3 minutos',
    problemText: 'Checar mensagens e notícias ainda na cama entrega sua atenção para problemas de outras pessoas antes mesmo de você começar o próprio dia.',
    steps: [
      ['1. Deixe a prioridade escrita na noite anterior', 'Acordar sabendo exatamente qual é a primeira tarefa evita desperdício de energia decisória.'],
      ['2. Adie o feed por 30 minutos', 'Use o despertador fora da cama e só abra mensagens depois de hidratar e se movimentar.'],
      ['3. Execute um bloco curto antes das reuniões', 'Reserve 20 minutos protegidos para a tarefa que mais move seu objetivo principal.']
    ],
    faqs: [
      ['Preciso acordar de madrugada para ter disciplina?', 'Não. Consistência no horário em que você já acorda vale muito mais do que acordar às 5h exausto.'],
      ['Como manter a rotina matinal na segunda-feira?', 'Deixe roupa, mesa e lista da manhã prontas no domingo à noite.']
    ]
  },
  {
    slug: 'como-acalmar-ansiedade-no-trabalho',
    eyebrow: 'Ansiedade & Clareza',
    title: 'Como Acalmar a Ansiedade no Trabalho em Menos de 5 Minutos',
    lead: 'Excesso de abas abertas e urgências simultâneas colocam o corpo em estado de alerta contínuo. Veja como baixar o ruído rápido.',
    summary: 'Descarregue pendências no papel, faça 6 ciclos de respiração lenta e escolha apenas a próxima ação executável.',
    problemTitle: 'Por que a mente acelera quando tudo parece urgente',
    problemText: 'Tentar guardar 12 pendências na memória de trabalho sobrecarrega o sistema nervoso e cria a sensação falsa de perigo imediato.',
    steps: [
      ['1. Faça um despejo mental de 2 minutos', 'Anote tudo o que está rodando na cabeça em uma folha, sem ordenar ainda.'],
      ['2. Separe o que é de hoje do que é ruído', 'Escolha no máximo 3 entregas reais para o turno atual e mova o resto para amanhã.'],
      ['3. Regule o ritmo com expiração longa', 'Inspire por 4 segundos e solte o ar por 6 segundos durante um minuto para sinalizar segurança ao corpo.']
    ],
    faqs: [
      ['Respiração realmente ajuda na ansiedade aguda?', 'Sim, prolongar a expiração ativa o sistema parassimpático e reduz a frequência cardíaca rapidamente.'],
      ['O que fazer quando a lista de tarefas não para de crescer?', 'Negocie prazos e mantenha visível apenas a tarefa atual, ocultando o restante da lista.']
    ]
  },
  {
    slug: 'foco-profundo-no-trabalho-remoto',
    eyebrow: 'Foco no Trabalho',
    title: 'Foco Profundo no Trabalho: Como Produzir 4 Horas em 90 Minutos',
    lead: 'Trabalhar 10 horas fragmentadas cansa mais e entrega menos do que um único bloco de foco profundo sem interrupções.',
    summary: 'Agrupe notificações, defina um entregável mensurável e proteja blocos de 45 a 90 minutos no calendário.',
    problemTitle: 'O custo oculto da troca constante de contexto',
    problemText: 'Cada checada rápida no WhatsApp ou e-mail deixa um resíduo de atenção que reduz sua capacidade analítica pelos próximos 15 a 20 minutos.',
    steps: [
      ['1. Bloqueie a agenda como reunião inadiável', 'Trate seu bloco de foco como compromisso com um cliente importante.'],
      ['2. Defina o critério de "pronto" antes de começar', 'Em vez de "trabalhar no projeto", defina "fechar a proposta de 3 páginas".'],
      ['3. Agrupe mensagens em 2 janelas fixas', 'Responda recados ao meio-dia e no fim da tarde, fora dos blocos criativos.']
    ],
    faqs: [
      ['Quanto tempo deve durar um bloco de foco?', 'Entre 45 e 90 minutos é o intervalo ideal antes de fazer uma pausa real longe de telas.'],
      ['Como lidar com interrupções no home office?', 'Use sinais visuais claros e combine horários de silêncio com quem divide o espaço.']
    ]
  },
  {
    slug: 'habitos-atomicos-para-iniciantes',
    eyebrow: 'Hábitos Atômicos',
    title: 'Hábitos Atômicos na Prática: Como Começar Pequeno e Não Parar',
    lead: 'Grandes transformações quebram na segunda semana porque exigem energia demais. Hábitos atômicos sobrevivem até nos dias ruins.',
    summary: 'Ancore um hábito de 2 minutos em algo que você já faz todo dia e nunca falhe dois dias seguidos.',
    problemTitle: 'Por que metas ambiciosas falham após 10 dias',
    problemText: 'Mudar tudo de uma vez depende de picos de empolgação. Quando o cansaço chega, o hábito grande demais é o primeiro a ser abandonado.',
    steps: [
      ['1. Use a fórmula de ancoragem', 'Depois de [hábito atual], eu vou [novo hábito de 2 minutos]. Ex.: depois do café, ler 2 páginas.'],
      ['2. Torne o hábito óbvio no ambiente', 'Deixe o livro no travesseiro ou a garrafa de água na mesa antes de dormir.'],
      ['3. Regra de ouro: nunca falhe dois dias seguidos', 'Se perdeu ontem, faça a versão mínima hoje só para manter a identidade ativa.']
    ],
    faqs: [
      ['Quanto tempo leva para um hábito ficar automático?', 'Varia conforme a complexidade, mas manter uma versão mínima diária por 21 a 30 dias consolida o gatilho.'],
      ['Posso criar vários hábitos ao mesmo tempo?', 'Comece com apenas 1 ou 2 hábitos âncora até que rodem sem esforço.']
    ]
  },
  {
    slug: 'regra-dos-5-segundos-contra-preguica',
    eyebrow: 'Procrastinação & Ação',
    title: 'Como Usar a Regra dos 5 Segundos para Destravar Tarefas Chatas',
    lead: 'Entre a ideia de agir e a desculpa mental existem poucos segundos. Agir antes da hesitação corta a negociação interna.',
    summary: 'Conte 5-4-3-2-1 e execute um movimento físico imediato em direção à tarefa antes que a mente invente justificativas.',
    problemTitle: 'A armadilha da negociação interna',
    problemText: 'Quando você pensa "só mais 5 minutos no celular", seu cérebro reforça o hábito de adiar e aumenta a culpa no fim do dia.',
    steps: [
      ['1. Perceba o pensamento de adiamento', 'Notou que começou a negociar consigo mesmo? Pare o diálogo imediatamente.'],
      ['2. Faça a contagem regressiva e levante-se', 'Contar de 5 até 1 muda o foco do córtex emocional para a ação motora.'],
      ['3. Complete apenas o primeiro passo físico', 'Sente na cadeira, abra o documento ou coloque o tênis sem pensar no resto.']
    ],
    faqs: [
      ['Essa técnica funciona para estudar ou treinar?', 'Sim, principalmente no momento de transição entre descanso e início da atividade.'],
      ['E se eu ainda estiver sem vontade depois?', 'A vontade costuma aparecer após 3 a 5 minutos de execução real.']
    ]
  },
  {
    slug: 'como-organizar-o-dia-com-mente-cansada',
    eyebrow: 'Clareza & Energia',
    title: 'Como Organizar o Dia Quando Você Já Acorda Mentalmente Cansado',
    lead: 'Nos dias de baixa bateria, listas com 15 tarefas só geram paralisia. Aprenda a operar em modo de economia inteligente.',
    summary: 'Corte a lista para 1 entrega essencial, 2 tarefas operacionais leves e descanso intencional sem culpa.',
    problemTitle: 'Por que listas gigantes pioram a exaustão',
    problemText: 'Olhar para 20 pendências sem energia faz você pular de uma para outra sem concluir nenhuma, aumentando o desgaste.',
    steps: [
      ['1. Aplique a regra 1-2-0', 'Escolha 1 tarefa inegociável, 2 tarefas rápidas de manutenção e zero perfeccionismo no resto.'],
      ['2. Faça pausas sem tela entre blocos', 'Olhar o celular no intervalo não descansa o cérebro; olhe pela janela ou caminhe 3 minutos.'],
      ['3. Encerre o expediente com horário claro', 'Definir hora de parar melhora a qualidade do sono e recupera a energia do dia seguinte.']
    ],
    faqs: [
      ['Vale a pena tentar ser superprodutivo em dias exaustos?', 'Não. É melhor entregar uma única prioridade bem feita e preservar sua saúde mental.'],
      ['Como saber se é cansaço ou procrastinação?', 'Se você sente peso físico e falta de clareza mesmo em coisas que gosta, priorize sono e redução de carga.']
    ]
  },
  {
    slug: 'detox-dopamina-para-voltar-a-focar',
    eyebrow: 'Foco & Atenção',
    title: 'Detox de Dopamina Prático para Recuperar Seu Foco em 7 Dias',
    lead: 'Vídeos curtos e rolagens infinitas recalibram seu cérebro para rejeitar tarefas lentas como ler, estudar ou planejar.',
    summary: 'Remova gatilhos de rolagem automática pela manhã e reintroduza blocos curtos de leitura e silêncio.',
    problemTitle: 'Por que tudo parece entediante fora das telas',
    problemText: 'Estímulos digitais rápidos liberam picos artificiais de dopamina, fazendo atividades reais parecerem lentas demais.',
    steps: [
      ['1. Tire aplicativos de vídeo curto da tela inicial', 'Aumentar o atrito reduz em mais de 60% os acessos no piloto automático.'],
      ['2. Troque a primeira tela do dia por 10 minutos analógicos', 'Café, alongamento ou leitura curta antes de qualquer rede social.'],
      ['3. Treine tédio produtivo de 10 minutos', 'Fique 10 minutos sem áudio, vídeo ou feed para recalibrar sua tolerância ao silêncio.']
    ],
    faqs: [
      ['Preciso abandonar a internet para recuperar o foco?', 'Não. Basta limitar horários de consumo passivo e proteger suas janelas de criação.'],
      ['Em quanto tempo o foco melhora?', 'Em 5 a 7 dias de redução de estímulos rápidos já é possível notar mais paciência para ler e trabalhar.']
    ]
  },
  {
    slug: 'estoicismo-aplicado-ao-estresse-diario',
    eyebrow: 'Controle Emocional',
    title: 'Estoicismo Prático: Como Parar de Sofrer pelo Que Você Não Controla',
    lead: 'Grande parte da ansiedade diária vem de gastar energia tentando controlar reações alheias, trânsito, mercado ou o passado.',
    summary: 'Divida qualquer problema em duas colunas: o que depende da sua ação agora e o que não depende.',
    problemTitle: 'O desgaste de brigar com a realidade',
    problemText: 'Quando você resiste mentalmente a um imprevisto que já aconteceu, sofre duas vezes: pelo fato e pela sua reação a ele.',
    steps: [
      ['1. Trace a linha do controle', 'Pergunte: "Qual é a próxima ação que depende apenas de mim nos próximos 30 minutos?"'],
      ['2. Substitua reclamação por resposta', 'Troque "por que isso aconteceu comigo?" por "qual é a melhor resposta possível agora?".'],
      ['3. Feche o dia com revisão de 3 linhas', 'Anote 1 coisa que fez bem, 1 aprendizado e 1 ajuste simples para amanhã.']
    ],
    faqs: [
      ['Estoicismo significa reprimir emoções?', 'Não. Significa reconhecer a emoção sem deixá-la tomar decisões impulsivas por você.'],
      ['Como aplicar isso em momentos de pressão?', 'Respire, identifique o que está sob seu controle imediato e aja apenas nisso.']
    ]
  },
  {
    slug: 'como-construir-consistencia-nos-estudos',
    eyebrow: 'Disciplina & Estudos',
    title: 'Como Ter Consistência nos Estudos Mesmo Trabalhando o Dia Todo',
    lead: 'Quem trabalha o dia inteiro não precisa de planos perfeitos de 4 horas; precisa de 40 minutos diários blindados.',
    summary: 'Estude no mesmo horário, com material aberto na noite anterior e foco em prática ativa.',
    problemTitle: 'Por que estudar só no fim de semana não fixa conteúdo',
    problemText: 'Maratonas isoladas geram fadiga e baixa retenção. O cérebro consolida memória muito melhor com contato diário curto.',
    steps: [
      ['1. Defina um horário fixo realista', '40 minutos às 7h ou às 20h todo dia superam 5 horas esporádicas no domingo.'],
      ['2. Prepare a mesa antes de começar o dia', 'Deixe caderno, água e aula selecionada para eliminar atrito na hora H.'],
      ['3. Termine anotando onde continuar amanhã', 'Saber exatamente o próximo exercício acelera o retorno no dia seguinte.']
    ],
    faqs: [
      ['40 minutos por dia realmente fazem diferença?', 'Sim, somam quase 250 horas de estudo focado em um ano, sem esgotamento.'],
      ['Qual a melhor técnica para quem tem pouco tempo?', 'Revisão ativa e resolução de questões logo após blocos curtos de leitura.']
    ]
  },
  {
    slug: 'como-parar-de-pensar-demais-a-noite',
    eyebrow: 'Ansiedade & Sono',
    title: 'Como Parar de Pensar Demais à Noite e Desligar a Mente',
    lead: 'Deitar na cama e começar a revisar problemas do trabalho transforma o quarto em extensão do escritório.',
    summary: 'Faça um fechamento mental 45 minutos antes de dormir, anotando pendências de amanhã fora do celular.',
    problemTitle: 'Por que os pensamentos aceleram no silêncio do quarto',
    problemText: 'Sem distrações externas, o cérebro tenta resolver todas as pendências abertas do dia de uma só vez.',
    steps: [
      ['1. Crie um ritual de encerramento no papel', 'Anote as 3 tarefas de amanhã em um caderno antes de ir para o quarto.'],
      ['2. Corte telas 30 a 45 minutos antes', 'Luz forte e notícias mantêm o estado de alerta e atrasam o sono profundo.'],
      ['3. Use respiração lenta para desacelerar', 'Concentre-se em soltar o ar devagar até sentir os ombros relaxarem.']
    ],
    faqs: [
      ['Escrever antes de dormir realmente ajuda?', 'Sim. Estudos mostram que listar tarefas do dia seguinte reduz significativamente o tempo para adormecer.'],
      ['E se eu acordar pensando em problemas?', 'Anote rápido em um bloco ao lado da cama e volte a focar na respiração.']
    ]
  },
  {
    slug: 'plano-21-dias-para-retomar-o-controle',
    eyebrow: 'Método & Rotina',
    title: 'Plano de 21 Dias para Retomar o Controle da Rotina e do Foco',
    lead: 'Sair do piloto automático não exige virar outra pessoa da noite para o dia — exige 3 semanas de ajustes simples e acumulativos.',
    summary: 'Semana 1 reduz ruído, Semana 2 instala blocos de foco e Semana 3 consolida consistência sem esforço.',
    problemTitle: 'Por que tentativas soltas de mudança duram pouco',
    problemText: 'Sem sequência lógica, você tenta corrigir sono, foco, treino e trabalho juntos e desiste na primeira semana corrida.',
    steps: [
      ['1. Dias 1 a 7: Limpeza de atrito e ruído', 'Corte notificações inúteis e proteja os primeiros 20 minutos da manhã.'],
      ['2. Dias 8 a 14: Blocos diários de prioridade única', 'Execute pelo menos um bloco de 25 a 45 minutos focado por dia útil.'],
      ['3. Dias 15 a 21: Blindagem contra recaídas', 'Use revisão semanal curta para ajustar o que falhou sem abandonar o plano.']
    ],
    faqs: [
      ['Por que 21 dias é um bom marco inicial?', 'É tempo suficiente para sentir resultado real na clareza mental sem parecer um compromisso infinito.'],
      ['Por onde começar hoje mesmo?', 'Faça o diagnóstico rápido de 60 segundos ou teste um protocolo guiado passo a passo.']
    ]
  }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderGuide(g) {
  const canonicalUrl = `${BASE_URL}/guias/${g.slug}`;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: g.faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(g.title)} | @cotocopositivo</title>
  <meta name="description" content="${escapeHtml(g.lead)}">
  <meta name="theme-color" content="#FFFFFF">
  <link rel="canonical" href="${canonicalUrl}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="CotocoPositivo">
  <meta property="og:title" content="${escapeHtml(g.title)}">
  <meta property="og:description" content="${escapeHtml(g.lead)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="https://cotocopositivo.vercel.app/assets/thumbs/ep_056.webp">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/editorial.css">
  <script type="application/ld+json">${JSON.stringify(faqSchema, null, 2)}</script>
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/assets/icons/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/icons/favicon-32x32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="/assets/icons/icon-192.png">

  <!-- Google Analytics 4 (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-64HMT6K3PV"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-64HMT6K3PV');
  </script>

  <!-- Microsoft Clarity -->
  <script type="text/javascript">
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zpmadpo0q0");
  </script>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a href="/" class="brand">
        <span>@cotocopositivo</span>
        <span class="brand-pill">Guia Prático</span>
      </a>
      <nav class="nav-links" aria-label="Navegação rápida">
        <a href="/diagnostico-mental">Termômetro 60s</a>
        <a href="/protocolo-foco">Protocolo Foco</a>
        <a href="/desafio-mente-leve">Mente Leve</a>
      </nav>
    </div>
  </header>

  <main class="page">
    <article>
      <span class="eyebrow">${escapeHtml(g.eyebrow)}</span>
      <h1>${escapeHtml(g.title)}</h1>
      <p class="lead">${escapeHtml(g.lead)}</p>

      <div class="summary-box">
        <strong>Resumo em 15 segundos</strong>
        ${escapeHtml(g.summary)}
      </div>

      <section class="guide-section">
        <h2>${escapeHtml(g.problemTitle)}</h2>
        <p>${escapeHtml(g.problemText)}</p>
      </section>

      <section class="guide-section">
        <h2>Protocolo prático em 3 passos</h2>
        <ol class="step-list">
          ${g.steps.map(([title, desc]) => `<li><strong>${escapeHtml(title)}</strong>${escapeHtml(desc)}</li>`).join('\n          ')}
        </ol>
      </section>

      <section class="faq-section" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Perguntas Frequentes</h2>
        <div class="faq-list">
          ${g.faqs.map(([q, a], idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join('\n          ')}
        </div>
      </section>

      <section class="dual-cta" aria-label="Próximos passos interativos">
        <h2>Escolha seu próximo passo prático</h2>
        <p>Saia da teoria agora com nosso diagnóstico gratuito ou protocolos guiados:</p>
        <div class="dual-cta-grid">
          <a href="/diagnostico-mental" class="cta-btn-primary">🧭 Fazer Diagnóstico Mental (60s)</a>
          <a href="/protocolo-foco" class="cta-btn-secondary">⚡ Protocolo Foco 21 Dias</a>
          <a href="/desafio-mente-leve" class="cta-btn-secondary">🌿 Desafio Mente Leve 14 Dias</a>
        </div>
      </section>
    </article>

    <footer class="footer-note">
      <span>@cotocopositivo • Guias Práticos de Clareza Mental</span>
      <div>
        <a href="/">Portal</a> · <a href="/protocolo-foco">Protocolo Foco</a> · <a href="/desafio-mente-leve">Desafio Mente Leve</a>
      </div>
    </footer>
  </main>
</body>
</html>
`;
}

function parseSitemap(xml) {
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
      priority: getTag('priority') || '0.8'
    });
  }
  return entries;
}

fs.mkdirSync(GUIAS_DIR, { recursive: true });
const today = new Date().toISOString().slice(0, 10);
const generatedUrls = [];

for (const guide of GUIDES) {
  fs.writeFileSync(path.join(GUIAS_DIR, `${guide.slug}.html`), renderGuide(guide), 'utf8');
  generatedUrls.push(`${BASE_URL}/guias/${guide.slug}`);
}

const existingXml = fs.existsSync(SITEMAP_PATH) ? fs.readFileSync(SITEMAP_PATH, 'utf8') : '';
const existingEntries = parseSitemap(existingXml);
const byLoc = new Map(existingEntries.map((e) => [e.loc, e]));

for (const url of generatedUrls) {
  byLoc.set(url, {
    loc: url,
    lastmod: today,
    changefreq: 'monthly',
    priority: '0.8'
  });
}

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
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

console.log(`Gerados ${generatedUrls.length} guias SEO em ${GUIAS_DIR}. Sitemap atualizado com ${byLoc.size} URLs.`);
