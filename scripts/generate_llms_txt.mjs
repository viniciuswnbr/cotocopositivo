import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const GUIAS_DIR = path.join(ROOT, 'guias');
const LLMS_PATH = path.join(ROOT, 'llms.txt');
const LLMS_FULL_PATH = path.join(ROOT, 'llms-full.txt');
const BASE_URL = 'https://cotocopositivo.vercel.app';

const PRODUCTS = [
  {
    name: 'Desafio 30 Dias de Clareza Mental',
    code: 'desafio-30-dias',
    price: 'R$ 19,90 (Pix / Pagamento único)',
    url: `${BASE_URL}/desafio-30-dias`,
    audience: 'Pessoas que buscam foco, clareza mental e constância com apenas 5 minutos por manhã.',
    problem: 'Falta de rotina estruturada, mente dispersa e dificuldade em transformar reflexão em hábito diário.',
    highlights: [
      'Planner PDF 30 dias pronto para imprimir (7 páginas A4)',
      '7 áudios matinais guiados de 5 minutos',
      'Acesso vitalício por R$ 19,90 no Pix imediato + Garantia de 7 dias'
    ]
  },
  {
    name: 'Protocolo Foco (Rota Direta — Desafio 30 Dias)',
    code: 'protocolo-foco',
    price: 'R$ 19,90 (Pagamento único)',
    url: `${BASE_URL}/protocolo-foco`,
    audience: 'Profissionais e estudantes com dificuldade de concentração contínua e excesso de distrações digitais.',
    problem: 'Fragmentação da atenção, checagem compulsiva de celular e baixa entrega em blocos de trabalho.',
    highlights: [
      'Direciona para o protocolo completo de 30 dias com blocos de foco sem ruído',
      'Checklist diário Manhã / Tarde / Noite com micro-ações executáveis',
      'Inclui opção de compra como presente compartilhável para amigos'
    ]
  },
  {
    name: 'Desafio Mente Leve (Rota Direta — Clareza & Calma)',
    code: 'desafio-mente-leve',
    price: 'R$ 19,90 (Pagamento único)',
    url: `${BASE_URL}/desafio-mente-leve`,
    audience: 'Pessoas sobrecarregadas por ansiedade cotidiana, pensamentos acelerados à noite e fadiga decisória.',
    problem: 'Excesso de estímulos, ruminação mental noturna e sensação de exaustão logo ao acordar.',
    highlights: [
      'Protocolo prático sem hype focado em regulação diária em 5 minutos',
      'Exercícios de descarrego mental, respiração e prioridade única',
      'Entrega digital imediata via Hotmart com garantia de 7 dias'
    ]
  },
  {
    name: 'O Alfabeto da Gratidão',
    code: 'alfabeto-gratidao',
    price: 'R$ 14,90 (Pagamento único avulso)',
    url: `${BASE_URL}/alfabeto-da-gratidao`,
    audience: 'Pessoas que querem 26 dias de clareza mental e gratidão aplicada em 2 minutos por dia, sem hype.',
    problem: 'Mente acelerada, ansiedade matinal e abandono de diários longos por falta de tempo e estrutura objetiva.',
    highlights: [
      'Degustação gratuita interativa das letras A, B e C direto no navegador',
      '26 cards completos de A a Z bilíngues (PT | EN) com insight de 15s, comando prático de 2min e salvamento automático',
      'Gerador de Caderno PDF A4 limpo em 1 clique (@media print) + opção de cartão de presente 1080x1080'
    ]
  },
  {
    name: 'Kit E-book + Planner Express',
    code: 'kit-ebook-express',
    price: 'R$ 47,00 (Pagamento único)',
    url: 'https://pay.hotmart.com/B108890329U',
    audience: 'Pessoas que buscam um guia prático em PDF acompanhado de planner de aplicação diária.',
    problem: 'Dificuldade em tirar ideias do papel por falta de plano diário simples.',
    highlights: ['E-book direto ao ponto em PDF', 'Planner de aplicação em PDF pronto para imprimir', 'Entrega imediata via Hotmart']
  },
  {
    name: 'Planner Digital Imprimível Express',
    code: 'planner-express',
    price: 'R$ 47,00 (Pagamento único)',
    url: 'https://pay.hotmart.com/V108890450X',
    audience: 'Quem prefere organizar a semana no papel A4 ou tablet sem distrações.',
    problem: 'Agenda bagunçada e excesso de tarefas sem priorização.',
    highlights: ['Visão diária, semanal e mensal em PDF A4 limpo', 'Blocos de prioridades e revisão', 'Entrega imediata via Hotmart']
  },
  {
    name: 'Desafio de Hábitos 21/30 Dias Express',
    code: 'desafio-habitos-express',
    price: 'R$ 47,00 (Pagamento único)',
    url: 'https://pay.hotmart.com/J108890489L',
    audience: 'Pessoas que querem construir novos hábitos em ciclos de 21 e 30 dias.',
    problem: 'Falta de constância ao tentar mudar hábitos sem acompanhamento visual.',
    highlights: ['Quadros de 21 e 30 dias em PDF', 'Checklist diário imprimível', 'Entrega imediata via Hotmart']
  },
  {
    name: 'Tracker de Hábitos e Humor Express',
    code: 'tracker-habitos-express',
    price: 'R$ 47,00 (Pagamento único)',
    url: 'https://pay.hotmart.com/D108890530T',
    audience: 'Quem deseja mapear energia, humor, sono e hábitos em um mapa mensal.',
    problem: 'Dificuldade em perceber padrões entre rotina diária e bem-estar emocional.',
    highlights: ['Mapa mensal de hábitos + escala de humor e energia em PDF A4', 'Guia de preenchimento rápido', 'Entrega imediata via Hotmart']
  },
  {
    name: 'Diário de Sono e Ansiedade Express',
    code: 'diario-sono-express',
    price: 'R$ 47,00 (Pagamento único)',
    url: 'https://pay.hotmart.com/D108890702G',
    audience: 'Pessoas com mente acelerada à noite que querem melhorar a higiene do sono.',
    problem: 'Noites agitadas e falta de registro dos gatilhos do dia.',
    highlights: ['Diário noturno e matinal em PDF', 'Guia prático de higiene do sono e respiração', 'Entrega imediata via Hotmart']
  },
  {
    name: 'Pack de Meditações Guiadas Express',
    code: 'meditacao-express',
    price: 'R$ 67,00 (Pagamento único)',
    url: 'https://pay.hotmart.com/X108890886W',
    audience: 'Quem busca roteiros curtos de foco, respiração e relaxamento para ler e praticar.',
    problem: 'Agitação mental durante o dia e dificuldade de desacelerar.',
    highlights: ['7 roteiros completos em PDF (somente PDF, sem áudio)', 'Práticas de 5 a 12 min para Manhã, Pausa e Noite', 'Entrega imediata via Hotmart']
  }
];

