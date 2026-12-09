/**
 * alfabeto-data.js — Base bilíngue (PT | EN) dos 26 exercícios de A a Z
 * Produto: O Alfabeto da Gratidão — @cotocopositivo
 */
(function (root) {
  'use strict';

  var ALFABETO_ITEMS = [
    {
      letter: 'A',
      pt: {
        title: 'Água & Alívio',
        insight: 'O cérebro acorda desidratado e confunde sede leve com irritação ou neblina mental. Antes de checar qualquer problema, o corpo precisa de sinal físico de segurança.',
        command: 'Beba 1 copo de água devagar, sentindo a temperatura, e anote 1 coisa simples que já funciona na sua manhã hoje.'
      },
      en: {
        title: 'Water & Relief',
        insight: 'Your brain wakes up slightly dehydrated and often mistakes mild thirst for irritability or brain fog. Before solving anything, give your body a physical cue of safety.',
        command: 'Drink 1 glass of water slowly, noticing its temperature, and write down 1 simple thing that already works in your morning today.'
      }
    },
    {
      letter: 'B',
      pt: {
        title: 'Base & Bom Dia',
        insight: 'Gratidão prática não é ignorar dificuldades; é reconhecer o chão firme que já sustenta o seu próximo passo antes de exigir mais de si.',
        command: 'Nomeie 1 pessoa, ferramenta ou habilidade que facilita sua semana e envie um "bom dia" curto ou agradeça mentalmente em 30 segundos.'
      },
      en: {
        title: 'Baseline & Good Morning',
        insight: 'Practical gratitude is not ignoring hard things; it is noticing the solid ground already supporting your next step before demanding more from yourself.',
        command: 'Name 1 person, tool, or skill that makes your week easier and send a short good-morning note or take 30 seconds to acknowledge it.'
      }
    },
    {
      letter: 'C',
      pt: {
        title: 'Corpo & Calma',
        insight: 'Tensão acumulada nos ombros e na mandíbula mantém o sistema nervoso em alerta mesmo quando não há ameaça real na sua frente.',
        command: 'Solte os ombros, faça 3 expirações mais longas que a inspiração e registre 1 função do seu corpo pela qual você é grato hoje.'
      },
      en: {
        title: 'Body & Calm',
        insight: 'Tension stored in your shoulders and jaw keeps your nervous system on alert even when there is no real threat in front of you.',
        command: 'Drop your shoulders, take 3 exhales longer than your inhales, and write down 1 thing your body lets you do today.'
      }
    },
    {
      letter: 'D',
      pt: {
        title: 'Descanso & Direção',
        insight: 'Confundir movimento constante com progresso gera exaustão. Clareza nasce quando você escolhe para onde olhar antes de acelerar.',
        command: 'Escreva qual é a única entrega que tornaria seu dia satisfatório hoje e agradeça por poder escolher essa prioridade.'
      },
      en: {
        title: 'Rest & Direction',
        insight: 'Confusing constant motion with progress leads to burnout. Clarity starts when you choose where to look before speeding up.',
        command: 'Write the single deliverable that would make today feel complete, and acknowledge the freedom to choose that priority.'
      }
    },
    {
      letter: 'E',
      pt: {
        title: 'Energia & Escolha',
        insight: 'Onde você coloca atenção, você coloca energia vital. Reclamar no automático drena foco que poderia sustentar o que importa.',
        command: 'Troque 1 queixa recorrente de hoje por uma observação neutra ou grata e anote o que mudou na sua disposição.'
      },
      en: {
        title: 'Energy & Choice',
        insight: 'Where your attention goes, your vital energy flows. Autopilot complaining drains focus that could sustain what actually matters.',
        command: 'Swap 1 recurring complaint today for a neutral or grateful observation, and note what shifted in your energy.'
      }
    },
    {
      letter: 'F',
      pt: {
        title: 'Foco & Fôlego',
        insight: 'Multitarefa fragmenta a memória de trabalho e aumenta a ansiedade. Fazer uma coisa por vez devolve sensação de controle.',
        command: 'Feche abas desnecessárias por 2 minutos, respire fundo e agradeça por um projeto ou tarefa que merece sua atenção inteira.'
      },
      en: {
        title: 'Focus & Breath',
        insight: 'Multitasking fragments working memory and spikes anxiety. Doing one thing at a time restores a real sense of control.',
        command: 'Close unnecessary tabs for 2 minutes, take a slow breath, and note 1 project or task worth your undivided attention.'
      }
    },
    {
      letter: 'G',
      pt: {
        title: 'Gesto & Gentileza',
        insight: 'Pequenos gestos intencionais quebram o isolamento mental e lembram o cérebro de que você faz parte de uma rede humana real.',
        command: 'Faça 1 micro-gentileza hoje (segurar uma porta, elogiar um trabalho bem-feito, mandar uma mensagem sincera) e registre como foi.'
      },
      en: {
        title: 'Gesture & Kindness',
        insight: 'Small intentional gestures break mental isolation and remind your brain that you belong to a real human network.',
        command: 'Do 1 micro-act of kindness today (a sincere thank-you, praising good work, a helpful message) and write down how it felt.'
      }
    },
    {
      letter: 'H',
      pt: {
        title: 'Horizonte & Hoje',
        insight: 'Ansiedade vive no futuro abstrato; gratidão ancora você no presente concreto, onde decisões realmente acontecem.',
        command: 'Olhe pela janela por 30 segundos, observe a luz natural e anote 1 detalhe bom que só existe no dia de hoje.'
      },
      en: {
        title: 'Horizon & Today',
        insight: 'Anxiety lives in an abstract future; gratitude anchors you in the concrete present, where real decisions actually happen.',
        command: 'Look out a window for 30 seconds, notice the natural light, and write 1 good detail that exists only today.'
      }
    },
    {
      letter: 'I',
      pt: {
        title: 'Início & Intenção',
        insight: 'Você não precisa controlar o dia inteiro para ter paz; basta alinhar a intenção dos próximos 30 minutos.',
        command: 'Defina em 1 frase como quer agir na próxima hora (ex.: com calma, com firmeza) e agradeça por essa oportunidade.'
      },
      en: {
        title: 'Start & Intention',
        insight: 'You do not need to control the whole day to feel steady; aligning your intention for the next 30 minutes is enough.',
        command: 'Write 1 short sentence describing how you want to show up in the next hour, and acknowledge this fresh start.'
      }
    },
    {
      letter: 'J',
      pt: {
        title: 'Janela & Jornada',
        insight: 'Comparar seu capítulo atual com o palco de outra pessoa apaga o valor do caminho que você já percorreu até aqui.',
        command: 'Liste 1 obstáculo que você superou nos últimos 12 meses e reconheça a força silenciosa que desenvolveu com isso.'
      },
      en: {
        title: 'Window & Journey',
        insight: 'Comparing your current chapter to someone else’s highlight reel erases the value of the road you have already walked.',
        command: 'Name 1 obstacle you overcame in the past 12 months and recognize the quiet resilience you built from it.'
      }
    },
    {
      letter: 'K',
      pt: {
        title: 'Kit & Karma Bom',
        insight: 'Seu ambiente físico molda seu estado mental. Cuidar das pequenas ferramentas do dia reduz atrito invisível.',
        command: 'Organize 1 metro quadrado ao seu redor (mesa, bolsa ou tela inicial) e agradeça por algo que facilita seu trabalho.'
      },
      en: {
        title: 'Kit & Good Ripple',
        insight: 'Your physical environment shapes your mental state. Caring for your everyday tools removes invisible friction.',
        command: 'Tidy 1 square meter around you (desk, bag, or home screen) and note 1 tool that makes your work possible.'
      }
    },
    {
      letter: 'L',
      pt: {
        title: 'Limite & Leveza',
        insight: 'Dizer "não" ao excesso é uma forma madura de gratidão pelo seu tempo, sua saúde e pelos compromissos que você realmente honra.',
        command: 'Identifique 1 coisa à qual você precisa dizer "não" ou adiar hoje para proteger sua clareza e anote abaixo.'
      },
      en: {
        title: 'Boundary & Lightness',
        insight: 'Saying "no" to overload is a mature form of gratitude for your time, health, and the commitments you truly honor.',
        command: 'Identify 1 thing you need to say "no" to or postpone today to protect your clarity, and write it down.'
      }
    },
    {
      letter: 'M',
      pt: {
        title: 'Mão & Movimento',
        insight: 'Pensar em círculos cansa; agir com as mãos acalma o córtex pré-frontal e devolve presença imediata.',
        command: 'Caminhe por 2 minutos ou alongue braços e mãos longe de telas, notando o movimento como um privilégio real.'
      },
      en: {
        title: 'Hand & Movement',
        insight: 'Thinking in circles drains you; moving your body calms the prefrontal cortex and restores immediate presence.',
        command: 'Walk for 2 minutes or stretch your arms and hands away from screens, noticing movement as a genuine privilege.'
      }
    },
    {
      letter: 'N',
      pt: {
        title: 'Noite & Natureza',
        insight: 'A qualidade do seu amanhã começa na forma como você encerra o dia hoje, sem levar ruído digital para a cama.',
        command: 'Escolha 1 coisa que deu certo hoje — mesmo pequena — para registrar antes de desligar as luzes.'
      },
      en: {
        title: 'Night & Nature',
        insight: 'The quality of tomorrow begins with how you close today, without dragging digital noise into bed.',
        command: 'Pick 1 thing that went well today — even a small one — to write down before turning off the lights.'
      }
    },
    {
      letter: 'O',
      pt: {
        title: 'Olhar & Ordem',
        insight: 'O cérebro procura automaticamente o que falta. Treinar o olhar para o que já está inteiro muda a química do humor.',
        command: 'Olhe ao redor agora e nomeie 3 recursos presentes no seu ambiente que você costuma tratar como invisíveis.'
      },
      en: {
        title: 'Gaze & Order',
        insight: 'Your brain automatically scans for what is missing. Training your gaze to spot what is already whole shifts your mood chemistry.',
        command: 'Look around right now and name 3 resources in your space that you usually take for granted.'
      }
    },
    {
      letter: 'P',
      pt: {
        title: 'Pausa & Presença',
        insight: 'Entre um estímulo e uma reação existe um espaço pequeno. Uma pausa de 30 segundos evita decisões tomadas no piloto automático.',
        command: 'Antes de responder a próxima mensagem ou tarefa, pare por 30 segundos e anote 1 motivo para agradecer pela calma.'
      },
      en: {
        title: 'Pause & Presence',
        insight: 'Between stimulus and response lies a small space. A 30-second pause prevents autopilot reactions you later regret.',
        command: 'Before replying to the next message or task, pause for 30 seconds and note 1 reason to value stillness.'
      }
    },
    {
      letter: 'Q',
      pt: {
        title: 'Quietude & Querer',
        insight: 'Silêncio não é vazio; é o espaço onde você volta a ouvir o que realmente quer, separado do barulho externo.',
        command: 'Fique 1 minuto em silêncio total (sem áudio, vídeo ou leitura) e registre 1 desejo genuíno para esta semana.'
      },
      en: {
        title: 'Quiet & Wanting',
        insight: 'Silence is not emptiness; it is the space where you can hear what you genuinely want, separate from external noise.',
        command: 'Sit in complete silence for 1 minute (no audio, video, or reading) and write 1 honest intention for this week.'
      }
    },
    {
      letter: 'R',
      pt: {
        title: 'Ritmo & Raiz',
        insight: 'Constância vence intensidade. Um passo pequeno em dias comuns vale mais do que um plano perfeito nunca executado.',
        command: 'Reconheça 1 hábito simples que você manteve nos últimos dias, mesmo sem vontade, e celebre essa raiz.'
      },
      en: {
        title: 'Rhythm & Root',
        insight: 'Consistency beats intensity. A small step on ordinary days outweighs a perfect plan never executed.',
        command: 'Acknowledge 1 simple habit you kept recently even when you were tired, and honor that root.'
      }
    },
    {
      letter: 'S',
      pt: {
        title: 'Silêncio & Sabor',
        insight: 'Comer ou beber correndo rouba um dos prazeres mais acessíveis do dia. Presença transforma rotina em descanso.',
        command: 'Na sua próxima refeição ou café, faça os primeiros 2 minutos sem tela e perceba o sabor real.'
      },
      en: {
        title: 'Silence & Taste',
        insight: 'Eating or drinking in a rush steals one of the easiest joys of the day. Presence turns routine into recovery.',
        command: 'During your next meal or coffee, spend the first 2 minutes screen-free and notice the actual flavor.'
      }
    },
    {
      letter: 'T',
      pt: {
        title: 'Tempo & Troca',
        insight: 'O que você compartilha — atenção, escuta ou conhecimento — volta em clareza e conexão genuína.',
        command: 'Pense em alguém que ensinou algo útil a você e registre 1 aprendizado que ainda usa hoje.'
      },
      en: {
        title: 'Time & Exchange',
        insight: 'What you share — attention, listening, or knowledge — returns as clarity and genuine connection.',
        command: 'Think of someone who taught you something useful and write down 1 lesson you still apply today.'
      }
    },
    {
      letter: 'U',
      pt: {
        title: 'Unidade & Urgência Zero',
        insight: 'Quase nada que parece urgente às 9h da manhã é realmente uma emergência. Baixar a urgência devolve inteligência.',
        command: 'Escolha 1 tarefa para fazer sem pressa hoje e anote como é trabalhar com ritmo humano.'
      },
      en: {
        title: 'Unity & Zero Urgency',
        insight: 'Almost nothing that feels urgent at 9 AM is a true emergency. Lowering artificial urgency restores clear thinking.',
        command: 'Pick 1 task to do unhurriedly today and write down how it feels to work at a human pace.'
      }
    },
    {
      letter: 'V',
      pt: {
        title: 'Voz & Visão',
        insight: 'A forma como você fala consigo mesmo nos bastidores define o tamanho da sua coragem diante de problemas reais.',
        command: 'Escreva 1 frase de apoio realista que você diria a um amigo na sua situação atual — e aplique a si mesmo.'
      },
      en: {
        title: 'Voice & Vision',
        insight: 'The way you talk to yourself behind the scenes shapes your courage when facing real-world challenges.',
        command: 'Write 1 realistic, supportive sentence you would tell a friend in your shoes — and apply it to yourself.'
      }
    },
    {
      letter: 'W',
      pt: {
        title: 'Wi-Fi Off & Warmth',
        insight: 'Desconectar por alguns minutos não atrasa sua vida; devolve a capacidade de sentir calor humano e foco real.',
        command: 'Deixe o celular em modo avião por 10 minutos hoje e registre o que você percebeu nesse intervalo.'
      },
      en: {
        title: 'Wi-Fi Off & Warmth',
        insight: 'Disconnecting for a few minutes does not set you back; it restores your capacity for warmth and real focus.',
        command: 'Put your phone on airplane mode for 10 minutes today and write down what you noticed in that gap.'
      }
    },
    {
      letter: 'X',
      pt: {
        title: 'Xeque no Ruído & Xícara',
        insight: 'Um ritual simples e repetível — como segurar uma xícara quente — funciona como âncora neurológica para desacelerar.',
        command: 'Use uma pausa curta de bebida quente ou água hoje como sinal para encerrar uma preocupação inútil.'
      },
      en: {
        title: 'Checkmate on Noise & Cup',
        insight: 'A simple, repeatable ritual — like holding a warm mug — acts as a neurological anchor to slow down.',
        command: 'Use a short drink break today as a cue to let go of one unhelpful worry.'
      }
    },
    {
      letter: 'Y',
      pt: {
        title: 'Yes & Yin',
        insight: 'Força também é saber receber ajuda, aceitar dias mais lentos e dizer "sim" ao que nutre sem culpa.',
        command: 'Anote 1 coisa boa que você recebeu recentemente (ajuda, tempo, elogio) e aceite sem minimizar.'
      },
      en: {
        title: 'Yes & Yin',
        insight: 'Strength also means knowing how to receive help, accept slower days, and say "yes" to what nourishes you without guilt.',
        command: 'Write down 1 good thing you received recently (help, time, kind words) and accept it without downplaying it.'
      }
    },
    {
      letter: 'Z',
      pt: {
        title: 'Zelo & Zênite',
        insight: 'Chegar ao fim de um ciclo de 26 letras prova que clareza mental é construída em pequenas doses diárias, não em grandes promessas.',
        command: 'Releia suas anotações, escolha a letra que mais transformou seus dias e registre seu próximo micro-compromisso.'
      },
      en: {
        title: 'Care & Zenith',
        insight: 'Reaching the end of a 26-letter cycle proves mental clarity is built in small daily doses, not grand promises.',
        command: 'Review your notes, pick the letter that helped you most, and write down your next micro-commitment.'
      }
    }
  ];

  root.ALFABETO_GRATIDAO_DATA = ALFABETO_ITEMS;
})(typeof globalThis !== 'undefined' ? globalThis : window);
