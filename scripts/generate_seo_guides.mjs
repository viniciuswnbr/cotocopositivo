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
  },
  {
    slug: 'como-parar-de-procrastinar-a-noite',
    eyebrow: 'Procrastinação & Noite',
    title: 'Como Parar de Procrastinar à Noite e Aproveitar o Fim do Dia',
    lead: 'Depois do expediente, o cansaço empurra você para horas de rolagem no sofá e tarefas pessoais ficam para depois. Veja como quebrar esse ciclo.',
    summary: 'Defina uma transição de 10 minutos após o trabalho, reduza a meta noturna para 20 minutos e deixe o celular carregando fora do alcance.',
    problemTitle: 'Por que a procrastinação piora depois das 19h',
    problemText: 'Chamada de "procrastinação por vingança do tempo livre", a mania de ficar acordado sem fazer nada útil nasce da sensação de não ter tido controle durante o dia.',
    steps: [
      ['1. Crie um ritual curto de troca de turno', 'Tome um banho, troque de roupa ou caminhe 5 minutos para encerrar mentalmente o trabalho.'],
      ['2. Escolha apenas 1 atividade pessoal de 20 minutos', 'Ler, organizar a cozinha ou estudar um pouco sem tentar compensar o dia inteiro.'],
      ['3. Defina um alarme de desligamento às 22h30', 'Quando tocar, o único objetivo é preparar o ambiente para dormir bem.']
    ],
    faqs: [
      ['Por que sinto culpa por descansar à noite?', 'Porque descanso sem limite vira rolagem infinita. Quando você define horário para lazer e horário para dormir, a culpa desaparece.'],
      ['Devo tentar ser superprodutivo à noite?', 'Não. Uma única ação pessoal de 20 minutos já devolve a sensação de autonomia sem roubar seu sono.']
    ]
  },
  {
    slug: 'como-acalmar-a-mente-ansiosa-em-5-minutos',
    eyebrow: 'Ansiedade & Regulação',
    title: 'Como Acalmar a Mente Ansiosa em 5 Minutos Sem Técnicas Complexas',
    lead: 'Quando os pensamentos disparam, tentar "pensar positivo" não funciona. É preciso agir primeiro no corpo e na atenção imediata.',
    summary: 'Use ancoragem sensorial 5-4-3-2-1, expiração mais longa que a inspiração e escolha uma única micro-tarefa concreta.',
    problemTitle: 'Por que tentar discutir com a ansiedade piora o quadro',
    problemText: 'A mente ansiosa fabrica cenários futuros como se fossem urgências presentes. Tentar responder a todos os "e se" alimenta o ciclo de alerta.',
    steps: [
      ['1. Baixe o ritmo respiratório por 90 segundos', 'Inspire pelo nariz em 4 segundos e solte pela boca em 6 a 8 segundos, sem forçar.'],
      ['2. Ancore a atenção no ambiente físico', 'Nomeie silenciosamente 3 objetos que você vê, 2 sons que ouve e 1 ponto de apoio do seu corpo.'],
      ['3. Transfira a preocupação para uma única ação', 'Escreva o que está incomodando e defina um passo de 5 minutos que possa fazer agora ou agende um horário.']
    ],
    faqs: [
      ['Essa técnica substitui acompanhamento médico?', 'Não. É uma ferramenta prática de regulação imediata para o dia a dia; casos persistentes devem ser avaliados por um profissional de saúde.'],
      ['Posso fazer no trabalho ou no transporte?', 'Sim, todos os passos são silenciosos e discretos.']
    ]
  },
  {
    slug: 'como-criar-rotina-matinal-sem-celular',
    eyebrow: 'Disciplina Matinal',
    title: 'Como Criar uma Rotina Matinal Sem Celular nos Primeiros 30 Minutos',
    lead: 'Abrir o celular ainda deitado entrega sua atenção para notificações, notícias e urgências alheias antes mesmo de você levantar.',
    summary: 'Use despertador físico ou deixe o telefone fora do quarto e siga uma sequência fixa de 3 passos simples ao acordar.',
    problemTitle: 'O impacto invisível da primeira tela do dia',
    problemText: 'O cérebro recém-acordado sai do estado de ondas lentas direto para um bombardeio de comparações e demandas, elevando o estresse basal logo cedo.',
    steps: [
      ['1. Tire o carregador da cabeceira da cama', 'Deixe o celular na sala ou na mesa de trabalho; use um despertador simples se precisar.'],
      ['2. Monte uma sequência automática de 15 minutos', 'Beber água, abrir a janela para luz natural e fazer 3 minutos de alongamento ou respiração.'],
      ['3. Só desbloqueie o aparelho após a primeira prioridade', 'Defina o horário mínimo (ex.: 30 min após acordar) para abrir mensagens e redes sociais.']
    ],
    faqs: [
      ['E se eu precisar do celular para emergências?', 'Deixe apenas ligações de contatos favoritos liberadas no modo Não Perturbe.'],
      ['Quantos dias leva para acostumar?', 'Nos primeiros 3 dias há estranhamento; a partir do 5º dia a manhã fica visivelmente mais leve.']
    ]
  },
  {
    slug: 'como-dormir-melhor-desligando-telas',
    eyebrow: 'Sono & Recuperação',
    title: 'Como Dormir Melhor Desligando Telas 45 Minutos Antes de Deitar',
    lead: 'Não é apenas a luz azul: vídeos curtos, mensagens de trabalho e notícias mantêm o sistema nervoso em alerta até tarde.',
    summary: 'Crie um "toque de recolher digital" com carregador fora da cama, luz baixa e substituição por atividade analógica leve.',
    problemTitle: 'Por que você sente sono no sofá mas perde o sono na cama',
    problemText: 'Ao levar o celular para a cama, você associa o travesseiro a estímulo contínuo e recompensa rápida, fragmentando a arquitetura do sono.',
    steps: [
      ['1. Ative o modo escala de cinza às 22h', 'Remover as cores da tela reduz drasticamente o apelo visual de redes e vídeos.'],
      ['2. Substitua a tela por algo previsível', 'Leia 5 páginas de um livro leve, ouça um áudio calmo ou anote 3 linhas no papel.'],
      ['3. Mantenha o horário de acordar estável', 'Regularidade ao despertar calibra o relógio biológico mais rápido do que tentar forçar o sono.']
    ],
    faqs: [
      ['Ler no Kindle ou tablet atrapalha igual ao celular?', 'Telas sem notificações e com luz quente/baixa atrapalham bem menos do que redes sociais e vídeos.'],
      ['E se eu perder o sono no meio da noite?', 'Evite olhar as horas no celular; respire devagar ou levante por alguns minutos com luz bem fraca até o sono voltar.']
    ]
  },
  {
    slug: 'como-ter-foco-nos-estudos-e-trabalho',
    eyebrow: 'Foco & Execução',
    title: 'Como Ter Foco nos Estudos e no Trabalho Sem Depender de Motivação',
    lead: 'Alternar entre estudo, trabalho e celular a cada 4 minutos destrói a memória de trabalho. Foco é desenho de ambiente, não força bruta.',
    summary: 'Trabalhe em blocos cronometrados de 35 minutos com objetivo único, notificações silenciadas e pausa real sem telas.',
    problemTitle: 'Por que a atenção falha mesmo quando o assunto é importante',
    problemText: 'O cérebro busca economia de energia. Se o material não está pronto e o celular está ao lado, ele escolhe o caminho de menor esforço.',
    steps: [
      ['1. Deixe apenas 1 aba ou 1 caderno aberto', 'Feche mensageiros, abas de compras e qualquer painel que não pertença à tarefa atual.'],
      ['2. Declare a entrega do bloco em 1 frase', 'Ex.: "Resolver 10 questões de matemática" ou "Finalizar o relatório financeiro".'],
      ['3. Faça pausas de 5 minutos longe do telefone', 'Beba água, olhe para longe e alongue as costas antes do próximo bloco.']
    ],
    faqs: [
      ['Pomodoro de 25 minutos funciona para todo mundo?', 'É um ótimo ponto de partida, mas tarefas analíticas costumam render ainda melhor em blocos de 35 a 50 minutos.'],
      ['Como voltar ao foco quando sou interrompido?', 'Anote rapidamente onde parou em um post-it antes de atender a interrupção.']
    ]
  },
  {
    slug: 'exercicio-de-gratidao-diaria-simples',
    eyebrow: 'Clareza & Bem-Estar',
    title: 'Exercício de Gratidão Diária Simples Que Não Parece Clichê',
    lead: 'Anotar frases genéricas todo dia vira obrigação vazia. A prática funciona quando você treina o cérebro a notar detalhes específicos.',
    summary: 'Em 2 minutos à noite, registre 1 fato concreto do dia, 1 pessoa que ajudou você e 1 aprendizado prático.',
    problemTitle: 'Por que listas genéricas de gratidão perdem o efeito',
    problemText: 'Repetir "sou grato pela minha família e saúde" no piloto automático não gera atenção plena nem altera o viés negativo do cérebro.',
    steps: [
      ['1. Seja específico sobre um detalhe de hoje', 'Em vez de algo amplo, anote: "O café quente em silêncio às 7h15" ou "A conversa franca com um colega".'],
      ['2. Reconheça um micro-progresso seu', 'Registre algo pequeno que você fez bem hoje, mesmo em um dia difícil.'],
      ['3. Ancore em um horário fixo de 2 minutos', 'Faça logo após escovar os dentes à noite ou ao fechar o notebook.']
    ],
    faqs: [
      ['Qual o melhor horário para praticar?', 'À noite funciona muito bem porque fecha o dia reduzindo a ruminação sobre o que faltou fazer.'],
      ['Precisa escrever em um caderno caro?', 'Não. Um bloco simples ou nota no papel ao lado da cama já resolve.']
    ]
  },
  {
    slug: 'como-vencer-a-fadiga-de-decisao',
    eyebrow: 'Clareza & Energia',
    title: 'Como Vencer a Fadiga de Decisão e Chegar Inteiro ao Fim do Dia',
    lead: 'Decidir o que vestir, o que comer, qual tarefa abrir primeiro e o que responder consome a mesma energia mental das decisões importantes.',
    summary: 'Padronize escolhas repetitivas da manhã, limite opções diárias a 3 prioridades e automatize rotinas recorrentes.',
    problemTitle: 'Por que você trava em escolhas simples no fim da tarde',
    problemText: 'Cada micro-decisão exige controle executivo. Após centenas delas, o cérebro passa a adiar ou escolher o impulso mais fácil.',
    steps: [
      ['1. Padronize os primeiros 60 minutos do dia', 'Café da manhã, roupa de trabalho e ordem inicial da agenda devem exigir zero escolha na hora.'],
      ['2. Use a regra das 3 prioridades antes de dormir', 'Escolha hoje o que será atacado primeiro amanhã cedo.'],
      ['3. Crie regras "se-então" para imprevistos', 'Ex.: "Se surgir reunião extra, movo a tarefa secundária para quinta".']
    ],
    faqs: [
      ['Padronizar a rotina deixa a vida sem graça?', 'Pelo contrário: economiza energia mental para você usar criatividade e presença onde realmente importa.'],
      ['Como aplicar isso na alimentação ou treino?', 'Defina dias fixos e 2 ou 3 opções padrão de refeição para a semana útil.']
    ]
  },
  {
    slug: 'como-reduzir-uso-de-redes-sociais-sem-radicalismo',
    eyebrow: 'Foco & Atenção',
    title: 'Como Reduzir o Uso de Redes Sociais Sem Precisar Deletar Sua Conta',
    lead: 'Excluir tudo por impulso costuma durar 48 horas. Redução sustentável acontece quando você muda o atrito e os horários de acesso.',
    summary: 'Remova aplicativos da tela inicial, desative notificações não humanas e concentre acessos em 2 janelas curtas por dia.',
    problemTitle: 'Por que a força de vontade perde para o algoritmo',
    problemText: 'Feeds são projetados para eliminar pontos de parada. Sem um limite externo claro, "só 5 minutinhos" vira 40 minutos.',
    steps: [
      ['1. Desative todas as notificações de curtidas e sugestões', 'Mantenha apenas chamadas e mensagens diretas essenciais.'],
      ['2. Tire os ícones da primeira tela do celular', 'Coloque os apps em uma pasta no final ou acesse apenas pelo navegador.'],
      ['3. Defina duas janelas com timer de 15 minutos', 'Ex.: 12h30 após o almoço e 18h30 no fim do expediente.']
    ],
    faqs: [
      ['E se eu trabalho com redes sociais?', 'Separe o horário de publicar e responder do consumo passivo sem objetivo.'],
      ['Vale usar limite de tempo do próprio celular?', 'Sim, principalmente se configurado para bloquear após 20 ou 30 minutos diários.']
    ]
  },
  {
    slug: 'como-lidar-com-sobrecarga-de-informacao',
    eyebrow: 'Clareza Mental',
    title: 'Como Lidar com Sobrecarga de Informação e Excesso de Conteúdo',
    lead: 'Salvar 50 artigos, assistir a 20 vídeos e ouvir 3 podcasts por dia cria sensação de movimento sem gerar mudança prática.',
    summary: 'Adote uma dieta de informação: 1 fonte confiável por tema e a regra de aplicar 1 ideia antes de consumir a próxima.',
    problemTitle: 'A ilusão da produtividade por consumo',
    problemText: 'Consumir conteúdo dá uma recompensa rápida de "estou aprendendo", mas sem aplicação vira ruído e ansiedade de estar sempre atrasado.',
    steps: [
      ['1. Faça uma limpa nas inscrições e newsletters', 'Cancele tudo o que você não leu ou aplicou nas últimas 4 semanas.'],
      ['2. Troque "salvar para depois" por "aplicar 1 ponto agora"', 'Se não cabe nos próximos 7 dias, provavelmente você não precisa salvar.'],
      ['3. Reserve janelas sem áudio nem leitura', 'Caminhar ou tomar banho em silêncio ajuda o cérebro a consolidar o que já aprendeu.']
    ],
    faqs: [
      ['Como não sentir FOMO (medo de ficar por fora)?', 'Lembre-se de que o essencial sempre volta; profundidade em 1 prática vence superficialidade em 50.'],
      ['Quantos livros ou cursos fazer ao mesmo tempo?', 'No máximo 1 tema principal de estudo prático por mês.']
    ]
  },
  {
    slug: 'como-retomar-o-foco-depois-de-uma-interrupcao',
    eyebrow: 'Foco & Trabalho',
    title: 'Como Retomar o Foco Rápido Depois de Uma Interrupção Inevitável',
    lead: 'Filhos, colegas, ligações e imprevistos acontecem. O segredo não é nunca ser interrompido, mas reduzir o tempo de retomada.',
    summary: 'Deixe uma "trilha de migalhas" escrita em 10 segundos antes de parar e reinicie pelo último parágrafo ou passo.',
    problemTitle: 'Por que uma pausa de 2 minutos faz você perder 25 minutos',
    problemText: 'Sem marcar onde parou, ao voltar você precisa reconstruir todo o mapa mental da tarefa e acaba se distraindo no meio do caminho.',
    steps: [
      ['1. Escreva a próxima micro-ação antes de atender', 'Ex.: "Revisar linha 42 da planilha" — leva 5 segundos e salva seu contexto.'],
      ['2. Não abra outra aba ao voltar', 'Volte direto para a nota que deixou aberta antes de checar qualquer outra coisa.'],
      ['3. Recomece com um mini-bloco de 10 minutos', 'Comprometer-se com 10 minutos elimina a preguiça de engrenar de novo.']
    ],
    faqs: [
      ['E quando a interrupção é urgente e não dá tempo de anotar?', 'Ao voltar, dedique 60 segundos apenas para reler o último trecho produzido antes de agir.'],
      ['Como reduzir interrupções evitáveis?', 'Avise sua janela de foco para a equipe ou família com horário claro de retorno.']
    ]
  },
  {
    slug: 'como-montar-checklist-diario-que-funciona',
    eyebrow: 'Método & Rotina',
    title: 'Como Montar um Checklist Diário Simples Que Você Realmente Cumpre',
    lead: 'Listas gigantes com 18 itens parecem organizadas de manhã e viram fonte de frustração às 18h. Menos itens geram mais entrega.',
    summary: 'Limite seu checklist a 1 prioridade crítica, 2 entregas de apoio e 1 hábito mínimo de manutenção.',
    problemTitle: 'O erro clássico das listas de tarefas infinitas',
    problemText: 'Quando tudo tem o mesmo peso na lista, o cérebro escolhe as tarefas fáceis e deixa o que realmente importa para o fim do dia.',
    steps: [
      ['1. Divida o papel em apenas 3 blocos', '1 Missão Principal, 2 Tarefas Secundárias e 1 Espaço para Imprevistos.'],
      ['2. Escreva verbos concretos, não temas vagos', 'Troque "Projeto X" por "Enviar rascunho de 1 página do Projeto X".'],
      ['3. Risque o que não foi feito sem drama às 18h', 'Migre conscientemente para amanhã ou descarte o que perdeu sentido.']
    ],
    faqs: [
      ['Papel ou aplicativo funciona melhor?', 'Papel visível na mesa evita distrações de notificações; o melhor é o que você olha todo dia.'],
      ['Posso incluir hábitos pessoais no mesmo checklist?', 'Sim, desde que mantenha a lista total enxuta (máximo 4 a 5 linhas).']
    ]
  },
  {
    slug: 'como-evitar-burnout-silencioso-no-trabalho',
    eyebrow: 'Clareza & Saúde',
    title: 'Como Evitar o Burnout Silencioso Antes de Chegar à Exaustão',
    lead: 'O esgotamento raramente acontece de um dia para o outro. Ele se acumula em semanas sem pausa real, limites borrados e sono curto.',
    summary: 'Instale limites claros de encerramento, pausas de 5 minutos longe de telas e uma noite semanal de desconexão total.',
    problemTitle: 'Sinais iniciais que costumam ser ignorados',
    problemText: 'Irritabilidade com perguntas simples, cinismo, esquecimento frequente e sensação de nunca conseguir desligar indicam sobrecarga crônica.',
    steps: [
      ['1. Defina um horário firme de encerramento', 'Feche o notebook e silencie notificações de trabalho após esse limite.'],
      ['2. Proteja 1 pausa de almoço longe da mesa', 'Comer olhando e-mails impede o cérebro de registrar descanso.'],
      ['3. Negocie carga antes de quebrar', 'Comunique prazos reais e delegue ou adie o que não cabe na semana.']
    ],
    faqs: [
      ['Tirar um fim de semana resolve burnout?', 'Ajuda no cansaço agudo, mas sem ajuste na rotina semanal o desgaste volta na terça-feira.'],
      ['Quando procurar ajuda profissional?', 'Se houver insônia persistente, aperto constante ou apatia por semanas, busque apoio médico ou psicológico.']
    ]
  },
  {
    slug: 'como-estudar-sem-se-distrair-com-o-celular',
    eyebrow: 'Disciplina & Estudos',
    title: 'Como Estudar Sem Se Distrair com o Celular Mesmo em Casa',
    lead: 'Só deixar o telefone virado para baixo na mesa não funciona: a simples presença visual já divide parte da sua atenção.',
    summary: 'Coloque o aparelho em outro cômodo, estude em ciclos de 40 minutos com prática ativa e use o celular só no intervalo programado.',
    problemTitle: 'Por que o "modo silencioso na mesa" ainda atrapalha',
    problemText: 'A tela acendendo ou a expectativa de uma mensagem dispara micro-cheques mentais que impedem a entrada em foco profundo.',
    steps: [
      ['1. Coloque o celular em outro cômodo por 40 minutos', 'A distância física elimina 90% das checagens impulsivas.'],
      ['2. Estude com lápis e papel em modo ativo', 'Resuma com suas palavras ou resolva exercícios em vez de apenas assistir a aulas passivamente.'],
      ['3. Recompense o bloco com 5 minutos livres', 'Só olhe mensagens depois que o timer tocar, nunca no meio de um conceito difícil.']
    ],
    faqs: [
      ['E se eu precisar usar o celular para ver a aula?', 'Use o modo Foco/Não Perturbe do sistema bloqueando todos os outros aplicativos durante o bloco.'],
      ['Qual a duração ideal para iniciantes?', 'Comece com 25 a 30 minutos limpos e suba gradualmente para 45 minutos.']
    ]
  },
  {
    slug: 'como-manter-a-calma-em-reunioes-dificeis',
    eyebrow: 'Controle Emocional',
    title: 'Como Manter a Calma em Reuniões Difíceis e Responder com Lucidez',
    lead: 'Sob crítica ou pressão em público, responder no primeiro segundo costuma gerar arrependimento. Ganhe 3 segundos de clareza.',
    summary: 'Apoie os pés no chão, faça uma pausa de 2 segundos antes de falar e transforme ataques em perguntas objetivas.',
    problemTitle: 'Por que reagimos na defensiva sob pressão',
    problemText: 'O cérebro interpreta questionamento rápido como ameaça social e acelera a fala antes que o raciocínio analítico organize a resposta.',
    steps: [
      ['1. Adote a pausa de 2 segundos antes de responder', 'Olhe para suas anotações, solte o ar devagar e só então comece a frase.'],
      ['2. Separe fato de tom de voz', 'Responda ao problema prático citado, sem entrar em disputa emocional.'],
      ['3. Use perguntas de alinhamento', 'Ex.: "Para resolvermos isso hoje, qual critério é prioridade agora?"']
    ],
    faqs: [
      ['Ficar 2 segundos em silêncio parece insegurança?', 'Pelo contrário: transmite domínio, calma e preparo para quem está ouvindo.'],
      ['Como me preparar antes de uma conversa tensa?', 'Anote os 3 fatos principais e o objetivo da reunião em um cartão antes de entrar.']
    ]
  },
  {
    slug: 'como-comecar-a-meditar-em-3-minutos',
    eyebrow: 'Clareza & Presença',
    title: 'Como Começar a Meditar em 3 Minutos Mesmo Com a Mente Agitada',
    lead: 'Você não precisa "esvaziar a mente" nem sentar em posição desconfortável. Meditar é apenas treinar o retorno da atenção.',
    summary: 'Sente-se confortável, conte 10 respirações observando o ar entrar e sair e volte sem se julgar quando distrair.',
    problemTitle: 'O mito que faz iniciantes desistirem no segundo dia',
    problemText: 'Achar que ter pensamentos durante a prática significa "fazer errado". Perceber que se distraiu e voltar já é o exercício completo.',
    steps: [
      ['1. Ajuste um timer suave de 3 minutos', 'Tempo curto o suficiente para caber antes do café ou após o almoço.'],
      ['2. Conte as expirações de 1 a 10', 'Perdeu a conta porque pensou no trabalho? Sorria e recomece do 1 tranquilamente.'],
      ['3. Associe a um gatilho fixo', 'Logo depois de sentar na cadeira de trabalho ou antes de abrir o notebook.']
    ],
    faqs: [
      ['Preciso de aplicativo pago para meditar?', 'Não. Um timer simples do relógio e atenção na respiração já entregam o benefício principal.'],
      ['Em quanto tempo percebo diferença?', 'Após 7 a 10 dias seguidos você já nota mais espaço entre um estímulo estressante e sua reação.']
    ]
  },
  {
    slug: 'como-parar-de-se-comparar-nas-redes-sociais',
    eyebrow: 'Controle Emocional',
    title: 'Como Parar de Se Comparar nas Redes Sociais e Recuperar Sua Paz',
    lead: 'Comparar seus bastidores reais com o recorte editado de estranhos drena energia e distorce sua percepção de progresso.',
    summary: 'Silencie perfis que geram ansiedade, meça sua evolução contra você mesmo há 3 meses e foque em produção própria.',
    problemTitle: 'Por que a comparação digital é sempre injusta',
    problemText: 'Você compara toda a sua rotina — cansaço, dúvidas e boletos — com 15 segundos de destaque cuidadosamente editados por outra pessoa.',
    steps: [
      ['1. Faça uma triagem honesta de quem você segue', 'Se um perfil deixa você pior após 2 minutos, silencie ou deixe de seguir hoje.'],
      ['2. Troque comparação por referência prática', 'Em vez de invejar o resultado, anote 1 hábito concreto que aquela pessoa pratica e teste por 7 dias.'],
      ['3. Compare-se apenas com sua versão de 90 dias atrás', 'Registre pequenas conquistas semanais para enxergar sua própria evolução.']
    ],
    faqs: [
      ['Silenciar perfis é fugir da realidade?', 'Não, é curadoria saudável do ambiente mental que você consome diariamente.'],
      ['Como usar redes de forma mais saudável?', 'Entre com objetivo claro (postar, pesquisar ou responder alguém) e saia ao concluir.']
    ]
  },
  {
    slug: 'como-ter-mais-energia-sem-exagerar-no-cafe',
    eyebrow: 'Energia & Rotina',
    title: 'Como Ter Mais Energia Durante o Dia Sem Exagerar no Café',
    lead: 'Tomar café às 16h para compensar cansaço mascara a fadiga e sabota o sono profundo da noite seguinte.',
    summary: 'Combine hidratação ao acordar, luz solar pela manhã, pausas de movimento curto e corte de cafeína após as 14h.',
    problemTitle: 'O ciclo vicioso da cafeína tardia',
    problemText: 'A cafeína permanece ativa no organismo por horas, reduzindo a qualidade do sono reparador mesmo quando você consegue adormecer.',
    steps: [
      ['1. Beba 300 ml de água antes do primeiro café', 'Desidratação leve da noite causa sonolência e dor de cabeça pela manhã.'],
      ['2. Pegue 10 minutos de luz natural cedo', 'Luz externa pela manhã ajusta o cortisol e melhora o alerta naturalmente.'],
      ['3. Estabeleça horário de corte para cafeína', 'Troque o café da tarde por água com gás, chá sem cafeína ou caminhada de 5 minutos.']
    ],
    faqs: [
      ['Preciso parar de tomar café completamente?', 'Não. Apenas concentre o consumo pela manhã e respeite um limite horário à tarde.'],
      ['O que fazer no sono pós-almoço?', 'Uma caminhada leve de 5 a 10 minutos ou exposição à luz natural recupera o alerta rápido.']
    ]
  },
  {
    slug: 'como-organizar-a-semana-no-domingo-em-15-minutos',
    eyebrow: 'Planejamento Prático',
    title: 'Como Organizar a Semana no Domingo em Apenas 15 Minutos',
    lead: 'Começar a segunda-feira apagando incêndios custa caro. Quinze minutos no domingo à tarde mudam o ritmo dos próximos cinco dias.',
    summary: 'Revise compromissos fixos, escolha 3 entregas principais da semana e prepare a primeira manhã da segunda-feira.',
    problemTitle: 'Por que planejamentos de 2 horas nunca duram',
    problemText: 'Planilhas detalhadas demais quebram na primeira mudança de agenda na terça-feira. Planejamento bom é leve e flexível.',
    steps: [
      ['1. Olhe o calendário de segunda a sexta (5 min)', 'Identifique reuniões fixas, deslocamentos e horários realmente livres.'],
      ['2. Defina as 3 vitórias da semana (5 min)', 'Pergunte: "Se eu concluir apenas estas 3 coisas, a semana valeu a pena?"'],
      ['3. Prepare a manhã de segunda (5 min)', 'Deixe a primeira tarefa escrita, mesa limpa e roupa ou material separados.']
    ],
    faqs: [
      ['E se eu não gostar de trabalhar no domingo?', 'Faça na sexta-feira às 17h antes de encerrar o expediente; o efeito na segunda é o mesmo.'],
      ['Como lidar com imprevistos na semana?', 'Deixe pelo menos um bloco livre na quarta ou quinta-feira para absorver urgências.']
    ]
  },
  {
    slug: 'como-lidar-com-perfeccionismo-que-trava',
    eyebrow: 'Procrastinação & Ação',
    title: 'Como Superar o Perfeccionismo Que Trava Seus Projetos Antes de Começar',
    lead: 'Esperar o plano perfeito, o equipamento ideal ou a inspiração certa é uma forma elegante de evitar o risco de errar.',
    summary: 'Separe criação de revisão: produza um rascunho imperfeito em 20 minutos e só refine depois que existir.',
    problemTitle: 'Por que o perfeccionismo parece qualidade mas gera paralisia',
    problemText: 'Ele eleva tanto o critério inicial que o cérebro entende a tarefa como ameaça e adia indefinidamente.',
    steps: [
      ['1. Crie a versão "rascunho feio" de 20 minutos', 'Escreva ou monte a primeira versão sem corrigir ortografia nem estética.'],
      ['2. Defina o critério de "bom o suficiente para testar"', 'Pergunte qual é a versão mínima útil que já resolve o problema de alguém.'],
      ['3. Estabeleça um prazo curto para entrega', 'Limitar o tempo força a priorizar o essencial em vez de polir detalhes invisíveis.']
    ],
    faqs: [
      ['Aceitar um rascunho feio reduz minha qualidade?', 'Não. Você revisa e melhora depois, mas em cima de algo real que já existe.'],
      ['Como vencer o medo de ser julgado?', 'Lembre-se de que ninguém vê seus rascunhos e que consistência vence perfeição isolada.']
    ]
  },
  {
    slug: 'como-criar-habito-de-leitura-diaria',
    eyebrow: 'Hábitos Atômicos',
    title: 'Como Criar o Hábito de Ler Todo Dia Mesmo Com Pouco Tempo',
    lead: 'Tentar ler 1 hora por dia logo na primeira semana quase sempre termina com o livro esquecido na estante. Comece ridiculamente pequeno.',
    summary: 'Leia 5 páginas ou 10 minutos por dia sempre no mesmo horário, com o livro visível e longe do celular.',
    problemTitle: 'Por que a maioria abandona a leitura na terceira semana',
    problemText: 'Metas ambiciosas transformam prazer em cobrança, e livros difíceis demais logo no início aumentam o atrito.',
    steps: [
      ['1. Reduza a meta diária para 5 páginas', 'Em um ano, 5 páginas por dia somam mais de 1.800 páginas lidas sem sofrimento.'],
      ['2. Deixe o livro onde você já senta todo dia', 'Na mesa do café ou em cima do travesseiro, substituindo o lugar do celular.'],
      ['3. Permita-se abandonar livros chatos', 'Se após 30 páginas não acrescentou nada, troque de livro sem culpa para manter o ritmo.']
    ],
    faqs: [
      ['Audiolivro conta como hábito de leitura?', 'Sim, principalmente para deslocamentos ou caminhadas; para foco profundo, o texto escrito ainda treina mais a atenção.'],
      ['Melhor ler de manhã ou à noite?', 'O melhor horário é aquele em que você raramente falha por cansaço.']
    ]
  },
  {
    slug: 'como-desacelerar-a-mente-no-fim-de-semana',
    eyebrow: 'Descanso & Clareza',
    title: 'Como Desacelerar a Mente no Fim de Semana Sem Sentir Culpa',
    lead: 'Passar o sábado inteiro pensando nas pendências de segunda-feira impede você de descansar e ainda deixa a semana seguinte mais pesada.',
    summary: 'Feche pendências na sexta, faça uma atividade física ou ao ar livre no sábado e proteja um bloco sem horários fixos.',
    problemTitle: 'Por que descansar sem culpa é tão difícil hoje',
    problemText: 'Vivemos em cultura de urgência contínua, onde parar parece perda de tempo — até o corpo cobrar a conta em exaustão.',
    steps: [
      ['1. Faça o "fechamento de sexta" em 10 minutos', 'Anote tudo o que ficou pendente para segunda-feira para não carregar na memória.'],
      ['2. Inclua descanso ativo no sábado', 'Caminhar, cozinhar sem pressa ou conversar presencialmente recupera mais do que maratonar telas.'],
      ['3. Desligue notificações de trabalho por 48 horas', 'Se possível, silencie grupos profissionais até segunda de manhã.']
    ],
    faqs: [
      ['E se eu precisar trabalhar um pouco no sábado?', 'Delimite um horário fechado (ex.: 9h às 11h) e encerre de verdade depois disso.'],
      ['Por que sinto tédio quando desacelero?', 'Porque o cérebro desacostumou do ritmo lento; em 1 ou 2 horas sem estímulo rápido o corpo relaxa.']
    ]
  },
  {
    slug: 'como-dizer-nao-sem-culpa-no-trabalho',
    eyebrow: 'Limites & Clareza',
    title: 'Como Dizer Não Sem Culpa no Trabalho e Proteger Suas Prioridades',
    lead: 'Dizer sim para todo pedido urgente transforma sua agenda na lista de prioridades dos outros e compromete suas entregas reais.',
    summary: 'Valide o pedido, mostre o impacto no prazo atual e ofereça uma alternativa realista em vez de um "sim" impossível.',
    problemTitle: 'O custo oculto de querer agradar o tempo todo',
    problemText: 'Assumir mais do que cabe gera atrasos, retrabalho e estresse constante — prejudicando justamente a confiança que você queria manter.',
    steps: [
      ['1. Nunca responda "sim" no mesmo segundo', 'Diga: "Vou checar minhas entregas de hoje e te retorno em 15 minutos".'],
      ['2. Negocie prioridade, não boa vontade', 'Use: "Consigo assumir isso hoje se movermos a tarefa Y para amanhã. Qual prefere priorizar?"'],
      ['3. Seja direto e cordial quando não couber', 'Recusar com clareza e respeito evita promessas que você não poderá cumprir.']
    ],
    faqs: [
      ['Dizer não prejudica minha imagem profissional?', 'Não, quando feito com transparência e alternativas. Profissionais confiáveis conhecem sua capacidade real.'],
      ['Como lidar com chefes que pedem tudo para ontem?', 'Mostre visualmente o que já está em andamento e peça ajuda para reordenar as prioridades.']
    ]
  },
  {
    slug: 'como-manter-disciplina-em-dias-sem-motivacao',
    eyebrow: 'Disciplina & Consistência',
    title: 'Como Manter a Disciplina em Dias Sem Nenhuma Motivação',
    lead: 'Motivação é oscilante como o clima. Quem depende dela para agir só avança nos dias fáceis e zera o progresso nos dias comuns.',
    summary: 'Tenha uma versão mínima de 5 minutos para dias difíceis e aja antes de avaliar como está se sentindo.',
    problemTitle: 'A diferença entre compromisso e humor do dia',
    problemText: 'Esperar "estar com vontade" para começar ensina o cérebro a condicionar toda ação ao conforto emocional.',
    steps: [
      ['1. Defina seu "piso mínimo" para dias ruins', 'Se o plano era 45 minutos, nos dias pesados faça 10 minutos — mas não quebre a corrente.'],
      ['2. Reduza o atrito na noite anterior', 'Quanto menos decisões precisar tomar na hora, menor a chance de desistir.'],
      ['3. Aja primeiro, avalie o humor depois', 'Na maioria das vezes, a disposição vem durante a ação, não antes dela.']
    ],
    faqs: [
      ['Fazer só 10 minutos realmente vale a pena?', 'Sim, porque preserva o hábito e evita o efeito "já que perdi hoje, só volto semana que vem".'],
      ['Como diferenciar preguiça de exaustão real?', 'Se você dormiu mal por vários dias ou está doente, descanse conscientemente e retome no dia seguinte.']
    ]
  },
  {
    slug: 'como-fazer-pausa-ativa-entre-blocos-de-trabalho',
    eyebrow: 'Energia & Foco',
    title: 'Como Fazer Pausas Ativas Entre Blocos de Trabalho Para Render Mais',
    lead: 'Trabalhar 4 horas seguidas sem levantar da cadeira derruba sua atenção e aumenta erros bobos. Pausa certa recarrega o foco.',
    summary: 'A cada 50 minutos, levante por 5 minutos, olhe para um ponto distante, hidrate-se e evite abrir redes sociais no intervalo.',
    problemTitle: 'Por que checar o celular no intervalo cansa ainda mais',
    problemText: 'Trocar a tela do computador pela tela do telefone mantém o córtex visual e a atenção sobrecarregados, sem descanso real.',
    steps: [
      ['1. Levante da cadeira assim que o bloco terminar', 'Mude de postura e dê alguns passos pelo ambiente por 2 a 3 minutos.'],
      ['2. Descanse os olhos olhando para longe', 'Foque em um ponto distante pela janela por 20 segundos para relaxar a visão.'],
      ['3. Respire fundo e beba água antes de sentar', 'Retorne ao próximo bloco com a mente oxigenada e clara.']
    ],
    faqs: [
      ['Pausas frequentes não fazem perder tempo?', 'Não. Elas mantêm o nível de concentração alto durante toda a tarde, evitando horas improdutivas.'],
      ['Posso ouvir música na pausa?', 'Sim, desde que não fique rolando feeds ou lendo notícias estressantes.']
    ]
  },
  {
    slug: 'como-limpar-a-mente-antes-de-uma-prova-ou-apresentacao',
    eyebrow: 'Controle Emocional',
    title: 'Como Limpar a Mente Antes de Uma Prova ou Apresentação Importante',
    lead: 'Na véspera ou nos minutos anteriores, revisar tudo desesperadamente embaralha a memória e aumenta o nervosismo.',
    summary: 'Pare de tentar decorar conteúdo novo na última hora, faça um resumo de 3 pontos-chave e regule a respiração por 2 minutos.',
    problemTitle: 'Por que a revisão de última hora gera "branco"',
    problemText: 'O excesso de ansiedade bloqueia a recuperação da memória de longo prazo. Calma fisiológica destrava o que você já sabe.',
    steps: [
      ['1. Feche os materiais 30 minutos antes', 'Confie no preparo acumulado; tentar absorver detalhes novos agora só aumenta o ruído.'],
      ['2. Anote os 3 pilares centrais da fala ou prova', 'Ter âncoras claras reduz a chance de travar no início.'],
      ['3. Faça 6 respirações lentas antes de começar', 'Solte os ombros, apoie os pés firmes no chão e comece no seu ritmo.']
    ],
    faqs: [
      ['E se der branco durante a apresentação?', 'Faça uma pausa de 2 segundos, tome um gole de água ou olhe seus 3 tópicos-âncora.'],
      ['Dormir menos para estudar mais na véspera vale a pena?', 'Quase nunca. Privação de sono prejudica raciocínio lógico e atenção na hora da prova.']
    ]
  },
  {
    slug: 'como-superar-a-sensacao-de-estar-atrasado-na-vida',
    eyebrow: 'Clareza & Propósito',
    title: 'Como Superar a Sensação de Estar Atrasado na Vida e Focar no Seu Ritmo',
    lead: 'Olhar para marcos alheios de carreira, finanças ou rotina gera pressa ansiosa e faz você abandonar planos consistentes no meio do caminho.',
    summary: 'Troque a linha do tempo comparativa por um plano prático de 90 dias focado apenas nas próximas 2 habilidades que quer construir.',
    problemTitle: 'De onde vem a sensação constante de atraso',
    problemText: 'Cada pessoa parte de contextos diferentes, mas a vitrine digital cria a ilusão de uma corrida única com prazo igual para todos.',
    steps: [
      ['1. Reduza o horizonte para os próximos 90 dias', 'Em vez de tentar resolver os próximos 5 anos hoje, defina onde quer estar daqui a 3 meses.'],
      ['2. Escolha 1 hábito diário e 1 habilidade prática', 'Progresso visível em poucas semanas dissolve a sensação de estagnação.'],
      ['3. Registre seus avanços semanalmente', 'Olhar para trás com dados reais mostra que você está se movendo mais do que imagina.']
    ],
    faqs: [
      ['Como parar de mudar de meta toda hora?', 'Comprometa-se a testar um único plano por 30 dias completos antes de reavaliar.'],
      ['Por onde dar o primeiro passo hoje?', 'Faça um diagnóstico rápido do seu momento atual e escolha uma única ação de 5 minutos.']
    ]
  },
  {
    slug: 'como-transformar-metas-anuais-em-passos-semanais',
    eyebrow: 'Planejamento & Ação',
    title: 'Como Transformar Metas Anuais em Passos Semanais Executáveis',
    lead: 'Metas de ano novo costumam morrer em fevereiro porque ficam grandes e distantes demais da sua terça-feira comum.',
    summary: 'Quebre cada objetivo anual em 1 meta trimestral, 1 entrega semanal e 1 ação diária de 15 minutos.',
    problemTitle: 'O abismo entre desejar e executar',
    problemText: 'Dizer "quero melhorar minha saúde ou carreira este ano" não orienta o que você precisa fazer hoje às 8h da manhã.',
    steps: [
      ['1. Escolha no máximo 2 objetivos principais no trimestre', 'Tentar mudar 6 áreas ao mesmo tempo dilui seu foco.'],
      ['2. Converta o objetivo em comportamento semanal', 'Troque "ficar em forma" por "treinar 3 vezes de 30 minutos por semana".'],
      ['3. Faça uma revisão de 10 minutos toda sexta', 'Ajuste o plano conforme a semana real em vez de abandonar tudo no primeiro tropeço.']
    ],
    faqs: [
      ['Quantas metas anuais vale a pena manter?', 'Duas ou três bem definidas geram muito mais resultado do que uma lista com dez desejos.'],
      ['E se eu falhar uma semana inteira?', 'Retome na segunda-feira com a menor versão possível da meta, sem tentar compensar o atraso.']
    ]
  },
  {
    slug: 'como-parar-de-checar-o-whatsapp-a-cada-minuto',
    eyebrow: 'Foco & Atenção',
    title: 'Como Parar de Checar o WhatsApp a Cada Minuto Durante o Dia',
    lead: 'Responder instantaneamente a cada mensagem ensina as pessoas a esperarem disponibilidade imediata e fragmenta seu trabalho.',
    summary: 'Desative pré-visualizações na tela de bloqueio, feche o WhatsApp Web durante blocos de foco e responda em janelas programadas.',
    problemTitle: 'O reflexo condicionado da notificação',
    problemText: 'Mesmo sem som, o ícone com número vermelho ou a aba aberta no navegador rouba sua atenção contínua.',
    steps: [
      ['1. Feche a aba do WhatsApp Web nos blocos de foco', 'Deixe aberta apenas quando estiver na janela de responder mensagens.'],
      ['2. Desative notificações de grupos e pré-visualização', 'Silenciar grupos não essenciais elimina 80% das interrupções do dia.'],
      ['3. Crie 3 horários fixos de resposta', 'Por exemplo: 10h30, 14h00 e 17h30; urgências reais chegam por ligação.']
    ],
    faqs: [
      ['As pessoas não vão reclamar se eu demorar 1 hora para responder?', 'Na prática, respostas mais claras e completas em horários previsíveis funcionam melhor do que respostas apressadas toda hora.'],
      ['E se meu trabalho exigir atendimento rápido?', 'Combine janelas de plantão ou deixe apenas o canal oficial de atendimento ativo, mantendo o resto silenciado.']
    ]
  },
  {
    slug: 'como-recuperar-o-ritmo-apos-uma-semana-caotica',
    eyebrow: 'Consistência & Retomada',
    title: 'Como Recuperar o Ritmo Após Uma Semana Caótica Sem Desistir de Tudo',
    lead: 'Viagens, doenças ou semanas puxadas acontecem. O que define seu resultado no ano é a velocidade com que você volta aos trilhos.',
    summary: 'Não tente compensar os dias perdidos de uma vez: faça um reset de 15 minutos, escolha 1 hábito-âncora e recomece hoje.',
    problemTitle: 'A armadilha do "já que falhei, recomeço mês que vem"',
    problemText: 'O pensamento tudo-ou-nada transforma um desvio de 4 dias em abandono definitivo de 4 meses.',
    steps: [
      ['1. Aceite a semana passada como encerrada', 'Culpa não devolve o tempo; apenas limpa o caminho olhar para o próximo passo.'],
      ['2. Reative apenas 1 hábito fundamental hoje', 'Durma no horário, beba água e faça 15 minutos da tarefa mais importante.'],
      ['3. Volte ao plano completo gradualmente em 3 dias', 'No dia 1 faça o mínimo; no dia 3 retome o ritmo normal.']
    ],
    faqs: [
      ['Devo dobrar o esforço para compensar os dias parados?', 'Não. Tentar compensar tudo em um dia gera sobrecarga e leva a uma nova parada.'],
      ['Como evitar que a próxima semana fique caótica?', 'Identifique qual foi o principal ponto de falha e crie uma trava simples para ele.']
    ]
  },
  {
    slug: 'como-construir-clareza-mental-com-escrita-expressiva',
    eyebrow: 'Clareza Mental',
    title: 'Como Construir Clareza Mental em 5 Minutos com Escrita Expressiva',
    lead: 'Pensamentos girando em círculos dentro da cabeça parecem gigantes. Colocá-los no papel reduz o peso emocional e revela soluções.',
    summary: 'Escreva livremente por 5 minutos sem censura, circule o único problema real e defina uma micro-ação prática.',
    problemTitle: 'Por que pensar muito não resolve confusão mental',
    problemText: 'A mente repete as mesmas preocupações em loop porque falta estrutura externa para organizar causa, efeito e próxima ação.',
    steps: [
      ['1. Escreva sem filtro por 3 a 5 minutos', 'Coloque no papel exatamente o que está incomodando, sem se preocupar com estilo ou ordem.'],
      ['2. Pergunte: "Qual é o fato central aqui?"', 'Sublinhe em uma frase o problema concreto por trás da sensação difusa.'],
      ['3. Feche com uma única decisão prática', 'Escreva o próximo passo realizável nas próximas 24 horas e feche o caderno.']
    ],
    faqs: [
      ['Preciso guardar tudo o que escrevo?', 'Não. O benefício principal acontece no ato de organizar e externalizar os pensamentos no papel.'],
      ['Posso digitar em vez de escrever à mão?', 'Pode, mas escrever à mão em um caderno evita notificações e desacelera o pensamento na medida certa.']
    ]
  },
  {
    slug: 'exercicio-de-gratidao-diaria-2-minutos',
    eyebrow: 'Gratidão Aplicada',
    title: 'Exercício de Gratidão Diária em 2 Minutos (Sem Frases Prontas)',
    lead: 'Gratidão só funciona para clareza mental quando sai da obrigação genérica e vira observação concreta do que já sustenta o seu dia.',
    summary: 'Em vez de repetir listas mecânicas, escolha 1 letra ou tema por dia, anote 1 fato específico e execute 1 micro-ação em 2 minutos.',
    problemTitle: 'Por que listas genéricas de gratidão perdem efeito na primeira semana',
    problemText: 'Escrever as mesmas três palavras no automático não muda o estado de alerta do cérebro. O sistema nervoso precisa de novidade concreta e conexão com ação real.',
    steps: [
      ['1. Comece pelo corpo antes de pensar', 'Beba um copo de água ou faça 3 expirações longas para sair do modo de urgência.'],
      ['2. Observe 1 recurso específico de hoje', 'Anote um detalhe real: uma conversa útil, uma ferramenta que funcionou ou um momento de silêncio.'],
      ['3. Feche com um comando prático de 2 minutos', 'Transforme a observação em gesto concreto usando um roteiro sequencial como O Alfabeto da Gratidão.']
    ],
    faqs: [
      ['Qual o melhor horário para o exercício de 2 minutos?', 'Logo após acordar (antes de abrir mensagens) ou na pausa do café da manhã.'],
      ['Onde testar esse formato na prática?', 'Você pode testar gratuitamente as letras A, B e C em /alfabeto-da-gratidao ou medir seu nível atual em /diagnostico-mental.']
    ]
  },
  {
    slug: 'como-acabar-com-ansiedade-matinal-sem-celular',
    eyebrow: 'Manhã Sem Ruído',
    title: 'Como Acabar com a Ansiedade Matinal Sem Pegar no Celular',
    lead: 'Olhar notificações nos primeiros 5 minutos do dia dispara cortisol e entrega sua atenção para urgências alheias. Veja como proteger a manhã.',
    summary: 'Deixe o celular fora do alcance da cama, hidrate-se e faça 2 minutos de clareza guiada no papel ou em um caderno digital offline.',
    problemTitle: 'O sequestro de atenção nos primeiros 120 segundos do dia',
    problemText: 'Ao acordar, o cérebro passa da onda teta para alfa e está altamente sugestionável. Notícias e mensagens ativam comparação e urgência imediata.',
    steps: [
      ['1. Crie distância física do aparelho', 'Carregue o celular fora da cama e use um despertador simples ou deixe o aparelho no silencioso até tomar água.'],
      ['2. Substitua o feed por uma âncora de 2 minutos', 'Abra um exercício curto de escrita ou gratidão aplicada para dar direção ao próprio pensamento.'],
      ['3. Defina 1 única prioridade antes das telas', 'Quando você sabe o que importa hoje, o ruído das notificações perde força.']
    ],
    faqs: [
      ['Quanto tempo preciso ficar longe do celular ao acordar?', 'Apenas 15 a 20 minutos já mudam drasticamente o nível de ansiedade matinal.'],
      ['Como medir se minha sobrecarga está alta?', 'Faça o Termômetro de Clareza Mental em /diagnostico-mental e teste o método em /alfabeto-da-gratidao.']
    ]
  },
  {
    slug: 'caderno-de-gratidao-pratico-pdf',
    eyebrow: 'Caderno Imprimível A4',
    title: 'Caderno de Gratidão Prático em PDF A4: Como Usar Papel Sem Complicação',
    lead: 'Escrever à mão em folhas A4 limpas desacelera o pensamento acelerado e cria um registro tangível de evolução em 26 dias.',
    summary: 'Um bom caderno de gratidão prático cabe em 2 minutos por dia, usa linhas pontilhadas limpas e combina insight curto com ação.',
    problemTitle: 'Por que planners complexos acabam abandonados na gaveta',
    problemText: 'Cadernos cheios de gráficos e perguntas intermináveis exigem 20 minutos por dia. Na primeira semana corrida, o hábito quebra por excesso de atrito.',
    steps: [
      ['1. Prefira layout minimalista em fundo branco A4', 'Duas letras ou dois dias por folha economizam papel e tornam a leitura leve.'],
      ['2. Combine 1 insight curto + 1 comando prático', 'Saber o porquê em 15 segundos e agir em 2 minutos evita que o preenchimento vire tarefa chata.'],
      ['3. Imprima ou preencha no navegador com backup', 'Use O Alfabeto da Gratidão (/alfabeto-da-gratidao) para testar grátis e gerar seu PDF A4 limpo em 1 clique.']
    ],
    faqs: [
      ['Preciso imprimir todas as páginas de uma vez?', 'Não. Você pode imprimir a capa, as instruções e ir imprimindo as folhas conforme avança no ciclo de A a Z.'],
      ['Funciona para presentear alguém?', 'Sim, o formato em PDF A4 e acesso digital permite gerar um cartão personalizado de presente em 1080x1080.']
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

function renderGuide(g, datePublished) {
  const canonicalUrl = `${BASE_URL}/guias/${g.slug}`;
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: g.title,
        description: g.lead,
        datePublished,
        dateModified: datePublished,
        inLanguage: 'pt-BR',
        mainEntityOfPage: canonicalUrl,
        author: {
          '@type': 'Organization',
          name: '@cotocopositivo',
          url: BASE_URL
        },
        publisher: {
          '@type': 'Organization',
          name: 'CotocoPositivo',
          url: BASE_URL
        }
      },
      {
        '@type': 'FAQPage',
        mainEntity: g.faqs.map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a }
        }))
      }
    ]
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
  <script type="application/ld+json">${JSON.stringify(schemaGraph, null, 2)}</script>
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
        <a href="/dia-1-gratis">Dia 1 Grátis</a>
        <a href="/desafio-30-dias">Desafio 30 Dias</a>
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
          <a href="/alfabeto-da-gratidao" class="cta-btn-secondary">✨ Alfabeto da Gratidão (A–C Grátis)</a>
          <a href="/desafio-30-dias" class="cta-btn-secondary">🔥 Desafio 30 Dias (R$ 19,90)</a>
        </div>
      </section>
    </article>

    <footer class="footer-note">
      <span>@cotocopositivo • Guias Práticos de Clareza Mental</span>
      <div>
        <a href="/">Portal</a> · <a href="/ofertas">Ofertas</a> · <a href="/desafio-30-dias">Desafio 30 Dias</a>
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
  fs.writeFileSync(path.join(GUIAS_DIR, `${guide.slug}.html`), renderGuide(guide, today), 'utf8');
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

async function pingIndexNow(urls) {
  if (process.argv.includes('--no-ping')) {
    console.log('[IndexNow] Ping ignorado via --no-ping.');
    return;
  }
  const key = 'c070c0f8a2e9b1d740368e5a9c2f1b4d';
  const payload = {
    host: 'cotocopositivo.vercel.app',
    key,
    keyLocation: `${BASE_URL}/${key}.txt`,
    urlList: urls
  };
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload)
    });
    console.log(`[IndexNow] Ping enviado para ${urls.length} URLs (HTTP ${res.status}).`);
  } catch (err) {
    console.warn(`[IndexNow] Aviso: não foi possível concluir ping (${err.message}).`);
  }
}

await pingIndexNow(generatedUrls);
