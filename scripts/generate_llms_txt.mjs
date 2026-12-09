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
      'Planner PDF 30 dias pronto para imprimir',
      '7 áudios matinais guiados de 5 minutos',
      'Acesso vitalício por R$ 19,90 no Pix imediato'
    ]
  },
  {
    name: 'Protocolo 21 Dias: Foco & Disciplina Matinal',
    code: 'protocolo-foco',
    price: 'R$ 27,90 (Pix / Pagamento único)',
    url: `${BASE_URL}/protocolo-foco`,
    audience: 'Profissionais e estudantes que perdem as primeiras horas do dia com celular, ruído e distrações.',
    problem: 'Manhãs caóticas, procrastinação matinal e baixa produtividade nas primeiras 2 horas do dia.',
    highlights: [
      'Amostra interativa do Dia 1 antes da compra',
      'Checklist prático de 21 dias para blindar a manhã',
      'Acesso imediato por R$ 27,90 no Pix'
    ]
  },
  {
    name: 'Desafio 14 Dias: Destravar Procrastinação & Ansiedade',
    code: 'desafio-mente-leve',
    price: 'R$ 19,90 (Pix / Pagamento único)',
    url: `${BASE_URL}/desafio-mente-leve`,
    audience: 'Pessoas travadas pela sobrecarga mental, perfeccionismo e ansiedade diante de tarefas.',
    problem: 'Paralisia na hora de agir, excesso de tensão e ciclo de culpa por adiar prioridades.',
    highlights: [
      'Micro-ações diárias de 5 minutos para sair da paralisia',
      'Amostra interativa do Dia 1 no navegador',
      'Acesso imediato por R$ 19,90 no Pix'
    ]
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
    const url = canonMatch ? canonMatch[1].trim() : `${BASE_URL}/${slug}`;

    return { slug, file, title, description, url };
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
    lines.push(`- **[${g.title}](${g.url})** (\`guias/${g.file}\`): ${g.description}`);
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