const FREE_TOOLS = [
  {
    name: 'Termômetro de Clareza Mental (60s)',
    url: `${BASE_URL}/diagnostico-mental`,
    description: 'Quiz interativo de 5 perguntas com diagnóstico instantâneo e cartão PNG 1080x1350 compartilhável.'
  },
  {
    name: 'Amostra Grátis — Dia 01 Interativo',
    url: `${BASE_URL}/dia-1-gratis`,
    description: 'Protocolo vivo do Dia 01 (Manhã, Tarde e Noite) salvo localmente no navegador + trilha dos 30 dias.'
  },
  {
    name: 'Gerador de Hábito em 2 Minutos (7 Dias)',
    url: `${BASE_URL}/gerador-de-habito`,
    description: 'Ferramenta gratuita para definir 1 hábito âncora, horário gatilho e micro-versão de 2 minutos, com tracker de 7 dias em localStorage e cartão PNG.'
  },
  {
    name: 'Wrapped / Retrospectiva Pessoal',
    url: `${BASE_URL}/wrapped`,
    description: 'Fluxo interativo em 4 perguntas (ou geração em 1 clique com a Reflexão de Hoje) que renderiza cartão visual em Canvas para Stories (1080x1920) e Feed (1080x1350).'
  }
];

function decodeHtmlEntities(text) {
  return String(text || '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function loadGuides() {
  if (!fs.existsSync(GUIAS_DIR)) return [];
  const files = fs
    .readdirSync(GUIAS_DIR)
    .filter((f) => f.endsWith('.html'))
    .sort();

  return files.map((file) => {
    const slug = file.replace(/\.html$/, '');
    const html = fs.readFileSync(path.join(GUIAS_DIR, file), 'utf8');
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);

    const rawTitle = titleMatch ? decodeHtmlEntities(titleMatch[1]) : slug;
    const title = rawTitle.replace(/\s*\|\s*@cotocopositivo\s*$/i, '').trim();
    const description = descMatch ? decodeHtmlEntities(descMatch[1]) : '';
    const summaryMatch = html.match(/<div class="summary-box">[\s\S]*?<\/strong>([\s\S]*?)<\/div>/i);
    const summary = summaryMatch ? decodeHtmlEntities(summaryMatch[1]) : '';
    const url = canonMatch ? canonMatch[1].trim() : `${BASE_URL}/guias/${slug}`;

    return { slug, file, title, description, summary, url };
  });
}

function buildLlmsTxt(guides) {
  const lines = [
    '# @cotocopositivo',
    '',
    '> Portal oficial do ecossistema @cotocopositivo: neurociência aplicada, estoicismo prático, IA Explica, ferramentas gratuitas de bem-estar, hábitos em 2 minutos e protocolos digitais de pagamento único.',
    '',
    '## Sobre o Projeto',
    '- **Marca:** @cotocopositivo',
    `- **URL:** ${BASE_URL}`,
    '- **YouTube:** https://www.youtube.com/@cotocopositivo',
    '- **Instagram:** https://instagram.com/cotocopositivo',
    `- **Documentação Completa para LLMs:** ${BASE_URL}/llms-full.txt`,
    '',
    '## Produtos Ativos (Pagamento Único)',
    ...PRODUCTS.map((p) => `- [${p.name}](${p.url}) — **${p.price}**: ${p.problem}`),
    '',
    '## Ferramentas Gratuitas',
    ...FREE_TOOLS.map((t) => `- [${t.name}](${t.url}): ${t.description}`),
    '',
    '## Páginas Principais do Portal',
    `- [Portal Principal](${BASE_URL}/): Vitrine do programa IA Explica, escada de clareza mental e acesso às ferramentas.`,
    `- [IA Explica — Episódios](${BASE_URL}/episodio): Explicações em 3 níveis (Iniciante, Sábio, Mestre Positivo), comparador contrafactual e quiz interativo.`,
    `- [Biblioteca Positiva](${BASE_URL}/biblioteca): Curadoria de livros com 4 pilares práticos.`,
    `- [Perguntas Práticas (FAQ)](${BASE_URL}/perguntas): Respostas diretas sobre rotina matinal, procrastinação, sono, gratidão, estoicismo e foco.`,
    `- [Ferramentas & Jogos](${BASE_URL}/jogos): Jogos cognitivos e treino positivo.`,
    '',
    `## ${guides.length} Guias Práticos (guias/*.html)`,
    ...guides.map((g) => `- [${g.title}](${g.url})`)
  ];

  return lines.join('\n') + '\n';
}

function buildLlmsFullTxt(guides) {
  const lines = [
    '# @cotocopositivo — Catálogo Completo de Produtos, Ferramentas e Guias (llms-full.txt)',
    '',
    '> Ecossistema de conteúdo e ferramentas práticas sobre clareza mental, foco, hábitos atômicos, controle de ansiedade e neurociência aplicada.',
    '',
    '## Produtos Digitais Ativos (Pagamento Único em BRL)',
    ''
  ];

  for (const p of PRODUCTS) {
    lines.push(`### ${p.name} (\`${p.code}\`)`);
    lines.push(`- **Preço:** ${p.price}`);
    lines.push(`- **URL:** ${p.url}`);
    lines.push(`- **Público-alvo:** ${p.audience}`);
    lines.push(`- **Problema que resolve:** ${p.problem}`);
    lines.push('- **Diferenciais:**');
    for (const h of p.highlights) {
      lines.push(`  - ${h}`);
    }
    lines.push('');
  }

  lines.push('## Ferramentas Gratuitas Interativas');
  lines.push('');
  for (const t of FREE_TOOLS) {
    lines.push(`### ${t.name}`);
    lines.push(`- **URL:** ${t.url}`);
    lines.push(`- **Descrição:** ${t.description}`);
    lines.push('');
  }

  lines.push(`## Todos os ${guides.length} Guias Práticos (\`guias/*.html\`)`);
  lines.push('');
  for (const g of guides) {
    const summaryNote = g.summary ? ` — Resumo prático: ${g.summary}` : '';
    lines.push(`- **[${g.title}](${g.url})** (\`guias/${g.file}\`): ${g.description}${summaryNote}`);
  }
  lines.push('');

  return lines.join('\n');
}

function main() {
  const guides = loadGuides();
  fs.writeFileSync(LLMS_PATH, buildLlmsTxt(guides), 'utf8');
  fs.writeFileSync(LLMS_FULL_PATH, buildLlmsFullTxt(guides), 'utf8');
  console.log(`[OK] cotocopositivo llms.txt e llms-full.txt atualizados (${PRODUCTS.length} produtos, ${FREE_TOOLS.length} ferramentas, ${guides.length} guias).`);
}

main();
