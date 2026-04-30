// ===== CONTEÚDO E ESTRUTURA DAS MISSÕES =====
const MissionContent = {
    1: {
        title: 'Entendendo seu momento',
        subtitle: 'Onde você está agora?',
        intro: 'Antes de qualquer mudança, é essencial compreender sua situação atual com honestidade. Sem julgamento. Sem culpa. Só clareza.',
        content: 'Repetimos padrões porque fazem sentido no nível que estávamos. Problemas em relacionamentos, falta de confiança, necessidades não atendidas - tudo tem origem em como vemos a nós mesmos e o mundo. Identificar esses padrões é o primeiro passo real.',
        questionType: 'assessment',
        questions: [
            {
                id: 'q1',
                text: 'Você se sente inseguro em seus relacionamentos?',
                points: { much: 3, sometimes: 2, never: 1 }
            },
            {
                id: 'q2',
                text: 'Você busca validação externa para se sentir bem consigo mesmo?',
                points: { much: 3, sometimes: 2, never: 1 }
            },
            {
                id: 'q3',
                text: 'Você evita expressar suas verdadeiras necessidades por medo de rejeição?',
                points: { much: 3, sometimes: 2, never: 1 }
            },
            {
                id: 'q4',
                text: 'Você sente que não é "suficiente" para as pessoas que ama?',
                points: { much: 3, sometimes: 2, never: 1 }
            },
            {
                id: 'q5',
                text: 'Você se sente preso em padrões repetitivos de relacionamento?',
                points: { much: 3, sometimes: 2, never: 1 }
            },
            {
                id: 'q6',
                text: 'Você luta para manter seus limites pessoais?',
                points: { much: 3, sometimes: 2, never: 1 }
            }
        ],
        reward: '150 XP',
        rewardDescription: 'Primeira revelação: você reconheceu seus padrões'
    },
    2: {
        title: 'As 6 necessidades humanas',
        subtitle: 'O que você realmente precisa?',
        intro: 'Todo ser humano tem 6 necessidades fundamentais. Quando estas estão desbalanceadas, criamos problemas. Vamos identificar onde você está.',
        content: 'Conhecer suas necessidades é mais poderoso que saber seus problemas. Seus padrões existem porque atender uma necessidade. Vamos mapeá-las.',
        questionType: 'assessment-needs',
        
        needs: [
            {
                id: 'certainty',
                title: 'Certeza & Segurança',
                description: 'A necessidade de saber que você está seguro, previsibilidade, estabilidade.',
                examples: '• Ter um lar seguro\n• Rotina previsível\n• Saber que pode confiar em alguém\n• Ter um plano para o futuro',
                question: 'Quanto você sente falta de certeza e segurança em sua vida?'
            },
            {
                id: 'variety',
                title: 'Variedade & Novidade',
                description: 'A necessidade de mudança, surpresa, crescimento, novas experiências.',
                examples: '• Aprender coisas novas\n• Viajar ou explorar\n• Desafios e aventuras\n• Sair da rotina',
                question: 'Quanto você sente falta de variedade e novidade?'
            },
            {
                id: 'significance',
                title: 'Significância & Propósito',
                description: 'A necessidade de importância, de que sua vida importa, de ter um propósito.',
                examples: '• Fazer diferença no mundo\n• Ser reconhecido pelo seu trabalho\n• Ter uma missão\n• Deixar um legado',
                question: 'Quanto você sente falta de significância e propósito?'
            },
            {
                id: 'connection',
                title: 'Conexão & Amor',
                description: 'A necessidade de pertencer, ser amado, ter relacionamentos genuínos.',
                examples: '• Amizades profundas\n• Intimidade emocional\n• Ser compreendido\n• Compartilhar vulnerabilidade',
                question: 'Quanto você sente falta de conexão e amor genuíno?'
            },
            {
                id: 'growth',
                title: 'Crescimento & Aprendizado',
                description: 'A necessidade de evoluir, melhorar, expandir sua capacidade e conhecimento.',
                examples: '• Aprender uma habilidade\n• Ler e estudar\n• Superar limites\n• Desenvolver seu potencial',
                question: 'Quanto você sente falta de crescimento e aprendizado?'
            },
            {
                id: 'contribution',
                title: 'Contribuição & Impacto',
                description: 'A necessidade de dar, contribuir, ajudar outros, deixar o mundo melhor.',
                examples: '• Ajudar quem precisa\n• Voluntariado\n• Compartilhar seu conhecimento\n• Fazer diferença para alguém',
                question: 'Quanto você sente falta de contribuição e impacto?'
            }
        ],

        reward: '200 XP',
        rewardDescription: 'Mapa das suas verdadeiras necessidades revelado'
    },
    3: {
        title: 'Masculinidade e feminilidade saudáveis',
        subtitle: 'Qual é sua essência equilibrada?',
        intro: 'Saúde emocional não é ser "mais masculino" ou "mais feminino". É integrar força com vulnerabilidade, ação com presença, responsabilidade com compaixão.',
        content: 'Todos nós temos ambas as qualidades dentro. Energia masculina saudável é direção, ação, estrutura, decisão e proteção. Energia feminina saudável é receptividade, sensibilidade, cuidado, intuição, leveza e abertura. O problema começa quando reprimimos uma ou exageramos a outra. Alguns ficam duros demais e desconectados. Outros ficam passivos demais e sem ação. A maturidade é integração.',
        polarityInsight: 'Polaridade não é guerra entre homem e mulher. Pense numa bateria: polo positivo e polo negativo não são inimigos; a diferença entre eles cria circulação de energia. Nas relações, a atração costuma respirar melhor quando existe presença, diferenciação, respeito e complementaridade. Quando os dois viram controle, cobrança ou apatia, o arco de energia enfraquece.',
        questionType: 'assessment-identity',
        
        patterns: [
            {
                id: 'hardness',
                title: 'Dureza Excessiva',
                indicators: [
                    'Dificuldade em expressar emoções',
                    'Precisa sempre estar no controle',
                    'Congelamento emocional em momentos críticos',
                    'Invalidar sentimentos próprios ou alheios',
                    'Usar trabalho/ação para evitar intimidade'
                ],
                message: 'Você construiu uma armadura. A questão é: você ainda está dentro dela ou ela virou uma prisão?'
            },
            {
                id: 'passivity',
                title: 'Passividade & Indecisão',
                indicators: [
                    'Deixa outros decidirem por você',
                    'Dificuldade em tomar iniciativa',
                    'Atraso para agir ou enfrentar situações',
                    'Espera permissão de outros para viver',
                    'Medo de responsabilidade e consequências'
                ],
                message: 'Você transferiu seu poder para os outros. A questão é: quando você o recupera?'
            },
            {
                id: 'emotional_escape',
                title: 'Fuga Emocional',
                indicators: [
                    'Distrações constantes (séries, redes, trabalho)',
                    'Evita conversas profundas e vulneráveis',
                    'Muda de assunto quando fica incômodo',
                    'Sabota relacionamentos quando chegam perto demais',
                    'Usa humor ou racionalidade para evitar sentir'
                ],
                message: 'Você mantém a distância. A questão é: do que você está fugindo?'
            },
            {
                id: 'compulsive_control',
                title: 'Controle Compulsivo',
                indicators: [
                    'Precisa que tudo saia de acordo com seu plano',
                    'Dificuldade em confiar nos outros',
                    'Microgerenciamento de relacionamentos',
                    'Raiva quando as coisas não saem como quer',
                    'Crítica constante (de si mesmo ou outros)'
                ],
                message: 'Você acredita que controlar é seguro. A questão é: qual é o custo dessa ilusão?'
            },
            {
                id: 'victimization',
                title: 'Vitimização & Culpa Externa',
                indicators: [
                    'Culpa sempre o outro ou as circunstâncias',
                    'Dificuldade em reconhecer sua responsabilidade',
                    'Se vê como coitadinho incompreendido',
                    'Reclama mas não age',
                    'Usa sofrimento para evitar mudança'
                ],
                message: 'Você abdicou da responsabilidade. A questão é: você quer ser vítima ou criador?'
            },
            {
                id: 'excessive_softness',
                title: 'Suavidade Excessiva (sem Limites)',
                indicators: [
                    'Deixa outros pisarem em você',
                    'Dificuldade em dizer "não"',
                    'Sacrifica seus próprios limites pela paz',
                    'Assume problemas dos outros como seus',
                    'Confunde empatia com responsabilidade'
                ],
                message: 'Sua compaixão virou autossabotagem. A questão é: quem você está ajudando realmente?'
            }
        ],

        reward: '180 XP',
        rewardDescription: 'Reconexão com sua essência equilibrada'
    },
    4: {
        title: '"Eu não sou suficiente"',
        subtitle: 'A crença que limita',
        content: 'Essa crença costuma agir em silêncio, mas cobra caro. Quando você se sente insuficiente, tende a amar com medo, trabalhar tentando provar valor, aceitar menos do que merece, se adaptar demais para não perder conexão e esconder partes importantes de si.',
        supportingPoints: [
            'No amor, ela gera carência, medo de perder, tolerância ao mínimo e dificuldade em sustentar verdade.',
            'No trabalho, ela aparece como autocensura, perfeccionismo, comparação e medo de se posicionar.',
            'Na identidade, ela enfraquece presença, respeito próprio, decisão e direção.',
            'Nas escolhas, ela pode fazer você aceitar o que combina com sua carência, e não com sua verdade.',
            'No futuro, ela espalha dúvida sobre amor, profissão, postura e merecimento.',
            'A superação começa quando você para de tentar provar valor e passa a construir valor com repetição, diálogo interno e pequenas promessas cumpridas.',
            'Prática masculina: quando o pensamento "não sou suficiente" aparecer, responda com ação: "eu sou suficiente para começar, e minha disciplina constrói meu valor".'
        ],
        question: {
            type: 'radio',
            text: 'Onde essa crença está cobrando o preço mais alto de você hoje?',
            options: [
                { id: 'relationships', label: 'Em meus relacionamentos' },
                { id: 'work', label: 'Na minha carreira e trabalho' },
                { id: 'selfworth', label: 'Na minha autoestima' },
                { id: 'all', label: 'Em todas as áreas' }
            ]
        },
        reward: '150 XP',
        rewardDescription: 'Consciência da crença limitante'
    },
    5: {
        title: 'Como seus padrões estão impactando seus relacionamentos',
        subtitle: 'O que você sente por dentro aparece do lado de fora',
        intro: 'Relacionamento não começa a pesar só quando a conversa piora ou quando a química esfria. Antes disso, alguma coisa em você já saiu do eixo: presença, valor próprio, clareza, direção ou leveza.',
        content: 'Quando a pessoa entra em carência, medo, excesso de controle, insegurança ou passividade, isso aparece no namoro, no casamento, na atração, na comunicação e até no trabalho. O problema não é sentir. O problema é quando esse desequilíbrio começa a mandar no seu jeito de amar, reagir e se posicionar.',
        questionType: 'relationship-awareness',
        chemistryInsight: 'Química saudável não nasce de jogo, manipulação ou carência. Ela cresce com presença, verdade, leveza, responsabilidade, admiração, reciprocidade e uma polaridade madura, sem teatralidade.',
        impactPoints: [
            'Quando você perde presença e valor próprio, a atração tende a enfraquecer.',
            'Carência em excesso enfraquece a conexão porque vira cobrança invisível.',
            'Dureza excessiva destrói leveza, afeto e cumplicidade.',
            'Passividade excessiva costuma matar admiração.',
            'Desequilíbrio interno contamina amor, rotina e vida profissional.',
            'Reconstrução madura começa com presença, verdade, responsabilidade e respeito.'
        ],
        sections: [
            {
                id: 'inner_signals',
                title: 'Sinais internos antes da reação',
                description: 'Antes de aparecer no relacionamento, o desequilíbrio costuma aparecer dentro: ansiedade, medo, defesa ou perda de presença.',
                items: [
                    {
                        id: 'inner_anxiety',
                        text: 'Você percebe ansiedade, pressa ou medo de perder controle antes de conversar ou decidir.',
                        pattern: 'presence_loss'
                    },
                    {
                        id: 'inner_neediness',
                        text: 'Você sente vontade de buscar confirmação, resposta ou aprovação para se acalmar.',
                        pattern: 'neediness'
                    },
                    {
                        id: 'inner_self_value',
                        text: 'Você começa a duvidar do próprio valor e muda seu comportamento para ser aceito.',
                        pattern: 'self_value'
                    }
                ],
                question: 'Marque o que você reconhece primeiro dentro de você:'
            },
            {
                id: 'automatic_reactions',
                title: 'Reações automáticas que tiram sua presença',
                description: 'Aqui o foco não é a área da vida, mas o jeito automático que aparece quando você se sente pressionado.',
                items: [
                    {
                        id: 'reaction_hardness',
                        text: 'Você endurece, se fecha ou fala de um jeito mais frio do que gostaria.',
                        pattern: 'hardness'
                    },
                    {
                        id: 'reaction_passivity',
                        text: 'Você adia decisões, evita conversas ou espera o outro conduzir tudo.',
                        pattern: 'passivity'
                    },
                    {
                        id: 'reaction_communication',
                        text: 'Você oscila entre se calar demais, cobrar demais ou tentar vencer a conversa.',
                        pattern: 'communication'
                    }
                ],
                question: 'Marque suas reações automáticas mais comuns:'
            },
            {
                id: 'direction_and_energy',
                title: 'Direção, energia e postura',
                description: 'Observe como sua energia interna influencia postura, foco e capacidade de se conduzir com maturidade.',
                items: [
                    {
                        id: 'energy_direction',
                        text: 'Você sente que falta direção clara e isso enfraquece sua confiança para agir.',
                        pattern: 'direction'
                    },
                    {
                        id: 'energy_control',
                        text: 'Você tenta compensar insegurança com controle, rigidez ou excesso de cobrança.',
                        pattern: 'control'
                    },
                    {
                        id: 'energy_contamination',
                        text: 'Você percebe que quando sai do eixo em uma área, outras áreas também perdem força.',
                        pattern: 'contamination'
                    }
                ],
                question: 'Marque como isso aparece na sua energia e postura:'
            }
        ],
        reward: '180 XP',
        rewardDescription: 'Você ganhou clareza sobre o impacto relacional dos seus padrões'
    },
    6: {
        title: 'Retrato relacional prático',
        subtitle: 'Os sinais que hoje já estão ativos',
        intro: 'Agora vamos sair da percepção geral e mapear os sinais mais concretos que já estão aparecendo no amor, na vida a dois e na sua presença profissional.',
        content: 'Aqui o foco é transformar sensação em diagnóstico prático. Quanto mais honestidade, mais útil fica seu retrato relacional e mais preciso fica o resultado final.',
        questionType: 'relationship-impact',
        chemistryInsight: 'Química saudável não nasce de jogo, manipulação ou carência. Ela cresce com presença, verdade, leveza, responsabilidade, admiração, reciprocidade e uma polaridade madura, sem teatralidade.',
        rebuildingPoints: [
            'Quando você perde presença e valor próprio, a atração tende a enfraquecer.',
            'Carência em excesso transforma conexão em cobrança invisível.',
            'Dureza excessiva mata leveza e cumplicidade.',
            'Passividade excessiva costuma matar admiração.',
            'Reconstrução madura começa com verdade, presença, respeito e direção.',
            'Química duradoura precisa de contorno, calma, desejo limpo e espaço para o outro respirar.',
            'Relacionamento saudável não pede que você suma; pede que você apareça melhor.'
        ],
        areas: [
            {
                id: 'dating',
                title: 'Namoro, atração e escolhas amorosas',
                description: 'Olhe para o início, para a atração e para o jeito como você se posiciona quando gosta de alguém.',
                items: [
                    {
                        id: 'dating_presence_loss',
                        text: 'Quando gosta de alguém, você se adapta demais e some da própria verdade para não perder a conexão.',
                        pattern: 'presence_loss'
                    },
                    {
                        id: 'dating_neediness',
                        text: 'Você sente que a carência, a ansiedade ou o medo de rejeição enfraquecem sua leveza e sua atração.',
                        pattern: 'neediness'
                    },
                    {
                        id: 'dating_unclear_value',
                        text: 'Você percebe que está tentando ser escolhido mais do que escolhendo com clareza e respeito próprio.',
                        pattern: 'self_value'
                    }
                ],
                question: 'Marque o que você reconhece hoje no campo amoroso:'
            },
            {
                id: 'partnership',
                title: 'Relacionamento sério, casamento e convivência',
                description: 'Olhe para a rotina, a comunicação, a admiração e a cumplicidade no dia a dia.',
                items: [
                    {
                        id: 'partnership_hardness',
                        text: 'Sua dureza, defesa ou frieza têm drenado leveza, afeto e cumplicidade.',
                        pattern: 'hardness'
                    },
                    {
                        id: 'partnership_passivity',
                        text: 'Sua passividade, indecisão ou falta de direção têm enfraquecido admiração e segurança relacional.',
                        pattern: 'passivity'
                    },
                    {
                        id: 'partnership_communication',
                        text: 'Sua comunicação oscila entre se calar demais, cobrar demais ou falar sem presença e responsabilidade.',
                        pattern: 'communication'
                    }
                ],
                question: 'Marque os sinais que hoje pesam mais na vida a dois:'
            },
            {
                id: 'work',
                title: 'Vida profissional e imagem pessoal',
                description: 'Olhe para seu posicionamento, presença, autoridade e direção no trabalho.',
                items: [
                    {
                        id: 'work_direction',
                        text: 'Sua insegurança ou falta de direção têm enfraquecido sua autoridade e sua presença profissional.',
                        pattern: 'direction'
                    },
                    {
                        id: 'work_control',
                        text: 'Você tenta controlar demais, carregar tudo ou compensar insegurança com rigidez.',
                        pattern: 'control'
                    },
                    {
                        id: 'work_contamination',
                        text: 'Seu desequilíbrio interno já está contaminando amor e trabalho ao mesmo tempo.',
                        pattern: 'contamination'
                    }
                ],
                question: 'Marque o que hoje aparece na sua vida profissional:'
            }
        ],
        reward: '190 XP',
        rewardDescription: 'Você enxergou os sinais ativos do seu retrato relacional'
    },
    7: {
        title: 'Poder pessoal e autoconfiança',
        subtitle: 'Recuperando sua agência',
        intro: 'Autoconfiança não vem de pensamento positivo. Vem de ação. De você cumprindo promessas para si mesmo. De pequenas vitórias que você cultiva dia após dia.',
        content: 'Poder pessoal é recuperado através de comportamento consistente. Cada pequena ação gera evidência de que você é capaz. Vamos criar seu microplano de ação para os próximos 7 dias.',
        questionType: 'action-plan',
        
        actions: [
            {
                id: 'boundaries',
                title: 'Estabelecer um limite',
                description: 'Diga "não" a algo que normalmente você diria "sim" por medo de desagradar',
                impact: 3,
                example: 'Recusar um pedido, não fazer um favor que não é sua responsabilidade'
            },
            {
                id: 'voice',
                title: 'Expressar sua verdade',
                description: 'Compartilhe uma opinião ou necessidade que você normalmente esconde',
                impact: 3,
                example: 'Falar sobre como se sente em um relacionamento, expressar um desejo'
            },
            {
                id: 'decision',
                title: 'Tomar uma decisão autêntica',
                description: 'Escolha algo baseado no que VOCÊ quer, não no que outros querem',
                impact: 2,
                example: 'Decidir seu plano de fim de semana sem perguntar a opinião, escolher um hobby'
            },
            {
                id: 'presence',
                title: 'Estar presente e atento',
                description: 'Dedique tempo sem distrações para observar seus sentimentos e necessidades',
                impact: 2,
                example: 'Meditar 5 min, caminhar em silêncio, manter um diário, observar padrões'
            },
            {
                id: 'vulnerability',
                title: 'Demonstrar vulnerabilidade genuína',
                description: 'Compartilhe algo autêntico que você normalmente esconderia',
                impact: 3,
                example: 'Admitir que está assustado, pedir ajuda, contar um fracasso'
            },
            {
                id: 'consistency',
                title: 'Manter consistência em uma promessa',
                description: 'Faça algo que você prometeu a si mesmo por 7 dias seguidos',
                impact: 2,
                example: 'Exercício matinal, leitura diária, não usar redes sociais após 10pm'
            }
        ],

        reward: '220 XP',
        rewardDescription: 'Primeiro dia de reconstrução iniciado'
    },
    8: {
        title: 'Plano de reconstrução',
        subtitle: 'Seu próximo passo',
        intro: 'Você chegou ao final desta jornada de auto-descoberta. Agora vem o que realmente importa: transformar clareza em postura, relação e direção.',
        content: 'A jornada de reconstrução é um processo. Exige consistência, responsabilidade e ação pequena mas intencional. Seu plano final serve para proteger sua presença, seu valor próprio e sua coerência nos próximos dias.',
        question: {
            type: 'radio',
            text: 'Qual tipo de movimento você mais precisa sustentar agora?',
            options: [
                { id: 'reflect', label: 'Ganhar mais clareza antes de reagir' },
                { id: 'action', label: 'Praticar um ajuste concreto já nesta semana' },
                { id: 'support', label: 'Buscar apoio e confronto maduro' },
                { id: 'plan', label: 'Organizar rotina, direção e constância' }
            ]
        },
        reward: '250 XP',
        rewardDescription: 'Plano de reconstrução preparado para sustentar energia e direção'
    },
    9: {
        title: 'Saúde Masculina, Energia e Autocontrole',
        subtitle: 'Direção, presença e domínio dos impulsos',
        intro: 'Muitos homens não estão sem potencial. Estão sem direção, repetindo hábitos no automático e perdendo energia em escolhas que não constroem futuro. Esta etapa é um chamado prático para recuperar presença, disciplina e liderança pessoal sem culpa pesada e sem promessa mágica.',
        content: 'Energia masculina saudável não é agressividade, arrogância ou dureza. É direção, presença, responsabilidade, domínio próprio e clareza. Quando essa energia fica dispersa, o homem sente no corpo, no foco, nos relacionamentos, no trabalho e no propósito. Quando começa a se conduzir, pequenas decisões diárias viram identidade.',
        questionType: 'masculine-energy',
        awakening: {
            title: 'Despertar: sair do automático',
            text: 'Viver à deriva é acordar, reagir, se distrair, aliviar tensão e repetir o mesmo ciclo sem perceber. O ponto não é se atacar. É enxergar onde sua energia está sendo gasta sem direção.'
        },
        awareness: [
            'Procrastinação e sensação de vida parada',
            'Baixa energia, irritabilidade e excesso de distração',
            'Falta de presença no relacionamento e na família',
            'Queda de foco, produtividade e liderança pessoal',
            'Sensação de estar desperdiçando força em coisas pequenas'
        ],
        healthyEnergy: [
            'Direção: saber qual é o próximo movimento importante',
            'Presença: estar inteiro no que faz e com quem ama',
            'Disciplina: cumprir o básico mesmo sem vontade perfeita',
            'Domínio próprio: não ser conduzido por impulso, ansiedade ou distração',
            'Responsabilidade: parar de terceirizar a própria transformação'
        ],
        habits: [
            'Sono mais regular e rotina mínima para começar e encerrar o dia',
            'Treino de força, caminhada ou movimento físico possível para sua realidade',
            'Sol com responsabilidade, alimentação mais limpa e hidratação',
            'Redução de álcool, excessos e estímulos vazios que drenam foco',
            'Controle de estresse, organização do ambiente e cuidado com corpo, mente e espiritualidade'
        ],
        energyLeaks: [
            'Excesso de telas, notificações e distrações sem propósito',
            'Busca constante por prazer imediato quando existe ansiedade ou frustração',
            'Relações, conversas e decisões que roubam energia sem construir futuro',
            'Promessas quebradas para si mesmo, que enfraquecem autoconfiança',
            'Falta de objetivo claro para canalizar energia em algo maior'
        ],
        repetitionInsight: 'O homem se torna resultado do que repete. Pequenas decisões diárias constroem ou destroem identidade. O foco desta etapa é trocar deriva por direção, impulso por escolha e culpa por responsabilidade prática.',
        internalReprogramming: [
            'Eu não preciso provar valor. Eu preciso construir valor.',
            'Minha disciplina de hoje fortalece minha identidade de amanhã.'
        ],
        questions: [
            {
                id: 'automatic',
                text: 'Você sente que vive no automático, apenas reagindo ao dia?',
                signal: 'drift'
            },
            {
                id: 'focus30',
                text: 'Você consegue manter foco por pelo menos 30 minutos em algo importante?',
                signal: 'dispersed',
                reverse: true
            },
            {
                id: 'energyWaste',
                text: 'Você tem desperdiçado energia com distrações que não constroem seu futuro?',
                signal: 'dispersed'
            },
            {
                id: 'routineConfidence',
                text: 'Sua rotina atual enfraquece sua autoconfiança?',
                signal: 'tired'
            },
            {
                id: 'disciplineRelationships',
                text: 'Sua falta de disciplina tem afetado sua presença nos relacionamentos?',
                signal: 'drift'
            },
            {
                id: 'impulses',
                text: 'Você tem dificuldade de controlar impulsos quando está ansioso ou frustrado?',
                signal: 'immediate'
            },
            {
                id: 'proveValue',
                text: 'Você sente que precisa provar valor para ser respeitado?',
                signal: 'drift'
            },
            {
                id: 'clearGoal90',
                text: 'Você tem um objetivo claro para os próximos 90 dias?',
                signal: 'direction',
                reverse: true
            },
            {
                id: 'bodyCare',
                text: 'Seu corpo hoje está recebendo cuidado consistente?',
                signal: 'tired',
                reverse: true
            },
            {
                id: 'buildBigger',
                text: 'Você tem usado sua energia para construir algo maior que o prazer imediato?',
                signal: 'direction',
                reverse: true
            }
        ],
        reward: '260 XP',
        rewardDescription: 'Badge Direção Restaurada desbloqueado'
    },
    10: {
        title: 'Direcionamento de Propósito e Perfil de Ação',
        subtitle: 'Inclinações, energia e próximos passos práticos',
        intro: 'Antes de encerrar sua jornada, vamos transformar suas respostas em uma bússola prática de reflexão. Esta ferramenta não pretende definir sua profissão, diagnosticar você ou substituir orientação especializada. É uma leitura simples para perceber inclinações, talentos percebidos, energia de ação e próximos passos coerentes com sua fase atual.',
        content: 'Propósito ganha força quando desejo, visão, decisão e ação pequena caminham juntos. A ideia aqui é identificar que tipo de atividade combina com seu momento, onde sua energia costuma render mais e qual movimento realista pode começar nos próximos 7 dias.',
        questionType: 'purpose-assessment',
        supportingPoints: [
            'Use este resultado como bússola de reflexão, não como sentença.',
            'O foco não é escolher uma profissão perfeita. É perceber direção, energia e coerência prática.',
            'Seu próximo passo precisa respeitar seu momento atual e aquilo que você consegue sustentar agora.',
            'Clareza cresce quando você testa uma ação pequena no mundo real.'
        ],
        questions: [
            {
                id: 'energy',
                text: 'O que mais te dá energia?',
                options: [
                    { id: 'energy_communicator', label: 'Conversar, ensinar ou influenciar pessoas', profiles: ['communicator'] },
                    { id: 'energy_caregiver', label: 'Cuidar, apoiar ou orientar pessoas', profiles: ['caregiver'] },
                    { id: 'energy_executor', label: 'Organizar, executar e resolver problemas', profiles: ['executor'] },
                    { id: 'energy_creator', label: 'Criar, imaginar e expressar ideias', profiles: ['creator'] },
                    { id: 'energy_leader', label: 'Liderar, decidir e conduzir projetos', profiles: ['leader'] },
                    { id: 'energy_analyst', label: 'Analisar, planejar e encontrar padrões', profiles: ['analyst'] },
                    { id: 'energy_rebuilder', label: 'Recomeçar, aprender e reconstruir a própria rota', profiles: ['rebuilder'] }
                ]
            },
            {
                id: 'help',
                text: 'O que as pessoas costumam pedir sua ajuda para fazer?',
                options: [
                    { id: 'help_communicator', label: 'Explicar, conversar ou melhorar uma mensagem', profiles: ['communicator'] },
                    { id: 'help_caregiver', label: 'Escutar, acolher ou pensar numa saída humana', profiles: ['caregiver'] },
                    { id: 'help_executor', label: 'Colocar ordem, resolver pendências ou fazer acontecer', profiles: ['executor'] },
                    { id: 'help_creator', label: 'Ter ideias, criar algo bonito ou pensar diferente', profiles: ['creator'] },
                    { id: 'help_leader', label: 'Decidir, assumir frente ou destravar um grupo', profiles: ['leader'] },
                    { id: 'help_analyst', label: 'Entender dados, cenários, riscos ou padrões', profiles: ['analyst'] },
                    { id: 'help_rebuilder', label: 'Recomeçar com calma depois de uma fase difícil', profiles: ['rebuilder'] }
                ]
            },
            {
                id: 'environment',
                text: 'Em qual ambiente você sente que rende melhor?',
                options: [
                    { id: 'env_communicator', label: 'Ambientes com troca, conversa e apresentação de ideias', profiles: ['communicator'] },
                    { id: 'env_caregiver', label: 'Ambientes humanos, colaborativos e com confiança', profiles: ['caregiver'] },
                    { id: 'env_executor', label: 'Ambientes com rotina clara, metas e processos', profiles: ['executor'] },
                    { id: 'env_creator', label: 'Ambientes livres para criar, testar e expressar', profiles: ['creator'] },
                    { id: 'env_leader', label: 'Ambientes com autonomia, decisão e responsabilidade', profiles: ['leader'] },
                    { id: 'env_analyst', label: 'Ambientes com estudo, estratégia e tempo para pensar', profiles: ['analyst'] },
                    { id: 'env_rebuilder', label: 'Ambientes seguros para aprender, recuperar base e evoluir', profiles: ['rebuilder'] }
                ]
            },
            {
                id: 'lessFear',
                text: 'O que você faria com mais frequência se tivesse menos medo?',
                options: [
                    { id: 'fear_communicator', label: 'Falaria mais sobre o que sei e penso', profiles: ['communicator'], risk: 'validation' },
                    { id: 'fear_caregiver', label: 'Ajudaria pessoas sem me abandonar no processo', profiles: ['caregiver'], risk: 'boundaries' },
                    { id: 'fear_executor', label: 'Assumiria uma rotina e entregaria com mais constância', profiles: ['executor'], risk: 'action' },
                    { id: 'fear_creator', label: 'Mostraria minhas ideias, textos, imagens ou projetos', profiles: ['creator'], risk: 'visibility' },
                    { id: 'fear_leader', label: 'Tomaria decisões maiores sem esperar aprovação', profiles: ['leader'], risk: 'validation' },
                    { id: 'fear_analyst', label: 'Confiaria mais na minha leitura antes de travar na dúvida', profiles: ['analyst'], risk: 'clarity' },
                    { id: 'fear_rebuilder', label: 'Começaria de novo sem vergonha da minha fase atual', profiles: ['rebuilder'], risk: 'confidence' }
                ]
            },
            {
                id: 'problem',
                text: 'Qual tipo de problema você gosta de resolver?',
                options: [
                    { id: 'problem_communicator', label: 'Falta de clareza, conexão ou entendimento entre pessoas', profiles: ['communicator'] },
                    { id: 'problem_caregiver', label: 'Pessoas perdidas, sobrecarregadas ou precisando de apoio', profiles: ['caregiver'] },
                    { id: 'problem_executor', label: 'Bagunça, atraso, falta de método ou falta de entrega', profiles: ['executor'] },
                    { id: 'problem_creator', label: 'Ideias sem forma, projetos sem identidade ou soluções sem vida', profiles: ['creator'] },
                    { id: 'problem_leader', label: 'Falta de direção, decisão ou responsabilidade', profiles: ['leader'] },
                    { id: 'problem_analyst', label: 'Cenários confusos, padrões escondidos ou decisões sem critério', profiles: ['analyst'] },
                    { id: 'problem_rebuilder', label: 'Fases de transição, recomeços e reconstrução de base', profiles: ['rebuilder'] }
                ]
            },
            {
                id: 'skillToDevelop',
                text: 'Que habilidade você sente que precisa desenvolver agora?',
                options: [
                    { id: 'skill_communicator', label: 'Comunicar com mais clareza e coragem', profiles: ['communicator'], skill: 'comunicação clara e posicionamento' },
                    { id: 'skill_caregiver', label: 'Acolher sem assumir o peso de todo mundo', profiles: ['caregiver'], skill: 'limites saudáveis no cuidado' },
                    { id: 'skill_executor', label: 'Criar rotina, método e consistência', profiles: ['executor'], skill: 'organização e constância' },
                    { id: 'skill_creator', label: 'Tirar ideias do papel e mostrar mais meu trabalho', profiles: ['creator'], skill: 'expressão criativa com entrega' },
                    { id: 'skill_leader', label: 'Decidir, priorizar e conduzir com firmeza', profiles: ['leader'], skill: 'decisão e liderança prática' },
                    { id: 'skill_analyst', label: 'Planejar melhor sem ficar parado na análise', profiles: ['analyst'], skill: 'estratégia com ação' },
                    { id: 'skill_rebuilder', label: 'Reorganizar minha base emocional, rotina e confiança', profiles: ['rebuilder'], skill: 'reconstrução de base e autoconfiança' }
                ]
            },
            {
                id: 'currentPhrase',
                text: 'Qual frase combina mais com seu momento atual?',
                options: [
                    { id: 'phrase_communicator', label: 'Minha voz precisa ocupar mais espaço com verdade.', profiles: ['communicator'], moment: 'express' },
                    { id: 'phrase_caregiver', label: 'Eu quero ser útil sem me perder de mim.', profiles: ['caregiver'], moment: 'connect' },
                    { id: 'phrase_executor', label: 'Eu preciso transformar intenção em rotina.', profiles: ['executor'], moment: 'develop' },
                    { id: 'phrase_creator', label: 'Minhas ideias precisam ganhar forma no mundo.', profiles: ['creator'], moment: 'express' },
                    { id: 'phrase_leader', label: 'Eu preciso parar de adiar decisões importantes.', profiles: ['leader'], moment: 'lead' },
                    { id: 'phrase_analyst', label: 'Eu vejo padrões, mas preciso simplificar a ação.', profiles: ['analyst'], moment: 'clarify' },
                    { id: 'phrase_rebuilder', label: 'Eu estou reconstruindo base antes de acelerar.', profiles: ['rebuilder'], moment: 'rebuild' }
                ]
            },
            {
                id: 'drain',
                text: 'O que mais drena sua energia hoje?',
                options: [
                    { id: 'drain_communicator', label: 'Guardar minha voz por medo de julgamento', profiles: ['communicator'], risk: 'validation' },
                    { id: 'drain_caregiver', label: 'Cuidar demais e receber pouco apoio', profiles: ['caregiver'], risk: 'boundaries' },
                    { id: 'drain_executor', label: 'Começar e parar sem concluir o básico', profiles: ['executor'], risk: 'action' },
                    { id: 'drain_creator', label: 'Ter ideias e não mostrar nada por insegurança', profiles: ['creator'], risk: 'visibility' },
                    { id: 'drain_leader', label: 'Carregar tudo ou tentar controlar cada detalhe', profiles: ['leader'], risk: 'control' },
                    { id: 'drain_analyst', label: 'Pensar demais e decidir de menos', profiles: ['analyst'], risk: 'clarity' },
                    { id: 'drain_rebuilder', label: 'Comparar minha fase atual com a vida dos outros', profiles: ['rebuilder'], risk: 'confidence' }
                ]
            },
            {
                id: 'nextStep',
                text: 'Qual próximo passo parece mais realista para os próximos 7 dias?',
                options: [
                    { id: 'next_communicator', label: 'Criar uma mensagem, conversa, texto, vídeo ou aula curta', profiles: ['communicator'], action: 'Produza uma pequena mensagem, vídeo, texto ou conversa guiada nos próximos 7 dias.' },
                    { id: 'next_caregiver', label: 'Apoiar alguém com limite claro e sem se abandonar', profiles: ['caregiver'], action: 'Ofereça apoio a uma pessoa, mas defina antes qual limite você vai respeitar.' },
                    { id: 'next_executor', label: 'Organizar uma lista simples e concluir uma pendência importante', profiles: ['executor'], action: 'Escolha uma pendência, divida em três passos e conclua o primeiro bloco nesta semana.' },
                    { id: 'next_creator', label: 'Criar uma pequena amostra de ideia, arte, texto ou projeto', profiles: ['creator'], action: 'Crie uma amostra pequena e visível de uma ideia, sem esperar ficar perfeita.' },
                    { id: 'next_leader', label: 'Tomar uma decisão prática e comunicar com clareza', profiles: ['leader'], action: 'Escolha uma decisão pendente, defina o critério e comunique o próximo movimento.' },
                    { id: 'next_analyst', label: 'Montar um plano simples com prioridade, prazo e primeiro teste', profiles: ['analyst'], action: 'Monte um plano de uma página com prioridade, prazo e um teste pequeno para executar.' },
                    { id: 'next_rebuilder', label: 'Reorganizar rotina, ambiente ou base emocional com calma', profiles: ['rebuilder'], action: 'Escolha um ponto de base para reorganizar: sono, agenda, ambiente, finanças ou energia.' }
                ]
            }
        ],
        reward: '180 XP',
        rewardDescription: 'Direcionamento de propósito integrado ao seu plano final'
    }
};

const MISSION_XP = {
    1: 150,
    2: 200,
    3: 180,
    4: 150,
    5: 180,
    6: 190,
    7: 220,
    8: 250,
    9: 260,
    10: 180
};

// ===== GERENCIADOR DE ESTADO =====
const StateManager = {
    STORAGE_KEY: 'despertar_relacionamentos_state',

    // Estado inicial padrão
    getDefaultState() {
        return {
            user: {
                startedAt: new Date().toISOString(),
                lastAccessAt: new Date().toISOString(),
                name: null,
                relationshipStatus: 'single'
            },
            progress: {
                currentMission: 0,
                completedMissions: [],
                totalProgress: 0
            },
            purposeProfile: null,
            purposeSecondaryProfile: null,
            purposeActionPlan: null,
            missions: {
                1: { id: 1, title: 'Entendendo seu momento', completed: false, startedAt: null },
                2: { id: 2, title: 'As 6 necessidades humanas', completed: false, startedAt: null },
                3: { id: 3, title: 'Masculinidade e feminilidade saudáveis', completed: false, startedAt: null },
                4: { id: 4, title: '"Eu não sou suficiente"', completed: false, startedAt: null },
                5: { id: 5, title: 'Como seus padrões estão impactando seus relacionamentos', completed: false, startedAt: null },
                6: { id: 6, title: 'Retrato relacional prático', completed: false, startedAt: null },
                7: { id: 7, title: 'Poder pessoal e autoconfiança', completed: false, startedAt: null },
                8: { id: 8, title: 'Plano de reconstrução', completed: false, startedAt: null },
                9: { id: 9, title: 'Saúde Masculina, Energia e Autocontrole', completed: false, startedAt: null },
                10: { id: 10, title: 'Direcionamento de Propósito e Perfil de Ação', completed: false, startedAt: null }
            },
            answers: {},
            badges: {
                firstStep: false,
                halfway: false,
                completed: false,
                consistency: false,
                directionRestored: false
            },
            result: {
                generated: false,
                generatedAt: null,
                summary: null,
                mainNeeds: null,
                identityProfile: null,
                beliefImpact: null,
                relationshipAwareness: null,
                relationshipImpact: null,
                microPlan: null,
                masculineEnergy: null,
                vocationalDirection: null,
                purposeDirection: null,
                purposeProfile: null,
                purposeSecondaryProfile: null,
                purposeActionPlan: null,
                bonusTrail: {
                    viewedVideos: []
                }
            }
        };
    },

    migrateState(savedState) {
        const defaultState = this.getDefaultState();

        if (!savedState || typeof savedState !== 'object') {
            return defaultState;
        }

        const merged = {
            ...defaultState,
            ...savedState,
            user: { ...defaultState.user, ...(savedState.user || {}) },
            progress: { ...defaultState.progress, ...(savedState.progress || {}) },
            missions: { ...defaultState.missions, ...(savedState.missions || {}) },
            answers: { ...(savedState.answers || {}) },
            badges: { ...defaultState.badges, ...(savedState.badges || {}) },
            result: { ...defaultState.result, ...(savedState.result || {}) }
        };

        const isLegacySixMissionFlow = !savedState.missions?.[7] && savedState.missions?.[5]?.title === 'Poder pessoal e autoconfiança';

        if (isLegacySixMissionFlow) {
            const completedMissions = (savedState.progress?.completedMissions || []).map(id => {
                if (id === 5) return 7;
                if (id === 6) return 8;
                return id;
            });

            const currentMission = savedState.progress?.currentMission >= 5
                ? savedState.progress.currentMission + 2
                : (savedState.progress?.currentMission || 0);

            merged.missions = {
                ...defaultState.missions,
                ...(savedState.missions || {}),
                5: defaultState.missions[5],
                6: {
                    ...defaultState.missions[6]
                },
                7: {
                    ...(savedState.missions?.[5] || defaultState.missions[7]),
                    id: 7,
                    title: defaultState.missions[7].title
                },
                8: {
                    ...(savedState.missions?.[6] || defaultState.missions[8]),
                    id: 8,
                    title: defaultState.missions[8].title
                }
            };

            merged.answers = {
                ...(savedState.answers || {})
            };

            if (savedState.answers?.mission_5) {
                merged.answers.mission_7 = savedState.answers.mission_5;
                delete merged.answers.mission_5;
            }

            if (savedState.answers?.mission_6) {
                merged.answers.mission_8 = savedState.answers.mission_6;
                delete merged.answers.mission_6;
            }

            merged.progress = {
                ...merged.progress,
                currentMission,
                completedMissions
            };
        }

        const isLegacyEightMissionFlow = !savedState.missions?.[9]
            && savedState.missions?.[5]?.title === 'Como seus padrões estão impactando seus relacionamentos'
            && savedState.missions?.[8]?.title === 'Direcionamento vocacional final';

        if (isLegacyEightMissionFlow) {
            const completedMissions = (merged.progress?.completedMissions || []).map(id => {
                if (id === 8) return 10;
                return id >= 5 ? id + 1 : id;
            });
            const currentMission = (merged.progress?.currentMission || 0) >= 5
                ? (merged.progress.currentMission === 8 ? 10 : merged.progress.currentMission + 1)
                : (merged.progress?.currentMission || 0);

            merged.missions = {
                ...defaultState.missions,
                ...(savedState.missions || {}),
                5: defaultState.missions[5],
                6: {
                    ...(savedState.missions?.[5] || defaultState.missions[6]),
                    id: 6,
                    title: defaultState.missions[6].title
                },
                7: {
                    ...(savedState.missions?.[6] || defaultState.missions[7]),
                    id: 7,
                    title: defaultState.missions[7].title
                },
                8: {
                    ...(savedState.missions?.[7] || defaultState.missions[8]),
                    id: 8,
                    title: defaultState.missions[8].title
                },
                9: {
                    ...defaultState.missions[9]
                },
                10: {
                    ...(savedState.missions?.[8] || defaultState.missions[10]),
                    id: 10,
                    title: defaultState.missions[10].title
                }
            };

            merged.answers = {
                ...(savedState.answers || {})
            };

            if (savedState.answers?.mission_8) {
                merged.answers.mission_10 = savedState.answers.mission_8;
                delete merged.answers.mission_8;
            }

            if (savedState.answers?.mission_7) {
                merged.answers.mission_8 = savedState.answers.mission_7;
                delete merged.answers.mission_7;
            }

            if (savedState.answers?.mission_6) {
                merged.answers.mission_7 = savedState.answers.mission_6;
                delete merged.answers.mission_6;
            }

            if (savedState.answers?.mission_5) {
                merged.answers.mission_6 = savedState.answers.mission_5;
                delete merged.answers.mission_5;
            }

            merged.progress = {
                ...merged.progress,
                currentMission,
                completedMissions
            };
        }

        const isPurposeNineFlow = !savedState.missions?.[10]
            && savedState.missions?.[9]
            && savedState.missions?.[9]?.title !== defaultState.missions[9].title;

        if (isPurposeNineFlow) {
            const completedMissions = (merged.progress?.completedMissions || []).map(id => id >= 9 ? id + 1 : id);
            const currentMission = (merged.progress?.currentMission || 0) >= 9
                ? merged.progress.currentMission + 1
                : (merged.progress?.currentMission || 0);

            merged.missions = {
                ...defaultState.missions,
                ...(savedState.missions || {}),
                9: {
                    ...defaultState.missions[9],
                    id: 9,
                    title: defaultState.missions[9].title
                },
                10: {
                    ...(savedState.missions?.[9] || defaultState.missions[10]),
                    id: 10,
                    title: defaultState.missions[10].title
                }
            };

            merged.answers = {
                ...(savedState.answers || {})
            };

            if (savedState.answers?.mission_9) {
                merged.answers.mission_10 = savedState.answers.mission_9;
                delete merged.answers.mission_9;
            }

            merged.progress = {
                ...merged.progress,
                currentMission,
                completedMissions
            };
        }

        const totalMissions = Object.keys(defaultState.missions).length;
        if (merged.progress.currentMission > totalMissions) {
            merged.progress.currentMission = totalMissions;
        }

        if (!merged.user.relationshipStatus) {
            merged.user.relationshipStatus = 'single';
        }

        Object.keys(defaultState.missions).forEach(missionId => {
            if (merged.missions[missionId]) {
                merged.missions[missionId].title = defaultState.missions[missionId].title;
            }
        });

        return this.updateProgress(merged);
    },

    // Obter estado atual do localStorage
    getAppState() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (!saved) {
            return this.getDefaultState();
        }
        try {
            return this.migrateState(JSON.parse(saved));
        } catch (e) {
            console.error('Erro ao parsing estado:', e);
            return this.getDefaultState();
        }
    },

    // Salvar estado no localStorage
    saveAppState(state) {
        try {
            state.user.lastAccessAt = new Date().toISOString();
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
            return true;
        } catch (e) {
            console.error('Erro ao salvar estado:', e);
            return false;
        }
    },

    // Atualizar parte específica do estado
    updateAppState(path, value) {
        const state = this.getAppState();
        const keys = path.split('.');
        let current = state;

        // Navegar até a chave final
        for (let i = 0; i < keys.length - 1; i++) {
            if (!current[keys[i]]) {
                current[keys[i]] = {};
            }
            current = current[keys[i]];
        }

        // Atualizar valor
        current[keys[keys.length - 1]] = value;

        // Salvar e retornar estado atualizado
        this.saveAppState(state);
        return state;
    },

    // Resetar estado completamente
    resetAppState() {
        const newState = this.getDefaultState();
        this.saveAppState(newState);
        return newState;
    },

    // Calcular progresso percentual
    calculateProgress(state) {
        const completed = state.progress.completedMissions.length;
        const total = Object.keys(state.missions).length;
        return Math.round((completed / total) * 100);
    },

    // Atualizar progresso geral
    updateProgress(state) {
        state.progress.totalProgress = this.calculateProgress(state);
        return state;
    }
};

// ===== GERENCIADOR DE APLICAÇÃO =====
class App {
    constructor() {
        this.appElement = document.getElementById('app');
        this.currentScreen = 'welcome';
        this.state = StateManager.getAppState();
        this.init();
    }

    // Utilitário para evitar XSS ao renderizar nomes de usuário
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text || '';
        return div.innerHTML;
    }

    // Inicializar aplicação
    init() {
        this.checkConsistencyBadge();
        this.renderScreen(this.currentScreen);
    }

    // Método de conveniência: obter estado
    getState() {
        return this.state;
    }

    // Método de conveniência: atualizar estado e salvar
    updateState(path, value) {
        this.state = StateManager.updateAppState(path, value);
    }

    // Método de conveniência: salvar estado
    saveState() {
        StateManager.saveAppState(this.state);
    }

    getTotalMissions() {
        return Object.keys(this.state.missions).length;
    }

    // Navegar para nova tela
    navigateTo(screenName) {
        this.currentScreen = screenName;
        this.renderScreen(screenName);
        window.scrollTo(0, 0);
    }

    // Renderizar tela específica
    renderScreen(screenName) {
        let html = '';

        switch(screenName) {
            case 'welcome':
                html = this.renderWelcomeScreen();
                break;
            case 'journey-map':
                html = this.renderJourneyMap();
                break;
            case 'mission-view':
                html = this.renderMissionView();
                break;
            case 'final-result':
                html = this.renderFinalResult();
                break;
            default:
                html = this.renderWelcomeScreen();
        }

        this.appElement.innerHTML = `
            ${html}
            ${this.renderFloatingUtilities(screenName)}
        `;
        this.attachEventListeners();
    }

    renderFloatingUtilities(screenName) {
        const showReadingNav = screenName === 'mission-view' || screenName === 'final-result';

        return `
            <div class="floating-utilities">
                ${showReadingNav ? `
                    <div class="floating-reading-nav" aria-label="Navegacao rapida de leitura">
                        <button type="button" class="floating-nav-button" id="btn-scroll-up" aria-label="Voltar leitura">
                            <span class="floating-nav-icon">&uarr;</span>
                            <span class="floating-nav-label">Voltar</span>
                        </button>
                        <button type="button" class="floating-nav-button" id="btn-scroll-top" aria-label="Ir para o topo">
                            <span class="floating-nav-icon">T</span>
                            <span class="floating-nav-label">Topo</span>
                        </button>
                        <button type="button" class="floating-nav-button" id="btn-scroll-down" aria-label="Adiantar leitura">
                            <span class="floating-nav-icon">&darr;</span>
                            <span class="floating-nav-label">Avancar</span>
                        </button>
                        <button type="button" class="floating-nav-button" id="btn-scroll-bottom" aria-label="Ir para o fim">
                            <span class="floating-nav-icon">F</span>
                            <span class="floating-nav-label">Fim</span>
                        </button>
                    </div>
                ` : ''}

                <a
                    href="https://wa.me/5549992993138"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="floating-whatsapp-button"
                    aria-label="Falar com o autor no WhatsApp"
                >
                    <span class="floating-whatsapp-label">Falar com o autor</span>
                    <span class="floating-whatsapp-icon" aria-hidden="true">
                        <svg viewBox="0 0 32 32" role="img" focusable="false">
                            <path fill="currentColor" d="M19.1 17.5c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8.9-1 .1-.2-.2-.4-.3-.6-.5-.5-.4-.9-.9-1.3-1.4-.4-.5-.8-1.1-1.1-1.7-.2-.4 0-.6.2-.8.2-.2.3-.4.5-.6.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.1 0 1.2.9 2.4 1 2.6.1.2 1.8 2.8 4.4 3.9.6.3 1.1.5 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4 0-.1-.2-.2-.5-.4z"/>
                            <path fill="currentColor" d="M16.3 4C9.7 4 4.4 9.2 4.4 15.7c0 2.1.6 4.2 1.7 5.9L4 28l6.6-2c1.7.9 3.6 1.4 5.6 1.4 6.6 0 11.9-5.2 11.9-11.7C28.2 9.2 22.9 4 16.3 4zm0 21.3c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.9 1.2 1.3-3.8-.2-.4c-1-1.5-1.5-3.2-1.5-5 0-5.4 4.4-9.7 9.8-9.7s9.8 4.4 9.8 9.7-4.4 9.6-9.9 9.6z"/>
                        </svg>
                    </span>
                </a>
            </div>
        `;
    }

    // ===== TELAS =====

    // Tela de boas-vindas
    renderWelcomeScreen() {
        const safeName = this.escapeHtml(this.state.user.name);
        const currentStatus = this.state.user.relationshipStatus || 'single';
        return `
            <div class="screen welcome-screen">
                <h1>Despertar Relacionamentos</h1>
                <div class="accent-line"></div>
                <p class="subtitle">Uma jornada de reconstrução pessoal</p>
                <p class="description">
                    Descubra como seus padrões internos estão afetando amor, postura, valor próprio e direção de vida. Aqui você vai ganhar clareza, reorganizar sua presença e sair com um plano prático para reconstruir relacionamentos mais saudáveis.
                </p>
                <input
                    type="text"
                    id="user-name"
                    class="text-input welcome-name-input"
                    placeholder="Seu nome (opcional)"
                    maxlength="80"
                    value="${safeName}"
                >
                <div class="relationship-status-select" role="radiogroup" aria-label="Status relacional">
                    <p class="relationship-status-title">Qual seu momento relacional?</p>
                    <label class="relationship-status-option ${currentStatus === 'single' ? 'selected' : ''}">
                        <input type="radio" name="relationship-status" value="single" ${currentStatus === 'single' ? 'checked' : ''}>
                        <span>Solteiro</span>
                    </label>
                    <label class="relationship-status-option ${currentStatus === 'married' ? 'selected' : ''}">
                        <input type="radio" name="relationship-status" value="married" ${currentStatus === 'married' ? 'checked' : ''}>
                        <span>Casado ou em relação</span>
                    </label>
                    <label class="relationship-status-option ${currentStatus === 'divorced' ? 'selected' : ''}">
                        <input type="radio" name="relationship-status" value="divorced" ${currentStatus === 'divorced' ? 'checked' : ''}>
                        <span>Divorciado ou separado</span>
                    </label>
                </div>
                <button class="btn btn-primary" id="btn-start">Começar jornada</button>
            </div>
        `;
    }

    // Tela do mapa de jornada
    renderJourneyMap() {
        const totalMissions = this.getTotalMissions();
        const missionsHtml = Object.values(this.state.missions)
            .map(mission => this.renderMissionCard(mission))
            .join('');

        const badgesHtml = this.renderBadgesDisplay();
        const xp = this.calculateXP();

        return `
            <div class="screen journey-map-screen">
                <header class="screen-header">
                    <h1>Sua Jornada de Reconstrução</h1>
                    <div class="accent-line"></div>
                </header>
                <p class="screen-intro">${totalMissions} etapas para clareza emocional, poder pessoal, maturidade relacional e direção mais consciente.</p>
                
                <div class="progress-section">
                    <div class="progress-metrics">
                        <div class="metric-box">
                            <div class="metric-icon">📊</div>
                            <div class="metric-content">
                                <span class="metric-label">Progresso</span>
                                <span class="metric-value">${this.state.progress.totalProgress}%</span>
                            </div>
                        </div>
                        <div class="metric-box">
                            <div class="metric-icon">⭐</div>
                            <div class="metric-content">
                                <span class="metric-label">XP Total</span>
                                <span class="metric-value">${xp}</span>
                            </div>
                        </div>
                        <div class="metric-box">
                            <div class="metric-icon">✓</div>
                            <div class="metric-content">
                                <span class="metric-label">Completas</span>
                                <span class="metric-value">${this.state.progress.completedMissions.length}/${totalMissions}</span>
                            </div>
                        </div>
                    </div>
                    <div class="progress-bar-container">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${this.state.progress.totalProgress}%"></div>
                        </div>
                    </div>
                </div>

                ${badgesHtml}

                <div class="missions-list" id="missions-list">
                    ${missionsHtml}
                </div>
            </div>
        `;
    }

    // Renderizar card de uma missão
    renderMissionCard(mission) {
        const isUnlocked = this.isMissionUnlocked(mission.id);
        const isCompleted = mission.completed;
        const statusClass = isCompleted ? 'completed' : (isUnlocked ? 'unlocked' : 'locked');
        const statusText = isCompleted ? '✓ Completa' : (isUnlocked ? 'Pronta' : 'Bloqueada');
        const clickable = isUnlocked ? 'clickable' : '';

        return `
            <div class="mission-card ${statusClass} ${clickable}" data-mission-id="${mission.id}" id="mission-card-${mission.id}">
                <div class="mission-badge">${mission.id}</div>
                <div class="mission-info">
                    <h3>${mission.title}</h3>
                    <span class="mission-status">${statusText}</span>
                </div>
                <div class="mission-arrow">→</div>
            </div>
        `;
    }

    // Renderizar badges conquistados
    renderBadgesDisplay() {
        const badges = this.state.badges;
        const badgeData = {
            firstStep: { name: 'Primeiro Passo', emoji: '🚀', desc: 'Iniciou sua jornada' },
            halfway: { name: 'Meio do Caminho', emoji: '⚡', desc: '50% concluído' },
            completed: { name: 'Jornada Completa', emoji: '✨', desc: 'Todas as missões' },
            consistency: { name: 'Consistência', emoji: '🔥', desc: 'Reabrir após 7 dias' },
            directionRestored: { name: 'Direção Restaurada', emoji: '🧭', desc: 'Concluiu saúde masculina e autocontrole' }
        };

        const totalBadges = Object.keys(badges).length;
        const unlockedCount = Object.values(badges).filter(b => b).length;
        const unlockedBadges = Object.entries(badges)
            .filter(([_, unlocked]) => unlocked)
            .map(([key, _]) => {
                const data = badgeData[key] || { name: key, emoji: '•', desc: key };
                return `<div class="badge-item-container" title="${data.desc}">
                    <span class="badge-item">${data.emoji}</span>
                    <span class="badge-name">${data.name}</span>
                </div>`;
            })
            .join('');

        const lockedBadges = Object.entries(badges)
            .filter(([_, unlocked]) => !unlocked)
            .map(([key, _]) => {
                const data = badgeData[key] || { name: key, emoji: '•', desc: key };
                return `<div class="badge-item-container locked" title="${data.desc}">
                    <span class="badge-item locked">○</span>
                </div>`;
            })
            .join('');

        const progressText = `${unlockedCount}/${totalBadges} desbloqueados`;
        return `
            <div class="badges-section">
                <div class="badges-header">
                    <span class="badges-title">Conquistas</span>
                    <span class="badges-progress">${progressText}</span>
                </div>
                <div class="badges-display">${unlockedBadges}${lockedBadges}</div>
            </div>
        `;
    }

    // Tela de visualização de missão
    renderMissionView() {
        const currentMissionId = this.state.progress.currentMission;
        const mission = this.getMission(currentMissionId);
        const missionData = MissionContent[currentMissionId];
        const totalMissions = this.getTotalMissions();
        
        if (!mission || !missionData) {
            return `
                <div class="screen mission-view-screen">
                    <p>Missão não encontrada</p>
                </div>
            `;
        }

        const progressPercent = Math.round((currentMissionId / totalMissions) * 100);
        
        // Renderizar conteúdo específico por tipo de missão
        let contentHtml = '';
        if (currentMissionId === 1 && missionData.questionType === 'assessment') {
            contentHtml = this.renderMission1Assessment(missionData);
        } else if (currentMissionId === 2 && missionData.questionType === 'assessment-needs') {
            contentHtml = this.renderMission2Assessment(missionData);
        } else if (currentMissionId === 3 && missionData.questionType === 'assessment-identity') {
            contentHtml = this.renderMission3Assessment(missionData);
        } else if (missionData.questionType === 'relationship-awareness') {
            contentHtml = this.renderMission5RelationshipAwareness(missionData, currentMissionId);
        } else if (missionData.questionType === 'relationship-impact') {
            contentHtml = this.renderMissionRelationshipImpactAssessment(missionData, currentMissionId);
        } else if (missionData.questionType === 'action-plan') {
            contentHtml = this.renderActionPlanAssessment(missionData, currentMissionId);
        } else if (missionData.questionType === 'masculine-energy') {
            contentHtml = this.renderMasculineEnergyAssessment(missionData, currentMissionId);
        } else if (missionData.questionType === 'purpose-assessment' || missionData.questionType === 'vocational-assessment') {
            contentHtml = this.renderVocationalAssessment(missionData, currentMissionId);
        } else {
            const questionHtml = this.renderQuestion(missionData.question, currentMissionId);
            const supportingPointsHtml = missionData.supportingPoints
                ? `<ul class="mission-points-list">${missionData.supportingPoints.map(point => `<li>${point}</li>`).join('')}</ul>`
                : '';
            contentHtml = `
                <div class="mission-content-section">
                    <p class="mission-body-text">${missionData.content}</p>
                    ${supportingPointsHtml}
                </div>
                <div class="mission-interaction-section">
                    <div class="question-container">
                        ${questionHtml}
                    </div>
                    <div class="feedback-container" id="feedback-container" style="display: none;">
                        <div class="feedback-message" id="feedback-message"></div>
                        <div class="reward-display" id="reward-display"></div>
                    </div>
                    <button class="btn btn-primary btn-complete-mission" id="btn-complete-mission">
                        Concluir Missão
                    </button>
                </div>
            `;
        }

        return `
            <div class="screen mission-view-screen">
                <header class="screen-header">
                    <button class="btn-back" id="btn-back">← Voltar</button>
                    <div class="mission-progress-mini">
                        <span class="mission-number">${currentMissionId}</span>
                        <span class="mission-separator">/</span>
                        <span class="mission-total">${totalMissions}</span>
                    </div>
                </header>

                <div class="mission-container">
                    <div class="mission-header-section">
                        <h1>${missionData.title}</h1>
                        <p class="mission-subtitle">${missionData.subtitle}</p>
                        <div class="accent-line"></div>
                    </div>

                    ${contentHtml}
                </div>

                <div class="progress-bar-thin">
                    <div class="progress-fill" style="width: ${progressPercent}%"></div>
                </div>
            </div>
        `;
    }

    // Renderizar Missão 1 com Assessment
    renderMission1Assessment(missionData) {
        const questionsHtml = missionData.questions
            .map(q => this.renderAssessmentQuestion(q))
            .join('');

        return `
            <div class="mission-intro-section">
                <p class="mission-intro-text">${missionData.intro}</p>
            </div>

            <div class="mission-content-section">
                <p class="mission-body-text">${missionData.content}</p>
                <div class="relationship-insight-box">
                    <p class="relationship-insight-title">Polaridade saudável</p>
                    <p class="relationship-insight-text">${missionData.polarityInsight}</p>
                </div>
            </div>

            <div class="mission-interaction-section">
                <div class="assessment-container" id="assessment-container">
                    ${questionsHtml}
                </div>

                <div class="feedback-container" id="feedback-container" style="display: none;">
                    <div class="feedback-message" id="feedback-message"></div>
                    <div class="reward-display" id="reward-display"></div>
                </div>

                <button class="btn btn-primary btn-complete-mission" id="btn-complete-mission">
                    Ver meu diagnóstico
                </button>
            </div>
        `;
    }

    // Renderizar uma pergunta do assessment
    renderAssessmentQuestion(question) {
        const questionId = `mission_1_${question.id}`;
        return `
            <div class="assessment-question">
                <p class="assessment-question-text">${question.text}</p>
                <div class="assessment-options">
                    <label class="assessment-option">
                        <input 
                            type="radio" 
                            name="${questionId}" 
                            value="much"
                            class="assessment-input"
                        >
                        <span class="option-dot much"></span>
                        <span class="option-label-text">Acontece muito comigo</span>
                    </label>
                    <label class="assessment-option">
                        <input 
                            type="radio" 
                            name="${questionId}" 
                            value="sometimes"
                            class="assessment-input"
                        >
                        <span class="option-dot sometimes"></span>
                        <span class="option-label-text">Acontece às vezes</span>
                    </label>
                    <label class="assessment-option">
                        <input 
                            type="radio" 
                            name="${questionId}" 
                            value="never"
                            class="assessment-input"
                        >
                        <span class="option-dot never"></span>
                        <span class="option-label-text">Quase nunca</span>
                    </label>
                </div>
            </div>
        `;
    }

    // Renderizar Missão 2 com Assessment de Necessidades
    renderMission2Assessment(missionData) {
        const needsHtml = missionData.needs
            .map(need => this.renderNeedEvaluation(need))
            .join('');

        return `
            <div class="mission-intro-section">
                <p class="mission-intro-text">${missionData.intro}</p>
            </div>

            <div class="mission-content-section">
                <p class="mission-body-text">${missionData.content}</p>
            </div>

            <div class="mission-interaction-section">
                <div class="needs-container" id="needs-container">
                    ${needsHtml}
                </div>

                <div class="feedback-container" id="feedback-container" style="display: none;">
                    <div class="feedback-message" id="feedback-message"></div>
                    <div class="reward-display" id="reward-display"></div>
                </div>

                <button class="btn btn-primary btn-complete-mission" id="btn-complete-mission">
                    Ver meu mapa de necessidades
                </button>
            </div>
        `;
    }

    // Renderizar avaliação de uma necessidade
    renderNeedEvaluation(need) {
        const needId = `mission_2_${need.id}`;
        return `
            <div class="need-card">
                <div class="need-header">
                    <h3 class="need-title">${need.title}</h3>
                    <p class="need-description">${need.description}</p>
                </div>

                <div class="need-examples">
                    <p class="examples-label">Exemplos:</p>
                    <p class="examples-text">${need.examples}</p>
                </div>

                <div class="need-question">
                    <p class="need-question-text">${need.question}</p>
                    <div class="need-scale">
                        <label class="scale-item">
                            <input type="radio" name="${needId}" value="1" class="scale-input">
                            <span class="scale-label">1</span>
                            <span class="scale-desc">Não sinto</span>
                        </label>
                        <label class="scale-item">
                            <input type="radio" name="${needId}" value="2" class="scale-input">
                            <span class="scale-label">2</span>
                            <span class="scale-desc">Pouco</span>
                        </label>
                        <label class="scale-item">
                            <input type="radio" name="${needId}" value="3" class="scale-input">
                            <span class="scale-label">3</span>
                            <span class="scale-desc">Moderado</span>
                        </label>
                        <label class="scale-item">
                            <input type="radio" name="${needId}" value="4" class="scale-input">
                            <span class="scale-label">4</span>
                            <span class="scale-desc">Muito</span>
                        </label>
                        <label class="scale-item">
                            <input type="radio" name="${needId}" value="5" class="scale-input">
                            <span class="scale-label">5</span>
                            <span class="scale-desc">Extremo</span>
                        </label>
                    </div>
                </div>
            </div>
        `;
    }

    // Renderizar Missão 3 com Assessment de Identidade
    renderMission3Assessment(missionData) {
        const patternsHtml = missionData.patterns
            .map(pattern => this.renderIdentityPattern(pattern))
            .join('');

        return `
            <div class="mission-intro-section">
                <p class="mission-intro-text">${missionData.intro}</p>
            </div>

            <div class="mission-content-section">
                <p class="mission-body-text">${missionData.content}</p>
            </div>

            <div class="mission-interaction-section">
                <p class="checklist-instruction">Marque os padrões que você reconhece em si mesmo:</p>
                <div class="patterns-container" id="patterns-container">
                    ${patternsHtml}
                </div>

                <div class="feedback-container" id="feedback-container" style="display: none;">
                    <div class="feedback-message" id="feedback-message"></div>
                    <div class="reward-display" id="reward-display"></div>
                </div>

                <button class="btn btn-primary btn-complete-mission" id="btn-complete-mission">
                    Revelar meu padrão de identidade
                </button>
            </div>
        `;
    }

    // Renderizar um padrão de identidade
    renderIdentityPattern(pattern) {
        const patternId = `mission_3_${pattern.id}`;
        const indicatorsHtml = pattern.indicators
            .map((ind, idx) => `<li>${ind}</li>`)
            .join('');

        return `
            <div class="pattern-card">
                <label class="pattern-checkbox-container">
                    <input type="checkbox" name="${patternId}" value="true" class="pattern-checkbox">
                    <div class="pattern-content">
                        <h4 class="pattern-title">${pattern.title}</h4>
                        <div class="pattern-indicators">
                            <ul>
                                ${indicatorsHtml}
                            </ul>
                        </div>
                    </div>
                </label>
            </div>
        `;
    }

    renderMission5RelationshipAwareness(missionData, missionId) {
        const sectionsHtml = missionData.sections
            .map(section => this.renderRelationshipAwarenessSection(section, missionId))
            .join('');
        const impactPointsHtml = missionData.impactPoints
            .map(point => `<li>${point}</li>`)
            .join('');

        return `
            <div class="mission-intro-section">
                <p class="mission-intro-text">${missionData.intro}</p>
            </div>

            <div class="mission-content-section">
                <p class="mission-body-text">${missionData.content}</p>
                <div class="relationship-insight-box">
                    <p class="relationship-insight-title">Quando você perde presença, a relação sente</p>
                    <p class="relationship-insight-text">${missionData.chemistryInsight}</p>
                    <ul class="mission-points-list">
                        ${impactPointsHtml}
                    </ul>
                </div>
            </div>

            <div class="mission-interaction-section">
                <p class="action-plan-instruction">Marque onde você sente que seu desequilíbrio interno já está cobrando preço. Quanto mais honestidade, mais transformadora fica a próxima etapa:</p>
                <div class="needs-container" id="relationship-awareness-container">
                    ${sectionsHtml}
                </div>

                <div class="feedback-container" id="feedback-container" style="display: none;">
                    <div class="feedback-message" id="feedback-message"></div>
                    <div class="reward-display" id="reward-display"></div>
                </div>

                <button class="btn btn-primary btn-complete-mission" id="btn-complete-mission">
                    Revelar como isso está afetando minhas relações
                </button>
            </div>
        `;
    }

    renderRelationshipAwarenessSection(section, missionId) {
        const checklistHtml = section.items.map(item => `
            <label class="relationship-check-item">
                <input type="checkbox" name="mission_${missionId}_${item.id}" value="true" class="relationship-check-input">
                <span class="relationship-check-text">${item.text}</span>
            </label>
        `).join('');

        return `
            <div class="need-card relationship-impact-card">
                <div class="need-header">
                    <h3 class="need-title">${section.title}</h3>
                    <p class="need-description">${section.description}</p>
                </div>

                <div class="need-examples">
                    <p class="examples-label">${section.question}</p>
                    <div class="relationship-checklist">
                        ${checklistHtml}
                    </div>
                </div>
            </div>
        `;
    }

    renderMissionRelationshipImpactAssessment(missionData, missionId) {
        const areasHtml = missionData.areas
            .map(area => this.renderRelationshipImpactArea(area, missionId))
            .join('');
        const rebuildingPointsHtml = missionData.rebuildingPoints
            .map(point => `<li>${point}</li>`)
            .join('');

        return `
            <div class="mission-intro-section">
                <p class="mission-intro-text">${missionData.intro}</p>
            </div>

            <div class="mission-content-section">
                <p class="mission-body-text">${missionData.content}</p>
                <div class="relationship-insight-box">
                    <p class="relationship-insight-title">Química saudável é construída, não forçada</p>
                    <p class="relationship-insight-text">${missionData.chemistryInsight}</p>
                    <ul class="mission-points-list">
                        ${rebuildingPointsHtml}
                    </ul>
                </div>
            </div>

            <div class="mission-interaction-section">
                <p class="action-plan-instruction">Marque os sinais que você reconhece hoje. Quanto mais honestidade, mais útil fica seu retrato relacional:</p>
                <div class="needs-container" id="relationship-impact-container">
                    ${areasHtml}
                </div>

                <div class="feedback-container" id="feedback-container" style="display: none;">
                    <div class="feedback-message" id="feedback-message"></div>
                    <div class="reward-display" id="reward-display"></div>
                </div>

                <button class="btn btn-primary btn-complete-mission" id="btn-complete-mission">
                    Revelar meu retrato relacional
                </button>
            </div>
        `;
    }

    renderRelationshipImpactArea(area, missionId) {
        const checklistHtml = area.items.map(item => `
            <label class="relationship-check-item">
                <input type="checkbox" name="mission_${missionId}_${item.id}" value="true" class="relationship-check-input">
                <span class="relationship-check-text">${item.text}</span>
            </label>
        `).join('');

        return `
            <div class="need-card relationship-impact-card">
                <div class="need-header">
                    <h3 class="need-title">${area.title}</h3>
                    <p class="need-description">${area.description}</p>
                </div>

                <div class="need-examples">
                    <p class="examples-label">${area.question}</p>
                    <div class="relationship-checklist">
                        ${checklistHtml}
                    </div>
                </div>
            </div>
        `;
    }

    // Renderizar Missão de Poder pessoal e autoconfiança
    renderActionPlanAssessment(missionData, missionId) {
        const actionsHtml = missionData.actions
            .map(action => this.renderActionCard(action, missionId))
            .join('');

        return `
            <div class="mission-intro-section">
                <p class="mission-intro-text">${missionData.intro}</p>
            </div>

            <div class="mission-content-section">
                <p class="mission-body-text">${missionData.content}</p>
            </div>

            <div class="mission-interaction-section">
                <p class="action-plan-instruction">Selecione as ações que você vai praticar nos próximos 7 dias:</p>
                <div class="actions-container" id="actions-container">
                    ${actionsHtml}
                </div>

                <div class="feedback-container" id="feedback-container" style="display: none;">
                    <div class="feedback-message" id="feedback-message"></div>
                    <div class="microplan-display" id="microplan-display"></div>
                    <div class="reward-display" id="reward-display"></div>
                </div>

                <button class="btn btn-primary btn-complete-mission" id="btn-complete-mission">
                    Confirmar Meu Microplano
                </button>
            </div>
        `;
    }

    // Renderizar um cartão de ação individual
    renderActionCard(action, missionId) {
        const actionId = `mission_${missionId}_${action.id}`;
        const impactStars = '★'.repeat(action.impact) + '☆'.repeat(3 - action.impact);

        return `
            <div class="action-card">
                <label class="action-checkbox-container">
                    <input type="checkbox" name="${actionId}" value="true" class="action-checkbox">
                    <div class="action-content">
                        <h4 class="action-title">${action.title}</h4>
                        <p class="action-description">${action.description}</p>
                        <p class="action-example">
                            <strong>Exemplo:</strong> ${action.example}
                        </p>
                        <div class="action-frequency-selector" id="freq-${action.id}" style="display: none;">
                            <p class="frequency-label">Quantas vezes por semana?</p>
                            <div class="frequency-options">
                                <label class="frequency-radio">
                                    <input type="radio" name="freq-${action.id}" value="daily" class="frequency-input">
                                    <span>Diariamente</span>
                                </label>
                                <label class="frequency-radio">
                                    <input type="radio" name="freq-${action.id}" value="3x" class="frequency-input">
                                    <span>3x por semana</span>
                                </label>
                                <label class="frequency-radio">
                                    <input type="radio" name="freq-${action.id}" value="1x" class="frequency-input">
                                    <span>1x por semana</span>
                                </label>
                            </div>
                        </div>
                        <div class="action-impact">
                            <span class="impact-label">Impacto:</span>
                            <span class="impact-stars">${impactStars}</span>
                        </div>
                    </div>
                </label>
            </div>
        `;
    }

    renderMasculineEnergyAssessment(missionData, missionId) {
        const awarenessHtml = missionData.awareness.map(item => `<li>${item}</li>`).join('');
        const healthyEnergyHtml = missionData.healthyEnergy.map(item => `<li>${item}</li>`).join('');
        const habitsHtml = missionData.habits.map(item => `<li>${item}</li>`).join('');
        const leaksHtml = missionData.energyLeaks.map(item => `<li>${item}</li>`).join('');
        const reprogrammingHtml = missionData.internalReprogramming
            .map(phrase => `<div class="masculine-affirmation">"${phrase}"</div>`)
            .join('');
        const questionsHtml = missionData.questions
            .map(question => this.renderMasculineEnergyQuestion(question, missionId))
            .join('');

        return `
            <div class="mission-intro-section">
                <p class="mission-intro-text">${missionData.intro}</p>
            </div>

            <div class="mission-content-section">
                <p class="mission-body-text">${missionData.content}</p>
                <div class="masculine-module-grid">
                    <div class="relationship-insight-box masculine-module-card">
                        <p class="relationship-insight-title">${missionData.awakening.title}</p>
                        <p class="relationship-insight-text">${missionData.awakening.text}</p>
                    </div>
                    <div class="relationship-insight-box masculine-module-card">
                        <p class="relationship-insight-title">Consciência prática</p>
                        <ul class="mission-points-list">${awarenessHtml}</ul>
                    </div>
                    <div class="relationship-insight-box masculine-module-card">
                        <p class="relationship-insight-title">Energia masculina saudável</p>
                        <ul class="mission-points-list">${healthyEnergyHtml}</ul>
                    </div>
                    <div class="relationship-insight-box masculine-module-card">
                        <p class="relationship-insight-title">Saúde masculina no cotidiano</p>
                        <p class="relationship-insight-text">Estes hábitos não prometem resultado hormonal ou mudança garantida. Eles podem apoiar uma vida mais saudável, mais energia e melhor autocontrole.</p>
                        <ul class="mission-points-list">${habitsHtml}</ul>
                    </div>
                    <div class="relationship-insight-box masculine-module-card">
                        <p class="relationship-insight-title">Desperdício de energia</p>
                        <ul class="mission-points-list">${leaksHtml}</ul>
                    </div>
                    <div class="relationship-insight-box masculine-module-card">
                        <p class="relationship-insight-title">Lei da repetição</p>
                        <p class="relationship-insight-text">${missionData.repetitionInsight}</p>
                        <div class="masculine-affirmations">${reprogrammingHtml}</div>
                    </div>
                </div>
            </div>

            <div class="mission-interaction-section">
                <p class="action-plan-instruction">Responda pensando na sua rotina real dos últimos 15 dias. Não é para se culpar; é para ganhar direção.</p>
                <div class="purpose-assessment-progress" aria-live="polite">
                    <div class="purpose-progress-copy">
                        <span id="masculine-progress-count">0/${missionData.questions.length} respondidas</span>
                        <span>Diagnóstico de energia</span>
                    </div>
                    <div class="mini-progress-bar">
                        <div class="mini-progress-fill" id="masculine-progress-fill" style="width: 0%"></div>
                    </div>
                </div>
                <div class="assessment-container" id="masculine-energy-container">
                    ${questionsHtml}
                </div>

                <div class="feedback-container" id="feedback-container" style="display: none;">
                    <div class="feedback-message" id="feedback-message"></div>
                    <div class="reward-display" id="reward-display"></div>
                </div>

                <button class="btn btn-primary btn-complete-mission" id="btn-complete-mission">
                    Revelar meu perfil de energia
                </button>
            </div>
        `;
    }

    renderMasculineEnergyQuestion(question, missionId) {
        const questionId = `mission_${missionId}_${question.id}`;
        const options = [
            { value: 1, label: 'Quase nunca' },
            { value: 2, label: 'Às vezes' },
            { value: 3, label: 'Frequentemente' },
            { value: 4, label: 'Muito presente' }
        ];
        const optionsHtml = options.map(option => `
            <label class="scale-item masculine-scale-item">
                <input type="radio" name="${questionId}" value="${option.value}" class="scale-input masculine-energy-input">
                <span class="scale-label">${option.value}</span>
                <span class="scale-desc">${option.label}</span>
            </label>
        `).join('');

        return `
            <div class="need-card masculine-question-card">
                <div class="need-question">
                    <p class="need-question-text">${question.text}</p>
                    <div class="need-scale masculine-scale">
                        ${optionsHtml}
                    </div>
                </div>
            </div>
        `;
    }

    renderVocationalAssessment(missionData, missionId) {
        const questionsHtml = missionData.questions
            .map(question => this.renderVocationalQuestion(question, missionId))
            .join('');
        const supportingPointsHtml = missionData.supportingPoints
            ? `<ul class="mission-points-list">${missionData.supportingPoints.map(point => `<li>${point}</li>`).join('')}</ul>`
            : '';

        return `
            <div class="mission-intro-section">
                <p class="mission-intro-text">${missionData.intro}</p>
            </div>

            <div class="mission-content-section">
                <p class="mission-body-text">${missionData.content}</p>
                ${supportingPointsHtml}
            </div>

            <div class="mission-interaction-section">
                <p class="action-plan-instruction">Responda com leveza e honestidade. O objetivo aqui é ganhar direção prática, não se colocar em uma caixa.</p>
                <div class="purpose-assessment-progress" aria-live="polite">
                    <div class="purpose-progress-copy">
                        <span id="purpose-progress-count">0/${missionData.questions.length} respondidas</span>
                        <span>Etapa final</span>
                    </div>
                    <div class="mini-progress-bar">
                        <div class="mini-progress-fill" id="purpose-progress-fill" style="width: 0%"></div>
                    </div>
                </div>
                <div class="assessment-container" id="purpose-assessment-container">
                    ${questionsHtml}
                </div>

                <div class="feedback-container" id="feedback-container" style="display: none;">
                    <div class="feedback-message" id="feedback-message"></div>
                    <div class="reward-display" id="reward-display"></div>
                </div>

                <button class="btn btn-primary btn-complete-mission" id="btn-complete-mission">
                    Ver meu direcionamento de propósito
                </button>
            </div>
        `;
    }

    renderVocationalQuestion(question, missionId) {
        const questionId = `mission_${missionId}_${question.id}`;
        const optionsHtml = question.options.map(option => `
            <label class="option-label radio-label">
                <input type="radio" name="${questionId}" value="${option.id}" class="option-input">
                <span class="option-text">${option.label}</span>
            </label>
        `).join('');

        return `
            <div class="assessment-question">
                <p class="assessment-question-text">${question.text}</p>
                <div class="options-container radio-options">
                    ${optionsHtml}
                </div>
            </div>
        `;
    }

    // Calcular microplano baseado em ações selecionadas
    calculateMicroPlan(answers) {
        if (!answers || typeof answers !== 'object' || Object.keys(answers).length === 0) {
            return null;
        }

        const missionData = MissionContent[7];
        const selectedActionIds = Object.keys(answers);
        
        // Encontrar dados das ações selecionadas
        const selectedActions = selectedActionIds.map(actionId => {
            const action = missionData.actions.find(a => a.id === actionId);
            const frequency = answers[actionId].frequency || 'daily';
            const frequencyDisplay = frequency === 'daily' ? 'diariamente' : (frequency === '3x' ? '3x por semana' : '1x por semana');
            
            return {
                id: actionId,
                title: action?.title,
                description: action?.description,
                frequency: frequency,
                frequencyDisplay: frequencyDisplay,
                impact: action?.impact || 2
            };
        });

        // Calcular impacto total
        const totalImpact = selectedActions.reduce((sum, a) => sum + a.impact, 0);
        const severityLevel = selectedActions.length >= 4 ? 'ambitious' : (selectedActions.length >= 2 ? 'balanced' : 'gentle');

        return {
            selectedActions: selectedActions,
            actionCount: selectedActionIds.length,
            totalImpact: totalImpact,
            severityLevel: severityLevel,
            startDate: new Date().toISOString()
        };
    }

    // Gerar feedback do microplano
    generateMicroPlanFeedback(microPlan) {
        if (!microPlan) {
            return {
                level: 'neutral',
                title: 'Nenhuma ação selecionada',
                message: 'Escolha pelo menos uma ação para iniciar sua reconstrução.',
                actionable: 'Comece pequeno: uma ação consistente gera mais poder que várias feitas com medo.'
            };
        }

        const actionList = microPlan.selectedActions
            .map(a => `• ${a.title} (${a.frequencyDisplay})`)
            .join('\n');

        if (microPlan.severityLevel === 'ambitious') {
            return {
                level: 'ambitious',
                title: 'Microplano Transformacional',
                message: `Você escolheu ${microPlan.actionCount} ações. Isso é ousado. Aqui está seu plano:\n${actionList}`,
                actionable: 'Comece amanhã. Consistência importa mais que perfeição. Um dia mal feito é ainda um dia feito.',
                encouragement: 'Você está pronto para esta transformação.'
            };
        } else if (microPlan.severityLevel === 'balanced') {
            return {
                level: 'balanced',
                title: 'Microplano Prático',
                message: `Você selecionou ${microPlan.actionCount} ações bem escolhidas:\n${actionList}`,
                actionable: 'Este é um plano sustentável. Comece hoje ou amanhã. O importante é começar.',
                encouragement: 'Equilíbrio é a chave. Você vai sentir a diferença na primeira semana.'
            };
        } else {
            return {
                level: 'gentle',
                title: 'Microplano Gentil',
                message: `Começar pequeno é estratégico. Sua ação:\n${actionList}`,
                actionable: 'Uma ação consistente durante 7 dias cria um novo padrão em seu cérebro. Isso é poderoso.',
                encouragement: 'Genialidade está nos detalhes pequenos e consistentes.'
            };
        }
    }

    // Renderizar pergunta baseada em tipo
    renderQuestion(question, missionId) {
        const answerId = `mission_${missionId}_answer`;
        
        if (question.type === 'radio') {
            const options = question.options
                .map(opt => `
                    <label class="option-label radio-label">
                        <input type="radio" name="${answerId}" value="${opt.id}" class="option-input">
                        <span class="option-text">${opt.label}</span>
                    </label>
                `)
                .join('');

            return `
                <div class="question-text">${question.text}</div>
                <div class="options-container radio-options" id="question-${missionId}">
                    ${options}
                </div>
            `;
        } 
        else if (question.type === 'checkbox') {
            const options = question.options
                .map(opt => `
                    <label class="option-label checkbox-label">
                        <input type="checkbox" name="${answerId}" value="${opt.id}" class="option-input">
                        <span class="option-text">${opt.label}</span>
                    </label>
                `)
                .join('');

            return `
                <div class="question-text">${question.text}</div>
                <div class="options-container checkbox-options" id="question-${missionId}">
                    ${options}
                </div>
            `;
        }
        else if (question.type === 'text') {
            return `
                <div class="question-text">${question.text}</div>
                <input 
                    type="text" 
                    id="${answerId}" 
                    class="text-input" 
                    placeholder="Digite sua resposta..."
                    maxlength="500"
                >
            `;
        }

        return '';
    }

    getBonusTrailVideos() {
        return [
            {
                id: 'masculine-strength',
                step: 'Etapa 1',
                title: 'Homem forte de verdade',
                url: 'https://youtu.be/L13iz3mioQs?si=suaKGVEKPykz1_ba',
                embedUrl: 'https://www.youtube-nocookie.com/embed/L13iz3mioQs?rel=0',
                focus: 'Forca madura, direcao, responsabilidade, presenca e dominio proprio.',
                whenToWatch: 'Comece por aqui se voce percebe passividade, falta de direcao ou dificuldade de sustentar postura com firmeza.',
                theme: 'Estrutura e posicionamento',
                cta: 'Assistir etapa 1'
            },
            {
                id: 'loss-of-femininity',
                step: 'Etapa 2',
                title: 'Por que a mulher perde feminilidade',
                url: 'https://youtu.be/IhfXr_FjX1g?si=fWfz-gss2iyeo38Q',
                embedUrl: 'https://www.youtube-nocookie.com/embed/IhfXr_FjX1g?rel=0',
                focus: 'Como defesa, dureza, sobrecarga e desconexao interna enfraquecem leveza, receptividade e vinculo.',
                whenToWatch: 'Veja em seguida se o seu resultado mostra excesso de controle, rigidez, cobranca ou perda de leveza relacional.',
                theme: 'Desequilibrio e defesa',
                cta: 'Assistir etapa 2'
            },
            {
                id: 'woman-out-of-essence',
                step: 'Etapa 3',
                title: 'Mulher fora da sua essencia',
                url: 'https://youtu.be/ImQVwweQpB4?si=wrAIH_ogxz2Y53ni',
                embedUrl: 'https://www.youtube-nocookie.com/embed/ImQVwweQpB4?rel=0',
                focus: 'Sinais de desconexao emocional, afastamento da essencia e impacto na admiracao, presenca e cumplicidade.',
                whenToWatch: 'Assista quando houver fuga emocional, oscilacao interna ou sensacao de estar vivendo fora do eixo.',
                theme: 'Desconexao e identidade',
                cta: 'Assistir etapa 3'
            },
            {
                id: 'recover-femininity',
                step: 'Etapa 4',
                title: 'Recuperar feminilidade',
                url: 'https://youtu.be/M2vInyiDPg8?si=_LHJcC33fl8jqR27',
                embedUrl: 'https://www.youtube-nocookie.com/embed/M2vInyiDPg8?rel=0',
                focus: 'Reconstrucao com presenca, verdade, leveza, respeito proprio e conexao mais limpa.',
                whenToWatch: 'Feche por aqui para transformar insight em reconstrucao emocional e relacional mais madura.',
                theme: 'Reconstrucao e integracao',
                cta: 'Assistir etapa 4'
            }
        ];
    }

    getRecommendedBonusVideoId() {
        const relationshipPatternId = this.state.result.relationshipImpact?.primaryPattern?.id;
        const identityPatternId = this.state.result.identityProfile?.primaryPattern?.id;
        const activePattern = relationshipPatternId || identityPatternId;

        if (activePattern === 'passivity') {
            return 'masculine-strength';
        }

        if (activePattern === 'hardness' || activePattern === 'compulsive_control') {
            return 'loss-of-femininity';
        }

        if (activePattern === 'emotional_escape' || activePattern === 'victimization') {
            return 'woman-out-of-essence';
        }

        return 'recover-femininity';
    }

    renderBonusTrailSection() {
        const videos = this.getBonusTrailVideos();
        const viewedVideos = this.state.result.bonusTrail?.viewedVideos || [];
        const viewedCount = viewedVideos.length;
        const recommendedId = this.getRecommendedBonusVideoId();

        const introMap = {
            'masculine-strength': 'Seu resultado pede mais estrutura, direcao e presenca. Esta trilha bonus comeca reforcando postura madura, responsabilidade pessoal e clareza de posicionamento.',
            'loss-of-femininity': 'Seu resultado sugere observar melhor defesa, rigidez e perda de leveza. Esta trilha aprofunda esse eixo com mais contexto, sem pesar a experiencia.',
            'woman-out-of-essence': 'Seu diagnostico aponta para desconexao interna e oscilacao emocional. Esta trilha reforca consciencia, identidade e presenca relacional com mais profundidade.',
            'recover-femininity': 'Seu momento ja pede reconstrucao mais pratica. Esta trilha entra como reforco para consolidar leveza, verdade, presenca e conexao saudavel.'
        };

        const cardsHtml = videos.map(video => {
            const isRecommended = video.id === recommendedId;
            const wasViewed = viewedVideos.includes(video.id);

            return `
                <article class="bonus-video-card ${isRecommended ? 'bonus-video-card-featured' : ''}">
                    <div class="bonus-video-topline">
                        <div class="bonus-video-meta">
                            <span class="bonus-video-step">${video.step}</span>
                            <span class="bonus-video-theme">${video.theme}</span>
                        </div>
                        ${isRecommended ? '<span class="bonus-video-badge">Recomendado para o seu momento</span>' : ''}
                    </div>
                    <h3>${video.title}</h3>
                    <p class="bonus-video-focus"><strong>Reforca:</strong> ${video.focus}</p>
                    <p class="bonus-video-context"><strong>Quando faz mais sentido:</strong> ${video.whenToWatch}</p>
                    ${isRecommended ? '<p class="bonus-video-highlight">Este conteudo conversa mais diretamente com o padrão que hoje apareceu com mais força no seu resultado.</p>' : ''}
                    <div class="bonus-player-frame">
                        <iframe
                            src="${video.embedUrl}"
                            title="${video.title}"
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerpolicy="strict-origin-when-cross-origin"
                            allowfullscreen
                        ></iframe>
                    </div>
                    <div class="bonus-video-actions">
                        <a href="${video.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary bonus-video-link" data-video-id="${video.id}">
                            ${wasViewed ? 'Abrir novamente no YouTube' : 'Abrir no YouTube'}
                        </a>
                    </div>
                </article>
            `;
        }).join('');

        return `
            <div class="bonus-trail-section" id="bonus-trail-section">
                <div class="bonus-trail-header">
                    <div>
                        <span class="bonus-trail-eyebrow">Camada bonus de reforco</span>
                        <h2>Trilha de aprofundamento em video</h2>
                        <p>${introMap[recommendedId]}</p>
                    </div>
                    <div class="bonus-trail-progress">
                        <span class="bonus-progress-value">${viewedCount}/${videos.length}</span>
                        <span class="bonus-progress-label">conteudos vistos</span>
                    </div>
                </div>
                <div class="bonus-trail-note">
                    Assista dentro da propria ferramenta no ritmo que fizer mais sentido para voce. Se preferir, o YouTube continua disponivel como opcao secundaria em cada etapa.
                </div>
                <div class="bonus-video-grid">
                    ${cardsHtml}
                </div>
            </div>
        `;
    }

    renderBonusTrailTeaser() {
        const videos = this.getBonusTrailVideos();
        const recommendedId = this.getRecommendedBonusVideoId();
        const recommendedVideo = videos.find(video => video.id === recommendedId) || videos[0];

        return `
            <div class="bonus-teaser-card">
                <div class="bonus-teaser-copy">
                    <span class="bonus-trail-eyebrow">Bonus disponivel</span>
                    <h2>Voce tambem ganhou uma trilha em video</h2>
                    <p>Se quiser aprofundar os temas do seu resultado com audio e video, a trilha bonus ja esta liberada. A sugestao inicial para o seu momento e <strong>${recommendedVideo.title}</strong>.</p>
                </div>
                <div class="bonus-teaser-actions">
                    <a href="#bonus-trail-section" class="btn btn-primary">Assistir na ferramenta</a>
                    <a href="#bonus-trail-section" class="btn btn-secondary">Ver trilha completa</a>
                    <a href="#result-diagnostic" class="btn btn-secondary">Ler diagnostico primeiro</a>
                </div>
            </div>
        `;
    }

    markBonusVideoViewed(videoId) {
        if (!videoId) return;

        const viewedVideos = this.state.result.bonusTrail?.viewedVideos || [];
        if (viewedVideos.includes(videoId)) return;

        this.updateState('result.bonusTrail.viewedVideos', [...viewedVideos, videoId]);

        if (this.currentScreen === 'final-result') {
            this.render();
        }
    }

    getMissionFeedbackReadTime(feedbackHtml = '', missionId = 0) {
        const plainText = `${feedbackHtml}`.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        const wordCount = plainText ? plainText.split(' ').length : 0;
        const baseTime = 3500;
        const extraTime = Math.min(2500, wordCount * 45);
        const finalMissionBonus = missionId === this.getTotalMissions() ? 500 : 0;

        return Math.min(6500, baseTime + extraTime + finalMissionBonus);
    }

    prepareMissionContinueButton(missionId, xpGained, readTimeMs) {
        const originalBtn = document.getElementById('btn-complete-mission');
        if (!originalBtn) return;

        const continueBtn = originalBtn.cloneNode(true);
        const totalMissions = this.getTotalMissions();
        const isFinalMission = missionId === totalMissions;

        continueBtn.disabled = true;
        continueBtn.textContent = isFinalMission
            ? 'Lendo seu fechamento...'
            : `Lendo seu feedback... ${Math.ceil(readTimeMs / 1000)}s`;

        originalBtn.replaceWith(continueBtn);

        window.setTimeout(() => {
            continueBtn.disabled = false;
            continueBtn.textContent = isFinalMission
                ? 'Ver meu resultado'
                : `Continuar jornada • +${xpGained} XP`;

            continueBtn.addEventListener('click', () => {
                if (isFinalMission) {
                    this.updateState('result.generated', true);
                    this.updateState('result.generatedAt', new Date().toISOString());
                    this.navigateTo('final-result');
                } else {
                    this.navigateTo('journey-map');
                }
            }, { once: true });
        }, readTimeMs);
    }

    // Tela de resultado final
    renderFinalResult() {
        const diagnostic = this.generateDiagnosticReport();
        const safeUserName = this.escapeHtml(diagnostic.userName);
        
        return `
            <div class="screen final-result-screen">
                <div class="result-header">
                    <h1>🎯 Seu Diagnóstico de Reconstrução</h1>
                    <div class="accent-line"></div>
                    ${diagnostic.userName ? `<p class="result-user-name">Bem-vindo(a), ${safeUserName}</p>` : ''}
                </div>
                
                ${this.renderBonusTrailTeaser()}

                <div class="result-content" id="result-diagnostic">
                    ${diagnostic.html}
                </div>

                ${this.renderBonusTrailSection()}
                
                <div class="result-actions">
                    <button class="btn btn-primary" id="btn-download-pdf">📥 Salvar Relatório em PDF</button>
                    <button class="btn btn-secondary" id="btn-restart">🔄 Reiniciar Jornada</button>
                </div>
            </div>
        `;
    }

    // ===== EVENT LISTENERS =====

    // Anexar listeners de eventos
    attachEventListeners() {
        // Botão inicial
        const startBtn = document.getElementById('btn-start');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.startJourney());
        }

        // Botão voltar
        const relationshipStatusInputs = document.querySelectorAll('input[name="relationship-status"]');
        relationshipStatusInputs.forEach(input => {
            input.addEventListener('change', () => {
                relationshipStatusInputs.forEach(item => {
                    const option = item.closest('.relationship-status-option');
                    if (option) option.classList.toggle('selected', item.checked);
                });
            });
        });

        const backBtn = document.getElementById('btn-back');
        if (backBtn) {
            backBtn.addEventListener('click', () => this.navigateTo('journey-map'));
        }

        // Botão download PDF
        const downloadPdfBtn = document.getElementById('btn-download-pdf');
        if (downloadPdfBtn) {
            downloadPdfBtn.addEventListener('click', () => this.downloadPDF());
        }

        const scrollUpBtn = document.getElementById('btn-scroll-up');
        if (scrollUpBtn) {
            scrollUpBtn.addEventListener('click', () => {
                window.scrollBy({ top: -Math.round(window.innerHeight * 0.85), behavior: 'smooth' });
            });
        }

        const scrollTopBtn = document.getElementById('btn-scroll-top');
        if (scrollTopBtn) {
            scrollTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        const scrollDownBtn = document.getElementById('btn-scroll-down');
        if (scrollDownBtn) {
            scrollDownBtn.addEventListener('click', () => {
                window.scrollBy({ top: Math.round(window.innerHeight * 0.85), behavior: 'smooth' });
            });
        }

        const scrollBottomBtn = document.getElementById('btn-scroll-bottom');
        if (scrollBottomBtn) {
            scrollBottomBtn.addEventListener('click', () => {
                window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
            });
        }

        const bonusVideoLinks = document.querySelectorAll('.bonus-video-link');
        bonusVideoLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.markBonusVideoViewed(link.dataset.videoId);
            });
        });

        // Botão reiniciar
        const restartBtn = document.getElementById('btn-restart');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.resetJourney());
        }

        // Cards de missão no mapa
        const missionCards = document.querySelectorAll('.mission-card.clickable');
        missionCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const missionId = parseInt(card.dataset.missionId);
                this.startMission(missionId);
            });
        });

        // Botão de completar missão
        const completeMissionBtn = document.getElementById('btn-complete-mission');
        if (completeMissionBtn) {
            completeMissionBtn.addEventListener('click', () => this.handleCompleteMission());
        }

        // Listener para mudança em opções (feedback em tempo real) - apenas para missões não-assessment
        const missionId = this.state.progress.currentMission;
        const missionData = MissionContent[missionId];
        
        if (missionData && missionData.questionType !== 'assessment' && missionData.questionType !== 'assessment-needs' && missionData.questionType !== 'assessment-identity' && missionData.questionType !== 'relationship-awareness' && missionData.questionType !== 'relationship-impact' && missionData.questionType !== 'action-plan' && missionData.questionType !== 'masculine-energy' && missionData.questionType !== 'purpose-assessment' && missionData.questionType !== 'vocational-assessment') {
            const optionInputs = document.querySelectorAll('.option-input');
            optionInputs.forEach(input => {
                input.addEventListener('change', () => this.showFeedback());
            });
        }

        if (missionData?.questionType === 'masculine-energy') {
            const scaleInputs = document.querySelectorAll('.masculine-energy-input');
            scaleInputs.forEach(input => {
                input.addEventListener('change', () => this.updateMasculineEnergyProgress());
            });
            this.updateMasculineEnergyProgress();
        }

        if (missionData?.questionType === 'purpose-assessment') {
            const optionInputs = document.querySelectorAll('.option-input');
            optionInputs.forEach(input => {
                input.addEventListener('change', () => this.updatePurposeAssessmentProgress());
            });
            this.updatePurposeAssessmentProgress();
        }

        // Listeners especiais para missão de plano de ação
        if (missionData?.questionType === 'action-plan') {
            const actionCheckboxes = document.querySelectorAll('.action-checkbox');
            actionCheckboxes.forEach(checkbox => {
                checkbox.addEventListener('change', (e) => {
                    const actionCard = checkbox.closest('.action-card');
                    const frequencySelector = actionCard.querySelector('.action-frequency-selector');
                    const defaultFreq = actionCard.querySelector('input[value="daily"]');
                    
                    if (e.target.checked) {
                        frequencySelector.style.display = 'block';
                        if (defaultFreq) defaultFreq.checked = true;
                    } else {
                        frequencySelector.style.display = 'none';
                    }
                });
            });
        }
    }

    updatePurposeAssessmentProgress() {
        const missionId = this.state.progress.currentMission;
        const missionData = MissionContent[missionId];
        if (!missionData?.questions) return;

        const answeredCount = missionData.questions.filter(question => {
            const questionId = `mission_${missionId}_${question.id}`;
            return Boolean(document.querySelector(`input[name="${questionId}"]:checked`));
        }).length;

        const total = missionData.questions.length;
        const percent = total ? Math.round((answeredCount / total) * 100) : 0;
        const countEl = document.getElementById('purpose-progress-count');
        const fillEl = document.getElementById('purpose-progress-fill');

        if (countEl) {
            countEl.textContent = `${answeredCount}/${total} respondidas`;
        }

        if (fillEl) {
            fillEl.style.width = `${percent}%`;
        }
    }

    updateMasculineEnergyProgress() {
        const missionId = this.state.progress.currentMission;
        const missionData = MissionContent[missionId];
        if (!missionData?.questions) return;

        const answeredCount = missionData.questions.filter(question => {
            const questionId = `mission_${missionId}_${question.id}`;
            return Boolean(document.querySelector(`input[name="${questionId}"]:checked`));
        }).length;

        const total = missionData.questions.length;
        const percent = total ? Math.round((answeredCount / total) * 100) : 0;
        const countEl = document.getElementById('masculine-progress-count');
        const fillEl = document.getElementById('masculine-progress-fill');

        if (countEl) {
            countEl.textContent = `${answeredCount}/${total} respondidas`;
        }

        if (fillEl) {
            fillEl.style.width = `${percent}%`;
        }
    }

    // Obter resposta selecionada para uma missão
    getSelectedAnswer() {
        const missionId = this.state.progress.currentMission;
        const missionData = MissionContent[missionId];

        if (!missionData) return null;

        // Se é assessment (Missão 1)
        if (missionData.questionType === 'assessment') {
            const answers = {};
            missionData.questions.forEach(q => {
                const questionId = `mission_1_${q.id}`;
                const selected = document.querySelector(`input[name="${questionId}"]:checked`);
                if (selected) {
                    answers[q.id] = selected.value;
                }
            });
            return Object.keys(answers).length === missionData.questions.length ? answers : null;
        }

        // Se é assessment de necessidades (Missão 2)
        if (missionData.questionType === 'assessment-needs') {
            const answers = {};
            missionData.needs.forEach(need => {
                const needId = `mission_2_${need.id}`;
                const selected = document.querySelector(`input[name="${needId}"]:checked`);
                if (selected) {
                    answers[need.id] = parseInt(selected.value);
                }
            });
            return Object.keys(answers).length === missionData.needs.length ? answers : null;
        }

        // Se é assessment de identidade (Missão 3)
        if (missionData.questionType === 'assessment-identity') {
            const answers = {};
            missionData.patterns.forEach(pattern => {
                const patternId = `mission_3_${pattern.id}`;
                const checked = document.querySelector(`input[name="${patternId}"]:checked`);
                if (checked) {
                    answers[pattern.id] = true;
                }
            });
            return Object.keys(answers).length > 0 ? answers : null;
        }

        if (missionData.questionType === 'relationship-awareness') {
            const answers = {};
            missionData.sections.forEach(section => {
                section.items.forEach(item => {
                    const itemId = `mission_${missionId}_${item.id}`;
                    const checked = document.querySelector(`input[name="${itemId}"]:checked`);
                    if (checked) {
                        answers[item.id] = true;
                    }
                });
            });
            return Object.keys(answers).length > 0 ? answers : null;
        }

        if (missionData.questionType === 'relationship-impact') {
            const answers = {};
            missionData.areas.forEach(area => {
                area.items.forEach(item => {
                    const itemId = `mission_${missionId}_${item.id}`;
                    const checked = document.querySelector(`input[name="${itemId}"]:checked`);
                    if (checked) {
                        answers[item.id] = true;
                    }
                });
            });
            return Object.keys(answers).length > 0 ? answers : null;
        }

        if (missionData.questionType === 'purpose-assessment' || missionData.questionType === 'vocational-assessment') {
            const answers = {};
            missionData.questions.forEach(question => {
                const questionId = `mission_${missionId}_${question.id}`;
                const selected = document.querySelector(`input[name="${questionId}"]:checked`);
                if (selected) {
                    answers[question.id] = selected.value;
                }
            });
            return Object.keys(answers).length === missionData.questions.length ? answers : null;
        }

        if (missionData.questionType === 'masculine-energy') {
            const answers = {};
            missionData.questions.forEach(question => {
                const questionId = `mission_${missionId}_${question.id}`;
                const selected = document.querySelector(`input[name="${questionId}"]:checked`);
                if (selected) {
                    answers[question.id] = parseInt(selected.value, 10);
                }
            });
            return Object.keys(answers).length === missionData.questions.length ? answers : null;
        }

        // Se é action-plan
        if (missionData.questionType === 'action-plan') {
            const answers = {};
            missionData.actions.forEach(action => {
                const actionId = `mission_${missionId}_${action.id}`;
                const checked = document.querySelector(`input[name="${actionId}"]:checked`);
                if (checked) {
                    const frequencyInput = document.querySelector(`input[name="freq-${action.id}"]:checked`);
                    answers[action.id] = {
                        selected: true,
                        frequency: frequencyInput ? frequencyInput.value : 'daily'
                    };
                }
            });
            return Object.keys(answers).length > 0 ? answers : null;
        }

        const answerId = `mission_${missionId}_answer`;

        if (missionData.question.type === 'radio') {
            const selected = document.querySelector(`input[name="${answerId}"]:checked`);
            return selected ? selected.value : null;
        } 
        else if (missionData.question.type === 'checkbox') {
            const selected = document.querySelectorAll(`input[name="${answerId}"]:checked`);
            return selected.length > 0 ? Array.from(selected).map(s => s.value) : null;
        }
        else if (missionData.question.type === 'text') {
            const input = document.getElementById(answerId);
            return input ? input.value.trim() : null;
        }

        return null;
    }

    // Calcular score do assessment da Missão 1
    calculateMission1Score(answers) {
        if (!answers || typeof answers !== 'object') return 0;
        const scoreMap = { much: 3, sometimes: 2, never: 1 };
        
        const missionData = MissionContent[1];
        return Object.keys(answers).reduce((total, key) => {
            const question = missionData.questions.find(q => q.id === key);
            return total + (question?.points[answers[key]] || 0);
        }, 0);
    }

    // Gerar feedback dinâmico baseado no score da Missão 1
    generateMission1Feedback(score) {
        const maxScore = 6 * 3; // 6 perguntas, máximo 3 pontos cada

        if (score >= 15) {
            return {
                level: 'alto',
                title: 'Consciência Profunda',
                message: 'Você está claramente consciente dos padrões que repetem em sua vida. Isso é excelente. A maioria das pessoas vive no piloto automático. Você já escolheu acordar. Agora vem a transformação.',
                actionable: 'Na próxima etapa, vamos identificar suas 6 necessidades humanas e entender o que realmente te move.'
            };
        } 
        else if (score >= 11) {
            return {
                level: 'moderado',
                title: 'Reconhecimento Importante',
                message: 'Você está começando a ver os padrões. Nem tudo é claro ainda, mas você está no caminho. Essa clareza parcial é o ponto de partida perfeito para a mudança real.',
                actionable: 'Vamos aprofundar essa consciência. A próxima etapa te ajudará a enxergar com mais nitidez.'
            };
        } 
        else {
            return {
                level: 'baixo',
                title: 'Negação ou Inconsciência',
                message: 'Você pode estar em negação, ou simplesmente não se identificou com as situações. Tudo bem. Às vezes, as pessoas só conseguem ver quando estão prontas. Continue com abertura - as respostas virão.',
                actionable: 'Que tal apenas observar? Sem pressão. A próxima missão pode revelar novos insights.'
            };
        }
    }

    getRelationshipStatusLabel(status = this.state.user.relationshipStatus) {
        const labels = {
            single: 'solteiro',
            married: 'casado ou em relação',
            divorced: 'divorciado ou separado'
        };
        return labels[status] || 'em momento relacional não informado';
    }

    getNeedResponseBank(status = this.state.user.relationshipStatus) {
        const base = {
            certainty: {
                reading: 'Certeza pede previsibilidade emocional, rotina mínima e acordos claros consigo mesmo.',
                action: 'Defina um ritual fixo de começo ou fim de dia e cumpra por 7 dias.'
            },
            variety: {
                reading: 'Variedade pede novidade saudável, não fuga. O ponto é oxigenar a vida sem sabotar estabilidade.',
                action: 'Escolha uma experiência simples e limpa nesta semana: lugar novo, atividade nova ou conversa diferente.'
            },
            significance: {
                reading: 'Significância pede sentir que sua presença importa sem virar necessidade de aplauso.',
                action: 'Faça uma entrega visível e útil sem buscar validação imediata.'
            },
            connection: {
                reading: 'Conexão pede presença real, escuta e coragem para sair da armadura.',
                action: 'Tenha uma conversa honesta de 15 minutos sem celular e sem tentar vencer o outro.'
            },
            growth: {
                reading: 'Crescimento pede aprendizado aplicado, não acúmulo de conteúdo.',
                action: 'Escolha uma habilidade e pratique por 20 minutos em três dias desta semana.'
            },
            contribution: {
                reading: 'Contribuição pede usar sua força para servir, orientar ou melhorar algo ao seu redor.',
                action: 'Ajude alguém de forma concreta, com limite claro e sem virar salvador.'
            }
        };

        const byStatus = {
            single: {
                certainty: {
                    reading: 'Como solteiro, certeza não precisa vir de alguém te escolher. Ela começa em rotina, autocontrole e clareza do tipo de relação que você aceita construir.',
                    action: 'Escreva três critérios de relação saudável e uma atitude sua que precisa combinar com esses critérios.'
                },
                variety: {
                    reading: 'Como solteiro, variedade pode virar dispersão se você busca estímulo para fugir de solidão ou ansiedade.',
                    action: 'Troque um estímulo vazio por uma experiência social ou física que fortaleça sua autoestima.'
                },
                significance: {
                    reading: 'Como solteiro, significância pode aparecer como desejo de provar valor, conquistar atenção ou parecer mais forte do que se sente.',
                    action: 'Faça uma ação de valor sem postar, contar ou esperar reação: construa valor em silêncio por um dia.'
                },
                connection: {
                    reading: 'Como solteiro, conexão pede abertura sem carência: se aproximar sem abandonar seus limites.',
                    action: 'Chame alguém para uma conversa real e pratique presença, não performance.'
                }
            },
            married: {
                certainty: {
                    reading: 'Numa relação, certeza cresce com acordos, rotina emocional e previsibilidade de presença, não com controle do outro.',
                    action: 'Combine um pequeno acordo de rotina ou comunicação e cumpra sua parte por 7 dias.'
                },
                variety: {
                    reading: 'Numa relação, variedade saudável protege leveza. Sem novidade, a convivência pode virar administração de problemas.',
                    action: 'Planeje uma experiência simples a dois sem tela e sem falar só de pendências.'
                },
                significance: {
                    reading: 'Numa relação, significância madura não é mandar mais ou ser obedecido. É ser respeitável pela postura que você sustenta.',
                    action: 'Assuma uma responsabilidade concreta em casa ou na relação sem esperar cobrança.'
                },
                connection: {
                    reading: 'Numa relação, conexão pede presença diária. Muitas vezes o amor não acaba; ele fica sem atenção de qualidade.',
                    action: 'Faça uma pergunta honesta ao parceiro e escute a resposta inteira antes de explicar seu lado.'
                },
                contribution: {
                    reading: 'Numa relação, contribuição aparece em serviço, proteção emocional e liderança calma do ambiente.',
                    action: 'Escolha uma atitude que reduza peso do outro sem se colocar como vítima.'
                }
            },
            divorced: {
                certainty: {
                    reading: 'Depois de uma separação, certeza precisa ser reconstruída por dentro: rotina, finanças, casa, corpo e direção emocional.',
                    action: 'Organize um ponto de base que esteja trazendo instabilidade: agenda, ambiente, finanças ou sono.'
                },
                variety: {
                    reading: 'Depois de uma separação, variedade pode ser recomeço ou fuga. O filtro é simples: isso me reconstrói ou só me anestesia?',
                    action: 'Escolha uma novidade que fortaleça sua vida, não apenas preencha vazio.'
                },
                significance: {
                    reading: 'Depois de uma separação, significância pode virar tentativa de provar que está bem. Reconstrução real é mais forte que aparência.',
                    action: 'Faça uma ação de reconstrução que ninguém precisa ver: treino, organização, estudo ou decisão prática.'
                },
                connection: {
                    reading: 'Depois de uma separação, conexão pede cuidado: abrir espaço para vínculo sem repetir pressa, defesa ou comparação.',
                    action: 'Converse com alguém confiável sobre o que aprendeu, sem atacar o passado e sem se diminuir.'
                },
                growth: {
                    reading: 'Depois de uma separação, crescimento é transformar dor em maturidade, não em cinismo.',
                    action: 'Escreva três padrões que você não quer repetir e uma atitude nova para cada um.'
                }
            }
        };

        return {
            ...base,
            ...(byStatus[status] || {})
        };
    }

    // Analisar necessidades da Missão 2
    calculateMission2Needs(answers) {
        if (!answers || typeof answers !== 'object') return null;

        const needsAnalysis = {};
        const missionData = MissionContent[2];
        const relationshipStatus = this.state.user.relationshipStatus || 'single';
        const responseBank = this.getNeedResponseBank(relationshipStatus);

        // Criar map de scores
        missionData.needs.forEach(need => {
            needsAnalysis[need.id] = {
                score: answers[need.id] || 0,
                title: need.title,
                personalizedReading: responseBank[need.id]?.reading || '',
                personalizedAction: responseBank[need.id]?.action || ''
            };
        });

        // Ordenar por score (maior = mais deficiente)
        const sorted = Object.entries(needsAnalysis)
            .sort(([_, a], [__, b]) => b.score - a.score)
            .slice(0, 3); // Pega top 3

        const topThree = sorted.map(([id, data]) => ({
            id,
            title: data.title,
            score: data.score,
            personalizedReading: data.personalizedReading,
            personalizedAction: data.personalizedAction
        }));

        return {
            allNeeds: needsAnalysis,
            topThree: topThree,
            averageScore: Object.values(needsAnalysis).reduce((sum, n) => sum + n.score, 0) / 6,
            relationshipStatus,
            relationshipStatusLabel: this.getRelationshipStatusLabel(relationshipStatus),
            personalizedActions: topThree.map(need => need.personalizedAction).filter(Boolean)
        };
    }

    // Gerar feedback dinâmico da Missão 2
    generateMission2Feedback(needsAnalysis) {
        const topNeeds = needsAnalysis.topThree.map(n => `${n.title} (${n.score}/5)`).join(' • ');
        const average = needsAnalysis.averageScore.toFixed(1);
        const statusLabel = needsAnalysis.relationshipStatusLabel || this.getRelationshipStatusLabel();
        const primaryNeed = needsAnalysis.topThree[0] || {};
        const personalizedReading = primaryNeed.personalizedReading || 'Seu contexto relacional ajuda a entender como essa necessidade aparece na prática.';
        const personalizedAction = primaryNeed.personalizedAction || 'Escolha uma ação pequena e coerente para praticar nos próximos 7 dias.';

        if (average >= 3.5) {
            return {
                level: 'alto',
                title: 'Necessidades pedindo atenção urgente',
                message: `Considerando seu momento ${statusLabel}, suas maiores necessidades agora são: ${topNeeds}. ${personalizedReading}`,
                insight: `Ação fiel ao seu perfil: ${personalizedAction}`
            };
        } 
        else if (average >= 2.5) {
            return {
                level: 'moderado',
                title: 'Necessidades Importantes Desatendidas',
                message: `No seu momento ${statusLabel}, há sinais importantes em: ${topNeeds}. ${personalizedReading}`,
                insight: `Próximo passo prático: ${personalizedAction}`
            };
        } 
        else {
            return {
                level: 'baixo',
                title: 'Necessidades Relativamente Balanceadas',
                message: `Você está mais equilibrado que o comum para o momento ${statusLabel}. Mesmo assim, vale otimizar: ${topNeeds}. ${personalizedReading}`,
                insight: `Ajuste fino: ${personalizedAction}`
            };
        }
    }

    generateBeliefImpactSummary(beliefImpact) {
        const summaryMap = {
            relationships: {
                title: 'A crença está afetando seu amor',
                body: 'Você tende a ler valor próprio pela resposta do outro. Isso pode gerar carência, tolerância ao mínimo, medo de desagradar e dificuldade em sustentar verdade.',
                practicalShift: 'Seu eixo de reconstrução aqui é: respeito próprio, limite calmo e presença sem mendigar validação.',
                practicalActions: [
                    'Antes de mandar mensagem por ansiedade, espere 10 minutos e volte para sua respiração.',
                    'Escreva: "eu não preciso provar valor para ser escolhido; eu preciso agir com respeito por mim".',
                    'Faça uma escolha pequena sem pedir aprovação e observe que você continua inteiro.'
                ]
            },
            work: {
                title: 'A crença está afetando sua postura profissional',
                body: 'Seu valor pode estar ficando refém de performance, comparação e aprovação. Isso enfraquece autoridade, clareza e iniciativa.',
                practicalShift: 'Seu eixo de reconstrução aqui é: posicionamento, constância e coragem para ocupar espaço.',
                practicalActions: [
                    'Escolha uma entrega pequena e finalize antes de buscar opinião.',
                    'Anote uma evidência concreta de competência por dia durante 7 dias.',
                    'Troque "preciso provar que sou bom" por "vou construir valor com entrega".'
                ]
            },
            selfworth: {
                title: 'A crença está afetando sua base interna',
                body: 'A cobrança interna ficou maior do que o respeito por si. Quando isso acontece, toda área da vida perde estabilidade.',
                practicalShift: 'Seu eixo de reconstrução aqui é: dignidade interna, autoverdade e constância em pequenas promessas.',
                practicalActions: [
                    'Cole ou escreva em um lugar visível: "Eu sou suficiente para começar".',
                    'Elogie uma atitude sua por dia, sem ironia e sem diminuir o avanço.',
                    'Cumpra uma promessa pequena para si mesmo antes de tentar mudar tudo.'
                ]
            },
            all: {
                title: 'A crença está espalhada pela sua vida',
                body: 'Amor, trabalho, autoestima e escolhas estão sendo filtrados por uma lente de insuficiência. Isso pede reconstrução mais intencional.',
                practicalShift: 'Seu eixo de reconstrução aqui é: trocar prova por presença, culpa por responsabilidade e medo por direção.',
                practicalActions: [
                    'Observe três vezes no dia quando você tenta provar valor e nomeie o padrão.',
                    'Repita com intenção: "eu não preciso provar valor; eu preciso construir valor".',
                    'Escolha uma ação diária de disciplina para virar evidência de identidade.'
                ]
            }
        };

        return summaryMap[beliefImpact?.area] || {
            title: 'Sua crença central pede atenção',
            body: 'Existe uma área importante da sua vida sendo impactada pela sensação de insuficiência.',
            practicalShift: 'Comece observando onde você diminui sua presença para tentar ser aceito.',
            practicalActions: [
                'Escreva uma frase de suficiência e leia antes de agir por ansiedade.',
                'Cumpra uma promessa pequena para gerar evidência interna.'
            ]
        };
    }

    generateRelationshipAwarenessSummary(relationshipAwareness) {
        if (!relationshipAwareness?.primaryArea) {
            return {
                title: 'Seu impacto relacional inicial ainda está em observação',
                body: 'Mesmo sem um foco dominante, seu resultado sugere que vale observar onde você perde presença, endurece, busca validação ou leva peso demais para a relação.',
                insight: 'Quando você ganha presença, amor e trabalho costumam respirar melhor juntos.',
                priorities: ['Observe em quais interações você deixa de ser você para manter conexão.']
            };
        }

        const primaryPattern = relationshipAwareness.primaryPattern?.id
            ? this.getPatternLabel(relationshipAwareness.primaryPattern.id)
            : 'desequilíbrio relacional';

        return {
            title: `Seu mundo interno já está pesando mais em ${relationshipAwareness.primaryArea.title}`,
            body: `O primeiro retrato mostrou que ${primaryPattern} já está interferindo no seu jeito de amar, se posicionar e sustentar conexão com verdade. Isso não é motivo para culpa. É direção para reconstrução.`,
            insight: relationshipAwareness.healthyPolarityInsight,
            priorities: relationshipAwareness.recommendations || ['Volte para sua presença antes de reagir.']
        };
    }

    generateRelationshipImpactSummary(relationshipImpact) {
        if (!relationshipImpact?.primaryArea) {
            return {
                title: 'Seu impacto relacional ainda não foi mapeado',
                body: 'Mesmo sem um ponto dominante claro, vale observar onde você endurece, se apaga ou busca validação.',
                chemistryInsight: 'Química saudável cresce com presença, verdade e leveza, não com controle do outro.',
                healthyPolarityInsight: 'Equilíbrio entre energia masculina e feminina saudável aparece quando firmeza e sensibilidade caminham juntas.',
                recommendations: ['Observe suas reações nos próximos 7 dias.']
            };
        }

        return {
            title: `Seu ponto mais sensível hoje é ${relationshipImpact.primaryArea.title}`,
            body: `Essa área está sentindo mais o peso dos seus desequilíbrios internos. O padrão dominante agora é ${relationshipImpact.primaryPattern?.id ? this.getPatternLabel(relationshipImpact.primaryPattern.id) : 'relacional'}. Quando isso acontece, química, respeito, leveza, cumplicidade e presença tendem a oscilar.`,
            chemistryInsight: relationshipImpact.chemistryInsight,
            healthyPolarityInsight: relationshipImpact.healthyPolarityInsight,
            recommendations: relationshipImpact.recommendations || []
        };
    }

    getPatternLabel(patternId) {
        const labels = {
            presence_loss: 'perda de presença',
            neediness: 'carência e medo de rejeição',
            self_value: 'valor próprio fragilizado',
            hardness: 'dureza excessiva',
            passivity: 'passividade excessiva',
            communication: 'comunicação desequilibrada',
            direction: 'falta de direção',
            control: 'controle excessivo',
            contamination: 'desequilíbrio interno contaminando várias áreas'
        };

        return labels[patternId] || 'padrão relacional';
    }

    getRelationshipPatternToolkit(patternId) {
        const toolkit = {
            presence_loss: {
                weakensChemistry: [
                    'Se adaptar demais e sair da propria verdade para manter conexao.',
                    'Trocar presenca por performance afetiva.',
                    'Apagar seu valor para reduzir o risco de rejeicao.'
                ],
                strengthensConnection: [
                    'Sustentar sua verdade com calma.',
                    'Entrar em conversas importantes com mais presenca do que medo.',
                    'Manter valor proprio sem endurecer.'
                ],
                practicalRecommendation: 'Antes de tentar segurar a conexao, volte para sua propria presenca.'
            },
            neediness: {
                weakensChemistry: [
                    'Ansiedade relacional vira pressao invisivel.',
                    'Carencia excessiva enfraquece leveza e espontaneidade.',
                    'Busca de validacao ocupa o lugar da presenca real.'
                ],
                strengthensConnection: [
                    'Curiosidade real no lugar de cobranca silenciosa.',
                    'Ritmo emocional mais calmo antes de reagir.',
                    'Conexao com centro interno antes de pedir prova do outro.'
                ],
                practicalRecommendation: 'Troque urgencia por presenca; relacao saudavel respira melhor quando voce nao tenta resolver tudo no medo.'
            },
            self_value: {
                weakensChemistry: [
                    'Tentar ser escolhido em vez de escolher com criterio.',
                    'Negociar sua verdade para nao perder vinculo.',
                    'Confundir aceitacao com valor proprio.'
                ],
                strengthensConnection: [
                    'Respeito proprio antes de romantizar qualquer sinal.',
                    'Clareza sobre o que voce aceita e o que nao aceita.',
                    'Postura que escolhe com dignidade e nao mendiga resposta.'
                ],
                practicalRecommendation: 'Volte a escolher com criterio. Valor proprio fortalece admiracao e deixa a conexao mais limpa.'
            },
            hardness: {
                weakensChemistry: [
                    'Frieza, defesa e rigidez drenam leveza.',
                    'Armadura alta reduz afeto e cumplicidade.',
                    'Excesso de protecao corta espontaneidade.'
                ],
                strengthensConnection: [
                    'Firmeza sem perder suavidade.',
                    'Afeto e vulnerabilidade com coluna.',
                    'Leveza responsavel no dia a dia.'
                ],
                practicalRecommendation: 'Baixe a armadura sem perder postura. Cumplicidade cresce quando firmeza e calor andam juntos.'
            },
            passivity: {
                weakensChemistry: [
                    'Indecisao enfraquece admiracao.',
                    'Falta de direcao tira contorno da relacao.',
                    'Esperar demais reduz seguranca e presenca.'
                ],
                strengthensConnection: [
                    'Iniciativa calma e constante.',
                    'Direcao clara sem agressividade.',
                    'Pequenas decisoes que mostram maturidade.'
                ],
                practicalRecommendation: 'Assuma pequenas liderancas no que depende de voce. Admiracao costuma crescer quando existe direcao tranquila.'
            },
            communication: {
                weakensChemistry: [
                    'Silencio defensivo ou cobranca em excesso criam distancia.',
                    'Falar sem presenca vira ruido.',
                    'Acumular demais esfria a conexao.'
                ],
                strengthensConnection: [
                    'Fala honesta antes do acumulo.',
                    'Escuta real com menos defesa.',
                    'Clareza emocional sem ataque nem sumico.'
                ],
                practicalRecommendation: 'Converse mais cedo e com mais presenca. Boa comunicacao diminui desgaste antes que ele endureca.'
            },
            direction: {
                weakensChemistry: [
                    'Falta de direcao enfraquece autoridade e admiracao.',
                    'Energia espalhada reduz presenca no amor e no trabalho.',
                    'Inseguranca constante contamina posicionamento.'
                ],
                strengthensConnection: [
                    'Objetivos simples e claros.',
                    'Constancia que gera confianca.',
                    'Postura mais alinhada entre o que voce sente, fala e faz.'
                ],
                practicalRecommendation: 'Defina um proximo passo concreto e sustente por alguns dias. Direcao devolve ar para a relacao e para sua imagem.'
            },
            control: {
                weakensChemistry: [
                    'Controle excessivo mata espontaneidade.',
                    'Rigidez alta drena parceria.',
                    'Tentar segurar tudo enfraquece leveza e confianca.'
                ],
                strengthensConnection: [
                    'Responsabilidade sem peso exagerado.',
                    'Mais abertura para parceria e troca.',
                    'Flexibilidade sem perder verdade.'
                ],
                practicalRecommendation: 'Troque controle por responsabilidade madura. A relacao fica mais viva quando voce nao tenta governar tudo.'
            },
            contamination: {
                weakensChemistry: [
                    'Desequilibrio interno aparece no amor e no trabalho ao mesmo tempo.',
                    'Cansaco emocional reduz presenca e paciencia.',
                    'Falta de centro contamina postura, fala e energia.'
                ],
                strengthensConnection: [
                    'Base emocional mais organizada.',
                    'Rotina, descanso e verdade alinhados.',
                    'Presenca mais limpa nas relacoes e nas decisoes profissionais.'
                ],
                practicalRecommendation: 'Organize sua base interna primeiro. Quando voce volta para o centro, amor e trabalho respiram melhor.'
            }
        };

        return toolkit[patternId] || {
            weakensChemistry: [
                'Falta de presenca consistente.',
                'Reatividade maior do que verdade.',
                'Conexao tentando compensar vazio interno.'
            ],
            strengthensConnection: [
                'Mais presenca no corpo e na fala.',
                'Responsabilidade emocional sem controle do outro.',
                'Leveza com limite e respeito.'
            ],
            practicalRecommendation: 'Comece com um ajuste simples e consistente que devolva presenca para suas relacoes.'
        };
    }

    getActiveRelationshipSignals(relationshipImpact) {
        const signalLabels = {
            neediness: 'carencia e medo de rejeicao',
            hardness: 'dureza e defesa alta',
            passivity: 'passividade e falta de direcao',
            presence_loss: 'fuga emocional e perda de presenca',
            communication: 'comunicacao reativa ou ausente',
            control: 'controle excessivo',
            contamination: 'desequilibrio vazando para varias areas'
        };

        const scores = relationshipImpact?.patternScores || {};
        const rankedSignals = Object.keys(signalLabels)
            .filter(patternId => (scores[patternId] || 0) > 0)
            .sort((a, b) => (scores[b] || 0) - (scores[a] || 0))
            .slice(0, 4)
            .map(patternId => signalLabels[patternId]);

        if (rankedSignals.length > 0) {
            return rankedSignals;
        }

        const primaryPatternId = relationshipImpact?.primaryPattern?.id;
        return primaryPatternId && signalLabels[primaryPatternId]
            ? [signalLabels[primaryPatternId]]
            : ['presenca oscilando em momentos importantes'];
    }

    generateEmotionalProfessionalBridge(relationshipImpact, beliefImpact, vocationalDirection) {
        const primaryAreaId = relationshipImpact?.primaryArea?.id;
        const beliefArea = beliefImpact?.label ? beliefImpact.label.toLowerCase() : 'sua vida emocional';

        if (primaryAreaId === 'work') {
            return `Hoje seu estado interno nao esta afetando so sentimento; ele tambem esta aparecendo na sua autoridade, nas suas decisoes e na forma como voce ocupa espaco no trabalho. O mesmo eixo que pede reconstrucao em ${beliefArea} tambem pede mais centro na vida profissional.`;
        }

        if (primaryAreaId === 'dating' || primaryAreaId === 'partnership') {
            const vocationalHint = vocationalDirection?.area === 'lead'
                ? 'Quando sua presenca amadurece no vinculo, sua lideranca tambem tende a ficar mais limpa.'
                : 'Quando sua presenca amadurece no vinculo, sua imagem profissional costuma ganhar mais consistencia tambem.';
            return `Seu emocional nao fica preso ao amor. Quando voce perde centro no relacionamento, isso costuma aparecer em foco, energia, comunicacao e posicionamento profissional. ${vocationalHint}`;
        }

        return 'Sua vida emocional e sua vida profissional conversam entre si. Presenca, verdade e direcao fortalecem os dois lados; carencia, rigidez ou passividade costumam desgastar ambos.';
    }

    generateRelationshipConsultingSummary(relationshipImpact, beliefImpact = {}, vocationalDirection = {}) {
        const primaryPatternId = relationshipImpact?.primaryPattern?.id;
        const toolkit = this.getRelationshipPatternToolkit(primaryPatternId);
        const activeSignals = this.getActiveRelationshipSignals(relationshipImpact);

        if (!relationshipImpact?.primaryArea) {
            return {
                title: 'Seu impacto relacional ainda nao foi mapeado',
                body: 'Mesmo sem um ponto dominante claro, vale observar onde voce endurece, se apaga ou busca validacao.',
                personalizedReading: 'Seu resultado mostra que o melhor proximo passo e observar com mais honestidade o que tira sua presenca e o que devolve verdade nas relacoes.',
                chemistryInsight: 'Quimica saudavel cresce com presenca, verdade e leveza, nao com controle do outro.',
                healthyPolarityInsight: 'Equilibrio saudavel aparece quando firmeza e sensibilidade caminham juntas.',
                recommendations: ['Observe suas reacoes nos proximos 7 dias.'],
                weakensChemistry: toolkit.weakensChemistry,
                strengthensConnection: toolkit.strengthensConnection,
                activeSignals,
                emotionalProfessionalBridge: this.generateEmotionalProfessionalBridge(relationshipImpact, beliefImpact, vocationalDirection),
                practicalRecommendation: toolkit.practicalRecommendation
            };
        }

        const topAreas = (relationshipImpact.topAreas || [])
            .map(area => area.title)
            .slice(0, 2)
            .join(' e ');

        const severityMap = {
            alto: 'Seu retrato relacional mostra desgaste real e pede correcao de rota com consistencia.',
            moderado: 'Seu retrato relacional mostra sinais claros de desgaste, mas ainda existe base para ajuste maduro.',
            baixo: 'Seu retrato relacional mostra boa base, com alguns pontos que pedem lapidacao para nao virarem padrao.'
        };

        return {
            title: `Seu ponto mais sensivel hoje e ${relationshipImpact.primaryArea.title}`,
            body: `Essa area esta sentindo mais o peso dos seus desequilibrios internos. O padrao dominante agora e ${relationshipImpact.primaryPattern?.id ? this.getPatternLabel(relationshipImpact.primaryPattern.id) : 'relacional'}. Quando isso acontece, quimica, respeito, leveza, cumplicidade e presenca tendem a oscilar.`,
            personalizedReading: `${severityMap[relationshipImpact.severity] || severityMap.moderado} Hoje isso aparece principalmente em ${topAreas || relationshipImpact.primaryArea.title}.`,
            chemistryInsight: relationshipImpact.chemistryInsight,
            healthyPolarityInsight: relationshipImpact.healthyPolarityInsight,
            recommendations: relationshipImpact.recommendations || [],
            weakensChemistry: toolkit.weakensChemistry,
            strengthensConnection: toolkit.strengthensConnection,
            activeSignals,
            emotionalProfessionalBridge: this.generateEmotionalProfessionalBridge(relationshipImpact, beliefImpact, vocationalDirection),
            practicalRecommendation: relationshipImpact.recommendations?.[0] || toolkit.practicalRecommendation
        };
    }

    generateRelationalReconstructionSummary(identity = {}, beliefImpact = {}, relationshipImpact = {}) {
        const identityPattern = identity?.primaryPattern?.title || 'um padrão de proteção ainda pouco nomeado';
        const beliefArea = (beliefImpact?.label || 'sua vida emocional').toLowerCase();
        const primaryArea = (relationshipImpact?.primaryArea?.title || 'suas relações mais importantes').toLowerCase();
        const repairAction = relationshipImpact?.recommendations?.[0] || 'voltar para sua presença antes de reagir';

        return {
            title: 'Seu eixo de reconstrução relacional',
            body: `Hoje, o que mais pede reconstrução em você é a combinação entre ${identityPattern.toLowerCase()} e a sensação de insuficiência que pesa em ${beliefArea}. Quando isso se ativa, ${primaryArea} sente primeiro.`,
            pillars: [
                'Presença antes de resposta: volte para si antes de tentar controlar a cena.',
                'Valor próprio antes de validação: pare de negociar dignidade para manter conexão.',
                'Verdade com calma: maturidade relacional não é se calar nem explodir.',
                `Ajuste prioritário: ${repairAction}`
            ]
        };
    }

    generateVocationalBridgeSummary(vocationalDirection = {}, relationshipImpact = {}, beliefImpact = {}) {
        const directionLabel = (vocationalDirection?.label || 'clareza em construção').toLowerCase();
        const relationshipArea = (relationshipImpact?.primaryArea?.title || 'suas relações').toLowerCase();
        const beliefArea = (beliefImpact?.label || 'sua base interna').toLowerCase();

        return {
            title: 'Integração entre relações e direção de vida',
            body: `Seu momento profissional pede ${directionLabel}, mas esse movimento fica mais limpo quando você para de carregar para o trabalho o mesmo desequilíbrio que hoje pesa em ${relationshipArea} e em ${beliefArea}.`,
            nextMoves: [
                'Escolha um eixo para sustentar por 30 dias, e não dez frentes ao mesmo tempo.',
                'Observe como sua postura no amor e no trabalho melhora quando sua presença amadurece.',
                'Use rotina, verdade e consistência como prova prática de reconstrução.'
            ]
        };
    }

    getMasculineSevenDayPlan(profileTitle = 'Direção Restaurada') {
        return [
            'Dia 1: organize seu ambiente e elimine uma distração clara.',
            'Dia 2: defina um objetivo simples para os próximos 7 dias.',
            'Dia 3: pratique 20 minutos de movimento físico possível para sua realidade.',
            'Dia 4: reduza um excesso que está drenando sua energia.',
            'Dia 5: cumpra uma promessa pequena feita a si mesmo.',
            'Dia 6: tenha uma conversa ou tome uma decisão que vem sendo adiada.',
            'Dia 7: revise seu progresso e escolha a próxima meta.'
        ];
    }

    calculateMasculineEnergyProfile(answers) {
        if (!answers || typeof answers !== 'object') return null;

        const missionData = MissionContent[9];
        const patternScores = {
            drift: 0,
            dispersed: 0,
            immediate: 0,
            tired: 0,
            rebuilding: 0,
            direction: 0
        };

        let issueTotal = 0;
        let directionTotal = 0;
        const answerDetails = [];

        missionData.questions.forEach(question => {
            const rawValue = Number(answers[question.id] || 0);
            if (!rawValue) return;

            const issueScore = question.reverse ? 5 - rawValue : rawValue;
            const directionScore = question.reverse ? rawValue : 5 - rawValue;

            issueTotal += issueScore;
            directionTotal += directionScore;
            patternScores[question.signal] = (patternScores[question.signal] || 0) + issueScore;

            if (issueScore >= 3) {
                patternScores.rebuilding += 1;
            }

            answerDetails.push({
                id: question.id,
                text: question.text,
                value: rawValue,
                issueScore,
                signal: question.signal
            });
        });

        const averageIssue = issueTotal / missionData.questions.length;
        const strongestPattern = Object.entries(patternScores)
            .filter(([id]) => id !== 'direction')
            .sort(([, a], [, b]) => b - a)[0]?.[0] || 'rebuilding';

        const hasDirection = directionTotal >= 28 && averageIssue <= 2.3;
        const isRebuilding = !hasDirection && averageIssue <= 2.9 && directionTotal >= 22;
        const profileId = hasDirection ? 'direction' : (isRebuilding ? 'rebuilding' : strongestPattern);

        const profileMap = {
            drift: {
                id: 'drift',
                title: 'Homem à Deriva',
                dominantPattern: 'vida no automático e falta de direção prática',
                description: 'Você não parece sem capacidade. O sinal principal é estar sendo conduzido pela rotina, pelas demandas e pelos impulsos do dia.',
                consequence: 'A consequência mais visível é perder energia tentando apagar incêndio, sem construir uma direção própria.',
                risk: 'Se continuar igual, a sensação de desperdício pode aumentar e afetar autoconfiança, relacionamento e presença profissional.',
                hiddenStrength: 'Sua força escondida é que basta um objetivo simples e uma rotina mínima para sua energia começar a voltar para o eixo.',
                immediateStep: 'Defina hoje um objetivo de 7 dias e escreva qual distração precisa sair do caminho.',
                impact: 'A falta de direção pode aparecer como irritabilidade, ausência emocional, dificuldade de liderar a própria rotina e baixa constância no trabalho.',
                directionPhrase: 'Eu deixo de viver à deriva quando escolho uma direção e ajo antes da vontade perfeita.'
            },
            dispersed: {
                id: 'dispersed',
                title: 'Homem Disperso',
                dominantPattern: 'excesso de estímulo e foco fragmentado',
                description: 'Sua energia parece estar espalhada em muitas telas, tarefas, conversas e urgências que nem sempre constroem futuro.',
                consequence: 'A consequência principal é começar muita coisa, concluir pouco e terminar o dia cansado sem sensação de avanço.',
                risk: 'Se continuar igual, seu foco pode ficar cada vez mais fraco e sua autoconfiança passa a depender de momentos raros de produtividade.',
                hiddenStrength: 'Sua força escondida é a capacidade de recuperar foco quando reduz estímulos e protege blocos curtos de atenção.',
                immediateStep: 'Escolha um bloco de 30 minutos sem notificação para fazer uma tarefa que importa.',
                impact: 'A dispersão pode afetar presença no relacionamento, produtividade, clareza de propósito e percepção de respeito por si mesmo.',
                directionPhrase: 'Minha energia volta quando eu paro de me espalhar e protejo o que realmente importa.'
            },
            immediate: {
                id: 'immediate',
                title: 'Homem em Modo Prazer Imediato',
                dominantPattern: 'busca de alívio rápido quando aparece tensão',
                description: 'Seu padrão dominante pode ser procurar alívio imediato quando surge ansiedade, frustração ou cansaço.',
                consequence: 'A consequência principal é trocar construção por descarga de tensão, e depois sentir queda de energia ou arrependimento.',
                risk: 'Se continuar igual, impulsos pequenos podem comandar decisões grandes e enfraquecer sua identidade.',
                hiddenStrength: 'Sua força escondida é que domínio próprio cresce com pausas pequenas, ambiente ajustado e decisões antecipadas.',
                immediateStep: 'Escolha um excesso para reduzir por 7 dias e substitua por movimento físico, oração, leitura ou tarefa objetiva.',
                impact: 'O prazer imediato pode drenar foco, presença, autocontrole e confiança para conduzir família, relacionamento e trabalho.',
                directionPhrase: 'Eu não sou obrigado a obedecer todo impulso; minha energia pode servir a um futuro maior.'
            },
            tired: {
                id: 'tired',
                title: 'Homem Cansado e Sobrecarregado',
                dominantPattern: 'energia baixa, rotina pesada e corpo pouco cuidado',
                description: 'Seu resultado indica que sua rotina pode estar cobrando mais energia do que você consegue repor com qualidade.',
                consequence: 'A consequência principal é viver no limite: menos paciência, menos foco e menos presença com quem importa.',
                risk: 'Se continuar igual, você pode confundir cansaço acumulado com falta de valor ou falta de capacidade.',
                hiddenStrength: 'Sua força escondida está em voltar ao básico: sono, movimento, ambiente, comida mais limpa e menos excesso.',
                immediateStep: 'Escolha um ajuste de saúde simples para os próximos 7 dias: sono, caminhada, água, comida ou redução de álcool.',
                impact: 'A sobrecarga pode afetar humor, relacionamento, produtividade, desejo de construir e clareza de propósito.',
                directionPhrase: 'Cuidar do meu corpo não é vaidade; é base para conduzir minha vida com presença.'
            },
            rebuilding: {
                id: 'rebuilding',
                title: 'Homem em Reconstrução',
                dominantPattern: 'consciência surgindo e base sendo reorganizada',
                description: 'Você já percebe padrões que precisam mudar e parece estar em um ponto de retomada, não de condenação.',
                consequence: 'A consequência principal é viver uma fase sensível: se agir pequeno, avança; se esperar perfeição, volta ao ciclo antigo.',
                risk: 'Se continuar sem plano simples, a consciência pode virar culpa e não transformação.',
                hiddenStrength: 'Sua força escondida é a honestidade. Quando um homem para de mentir para si, ele começa a recuperar comando.',
                immediateStep: 'Escolha uma promessa pequena para cumprir por 7 dias e acompanhe em uma nota simples.',
                impact: 'A reconstrução pode fortalecer autoconfiança, relacionamento e propósito quando vira comportamento repetido.',
                directionPhrase: 'Eu não preciso provar valor. Eu preciso construir valor com pequenas decisões repetidas.'
            },
            direction: {
                id: 'direction',
                title: 'Homem com Direção Emergente',
                dominantPattern: 'clareza inicial, energia mais organizada e prontidão para avançar',
                description: 'Seu resultado mostra sinais de direção surgindo. Ainda existe espaço para ajuste, mas você já tem base para conduzir melhor sua energia.',
                consequence: 'A consequência positiva é ter mais chance de transformar intenção em rotina, presença e progresso mensurável.',
                risk: 'O risco é relaxar no básico e achar que clareza substitui repetição.',
                hiddenStrength: 'Sua força escondida é a capacidade de liderar a si mesmo antes de tentar liderar qualquer outra área.',
                immediateStep: 'Defina uma meta de 90 dias e escolha uma ação de 7 dias que prove compromisso com essa direção.',
                impact: 'Quando sua direção amadurece, foco, relacionamento, trabalho e propósito tendem a ganhar mais coerência.',
                directionPhrase: 'Minha disciplina de hoje fortalece minha identidade de amanhã.'
            }
        };

        const profile = profileMap[profileId] || profileMap.rebuilding;
        const sevenDayPlan = this.getMasculineSevenDayPlan(profile.title);
        const recommendedHabits = [
            'Sono mais regular e horário mínimo para desacelerar à noite.',
            '20 minutos de caminhada, treino de força ou movimento possível.',
            'Reduzir um excesso que rouba energia e clareza.',
            'Organizar ambiente físico e digital para diminuir distrações.',
            'Escolher uma prática de corpo, mente ou espiritualidade para manter por 7 dias.'
        ];

        return {
            profileId: profile.id,
            profileTitle: profile.title,
            dominantPattern: profile.dominantPattern,
            description: profile.description,
            consequence: profile.consequence,
            risk: profile.risk,
            hiddenStrength: profile.hiddenStrength,
            immediateStep: profile.immediateStep,
            impact: profile.impact,
            recommendedHabits,
            sevenDayPlan,
            directionPhrase: profile.directionPhrase,
            repetitionInsight: MissionContent[9].repetitionInsight,
            internalReprogramming: MissionContent[9].internalReprogramming,
            scores: patternScores,
            averageIssue: Number(averageIssue.toFixed(2)),
            directionScore: directionTotal,
            answers: answerDetails,
            analyzedAt: new Date().toISOString()
        };
    }

    generateMasculineEnergyFeedback(masculineEnergy) {
        if (!masculineEnergy?.profileTitle) {
            return {
                title: 'Energia em observação',
                message: 'Seu resultado ainda pede mais honestidade prática sobre rotina, foco e autocontrole.',
                actionable: 'Comece pelo básico: reduza uma distração, movimente o corpo e cumpra uma promessa pequena por 7 dias.'
            };
        }

        return {
            title: masculineEnergy.profileTitle,
            message: `${masculineEnergy.description} ${masculineEnergy.consequence}`,
            actionable: masculineEnergy.immediateStep
        };
    }

    generateMasculineEnergySummary(masculineEnergy = {}) {
        if (masculineEnergy?.profileTitle) {
            return {
                title: masculineEnergy.profileTitle,
                dominantPattern: masculineEnergy.dominantPattern,
                body: `${masculineEnergy.description} ${masculineEnergy.impact}`,
                consequence: masculineEnergy.consequence,
                risk: masculineEnergy.risk,
                hiddenStrength: masculineEnergy.hiddenStrength,
                habits: masculineEnergy.recommendedHabits || [],
                sevenDayPlan: masculineEnergy.sevenDayPlan || this.getMasculineSevenDayPlan(masculineEnergy.profileTitle),
                directionPhrase: masculineEnergy.directionPhrase,
                immediateStep: masculineEnergy.immediateStep
            };
        }

        return {
            title: 'Energia masculina em observação',
            dominantPattern: 'padrão ainda não identificado',
            body: 'Esta etapa ajuda a perceber como rotina, foco, autocontrole e cuidado diário influenciam sua presença, sua autoconfiança e seus relacionamentos.',
            consequence: 'Sem observação prática, a energia tende a seguir para distrações e urgências.',
            risk: 'Continuar sem direção clara pode manter o ciclo de cansaço, dispersão e baixa constância.',
            hiddenStrength: 'A força começa quando você decide conduzir o básico por alguns dias.',
            habits: [
                'Sono mais regular',
                'Movimento físico possível',
                'Redução de excessos',
                'Organização do ambiente',
                'Menos estímulos vazios'
            ],
            sevenDayPlan: this.getMasculineSevenDayPlan(),
            directionPhrase: 'Você não recupera sua força apenas pensando. Você recupera quando começa a se conduzir.',
            immediateStep: 'Organize seu ambiente e elimine uma distração clara.'
        };
    }

    getPurposeJourneySignals() {
        const risks = [];
        const labels = [];
        const mission1Answers = this.state.answers?.mission_1?.answer || {};
        const identityPatterns = this.state.result.identityProfile?.allPatterns || [];
        const relationshipPattern = this.state.result.relationshipImpact?.primaryPattern?.id || '';
        const beliefArea = this.state.result.beliefImpact?.area || '';
        const masculineProfileId = this.state.result.masculineEnergy?.profileId || '';

        const addSignal = (risk, label) => {
            risks.push(risk);
            labels.push(label);
        };

        if (['much', 'sometimes'].includes(mission1Answers.q1) || ['much', 'sometimes'].includes(mission1Answers.q4)) {
            addSignal('confidence', 'baixa autoconfiança aparecendo nas respostas anteriores');
        }

        if (['much', 'sometimes'].includes(mission1Answers.q2)) {
            addSignal('validation', 'busca de validação antes de se posicionar');
        }

        if (identityPatterns.some(pattern => pattern.id === 'compulsive_control') || relationshipPattern === 'control') {
            addSignal('control', 'tendência a excesso de controle quando sente insegurança');
        }

        if (identityPatterns.some(pattern => ['passivity', 'victimization'].includes(pattern.id))) {
            addSignal('action', 'dificuldade de transformar consciência em ação consistente');
        }

        if (beliefArea === 'work' || beliefArea === 'all' || relationshipPattern === 'direction') {
            addSignal('clarity', 'necessidade de clareza para fortalecer direção e posicionamento');
        }

        if (masculineProfileId === 'drift') {
            addSignal('clarity', 'energia pedindo direção mais clara antes de expandir');
        }

        if (masculineProfileId === 'dispersed') {
            addSignal('action', 'dispersão de energia pedindo foco e bloco curto de execução');
        }

        if (masculineProfileId === 'immediate') {
            addSignal('control', 'impulsos pedindo mais autocontrole e decisão antecipada');
        }

        if (masculineProfileId === 'tired') {
            addSignal('confidence', 'cansaço e sobrecarga pedindo reconstrução do básico');
        }

        return {
            risks,
            labels: [...new Set(labels)]
        };
    }

    buildPurposeDirectionPhrase(primary, support, riskId, journeySignals) {
        if (!primary) {
            return 'Meu próximo passo não precisa ser perfeito; precisa ser verdadeiro, simples e sustentado.';
        }

        if (riskId === 'validation') {
            return `Meu perfil ${primary.title} cresce quando eu ajo com verdade antes de pedir permissão para existir.`;
        }

        if (riskId === 'control') {
            return `Meu perfil ${primary.title} fica mais maduro quando eu escolho direção sem tentar controlar todos os detalhes.`;
        }

        if (riskId === 'action') {
            return `Meu perfil ${primary.title} se fortalece quando eu transformo clareza em uma ação pequena nos próximos 7 dias.`;
        }

        if (riskId === 'clarity') {
            return `Meu perfil ${primary.title} encontra clareza testando uma hipótese simples, não esperando certeza total.`;
        }

        if (riskId === 'confidence') {
            return `Meu perfil ${primary.title} precisa de pequenas evidências de confiança, não de comparação com a fase dos outros.`;
        }

        if (support?.title) {
            return `Meu caminho começa pelo perfil ${primary.title}, com apoio do ${support.title}, em ações simples e consistentes.`;
        }

        if (journeySignals?.labels?.length) {
            return `Meu caminho fica mais claro quando eu respeito meu momento atual e escolho uma ação pequena com presença.`;
        }

        return primary.directionPhrase;
    }

    calculateMission9VocationalDirection(answers) {
        if (!answers || typeof answers !== 'object') return null;

        const missionData = MissionContent[10];
        const profileScores = {
            communicator: 0,
            caregiver: 0,
            executor: 0,
            creator: 0,
            leader: 0,
            analyst: 0,
            rebuilder: 0
        };

        const riskScores = {
            validation: 0,
            control: 0,
            clarity: 0,
            action: 0,
            confidence: 0,
            boundaries: 0,
            visibility: 0
        };

        let currentMoment = 'explore';
        let selectedSkill = '';
        let selectedAction = '';
        const chosenLabels = {};
        const selectedOptions = [];

        missionData.questions.forEach(question => {
            const selectedId = answers[question.id];
            const selectedOption = question.options.find(option => option.id === selectedId);
            if (!selectedOption) return;

            chosenLabels[question.id] = selectedOption.label;
            selectedOptions.push(selectedOption);

            (selectedOption.profiles || []).forEach(profileId => {
                profileScores[profileId] = (profileScores[profileId] || 0) + 1;
            });

            if (selectedOption.risk) {
                riskScores[selectedOption.risk] = (riskScores[selectedOption.risk] || 0) + 1;
            }

            if (selectedOption.moment) {
                currentMoment = selectedOption.moment;
            }

            if (selectedOption.skill) {
                selectedSkill = selectedOption.skill;
            }

            if (selectedOption.action) {
                selectedAction = selectedOption.action;
            }
        });

        const journeySignals = this.getPurposeJourneySignals();
        journeySignals.risks.forEach(riskId => {
            riskScores[riskId] = (riskScores[riskId] || 0) + 1;
        });

        const rankedProfiles = Object.entries(profileScores)
            .sort(([, a], [, b]) => b - a)
            .map(([id, score]) => ({ id, score }));

        const primaryProfile = rankedProfiles[0];
        const supportProfile = rankedProfiles.find(profile => profile.id !== primaryProfile?.id && profile.score > 0) || rankedProfiles[1];

        const profileMap = {
            communicator: {
                id: 'communicator',
                legacyArea: 'express',
                title: 'Comunicador e Influenciador',
                summary: 'Você tende a ganhar energia quando compartilha ideias, orienta pessoas, traduz experiências em mensagens e cria pontes por meio da palavra.',
                mainStrength: 'transformar ideias e experiências em mensagens que movimentam pessoas',
                environment: 'ambientes com troca, conversa, ensino, vendas, conteúdo, apresentação ou influência saudável',
                skillToDevelop: 'clareza de mensagem, consistência e coragem de aparecer',
                defaultRisk: 'validation',
                talents: ['comunicação', 'ensino', 'influência', 'conexão', 'clareza verbal'],
                paths: ['conteúdo', 'ensino', 'vendas consultivas', 'comunicação', 'marketing', 'palestras ou conversas guiadas'],
                nextSteps: [
                    'Produza uma pequena mensagem, vídeo, texto ou conversa guiada nos próximos 7 dias.',
                    'Escolha uma ideia útil e compartilhe com uma pessoa ou pequeno grupo.',
                    'Organize sua mensagem em começo, ponto central e convite para ação.'
                ],
                directionPhrase: 'Minha voz fica mais forte quando eu paro de esperar aprovação e começo a servir com clareza.'
            },
            caregiver: {
                id: 'caregiver',
                legacyArea: 'develop',
                title: 'Cuidador e Conector',
                summary: 'Você tende a gerar valor quando escuta, apoia, orienta e cria segurança emocional para que pessoas avancem com mais confiança.',
                mainStrength: 'perceber necessidades humanas e criar vínculos de confiança',
                environment: 'ambientes colaborativos, humanos, educativos, terapêuticos, comunitários ou de atendimento',
                skillToDevelop: 'limites saudáveis, método de apoio e cuidado sem autoabandono',
                defaultRisk: 'boundaries',
                talents: ['escuta', 'acolhimento', 'orientação', 'empatia', 'conexão'],
                paths: ['atendimento', 'educação', 'mentoria', 'suporte humano', 'relacionamento com clientes', 'projetos de cuidado'],
                nextSteps: [
                    'Ofereça apoio a uma pessoa, mas defina antes qual limite você vai respeitar.',
                    'Transforme seu cuidado em uma orientação simples, com começo, meio e fim.',
                    'Observe onde ajudar vira excesso de responsabilidade sobre você.'
                ],
                directionPhrase: 'Eu posso ser apoio sem virar suporte ilimitado para tudo.'
            },
            executor: {
                id: 'executor',
                legacyArea: 'develop',
                title: 'Executor e Organizador',
                summary: 'Você tende a render melhor quando existe meta clara, processo, organização e um problema concreto para resolver com consistência.',
                mainStrength: 'transformar intenção em etapa, rotina e entrega',
                environment: 'ambientes com processos claros, metas, prazos, rotina, gestão de tarefas e execução prática',
                skillToDevelop: 'priorização, constância e conclusão do que foi iniciado',
                defaultRisk: 'action',
                talents: ['organização', 'execução', 'responsabilidade', 'processo', 'solução prática'],
                paths: ['operações', 'administração', 'produção', 'gestão de rotina', 'projetos', 'serviços estruturados'],
                nextSteps: [
                    'Escolha uma pendência, divida em três passos e conclua o primeiro bloco nesta semana.',
                    'Crie uma lista curta com uma prioridade por dia nos próximos 7 dias.',
                    'Finalize uma entrega pequena antes de abrir uma nova frente.'
                ],
                directionPhrase: 'Meu avanço começa quando eu simplifico, organizo e concluo o próximo passo.'
            },
            creator: {
                id: 'creator',
                legacyArea: 'express',
                title: 'Criador e Expressivo',
                summary: 'Você tende a ganhar energia quando imagina, cria, dá forma a ideias e transforma percepção em algo visível, sensível ou original.',
                mainStrength: 'dar forma a ideias, imagens, textos, experiências ou soluções diferentes',
                environment: 'ambientes com liberdade criativa, experimentação, estética, escrita, design, conteúdo ou inovação',
                skillToDevelop: 'tirar ideias do campo mental e transformar em amostras visíveis',
                defaultRisk: 'visibility',
                talents: ['criatividade', 'expressão', 'imaginação', 'estética', 'soluções originais'],
                paths: ['design', 'conteúdo autoral', 'arte', 'escrita', 'produtos criativos', 'experiências digitais'],
                nextSteps: [
                    'Crie uma amostra pequena e visível de uma ideia, sem esperar ficar perfeita.',
                    'Escolha um formato simples: texto, imagem, protótipo, roteiro, página ou publicação.',
                    'Mostre para uma pessoa segura e observe a resposta sem se confundir com crítica.'
                ],
                directionPhrase: 'Minha criatividade amadurece quando deixa de ser segredo e vira entrega.'
            },
            leader: {
                id: 'leader',
                legacyArea: 'lead',
                title: 'Líder e Direcionador',
                summary: 'Você tende a ganhar força quando assume responsabilidade, decide, conduz projetos e ajuda pessoas ou situações a saírem da indefinição.',
                mainStrength: 'criar direção, tomar decisão e sustentar responsabilidade',
                environment: 'ambientes com autonomia, liderança, decisão, negociação, projetos e responsabilidade clara',
                skillToDevelop: 'decisão com presença, comunicação direta e delegação madura',
                defaultRisk: 'control',
                talents: ['liderança', 'decisão', 'visão', 'direção', 'responsabilidade'],
                paths: ['liderança de equipe', 'coordenação', 'gestão', 'negócios próprios', 'condução de projetos'],
                nextSteps: [
                    'Escolha uma decisão pendente, defina o critério e comunique o próximo movimento.',
                    'Assuma uma frente concreta sem tentar controlar todas as variáveis.',
                    'Defina uma prioridade e uma pessoa ou recurso que pode apoiar a execução.'
                ],
                directionPhrase: 'Eu lidero melhor quando escolho direção com calma e assumo o próximo movimento.'
            },
            analyst: {
                id: 'analyst',
                legacyArea: 'develop',
                title: 'Analista e Estrategista',
                summary: 'Você tende a render melhor quando observa padrões, organiza informações, compara cenários e transforma confusão em estratégia.',
                mainStrength: 'enxergar padrões, riscos e caminhos que outras pessoas ainda não perceberam',
                environment: 'ambientes com estudo, estratégia, análise, planejamento, dados, diagnóstico ou solução de problemas complexos',
                skillToDevelop: 'decidir com informação suficiente sem esperar certeza total',
                defaultRisk: 'clarity',
                talents: ['análise', 'estratégia', 'planejamento', 'diagnóstico', 'visão sistêmica'],
                paths: ['estratégia', 'pesquisa', 'planejamento', 'consultoria', 'dados', 'gestão de conhecimento'],
                nextSteps: [
                    'Monte um plano de uma página com prioridade, prazo e um teste pequeno para executar.',
                    'Escolha uma hipótese e valide com uma ação simples nesta semana.',
                    'Defina qual informação é suficiente para começar sem travar no excesso de análise.'
                ],
                directionPhrase: 'Minha clareza vira força quando a análise encontra uma ação simples.'
            },
            rebuilder: {
                id: 'rebuilder',
                legacyArea: 'rebuild',
                title: 'Reconstrutor em Transição',
                summary: 'Seu momento sugere reconstruir base, recuperar energia, aprender com a fase atual e escolher uma rota mais coerente sem pressa excessiva.',
                mainStrength: 'reorganizar a vida depois de fases difíceis e voltar a crescer com mais consciência',
                environment: 'ambientes seguros para aprender, retomar ritmo, testar caminhos e reconstruir confiança passo a passo',
                skillToDevelop: 'autoconfiança prática, rotina de base e decisão sem comparação',
                defaultRisk: 'confidence',
                talents: ['resiliência', 'aprendizado', 'recomeço', 'adaptação', 'reconstrução'],
                paths: ['transição de carreira', 'reorganização de rotina', 'retomada de estudos', 'projetos de base', 'recomeço profissional'],
                nextSteps: [
                    'Escolha um ponto de base para reorganizar: sono, agenda, ambiente, finanças ou energia.',
                    'Crie uma vitória pequena e repetível para recuperar confiança nos próximos 7 dias.',
                    'Pare de medir seu recomeço pela velocidade dos outros.'
                ],
                directionPhrase: 'Meu recomeço não precisa provar nada; precisa apenas criar base para o próximo passo.'
            }
        };

        const currentMomentMap = {
            rebuild: 'Momento de reconstrução e recomeço',
            develop: 'Momento de desenvolvimento e constância',
            connect: 'Momento de conexão e utilidade',
            express: 'Momento de expressão e visibilidade',
            lead: 'Momento de direção e protagonismo',
            clarify: 'Momento de clareza estratégica',
            explore: 'Momento de exploração com mais observação'
        };

        const riskMap = {
            validation: 'buscar aprovação antes de agir',
            control: 'tentar controlar demais e atrasar movimentos simples',
            clarity: 'esperar clareza perfeita antes do primeiro teste',
            action: 'ficar no insight e adiar a prática',
            confidence: 'duvidar do próprio valor e comparar sua fase atual',
            boundaries: 'cuidar demais e deixar seus limites para depois',
            visibility: 'esconder ideias por medo de julgamento'
        };

        const primary = profileMap[primaryProfile?.id] || profileMap.rebuilder;
        const support = profileMap[supportProfile?.id] || null;
        const topRisk = Object.entries(riskScores)
            .sort(([, a], [, b]) => b - a)
            .find(([, score]) => score > 0)?.[0] || primary.defaultRisk;
        const riskText = riskMap[topRisk] || riskMap[primary.defaultRisk];
        const skillToDevelop = selectedSkill || primary.skillToDevelop;
        const nextStep = selectedAction || primary.nextSteps[0];
        const sevenDayPlan = [
            nextStep,
            `Reserve 30 minutos para organizar um teste simples ligado ao perfil ${primary.title}.`,
            'No fim dos 7 dias, anote o que deu energia, o que drenou e qual ajuste merece continuar.'
        ];
        const directionPhrase = this.buildPurposeDirectionPhrase(primary, support, topRisk, journeySignals);

        return {
            area: primary.legacyArea,
            label: primary.title,
            primaryProfile: primary,
            supportProfile: support,
            scores: profileScores,
            purposeProfile: primary.title,
            purposeSecondaryProfile: support?.title || 'Perfil de apoio ainda em observação',
            purposeActionPlan: sevenDayPlan,
            mainStrength: primary.mainStrength,
            currentRisk: riskText,
            riskId: topRisk,
            favorableEnvironment: primary.environment,
            skillToDevelop,
            currentMoment,
            currentMomentLabel: currentMomentMap[currentMoment] || currentMomentMap.explore,
            clarityLabel: topRisk === 'clarity' ? 'clareza em construção' : 'clareza prática inicial',
            recurringDesire: chosenLabels.lessFear || chosenLabels.currentPhrase || 'ganhar mais clareza sobre seu próximo passo',
            energyLabel: chosenLabels.energy || '',
            styleLabel: chosenLabels.environment || '',
            skillLabel: chosenLabels.skillToDevelop || '',
            talents: primary.talents,
            blockingRisks: [riskText, ...journeySignals.labels].filter(Boolean),
            suggestedPaths: primary.paths,
            nextStep,
            nextSteps: sevenDayPlan,
            directionPhrase,
            selectedOptions: selectedOptions.map(option => option.label),
            journeySignals: journeySignals.labels,
            analyzedAt: new Date().toISOString()
        };
    }

    generateMission9Feedback(vocationalDirection) {
        if (!vocationalDirection?.primaryProfile) {
            return {
                title: 'Seu direcionamento ainda está em observação',
                message: 'Seu resultado sugere que você ainda está organizando base e clareza antes de escolher um eixo de ação mais evidente.',
                actionable: 'Repare no que te dá energia real, no que você sustenta melhor e no tipo de entrega que combina com seu momento.'
            };
        }

        return {
            title: vocationalDirection.primaryProfile.title,
            message: `${vocationalDirection.primaryProfile.summary} Seu risco atual é ${vocationalDirection.currentRisk}.`,
            actionable: vocationalDirection.nextStep || vocationalDirection.nextSteps?.[0] || 'Escolha um próximo passo pequeno e consistente.'
        };
    }

    generateVocationalSummary(vocationalDirection) {
        if (vocationalDirection?.primaryProfile) {
            const supportText = vocationalDirection.supportProfile?.title
                ? `Seu perfil de apoio hoje é ${vocationalDirection.supportProfile.title.toLowerCase()}.`
                : 'Seu próximo passo ainda pede mais observação prática.';

            return {
                title: vocationalDirection.primaryProfile.title,
                body: `${vocationalDirection.primaryProfile.summary} ${supportText}`,
                dominantProfile: vocationalDirection.purposeProfile || vocationalDirection.primaryProfile.title,
                secondaryProfile: vocationalDirection.purposeSecondaryProfile || vocationalDirection.supportProfile?.title || 'Perfil de apoio ainda em observação',
                mainStrength: vocationalDirection.mainStrength || vocationalDirection.primaryProfile.mainStrength,
                currentRisk: vocationalDirection.currentRisk || 'adiar o próximo passo por falta de clareza total',
                favorableEnvironment: vocationalDirection.favorableEnvironment || vocationalDirection.primaryProfile.environment,
                skillToDevelop: vocationalDirection.skillToDevelop || vocationalDirection.primaryProfile.skillToDevelop,
                directionPhrase: vocationalDirection.directionPhrase || vocationalDirection.primaryProfile.directionPhrase,
                talents: vocationalDirection.talents || vocationalDirection.primaryProfile.talents || [],
                blockingRisks: vocationalDirection.blockingRisks || [],
                nextStep: vocationalDirection.nextStep || vocationalDirection.nextSteps?.[0] || 'Escolha um eixo inicial e sustente por alguns dias.',
                currentMoment: vocationalDirection.currentMomentLabel,
                clarity: vocationalDirection.clarityLabel,
                recurringDesire: vocationalDirection.recurringDesire,
                suggestedPaths: vocationalDirection.suggestedPaths || [],
                nextSteps: vocationalDirection.nextSteps || []
            };
        }

        const summaryMap = {
            rebuild: {
                title: 'Direção atual: reconstruir base e estabilidade',
                body: 'Seu momento profissional pede menos pressa e mais estrutura. Base forte melhora postura, clareza e confiança.',
                nextStep: 'Organize rotina, energia, prioridades e consistência antes de buscar expansão.',
                currentMoment: 'Momento de reconstrução e recomeço',
                clarity: 'clareza em construção',
                recurringDesire: 'ganhar mais estabilidade e direção',
                suggestedPaths: ['reorganização profissional', 'rotina e base', 'retomada gradual'],
                nextSteps: ['Organize rotina, energia, prioridades e consistência antes de buscar expansão.']
            },
            develop: {
                title: 'Direção atual: desenvolver competência e consistência',
                body: 'Seu próximo salto vem de lapidação. Quanto mais consistência você sustenta, mais autoridade natural aparece.',
                nextStep: 'Escolha uma competência central e fortaleça sua repetição com método.',
                currentMoment: 'Momento de desenvolvimento e constância',
                clarity: 'clareza em construção',
                recurringDesire: 'crescer com mais segurança',
                suggestedPaths: ['execução', 'operação', 'especialização'],
                nextSteps: ['Escolha uma competência central e fortaleça sua repetição com método.']
            },
            express: {
                title: 'Direção atual: comunicar, aparecer e gerar valor',
                body: 'Seu crescimento está ligado à coragem de aparecer com presença e clareza. Valor que não se expressa fica invisível.',
                nextStep: 'Se exponha mais em conversas, entregas, posicionamento e comunicação do seu valor.',
                currentMoment: 'Momento de expressão e visibilidade',
                clarity: 'clareza em construção',
                recurringDesire: 'aparecer mais com verdade',
                suggestedPaths: ['comunicação', 'conteúdo', 'posicionamento'],
                nextSteps: ['Se exponha mais em conversas, entregas, posicionamento e comunicação do seu valor.']
            },
            lead: {
                title: 'Direção atual: liderar e assumir protagonismo',
                body: 'Seu momento pede direção. Liderança madura nasce quando verdade, responsabilidade e iniciativa caminham juntas.',
                nextStep: 'Assuma uma frente concreta da sua vida ou do seu trabalho e sustente essa responsabilidade.',
                currentMoment: 'Momento de direção e protagonismo',
                clarity: 'clareza mais alta',
                recurringDesire: 'assumir mais frente e responsabilidade',
                suggestedPaths: ['liderança', 'coordenação', 'negócios'],
                nextSteps: ['Assuma uma frente concreta da sua vida ou do seu trabalho e sustente essa responsabilidade.']
            }
        };

        return summaryMap[vocationalDirection?.area] || {
            title: 'Direção atual: clareza em construção',
            body: 'Seu próximo passo precisa de mais observação prática e consistência.',
            dominantProfile: 'Perfil em observação',
            secondaryProfile: 'Perfil de apoio ainda em observação',
            mainStrength: 'abertura para se observar com mais honestidade',
            currentRisk: 'esperar clareza perfeita antes de testar uma ação simples',
            favorableEnvironment: 'ambientes seguros para testar, aprender e ajustar rota',
            skillToDevelop: 'clareza prática e ação pequena',
            directionPhrase: 'Meu próximo passo não precisa ser perfeito; precisa ser verdadeiro, simples e sustentado.',
            talents: ['observação', 'aprendizado', 'recomeço'],
            blockingRisks: ['clareza ainda em construção'],
            nextStep: 'Volte a este diagnóstico após alguns dias de ação consciente.',
            currentMoment: 'Momento de exploração com mais observação',
            clarity: 'clareza inicial',
            recurringDesire: 'entender melhor seu próximo movimento',
            suggestedPaths: ['exploração inicial', 'observação prática'],
            nextSteps: ['Volte a este diagnóstico após alguns dias de ação consciente.']
        };
    }

    // Gerar relatório diagnóstico completo
    generateDiagnosticReport() {
        const state = this.state;
        const userNameRaw = state.user.name || '';
        const userName = this.escapeHtml(userNameRaw);
        const completedCount = state.progress.completedMissions.length;

        const totalXP = state.progress.completedMissions.reduce((sum, missionId) => {
            return sum + (MISSION_XP[missionId] || 0);
        }, 0);

        const completionPercent = Math.round((completedCount / this.getTotalMissions()) * 100);
        
        // Extrair dados das missões
        const situation = this.extractMission1Data();
        const needs = state.result.mainNeeds || {};
        const identity = state.result.identityProfile || {};
        const beliefImpact = state.result.beliefImpact || {};
        const relationshipAwareness = state.result.relationshipAwareness || {};
        const relationshipImpact = state.result.relationshipImpact || {};
        const microplan = state.result.microPlan || {};
        const masculineEnergy = state.result.masculineEnergy || {};
        const vocationalDirection = state.result.purposeDirection || state.result.vocationalDirection || {};

        const interpretation = this.interpretDiagnosticData(situation, needs, identity, microplan, beliefImpact, relationshipAwareness, relationshipImpact, vocationalDirection, masculineEnergy);
        const actionPlan = this.generateActionPlan(needs, identity, microplan, relationshipImpact, beliefImpact, vocationalDirection, masculineEnergy);
        const beliefSummary = this.generateBeliefImpactSummary(beliefImpact);
        const relationshipAwarenessSummary = this.generateRelationshipAwarenessSummary(relationshipAwareness);
        const relationshipSummary = this.generateRelationshipConsultingSummary(relationshipImpact, beliefImpact, vocationalDirection);
        const relationalReconstruction = this.generateRelationalReconstructionSummary(identity, beliefImpact, relationshipImpact);
        const masculineSummary = this.generateMasculineEnergySummary(masculineEnergy);
        const vocationalBridge = this.generateVocationalBridgeSummary(vocationalDirection, relationshipImpact, beliefImpact);
        const vocationalSummary = this.generateVocationalSummary(vocationalDirection);
        
        // HTML do relatório
        const html = `
            <div class="diagnostic-section metrics-section">
                <div class="metrics-grid">
                    <div class="metric-card">
                        <div class="metric-value">${completionPercent}%</div>
                        <div class="metric-label">Jornada Completa</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${totalXP}</div>
                        <div class="metric-label">XP Conquistados</div>
                    </div>
                    <div class="metric-card">
                        <div class="metric-value">${state.badges.completed ? '✓' : ''}</div>
                        <div class="metric-label">Conquistas: ${Object.values(state.badges).filter(b => b).length}/${Object.keys(state.badges).length}</div>
                    </div>
                </div>
            </div>
            
            <div class="diagnostic-section interpretation-section">
                <h2>📊 Seu Perfil</h2>
                <div class="interpretation-text">
                    ${interpretation.profileSummary}
                </div>
                
                <div class="strengths-weaknesses">
                    <div class="strengths-box">
                        <h3>💪 Áreas de Força</h3>
                        <ul class="strengths-list">
                            ${interpretation.strengths.map(s => `<li>${s}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="weaknesses-box">
                        <h3>⚠️ Áreas de Atenção</h3>
                        <ul class="weaknesses-list">
                            ${interpretation.attentionAreas.map(a => `<li>${a}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>

            <div class="diagnostic-section needs-context-section">
                <h2>🧩 Necessidades e Momento Relacional</h2>
                <div class="pattern-insight">
                    <p><strong>Status informado:</strong> ${needs.relationshipStatusLabel || this.getRelationshipStatusLabel(state.user.relationshipStatus)}</p>
                    <p>Suas necessidades humanas ficam mais fiéis quando são lidas dentro do seu momento relacional. Solteiro, casado ou divorciado, a mesma necessidade pode pedir ações diferentes.</p>
                </div>
                <div class="relationship-diagnostic-grid">
                    ${(needs.topThree || []).slice(0, 3).map(need => `
                        <div class="diagnostic-mini-card diagnostic-mini-card-neutral">
                            <h3>${need.title}</h3>
                            <p><strong>Leitura:</strong> ${need.personalizedReading || 'Observe como esta necessidade aparece na sua rotina.'}</p>
                            <p><strong>Ação:</strong> ${need.personalizedAction || 'Escolha uma ação simples para atender essa necessidade com maturidade.'}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="diagnostic-section belief-section">
                <h2>🧠 Crença Central em Ação</h2>
                <div class="pattern-insight">
                    <p><strong>${beliefSummary.title}</strong></p>
                    <p>${beliefSummary.body}</p>
                    <p><strong>Ajuste-chave:</strong> ${beliefSummary.practicalShift}</p>
                </div>
                <div class="timeframe-plan">
                    <h3>Ações práticas para reprogramar suficiência</h3>
                    <div class="plan-content">
                        ${(beliefSummary.practicalActions || []).map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                    </div>
                </div>
            </div>

            <div class="diagnostic-section relationship-awareness-section">
                <h2>💞 Como Isso Entra nas Suas Relações</h2>
                <div class="pattern-insight">
                    <p><strong>${relationshipAwarenessSummary.title}</strong></p>
                    <p>${relationshipAwarenessSummary.body}</p>
                    <p><strong>Química, presença e polaridade saudável:</strong> ${relationshipAwarenessSummary.insight}</p>
                </div>
                <div class="timeframe-plan">
                    <h3>Primeiros ajustes de consciência</h3>
                    <div class="plan-content">
                        ${relationshipAwarenessSummary.priorities.map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                    </div>
                </div>
            </div>

            <div class="diagnostic-section relationship-section">
                <h2>❤️ Impacto nos Relacionamentos</h2>
                <div class="pattern-insight">
                    <p><strong>${relationshipSummary.title}</strong></p>
                    <p>${relationshipSummary.body}</p>
                    <p><strong>Química e presença:</strong> ${relationshipSummary.chemistryInsight}</p>
                    <p><strong>Equilíbrio saudável:</strong> ${relationshipSummary.healthyPolarityInsight}</p>
                </div>

                <div class="relationship-diagnostic-grid">
                    <div class="diagnostic-mini-card diagnostic-mini-card-alert">
                        <h3>O que enfraquece química e admiração</h3>
                        <div class="plan-content">
                            ${relationshipSummary.weakensChemistry.slice(0, 3).map(item => `<div class="plan-item">&bull; ${item}</div>`).join('')}
                        </div>
                    </div>
                    <div class="diagnostic-mini-card diagnostic-mini-card-growth">
                        <h3>O que fortalece cumplicidade e presença</h3>
                        <div class="plan-content">
                            ${relationshipSummary.strengthensConnection.slice(0, 3).map(item => `<div class="plan-item">&bull; ${item}</div>`).join('')}
                        </div>
                    </div>
                </div>

                <div class="diagnostic-mini-card diagnostic-mini-card-neutral">
                    <h3>Sinais ativos hoje</h3>
                    <div class="signal-chips">
                        ${relationshipSummary.activeSignals.map(signal => `<span class="signal-chip">${signal}</span>`).join('')}
                    </div>
                </div>

                <div class="pattern-insight bridge-insight">
                    <p><strong>Leitura consultiva:</strong> ${relationshipSummary.personalizedReading}</p>
                    <p><strong>Amor e trabalho:</strong> ${relationshipSummary.emotionalProfessionalBridge}</p>
                    <p><strong>Recomendacao pratica:</strong> ${relationshipSummary.practicalRecommendation}</p>
                </div>

                <div class="timeframe-plan">
                    <h3>Ajustes relacionais prioritários</h3>
                    <div class="plan-content">
                        ${relationshipSummary.recommendations.map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                    </div>
                </div>
            </div>

            <div class="diagnostic-section reconstruction-axis-section">
                <h2>🧭 Eixo de Reconstrução</h2>
                <div class="pattern-insight">
                    <p><strong>${relationalReconstruction.title}</strong></p>
                    <p>${relationalReconstruction.body}</p>
                </div>
                <div class="timeframe-plan">
                    <h3>Pilares para sustentar agora</h3>
                    <div class="plan-content">
                        ${relationalReconstruction.pillars.map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                    </div>
                </div>
            </div>

            <div class="diagnostic-section masculine-energy-section">
                <h2>🧭 Saúde Masculina, Energia e Autocontrole</h2>
                <div class="pattern-insight">
                    <p><strong>Perfil identificado: ${masculineSummary.title}</strong></p>
                    <p><strong>Padrão dominante:</strong> ${masculineSummary.dominantPattern}</p>
                    <p>${masculineSummary.body}</p>
                    <p><strong>Consequência principal:</strong> ${masculineSummary.consequence}</p>
                    <p><strong>Risco se continuar igual:</strong> ${masculineSummary.risk}</p>
                    <p><strong>Força escondida:</strong> ${masculineSummary.hiddenStrength}</p>
                    <p><strong>Frase de direção pessoal:</strong> ${masculineSummary.directionPhrase}</p>
                </div>
                <div class="relationship-diagnostic-grid">
                    <div class="diagnostic-mini-card diagnostic-mini-card-growth">
                        <h3>Hábitos recomendados</h3>
                        <div class="plan-content">
                            ${(masculineSummary.habits || []).slice(0, 5).map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                        </div>
                    </div>
                    <div class="diagnostic-mini-card diagnostic-mini-card-neutral">
                        <h3>Plano de 7 dias</h3>
                        <div class="plan-content">
                            ${(masculineSummary.sevenDayPlan || []).slice(0, 7).map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <div class="diagnostic-section vocational-section">
                <h2>🧭 Direcionamento de Propósito</h2>
                <div class="pattern-insight">
                    <p><strong>${vocationalSummary.title}</strong></p>
                    <p>${vocationalSummary.body}</p>
                    <p><strong>Perfil dominante:</strong> ${vocationalSummary.dominantProfile}</p>
                    <p><strong>Perfil secundário:</strong> ${vocationalSummary.secondaryProfile}</p>
                    <p><strong>Força principal:</strong> ${vocationalSummary.mainStrength}</p>
                    <p><strong>Risco atual:</strong> ${vocationalSummary.currentRisk}</p>
                    <p><strong>Ambiente favorável:</strong> ${vocationalSummary.favorableEnvironment}</p>
                    <p><strong>Habilidade a desenvolver:</strong> ${vocationalSummary.skillToDevelop}</p>
                    <p><strong>Momento atual:</strong> ${vocationalSummary.currentMoment}</p>
                    <p><strong>Próximo passo de 7 dias:</strong> ${vocationalSummary.nextStep}</p>
                    <p><strong>Frase de direção pessoal:</strong> ${vocationalSummary.directionPhrase}</p>
                </div>
                <div class="relationship-diagnostic-grid">
                    <div class="diagnostic-mini-card diagnostic-mini-card-growth">
                        <h3>Talentos percebidos</h3>
                        <div class="plan-content">
                            ${(vocationalSummary.talents || vocationalSummary.suggestedPaths || []).slice(0, 4).map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                        </div>
                    </div>
                    <div class="diagnostic-mini-card diagnostic-mini-card-neutral">
                        <h3>Plano simples de 7 dias</h3>
                        <div class="plan-content">
                            ${(vocationalSummary.nextSteps || []).slice(0, 3).map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                        </div>
                    </div>
                </div>
                <div class="timeframe-plan">
                    <h3>${vocationalBridge.title}</h3>
                    <div class="plan-content">
                        <div class="plan-item">• ${vocationalBridge.body}</div>
                        ${vocationalBridge.nextMoves.map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                    </div>
                </div>
            </div>
             
            <div class="diagnostic-section patterns-section">
                <h2>🔍 Padrões Identificados</h2>
                ${interpretation.patternsSummary}
            </div>
            
            <div class="diagnostic-section actionplan-section">
                <h2>🚀 Seu Plano de Ação</h2>
                
                <div class="timeframe-plan today-plan">
                    <h3>📅 Hoje</h3>
                    <div class="plan-content">
                        ${actionPlan.today.map(a => `<div class="plan-item">• ${a}</div>`).join('')}
                    </div>
                </div>
                
                <div class="timeframe-plan seven-days-plan">
                    <h3>📆 Próximos 7 Dias</h3>
                    <div class="plan-content">
                        ${actionPlan.sevenDays.map(a => `<div class="plan-item">• ${a}</div>`).join('')}
                    </div>
                </div>
                
                <div class="timeframe-plan twentyone-days-plan">
                    <h3>📊 Próximos 21 Dias</h3>
                    <div class="plan-content">
                        ${actionPlan.twentyOneDays.map(a => `<div class="plan-item">• ${a}</div>`).join('')}
                    </div>
                </div>
            </div>
            
            <div class="diagnostic-section closing-section">
                <div class="closing-message">
                    ${interpretation.closingMessage}
                </div>
            </div>
        `;
        
        return {
            userName: userName,
            html: html,
            completionPercent: completionPercent,
            totalXP: totalXP,
            summaries: {
                interpretation,
                beliefSummary,
                relationshipAwarenessSummary,
                relationshipSummary,
                relationalReconstruction,
                masculineSummary,
                vocationalBridge,
                vocationalSummary,
                actionPlan
            }
        };
    }

    generatePdfPremiumSummary(diagnostic) {
        const summaries = diagnostic?.summaries || {};
        const relationshipAwarenessSummary = summaries.relationshipAwarenessSummary || {};
        const beliefSummary = summaries.beliefSummary || {};
        const relationshipSummary = summaries.relationshipSummary || {};
        const relationalReconstruction = summaries.relationalReconstruction || {};
        const masculineSummary = summaries.masculineSummary || {};
        const vocationalBridge = summaries.vocationalBridge || {};
        const vocationalSummary = summaries.vocationalSummary || {};
        const actionPlan = summaries.actionPlan || {};
        const needs = this.state.result.mainNeeds || {};

        const uniqueItems = (items, limit = 5) => {
            const seen = new Set();
            return (items || [])
                .filter(Boolean)
                .map(item => `${item}`.trim())
                .filter(item => {
                    const key = item.toLowerCase();
                    if (!item || seen.has(key)) return false;
                    seen.add(key);
                    return true;
                })
                .slice(0, limit);
        };

        const relationshipHealthTitle = relationshipSummary.title || relationshipAwarenessSummary.title || 'Saúde relacional em observação';
        const relationshipHealthBody = relationshipSummary.personalizedReading || relationshipSummary.body || relationshipAwarenessSummary.body || 'Seu resultado sugere observar com mais honestidade o que está fortalecendo ou desgastando suas relações.';

        const affectingSignals = uniqueItems([
            ...(relationshipSummary.activeSignals || []),
            ...(relationshipSummary.weakensChemistry || [])
        ], 5);

        const strengtheningSignals = uniqueItems([
            ...(relationshipSummary.strengthensConnection || []),
            ...(relationalReconstruction.pillars || [])
        ], 5);

        const relationshipReading = uniqueItems([
            relationshipSummary.personalizedReading,
            relationshipSummary.chemistryInsight,
            relationshipSummary.healthyPolarityInsight
        ], 3);

        const relationalRebuildPlan = uniqueItems([
            ...(relationshipSummary.recommendations || []),
            ...(relationalReconstruction.pillars || [])
        ], 5);

        const nextRecommendedSteps = uniqueItems([
            relationshipSummary.practicalRecommendation,
            ...(beliefSummary.practicalActions || []),
            ...(actionPlan.today || []),
            ...(relationshipSummary.recommendations || []),
            masculineSummary.immediateStep,
            ...(vocationalSummary.nextSteps || []),
            ...(actionPlan.sevenDays || [])
        ], 6);

        const enoughnessActions = uniqueItems(beliefSummary.practicalActions || [], 4);
        const needsStatus = needs.relationshipStatus || this.state.user.relationshipStatus || 'single';
        const fallbackNeedBank = this.getNeedResponseBank(needsStatus);
        const needsTopNeeds = (needs.topThree || []).slice(0, 3).map(need => ({
            title: need.title,
            reading: need.personalizedReading || 'Observe como esta necessidade aparece na sua rotina.',
            action: need.personalizedAction || 'Escolha uma aÃ§Ã£o simples para atender essa necessidade com maturidade.'
        }));
        const fallbackNeedsContext = ['certainty', 'connection', 'growth'].map(needId => ({
            title: this.getNeedTitle(needId),
            reading: fallbackNeedBank[needId]?.reading || 'Observe como esta necessidade aparece no seu momento atual.',
            action: fallbackNeedBank[needId]?.action || 'Escolha uma aÃ§Ã£o pequena, concreta e sustentÃ¡vel para esta semana.'
        }));

        return {
            relationshipHealth: {
                title: relationshipHealthTitle,
                body: relationshipHealthBody
            },
            affectingSignals: affectingSignals.length > 0 ? affectingSignals : ['Observe onde sua presença cai, a defesa sobe ou a carência começa a conduzir suas relações.'],
            strengtheningSignals: strengtheningSignals.length > 0 ? strengtheningSignals : ['Volte para sua presença, sustente sua verdade e proteja seu valor próprio com calma.'],
            relationshipReading: relationshipReading.length > 0 ? relationshipReading : ['Seu resultado sugere uma reconstrução mais madura quando presença, verdade e responsabilidade voltam a conduzir suas relações.'],
            relationalRebuildPlan: relationalRebuildPlan.length > 0 ? relationalRebuildPlan : ['Escolha um ajuste relacional simples e sustente por alguns dias.'],
            emotionalProfessionalBridge: relationshipSummary.emotionalProfessionalBridge || vocationalBridge.body || 'Sua vida emocional e sua vida profissional se afetam mutuamente; quando sua presença amadurece, os dois lados tendem a ganhar mais clareza.',
            relationalNextMove: relationshipSummary.practicalRecommendation || 'Escolha uma conversa, uma postura ou um limite para praticar com mais presença nesta semana.',
            bridgeNextMoves: uniqueItems(vocationalBridge.nextMoves || [], 3),
            enoughness: {
                title: beliefSummary.title || 'Crença de suficiência',
                body: beliefSummary.body || 'A crença de não ser suficiente pede reconstrução por diálogo interno e ação concreta.',
                practicalShift: beliefSummary.practicalShift || 'Trocar prova por presença e construir valor com repetição.',
                actions: enoughnessActions.length > 0 ? enoughnessActions : [
                    'Quando o pensamento "nÃ£o sou suficiente" aparecer, responda com uma frase curta e uma aÃ§Ã£o concreta.',
                    'Cumpra uma promessa pequena hoje para fortalecer identidade por evidÃªncia, nÃ£o por discurso.',
                    'Pare de tentar provar valor em excesso e escolha construir valor com constÃ¢ncia.'
                ]
            },
            needsContext: {
                relationshipStatusLabel: needs.relationshipStatusLabel || this.getRelationshipStatusLabel(needsStatus),
                topNeeds: needsTopNeeds.length > 0 ? needsTopNeeds : fallbackNeedsContext
            },
            masculineEnergy: {
                title: masculineSummary.title || 'Energia masculina em observação',
                dominantPattern: masculineSummary.dominantPattern || 'padrão ainda não identificado',
                body: masculineSummary.body || 'Sua energia diária influencia foco, autocontrole, presença e relacionamento.',
                consequence: masculineSummary.consequence || 'Sem direção prática, a energia tende a seguir para distrações.',
                risk: masculineSummary.risk || 'Continuar sem rotina mínima pode manter dispersão e baixa constância.',
                hiddenStrength: masculineSummary.hiddenStrength || 'A força começa quando você decide conduzir o básico por alguns dias.',
                habits: uniqueItems(masculineSummary.habits || [
                    'Sono mais regular',
                    'Movimento físico possível',
                    'Redução de excessos',
                    'Organização do ambiente',
                    'Menos estímulos vazios'
                ], 5),
                sevenDayPlan: uniqueItems(masculineSummary.sevenDayPlan || this.getMasculineSevenDayPlan(), 7),
                directionPhrase: masculineSummary.directionPhrase || 'Você não recupera sua força apenas pensando. Você recupera quando começa a se conduzir.'
            },
            vocationalInitial: {
                title: vocationalSummary.title || 'Direcionamento de propósito',
                body: vocationalSummary.body || 'Seu resultado sugere um eixo de propósito e ação para explorar com mais consciência.',
                dominantProfile: vocationalSummary.dominantProfile || vocationalSummary.title || 'Perfil em observação',
                secondaryProfile: vocationalSummary.secondaryProfile || 'Perfil de apoio ainda em observação',
                mainStrength: vocationalSummary.mainStrength || 'abertura para se observar com honestidade',
                currentRisk: vocationalSummary.currentRisk || 'esperar clareza perfeita antes de testar uma ação simples',
                favorableEnvironment: vocationalSummary.favorableEnvironment || 'ambientes seguros para testar e ajustar rota',
                skillToDevelop: vocationalSummary.skillToDevelop || 'clareza prática e ação pequena',
                directionPhrase: vocationalSummary.directionPhrase || 'Meu próximo passo não precisa ser perfeito; precisa ser verdadeiro, simples e sustentado.',
                talents: uniqueItems(vocationalSummary.talents || vocationalSummary.suggestedPaths || [], 5),
                blockingRisks: uniqueItems(vocationalSummary.blockingRisks || [vocationalSummary.currentRisk], 4),
                currentMoment: vocationalSummary.currentMoment || 'Momento de exploração com mais observação',
                clarity: vocationalSummary.clarity || 'clareza em construção',
                suggestedPaths: uniqueItems(vocationalSummary.suggestedPaths || [], 4),
                nextStep: vocationalSummary.nextStep || 'Escolha um caminho para testar com consistência.',
                nextSteps: uniqueItems(vocationalSummary.nextSteps || [vocationalSummary.nextStep], 3)
            },
            nextRecommendedSteps: nextRecommendedSteps.length > 0 ? nextRecommendedSteps : ['Volte a este relatório após alguns dias de ação consciente e observe o que mudou.']
        };
    }

    // Extrair dados da Missão 1
    extractMission1Data() {
        const missionAnswers = this.state.answers.mission_1;
        const answers = missionAnswers?.answer;
        if (!answers) return null;
        
        const totalScore = Object.values(answers).reduce((sum, val) => {
            const scoreMap = { much: 3, sometimes: 2, never: 1 };
            return sum + (scoreMap[val] || 0);
        }, 0);
        
        return {
            score: totalScore,
            severity: totalScore >= 14 ? 'alto' : totalScore >= 9 ? 'moderado' : 'baixo'
        };
    }

    // Interpretar dados diagnósticos
    interpretDiagnosticData(situation, needs, identity, microplan, beliefImpact, relationshipAwareness, relationshipImpact, vocationalDirection = {}, masculineEnergy = {}) {
        let profileSummary = '';
        let strengths = [];
        let attentionAreas = [];
        let patternsSummary = '';
        let closingMessage = '';
        const relationshipSignals = this.getActiveRelationshipSignals(relationshipImpact);
        
        // Profissão do usuário
        if (situation && situation.severity) {
            if (situation.severity === 'alto') {
                profileSummary = `Você está numa fase de transição significativa. Seus relacionamentos estão pedindo uma mudança fundamental em como você se vê e interage com as pessoas. Essa é uma oportunidade de reconstrução.`;
                attentionAreas.push('Padrões repetitivos em relacionamentos');
                attentionAreas.push('Insegurança emocional');
                attentionAreas.push('Dificuldade em expressar necessidades');
            } else if (situation.severity === 'moderado') {
                profileSummary = `Você reconhece áreas que precisam de atenção em seus relacionamentos. Isso mostra autoconhecimento e disposição para mudança.`;
                attentionAreas.push('Equilíbrio entre dar e receber');
            } else {
                profileSummary = `Você tem uma base relacional relativamente saudável. O desafio agora é otimizar e aprofundar seus relacionamentos.`;
                strengths.push('Estabilidade emocional relativa');
            }
        }
        
        // Necessidades humanas
        if (needs && needs.topThree) {
            const topThreeTitles = needs.topThree.map(n => n.title).join(', ');
            attentionAreas.push(`Déficit em: ${topThreeTitles}`);
            strengths.push('Autoconhecimento sobre suas necessidades reais');
        }

        if (beliefImpact?.label) {
            attentionAreas.push(`A crença central pesa mais em: ${beliefImpact.label}`);
        }

        if (relationshipAwareness?.primaryArea?.title) {
            attentionAreas.push(`Primeiro impacto relacional em: ${relationshipAwareness.primaryArea.title}`);
            strengths.push('Capacidade de perceber cedo como o mundo interno entra na relação');
        }

        if (relationshipImpact?.primaryArea?.title) {
            profileSummary += ' Hoje ficou mais claro que seus padroes nao afetam so o que voce sente; eles tambem influenciam quimica, admiracao, cumplicidade e a forma como voce se posiciona.';
            attentionAreas.push(`Maior impacto relacional em: ${relationshipImpact.primaryArea.title}`);
            strengths.push('Capacidade de enxergar como seu mundo interno aparece nas relações');
        }

        if (relationshipImpact?.primaryPattern?.id) {
            attentionAreas.push(`Padrão relacional dominante: ${this.getPatternLabel(relationshipImpact.primaryPattern.id)}`);
        }
        
        // Padrões de identidade
        if (relationshipSignals.length > 0) {
            attentionAreas.push(`Sinais relacionais ativos: ${relationshipSignals.slice(0, 3).join(', ')}`);
        }

        if (relationshipImpact?.severity === 'baixo') {
            strengths.push('Existe base relacional para corrigir rota sem dramatizar');
        } else if (relationshipImpact?.severity === 'moderado') {
            strengths.push('Voce ainda esta em tempo de ajustar padroes antes que eles endurecam');
        }

        if (relationshipImpact?.primaryArea?.id === 'work' || vocationalDirection?.area) {
            strengths.push('Sua leitura emocional ja esta se conectando com direcao profissional e postura');
        }

        if (masculineEnergy?.profileTitle) {
            strengths.push(`Clareza sobre energia e autocontrole: ${masculineEnergy.profileTitle}`);
            attentionAreas.push(`Padrão de energia dominante: ${masculineEnergy.dominantPattern}`);
        }

        if (identity && identity.primaryPattern) {
            patternsSummary = `
                <div class="pattern-insight">
                    <p><strong>Padrão Principal: ${identity.primaryPattern.title}</strong></p>
                    <p>Mensagem: "${identity.primaryPattern.message}"</p>
                    ${identity.isMultiple ? `<p>Você também identificou ${identity.patternCount} padrões entrelaçados, o que é honesto e oferece rico material para trabalho.</p>` : ''}
                </div>
            `;
        }
        
        // Strengths adicionais
        if (microplan && microplan.actionCount) {
            strengths.push(`Disposição para ação (selecionou ${microplan.actionCount} ações concretas)`);
            if (microplan.severityLevel === 'ambitious') {
                strengths.push('Coragem para transformação significativa');
            }
        }
        
        // Mensagem de fechamento
        closingMessage = `
            <p>Você chegou ao fim desta jornada com mais clareza sobre quem está conduzindo sua vida hoje: sua maturidade ou seus padrões automáticos.</p>
            <p><strong>Próximo passo:</strong> Use este diagnóstico para melhorar sua presença, sua postura e a forma como você se relaciona. Transformação não acontece por insight isolado, mas por verdade sustentada em ação.</p>
            <p><em>"Seu poder não está em ser perfeito. Está em ser consistente."</em></p>
        `;
        
        return {
            profileSummary,
            strengths: strengths.length > 0 ? strengths : ['Abertura para autoconhecimento', 'Disposição para mudança'],
            attentionAreas: attentionAreas.length > 0 ? attentionAreas : ['Desenvolvimento contínuo'],
            patternsSummary,
            closingMessage
        };
    }

    // Gerar plano de ação em 3 timeframes
    generateActionPlan(needs, identity, microplan, relationshipImpact, beliefImpact, vocationalDirection = {}, masculineEnergy = {}) {
        const today = [];
        const sevenDays = [];
        const twentyOneDays = [];
        
        // HOJE
        today.push('Releia este diagnóstico com atenção');
        today.push('Identifique 1 comportamento que mais enfraquece sua presença relacional hoje');
        today.push('Escolha 1 ação do seu microplano que pode começar ainda hoje');
        today.push('Compartilhe com alguém de confiança uma verdade que você descobriu aqui');

        if (beliefImpact?.label) {
            today.push(`Observe em tempo real quando a crença “eu não sou suficiente” aparece em ${beliefImpact.label.toLowerCase()}`);
        }
        if (relationshipImpact?.primaryArea?.title) {
            today.push(`Em uma interação importante de ${relationshipImpact.primaryArea.title.toLowerCase()}, fale com mais presença e menos defesa.`);
        }
        if (needs?.relationshipStatusLabel) {
            today.push(`Leve em conta seu momento ${needs.relationshipStatusLabel} antes de interpretar suas necessidades como carência, cobrança ou fraqueza.`);
        }
        if (masculineEnergy?.immediateStep) {
            today.push(masculineEnergy.immediateStep);
        }
        
        // PRÓXIMOS 7 DIAS
        if (microplan && microplan.actions) {
            microplan.actions.forEach(action => {
                sevenDays.push(`${action.title} (${action.frequencyDisplay})`);
            });
        }
        if (relationshipImpact?.recommendations?.length) {
            sevenDays.push(...relationshipImpact.recommendations.slice(0, 2));
        }
        if (needs?.personalizedActions?.length) {
            sevenDays.push(...needs.personalizedActions.slice(0, 3));
        }
        if (masculineEnergy?.sevenDayPlan?.length) {
            sevenDays.push(...masculineEnergy.sevenDayPlan.slice(0, 4));
        }
        sevenDays.push('Acompanhe sua consistência em uma nota ou app');
        sevenDays.push('Observe mudanças sutis em como você se sente e como os outros respondem à sua nova postura');
        sevenDays.push('Perceba o que enfraquece leveza, admiração e respeito nas suas relações mais importantes');
        
        // PRÓXIMOS 21 DIAS
        twentyOneDays.push('Mantenha as ações dos primeiros 7 dias - já deve estar sentindo diferença');
        if (identity && identity.primaryPattern) {
            twentyOneDays.push(`Trabalhe especificamente o padrão de ${identity.primaryPattern.title} - consciência + ação`);
        }
        if (relationshipImpact?.primaryArea?.title) {
            twentyOneDays.push(`Fortaleça ${relationshipImpact.primaryArea.title.toLowerCase()} com mais presença, limite e verdade`);
        }
        if (vocationalDirection?.label) {
            twentyOneDays.push(`Sustente seu eixo de propósito e ação atual: ${vocationalDirection.label.toLowerCase()}`);
        }
        if (masculineEnergy?.profileTitle) {
            twentyOneDays.push(`Proteja sua energia masculina saudável mantendo o básico do perfil ${masculineEnergy.profileTitle.toLowerCase()}`);
        }
        twentyOneDays.push('Se possível, procure apoio profissional (terapeuta, mentor, coach) para aprofundar');
        twentyOneDays.push('Revise seu progresso e ajuste o plano conforme necessário');
        
        return {
            today: today.length > 0 ? today : ['Comece pequeno. Comece hoje.'],
            sevenDays: sevenDays.length > 0 ? sevenDays : ['Mantenha consistência em uma ação diária'],
            twentyOneDays: twentyOneDays.length > 0 ? twentyOneDays : ['Construa um novo padrão neural']
        };
    }

    // Analisar padrões de identidade da Missão 3
    calculateMission3Identity(answers) {
        if (!answers || typeof answers !== 'object') return null;

        const missionData = MissionContent[3];
        const identifiedPatterns = Object.keys(answers);
        
        if (identifiedPatterns.length === 0) {
            return {
                primaryPattern: null,
                allPatterns: [],
                patternCount: 0,
                message: 'Nenhum padrão foi marcado. Às vezes, a falta de reconhecimento também é um padrão.'
            };
        }

        // Encontrar dados dos padrões marcados
        const patternDetails = identifiedPatterns.map(patternId => {
            const pattern = missionData.patterns.find(p => p.id === patternId);
            return {
                id: patternId,
                title: pattern?.title,
                message: pattern?.message,
                indicators: pattern?.indicators || []
            };
        });

        // O padrão "primário" é o primeiro marcado (mas poderia ser mais sofisticado)
        const primaryPattern = patternDetails[0];

        return {
            primaryPattern: primaryPattern,
            allPatterns: patternDetails,
            patternCount: identifiedPatterns.length,
            isMultiple: identifiedPatterns.length > 1
        };
    }

    // Gerar feedback dinâmico da Missão 3
    generateMission3Feedback(identityAnalysis) {
        if (!identityAnalysis.primaryPattern) {
            return {
                level: 'neutro',
                title: 'Padrão Indefinido',
                message: 'Talvez você esteja muito focado em parecer bem. Ou talvez esteja genuinamente equilibrado. De qualquer forma, convido você a se observar com honestidade.',
                actionable: 'Às vezes, o padrão mais silencioso é a negação. Próxima etapa: vamos explorar crenças limitantes.'
            };
        }

        const pattern = identityAnalysis.primaryPattern;
        const isMultiple = identityAnalysis.isMultiple;

        if (isMultiple) {
            return {
                level: 'complexo',
                title: 'Múltiplos Padrões Entrelaçados',
                message: `Você reconheceu ${identityAnalysis.patternCount} padrões. Isso é honesto e raro. ${pattern.message}`,
                actionable: 'O trabalho agora é integrar: qual padrão você usa para se proteger? Qual é a ferida por baixo?',
                primaryMessage: pattern.message
            };
        } else {
            return {
                level: 'identificado',
                title: `Seu Padrão: ${pattern.title}`,
                message: pattern.message,
                actionable: 'Reconhecer o padrão é 50% do caminho. Agora vem o trabalho de desconstrução e reconstrução equilibrada.',
                primaryMessage: pattern.message
            };
        }
    }

    generateMission4Feedback(answer) {
        const feedbackMap = {
            relationships: {
                title: 'A crença entrou no amor',
                message: 'Quando você se sente insuficiente no amor, tende a aceitar menos, medir seu valor pela resposta do outro e esconder partes importantes de si para não correr risco.',
                actionable: 'Seu próximo movimento é trocar medo por verdade: menos performance, mais presença, mais limite e mais respeito próprio.'
            },
            work: {
                title: 'A crença entrou na sua postura',
                message: 'No trabalho, essa crença costuma virar autocensura, necessidade de provar demais, comparação constante e dificuldade de ocupar espaço com segurança.',
                actionable: 'Você não precisa esperar se sentir pronto para se posicionar melhor. Primeiro você sustenta presença; depois a confiança acompanha.'
            },
            selfworth: {
                title: 'A raiz está na autoestima',
                message: 'Quando a crença atinge sua autoestima, tudo fica mais pesado. Você cobra demais de si, desconsidera seus avanços e passa a se relacionar com o mundo a partir da falta.',
                actionable: 'Reconstrução começa quando você para de negociar sua dignidade interna e começa a agir como alguém que merece respeito.'
            },
            all: {
                title: 'A crença se espalhou',
                message: 'Quando “eu não sou suficiente” invade todas as áreas, o problema deixa de ser um episódio e vira lente. Isso afeta amor, trabalho, escolhas e futuro.',
                actionable: 'A boa notícia é que uma lente pode ser trocada. Clareza + ação coerente começam a quebrar esse padrão.'
            }
        };

        return feedbackMap[answer] || feedbackMap.all;
    }

    calculateMission5RelationshipAwareness(answers) {
        if (!answers || typeof answers !== 'object') return null;

        const missionData = MissionContent[5];
        const sectionsAnalysis = {};
        const patternScores = {};
        const selectedItems = [];

        missionData.sections.forEach(section => {
            sectionsAnalysis[section.id] = {
                score: 0,
                title: section.title,
                description: section.description
            };

            section.items.forEach(item => {
                if (answers[item.id]) {
                    sectionsAnalysis[section.id].score += 1;
                    patternScores[item.pattern] = (patternScores[item.pattern] || 0) + 1;
                    selectedItems.push({
                        id: item.id,
                        text: item.text,
                        areaId: section.id,
                        areaTitle: section.title,
                        pattern: item.pattern
                    });
                }
            });
        });

        const topAreas = Object.entries(sectionsAnalysis)
            .sort(([, a], [, b]) => b.score - a.score)
            .map(([id, data]) => ({ id, ...data }));

        const topPatterns = Object.entries(patternScores)
            .sort(([, a], [, b]) => b - a)
            .map(([id, score]) => ({ id, score }));

        const primaryArea = topAreas[0];
        const primaryPattern = topPatterns[0];
        const toolkit = this.getRelationshipPatternToolkit(primaryPattern?.id);

        return {
            sectionsAnalysis,
            patternScores,
            primaryArea,
            primaryPattern,
            topAreas: topAreas.slice(0, 2),
            selectedItems,
            selectedCount: selectedItems.length,
            severity: selectedItems.length >= 6 ? 'alto' : selectedItems.length >= 3 ? 'moderado' : 'baixo',
            chemistryInsight: missionData.chemistryInsight,
            healthyPolarityInsight: 'Presença, leveza, responsabilidade, admiração e diferenciação saudável criam uma química mais limpa do que medo, cobrança ou rigidez.',
            recommendations: toolkit.strengthensConnection.slice(0, 3)
        };
    }

    generateMission5AwarenessFeedback(relationshipAwareness) {
        if (!relationshipAwareness?.primaryArea) {
            return {
                level: 'moderado',
                title: 'Seu mundo interno já entra na relação',
                message: 'Mesmo sem um ponto dominante claro, seu resultado mostra que sua postura emocional já influencia a forma como você ama, reage e se posiciona.',
                actionable: 'Na próxima etapa, vamos mapear onde isso já está aparecendo com mais nitidez.',
                chemistryInsight: 'Química saudável cresce mais com presença do que com tentativa de controlar o clima da relação.'
            };
        }

        const patternLabel = relationshipAwareness.primaryPattern?.id
            ? this.getPatternLabel(relationshipAwareness.primaryPattern.id)
            : 'desequilíbrio relacional';
        const primaryArea = relationshipAwareness.primaryArea.title;
        const firstRecommendation = relationshipAwareness.recommendations?.[0] || 'Volte para sua presença antes de reagir.';

        if (relationshipAwareness.severity === 'alto') {
            return {
                level: 'alto',
                title: `Seu padrão aparece primeiro em ${primaryArea}`,
                message: `Hoje ficou claro que ${patternLabel} começa dentro, antes de virar atitude. Quando você percebe esse sinal cedo, fica mais fácil interromper o automático antes que ele pese na relação.`,
                actionable: firstRecommendation,
                chemistryInsight: relationshipAwareness.chemistryInsight
            };
        }

        if (relationshipAwareness.severity === 'moderado') {
            return {
                level: 'moderado',
                title: `Seu alerta principal está em ${primaryArea}`,
                message: `Seu resultado mostra sinais reais de que seu mundo interno já está tentando conduzir suas respostas. A boa notícia é que consciência cedo ainda abre espaço para presença, verdade e postura.`,
                actionable: firstRecommendation,
                chemistryInsight: relationshipAwareness.chemistryInsight
            };
        }

        return {
            level: 'baixo',
            title: `Existe um sinal inicial em ${primaryArea}`,
            message: 'Seu resultado ainda mostra uma base razoável, mas já existem sinais internos que merecem atenção antes de virarem comportamento repetido.',
            actionable: firstRecommendation,
            chemistryInsight: relationshipAwareness.chemistryInsight
        };
    }

    calculateMission5RelationshipImpact(answers) {
        if (!answers || typeof answers !== 'object') return null;

        const missionData = MissionContent[6];
        const areasAnalysis = {};
        const patternScores = {};
        const selectedItems = [];

        missionData.areas.forEach(area => {
            areasAnalysis[area.id] = {
                score: 0,
                title: area.title,
                description: area.description
            };

            area.items.forEach(item => {
                if (answers[item.id]) {
                    areasAnalysis[area.id].score += 1;
                    patternScores[item.pattern] = (patternScores[item.pattern] || 0) + 1;
                    selectedItems.push({
                        id: item.id,
                        text: item.text,
                        areaId: area.id,
                        areaTitle: area.title,
                        pattern: item.pattern
                    });
                }
            });
        });

        const sortedAreas = Object.entries(areasAnalysis)
            .sort(([_, a], [__, b]) => b.score - a.score)
            .map(([id, data]) => ({ id, ...data }));

        const sortedPatterns = Object.entries(patternScores)
            .sort(([, a], [, b]) => b - a)
            .map(([id, score]) => ({ id, score }));

        const primaryArea = sortedAreas[0];
        const primaryPattern = sortedPatterns[0];

        const recommendationMap = {
            presence_loss: [
                'Pare de se moldar para caber. Presença gera conexão mais real do que performance.',
                'Antes de buscar resposta do outro, volte para sua própria verdade.',
                'Sustente seu valor mesmo quando houver risco de rejeição.'
            ],
            neediness: [
                'Troque ansiedade por presença e curiosidade real.',
                'Carência enfraquece conexão quando vira cobrança invisível.',
                'Respire antes de reagir e volte para o seu centro.'
            ],
            self_value: [
                'Pare de viver tentando ser escolhido. Volte a escolher com critério e respeito próprio.',
                'Valor próprio fortalece atração porque dá contorno, clareza e dignidade.',
                'Não negocie sua verdade para manter conexão.'
            ],
            hardness: [
                'Dureza protege, mas também esfria. Reconstrua leveza sem perder firmeza.',
                'Cumplicidade cresce quando você baixa a armadura sem perder coluna.',
                'Troque reação seca por presença responsável.'
            ],
            passivity: [
                'Admiração costuma cair quando falta direção, presença e decisão.',
                'Assuma pequenas iniciativas sem esperar validação para tudo.',
                'Firmeza calma é diferente de agressividade.'
            ],
            communication: [
                'Fale com verdade antes de acumular ou explodir.',
                'Comunicação madura não ataca nem se apaga.',
                'Presença melhora a conversa mais do que argumento.'
            ],
            direction: [
                'Sem direção, sua energia se espalha e sua presença enfraquece.',
                'Defina um próximo passo claro e sustente-o por alguns dias.',
                'Autoridade cresce quando você para de se abandonar.'
            ],
            control: [
                'Controle excessivo mata leveza, espontaneidade e parceria.',
                'Responsabilidade é diferente de querer segurar tudo.',
                'Afrouxe a rigidez sem abrir mão da verdade.'
            ],
            contamination: [
                'Quando o interno bagunça, amor e trabalho sentem juntos.',
                'Reorganizar sua base emocional devolve força para as relações e para a vida prática.',
                'Seu equilíbrio interno é parte do seu valor relacional e profissional.'
            ]
        };

        const chemistryInsightMap = {
            presence_loss: 'Quando você perde presença e valor próprio, a atração tende a cair porque a relação perde verdade e consistência.',
            neediness: 'Carência em excesso enfraquece a conexão porque transforma presença em ansiedade e aproximação em pressão.',
            self_value: 'Atração saudável cresce quando existe valor próprio, verdade e uma postura que não mendiga validação.',
            hardness: 'Dureza excessiva até protege, mas também drena leveza, cumplicidade e vontade de se aproximar.',
            passivity: 'Passividade excessiva costuma matar admiração porque a relação perde direção, contorno e firmeza.',
            communication: 'Quando falta presença na fala, a comunicação vira ruído, defesa ou cobrança.',
            direction: 'Falta de direção enfraquece sua presença e contamina a forma como você é percebido no amor e no trabalho.',
            control: 'Controle demais mata espontaneidade, e sem espontaneidade a química perde ar.',
            contamination: 'Desequilíbrio interno contamina amor e trabalho porque a mesma falta de centro aparece em tudo.'
        };

        return {
            areasAnalysis,
            patternScores,
            primaryArea,
            primaryPattern,
            topAreas: sortedAreas.slice(0, 2),
            selectedItems,
            selectedCount: selectedItems.length,
            severity: selectedItems.length >= 7 ? 'alto' : selectedItems.length >= 4 ? 'moderado' : 'baixo',
            recommendations: recommendationMap[primaryPattern?.id] || [],
            chemistryInsight: chemistryInsightMap[primaryPattern?.id] || 'Química saudável cresce quando há presença, verdade, leveza, responsabilidade e admiração.',
            healthyPolarityInsight: missionData.chemistryInsight
        };
    }

    generateMission5Feedback(relationshipAnalysis) {
        if (!relationshipAnalysis || !relationshipAnalysis.primaryArea) {
            return {
                level: 'moderado',
                title: 'Impacto relacional indefinido',
                message: 'Seu estado interno já aparece na forma como você ama, reage e se posiciona. O próximo passo é observar isso com mais honestidade no dia a dia.',
                actionable: 'Note em quais momentos você some, endurece, agrada demais ou pede validação.',
                chemistryInsight: 'Presença, verdade e leveza costumam produzir mais conexão do que qualquer esforço para controlar o outro.'
            };
        }

        const { primaryArea, primaryPattern, severity, recommendations, chemistryInsight } = relationshipAnalysis;
        const recommendationText = recommendations[0] || 'Comece com um ajuste simples e consistente.';

        if (severity === 'alto') {
            return {
                level: 'alto',
                title: `Seu maior desgaste está em ${primaryArea.title}`,
                message: `Seu mundo interno está cobrando preço alto nessa área. Isso já pode estar afetando atração, cumplicidade, admiração, comunicação e respeito.`,
                actionable: recommendationText,
                chemistryInsight
            };
        }

        if (severity === 'moderado') {
            return {
                level: 'moderado',
                title: `Atenção principal: ${primaryArea.title}`,
                message: `Há sinais claros de que seus padrões já estão afetando sua postura e suas conexões. Ainda é um bom momento para corrigir rota com maturidade.`,
                actionable: recommendationText,
                chemistryInsight
            };
        }

        return {
            level: 'baixo',
            title: `Boa base em ${primaryArea.title}`,
            message: `Você ainda tem base suficiente para fortalecer essa área sem entrar em pânico. O ponto agora é lapidar presença, verdade e constância.`,
            actionable: recommendationText,
            chemistryInsight
        };
    }

    // Mostrar feedback imediato
    showFeedback() {
        const answer = this.getSelectedAnswer();
        if (!answer) return;

        const missionId = this.state.progress.currentMission;
        const missionData = MissionContent[missionId];
        const feedbackContainer = document.getElementById('feedback-container');
        const feedbackMessage = document.getElementById('feedback-message');

        if (missionData.question.type === 'radio') {
            const selectedOption = missionData.question.options.find(opt => opt.id === answer);
            feedbackMessage.textContent = `Você escolheu: ${selectedOption.label}. Ótimo insight!`;
        } 
        else if (missionData.question.type === 'checkbox') {
            const selectedLabels = answer.map(id => 
                missionData.question.options.find(opt => opt.id === id)?.label
            ).filter(Boolean);
            feedbackMessage.textContent = `Você selecionou ${answer.length} aspecto(s). Excelente consciência!`;
        }

        feedbackContainer.style.display = 'block';
    }

    // Completar missão
    handleCompleteMission() {
        const missionId = this.state.progress.currentMission;
        const answer = this.getSelectedAnswer();
        const missionData = MissionContent[missionId];

        // Validação especial para Missão 3 (checklist)
        if (missionId === 3 && (!answer || Object.keys(answer).length === 0)) {
            alert('Por favor, marque pelo menos um padrão que você reconhece em si mesmo');
            return;
        }

        if (missionData?.questionType === 'relationship-awareness' && (!answer || Object.keys(answer).length === 0)) {
            alert('Marque pelo menos um sinal que você reconhece hoje no impacto dos seus relacionamentos');
            return;
        }

        if (missionData?.questionType === 'relationship-impact' && (!answer || Object.keys(answer).length === 0)) {
            alert('Marque pelo menos um sinal que você reconhece hoje nos seus relacionamentos');
            return;
        }

        if (missionData?.questionType === 'masculine-energy' && !answer) {
            alert('Responda todas as perguntas para revelar seu perfil de energia e autocontrole');
            return;
        }

        if ((missionData?.questionType === 'purpose-assessment' || missionData?.questionType === 'vocational-assessment') && !answer) {
            alert('Responda todas as perguntas para receber seu direcionamento de propósito');
            return;
        }

        if (!answer) {
            alert('Por favor, responda a pergunta antes de continuar');
            return;
        }

        // Salvar resposta
        this.saveAnswer(missionId, answer);

        // Marcar como completa
        this.completeMission(missionId);

        // Verificar badges
        this.checkBadges();

        // Mostrar recompensa
        const feedbackContainer = document.getElementById('feedback-container');
        const feedbackMessage = document.getElementById('feedback-message');
        const rewardDisplay = document.getElementById('reward-display');

        let feedbackHtml = '';

        // Feedback específico por missão
        if (missionId === 1) {
            const score = this.calculateMission1Score(answer);
            const feedback = this.generateMission1Feedback(score);
            
            feedbackHtml = `
                <div class="mission1-feedback feedback-${feedback.level}">
                    <h3 class="feedback-title">${feedback.title}</h3>
                    <p class="feedback-body">${feedback.message}</p>
                    <p class="feedback-action">🎯 ${feedback.actionable}</p>
                </div>
            `;
        } 
        else if (missionId === 2) {
            const needsAnalysis = this.calculateMission2Needs(answer);
            const feedback = this.generateMission2Feedback(needsAnalysis);
            
            // Salvar em result.mainNeeds
            this.updateState('result.mainNeeds', {
                topThree: needsAnalysis.topThree,
                allNeeds: needsAnalysis.allNeeds,
                averageScore: needsAnalysis.averageScore,
                relationshipStatus: needsAnalysis.relationshipStatus,
                relationshipStatusLabel: needsAnalysis.relationshipStatusLabel,
                personalizedActions: needsAnalysis.personalizedActions,
                analyzedAt: new Date().toISOString()
            });
            
            feedbackHtml = `
                <div class="mission2-feedback feedback-${feedback.level}">
                    <h3 class="feedback-title">${feedback.title}</h3>
                    <p class="feedback-body">${feedback.message}</p>
                    <p class="feedback-insight">💡 ${feedback.insight}</p>
                    <div class="microplan-actions">
                        <h4>Ações alinhadas ao seu momento</h4>
                        <div class="microplan-list">
                            ${needsAnalysis.personalizedActions.slice(0, 3).map(item => `<div class="microplan-item">• ${item}</div>`).join('')}
                        </div>
                    </div>
                </div>
            `;
        }
        else if (missionId === 3) {
            const identityAnalysis = this.calculateMission3Identity(answer);
            const feedback = this.generateMission3Feedback(identityAnalysis);
            
            // Salvar em result.identityProfile
            this.updateState('result.identityProfile', {
                primaryPattern: identityAnalysis.primaryPattern,
                allPatterns: identityAnalysis.allPatterns,
                patternCount: identityAnalysis.patternCount,
                isMultiple: identityAnalysis.isMultiple,
                analyzedAt: new Date().toISOString()
            });
            
            feedbackHtml = `
                <div class="mission3-feedback feedback-${feedback.level}">
                    <h3 class="feedback-title">${feedback.title}</h3>
                    <p class="feedback-body">${feedback.message}</p>
                    <p class="feedback-actionable">🎯 ${feedback.actionable}</p>
                </div>
            `;
        }
        else if (missionId === 4) {
            const feedback = this.generateMission4Feedback(answer);
            const selectedOption = missionData.question.options.find(opt => opt.id === answer);

            this.updateState('result.beliefImpact', {
                area: answer,
                label: selectedOption?.label || answer,
                analyzedAt: new Date().toISOString()
            });

            feedbackHtml = `
                <div class="mission2-feedback feedback-moderado">
                    <h3 class="feedback-title">${feedback.title}</h3>
                    <p class="feedback-body">${feedback.message}</p>
                    <p class="feedback-insight">🎯 ${feedback.actionable}</p>
                </div>
            `;
        }
        else if (missionId === 5) {
            const relationshipAwareness = this.calculateMission5RelationshipAwareness(answer);
            const feedback = this.generateMission5AwarenessFeedback(relationshipAwareness);

            this.updateState('result.relationshipAwareness', {
                ...relationshipAwareness,
                analyzedAt: new Date().toISOString()
            });

            const topAreasHtml = relationshipAwareness.topAreas
                .filter(area => area.score > 0)
                .map(area => `<div class="microplan-item">• ${area.title} (${area.score} sinal${area.score > 1 ? 'is' : ''})</div>`)
                .join('');

            feedbackHtml = `
                <div class="mission2-feedback feedback-${feedback.level}">
                    <h3 class="feedback-title">${feedback.title}</h3>
                    <p class="feedback-body">${feedback.message}</p>
                    <div class="microplan-actions">
                        <h4>Onde isso já aparece com mais força:</h4>
                        <div class="microplan-list">${topAreasHtml}</div>
                    </div>
                    <p class="feedback-insight">💫 ${feedback.chemistryInsight}</p>
                    <p class="feedback-insight">🎯 ${feedback.actionable}</p>
                </div>
            `;
        }
        else if (missionId === 6) {
            const relationshipAnalysis = this.calculateMission5RelationshipImpact(answer);
            const feedback = this.generateMission5Feedback(relationshipAnalysis);

            this.updateState('result.relationshipImpact', {
                ...relationshipAnalysis,
                analyzedAt: new Date().toISOString()
            });

            const focusAreasHtml = relationshipAnalysis.topAreas
                .filter(area => area.score > 0)
                .map(area => `<div class="microplan-item">• ${area.title} (${area.score} sinal${area.score > 1 ? 'is' : ''})</div>`)
                .join('');

            feedbackHtml = `
                <div class="mission2-feedback feedback-${feedback.level}">
                    <h3 class="feedback-title">${feedback.title}</h3>
                    <p class="feedback-body">${feedback.message}</p>
                    <div class="microplan-actions">
                        <h4>Áreas que mais pedem ajuste agora:</h4>
                        <div class="microplan-list">${focusAreasHtml}</div>
                    </div>
                    <p class="feedback-insight">💫 ${feedback.chemistryInsight}</p>
                    <p class="feedback-insight">💡 ${feedback.actionable}</p>
                </div>
            `;
        }
        else if (missionId === 7) {
            const microPlan = this.calculateMicroPlan(answer);
            const feedback = this.generateMicroPlanFeedback(microPlan);
            
            // Salvar microplano em result.microPlan
            this.updateState('result.microPlan', {
                actions: microPlan.selectedActions,
                actionCount: microPlan.actionCount,
                totalImpact: microPlan.totalImpact,
                severityLevel: microPlan.severityLevel,
                startDate: microPlan.startDate,
                createdAt: new Date().toISOString()
            });

            const microplanHtml = `
                <div class="microplan-actions">
                    <h4>Suas Ações para os Próximos 7 Dias:</h4>
                    <div class="microplan-list">
                        ${microPlan.selectedActions
                            .map(a => `<div class="microplan-item">
                                • ${a.title} (${a.frequencyDisplay})
                            </div>`)
                            .join('')}
                    </div>
                </div>
            `;
            
            feedbackHtml = `
                <div class="mission5-feedback feedback-${feedback.level}">
                    <h3 class="feedback-title">${feedback.title}</h3>
                    <p class="feedback-body">${feedback.message}</p>
                    ${microplanHtml}
                    <p class="feedback-actionable">🎯 ${feedback.actionable}</p>
                    <p class="feedback-encouragement"><strong>💪 ${feedback.encouragement}</strong></p>
                </div>
            `;
        }
        else if (missionId === 8) {
            const selectedOption = missionData.question.options.find(opt => opt.id === answer);

            feedbackHtml = `
                <div class="mission2-feedback feedback-moderado">
                    <h3 class="feedback-title">Seu plano ficou mais claro</h3>
                    <p class="feedback-body">Você escolheu começar por <strong>${selectedOption?.label || 'um próximo passo consciente'}</strong>. Isso ajuda a transformar clareza em direção.</p>
                    <p class="feedback-insight">🎯 O próximo passo agora é fortalecer sua energia, disciplina e autocontrole para sustentar essa reconstrução.</p>
                </div>
            `;
        }
        else if (missionData.questionType === 'masculine-energy') {
            const masculineEnergy = this.calculateMasculineEnergyProfile(answer);
            const feedback = this.generateMasculineEnergyFeedback(masculineEnergy);

            this.updateState('result.masculineEnergy', {
                ...masculineEnergy
            });
            this.unlockBadge('directionRestored');

            const habitsHtml = masculineEnergy.recommendedHabits
                .slice(0, 4)
                .map(item => `<div class="microplan-item">• ${item}</div>`)
                .join('');
            const planHtml = masculineEnergy.sevenDayPlan
                .map(item => `<div class="microplan-item">• ${item}</div>`)
                .join('');

            feedbackHtml = `
                <div class="mission6-feedback feedback-final">
                    <h3 class="feedback-title">${feedback.title}</h3>
                    <p class="feedback-body">${feedback.message}</p>
                    <p class="feedback-body"><strong>Padrão dominante:</strong> ${masculineEnergy.dominantPattern}</p>
                    <p class="feedback-body"><strong>Risco se continuar igual:</strong> ${masculineEnergy.risk}</p>
                    <p class="feedback-body"><strong>Força escondida:</strong> ${masculineEnergy.hiddenStrength}</p>
                    <div class="microplan-actions">
                        <h4>Hábitos recomendados</h4>
                        <div class="microplan-list">${habitsHtml}</div>
                    </div>
                    <div class="microplan-actions">
                        <h4>Plano de 7 dias</h4>
                        <div class="microplan-list">${planHtml}</div>
                    </div>
                    <p class="feedback-body"><strong>Próximo passo imediato:</strong> ${feedback.actionable}</p>
                    <p class="feedback-encouragement"><strong>Você não recupera sua força apenas pensando. Você recupera quando começa a se conduzir.</strong></p>
                </div>
            `;
        }
        else if (missionData.questionType === 'purpose-assessment' || missionData.questionType === 'vocational-assessment') {
            const vocationalDirection = this.calculateMission9VocationalDirection(answer);
            const feedback = this.generateMission9Feedback(vocationalDirection);

            this.updateState('purposeProfile', vocationalDirection.purposeProfile);
            this.updateState('purposeSecondaryProfile', vocationalDirection.purposeSecondaryProfile);
            this.updateState('purposeActionPlan', vocationalDirection.purposeActionPlan);
            this.updateState('result.purposeDirection', {
                ...vocationalDirection
            });
            this.updateState('result.purposeProfile', vocationalDirection.purposeProfile);
            this.updateState('result.purposeSecondaryProfile', vocationalDirection.purposeSecondaryProfile);
            this.updateState('result.purposeActionPlan', vocationalDirection.purposeActionPlan);
            this.updateState('result.vocationalDirection', {
                ...vocationalDirection
            });

            feedbackHtml = `
                <div class="mission6-feedback feedback-final">
                    <h3 class="feedback-title">${feedback.title}</h3>
                    <p class="feedback-body">${feedback.message}</p>
                    <p class="feedback-body"><strong>Perfil secundário:</strong> ${vocationalDirection.purposeSecondaryProfile}</p>
                    <p class="feedback-body"><strong>Força principal:</strong> ${vocationalDirection.mainStrength}</p>
                    <p class="feedback-body"><strong>Ambiente favorável:</strong> ${vocationalDirection.favorableEnvironment}</p>
                    <p class="feedback-body"><strong>Habilidade a desenvolver:</strong> ${vocationalDirection.skillToDevelop}</p>
                    <p class="feedback-body"><strong>Próximo passo de 7 dias:</strong> ${feedback.actionable}</p>
                    <p class="feedback-body"><strong>Frase de direção:</strong> ${vocationalDirection.directionPhrase}</p>
                </div>
            `;
        }
        else {
            feedbackHtml = '<p style="text-align: center; color: var(--color-accent); font-weight: 600;">Excelente!</p>';
        }

        feedbackMessage.innerHTML = feedbackHtml;
        
        const totalMissions = this.getTotalMissions();
        const progressPercent = Math.round((this.state.progress.completedMissions.length / totalMissions) * 100);
        const nextMissionId = missionId + 1;
        const nextMissionUnlocked = nextMissionId <= totalMissions && this.isMissionUnlocked(nextMissionId);
        const nextMissionTitle = nextMissionUnlocked ? MissionContent[nextMissionId]?.title : '';
        
        let nextMissionHint = '';
        if (nextMissionUnlocked && nextMissionId <= totalMissions) {
            nextMissionHint = `<p class="next-mission-hint">↓ Próxima: ${nextMissionTitle}</p>`;
        }
        
        const xpGained = this.getMissionXP(missionId);
        rewardDisplay.innerHTML = `
            <div class="reward-box">
                <div class="reward-main">
                    <span class="reward-emoji">⭐</span>
                    <div class="reward-text-group">
                        <span class="reward-text">+${xpGained} XP</span>
                        <p class="reward-description">${missionData.rewardDescription}</p>
                    </div>
                </div>
                <div class="progress-indicator">
                    <span class="progress-achieved">${progressPercent}% concluído</span>
                    <div class="mini-progress-bar">
                        <div class="mini-progress-fill" style="width: ${progressPercent}%"></div>
                    </div>
                </div>
                ${nextMissionHint}
            </div>
        `;

        feedbackContainer.style.display = 'block';

        // Adicionar animação ao feedback
        const feedbackEl = document.getElementById('feedback-container');
        if (feedbackEl) {
            feedbackEl.classList.add('show-feedback');
        }

        const readTimeMs = this.getMissionFeedbackReadTime(feedbackHtml, missionId);
        this.prepareMissionContinueButton(missionId, xpGained, readTimeMs);
        return;

        // Desabilitar botão e mudar para próxima
        const btn = document.getElementById('btn-complete-mission');
        if (missionId === totalMissions) {
            btn.textContent = 'Gerando Diagnóstico...';
        } else {
            btn.textContent = `✓ Completa! +${xpGained} XP`;
        }
        btn.disabled = true;

        // Comportamento diferente para missão final
        if (missionId === totalMissions) {
            this.updateState('result.generated', true);
            this.updateState('result.generatedAt', new Date().toISOString());
            setTimeout(() => {
                this.navigateTo('final-result');
            }, 2500);
        } else {
            // Voltar ao mapa após 3 segundos
            setTimeout(() => {
                this.navigateTo('journey-map');
            }, 3000);
        }
    }

    // ===== AÇÕES =====

    // Iniciar jornada
    startJourney() {
        const userNameInput = document.getElementById('user-name');
        const userName = userNameInput ? userNameInput.value.trim() : '';
        const relationshipStatusInput = document.querySelector('input[name="relationship-status"]:checked');
        const relationshipStatus = relationshipStatusInput ? relationshipStatusInput.value : 'single';

        this.updateState('user.name', userName || null);
        this.updateState('user.relationshipStatus', relationshipStatus);
        this.updateState('progress.currentMission', 1);
        this.updateState('missions.1.startedAt', new Date().toISOString());
        this.navigateTo('journey-map');
    }

    // Iniciar uma missão específica
    startMission(missionId) {
        if (!this.isMissionUnlocked(missionId)) {
            console.warn('Missão bloqueada');
            return;
        }
        this.updateState('progress.currentMission', missionId);
        const mission = this.getMission(missionId);
        if (!mission.startedAt) {
            this.updateState(`missions.${missionId}.startedAt`, new Date().toISOString());
        }
        this.navigateTo('mission-view');
    }

    // Obter missão pelo ID
    getMission(missionId) {
        return this.state.missions[missionId];
    }

    // Baixar PDF - Ebook Completo
    downloadPDF() {
        const diagnostic = this.generateDiagnosticReport();
        const state = this.state;
        const pdfSummary = this.generatePdfPremiumSummary(diagnostic);
        
        const exportWindow = window.open('', '_blank', 'width=900,height=1200');

        if (!exportWindow) {
            alert('Não foi possível abrir a janela de impressão. Verifique se o navegador bloqueou pop-ups.');
            return;
        }

        const documentTitle = diagnostic.userName
            ? `Ebook - ${diagnostic.userName}`
            : 'Ebook - Despertar Relacionamentos';

        // Gerar conteúdo de revisão dos conceitos
        const conceptsReview = this.generateConceptsReview();
        
        // Gerar guia prático
        const practicalGuide = this.generatePracticalGuide();

        exportWindow.document.write(`
            <!DOCTYPE html>
            <html lang="pt-BR">
            <head>
                <meta charset="UTF-8">
                <title>${documentTitle}</title>
                <style>
                    * { box-sizing: border-box; }
                    body {
                        font-family: 'Georgia', 'Times New Roman', serif;
                        color: #1a1a1a;
                        margin: 0;
                        padding: 40px;
                        line-height: 1.8;
                        background: #fff;
                        max-width: 800px;
                        margin: 0 auto;
                    }
                    .ebook-cover {
                        text-align: center;
                        padding: 60px 20px;
                        background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
                        border-radius: 8px;
                        margin-bottom: 40px;
                        page-break-after: always;
                    }
                    .ebook-cover h1 {
                        font-size: 36px;
                        color: #1a1a1a;
                        margin-bottom: 16px;
                        letter-spacing: 1px;
                    }
                    .ebook-cover .subtitle {
                        font-size: 20px;
                        color: #666;
                        margin-bottom: 24px;
                    }
                    .ebook-cover .accent-line {
                        width: 100px;
                        height: 4px;
                        background: #d4af37;
                        margin: 24px auto;
                    }
                    .ebook-cover .date {
                        font-size: 14px;
                        color: #999;
                        margin-top: 40px;
                    }
                    h1, h2, h3, h4 {
                        color: #1a1a1a;
                        margin-top: 32px;
                        margin-bottom: 16px;
                    }
                    h1 { font-size: 28px; }
                    h2 { font-size: 22px; border-bottom: 2px solid #d4af37; padding-bottom: 8px; }
                    h3 { font-size: 18px; }
                    h4 { font-size: 16px; color: #666; }
                    .accent-line {
                        width: 60px;
                        height: 3px;
                        background: #d4af37;
                        margin: 16px 0;
                    }
                    .section {
                        margin-bottom: 40px;
                        page-break-inside: avoid;
                    }
                    .concept-card {
                        background: #f9f9f9;
                        padding: 20px;
                        border-radius: 8px;
                        margin-bottom: 16px;
                        border-left: 4px solid #d4af37;
                    }
                    .concept-card h4 {
                        margin-top: 0;
                        color: #1a1a1a;
                    }
                    .concept-card p {
                        margin: 8px 0;
                        color: #444;
                    }
                    .concept-card .key-takeaway {
                        font-weight: 600;
                        color: #d4af37;
                        margin-top: 12px;
                    }
                    .metrics-grid {
                        display: grid;
                        grid-template-columns: repeat(3, 1fr);
                        gap: 16px;
                        margin: 24px 0;
                    }
                    .metric-card {
                        text-align: center;
                        padding: 20px;
                        background: #f5f5f5;
                        border-radius: 8px;
                    }
                    .metric-value {
                        font-size: 32px;
                        font-weight: 700;
                        color: #d4af37;
                    }
                    .metric-label {
                        font-size: 12px;
                        color: #666;
                        text-transform: uppercase;
                        letter-spacing: 1px;
                    }
                    .strengths-weaknesses {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 20px;
                        margin: 20px 0;
                    }
                    .strengths-box, .weaknesses-box {
                        padding: 20px;
                        border-radius: 8px;
                    }
                    .strengths-box {
                        background: rgba(76, 175, 80, 0.1);
                        border-left: 3px solid #4caf50;
                    }
                    .weaknesses-box {
                        background: rgba(255, 193, 7, 0.1);
                        border-left: 3px solid #ffc107;
                    }
                    .strengths-box h4 { color: #4caf50; }
                    .weaknesses-box h4 { color: #f57f17; }
                    ul {
                        margin: 12px 0;
                        padding-left: 24px;
                    }
                    li {
                        margin-bottom: 8px;
                    }
                    .timeframe-plan {
                        padding: 20px;
                        margin: 20px 0;
                        border-radius: 8px;
                        background: #f9f9f9;
                        page-break-inside: avoid;
                    }
                    .today-plan {
                        border-left: 4px solid #4caf50;
                    }
                    .seven-days-plan {
                        border-left: 4px solid #2196f3;
                    }
                    .twentyone-days-plan {
                        border-left: 4px solid #9c27b0;
                    }
                    .timeframe-plan h3 {
                        margin-top: 0;
                    }
                    .executive-grid {
                        display: grid;
                        grid-template-columns: repeat(3, 1fr);
                        gap: 16px;
                        margin: 24px 0;
                    }
                    .summary-card {
                        background: #f9f9f9;
                        border-radius: 10px;
                        padding: 20px;
                        border: 1px solid #ece7da;
                    }
                    .summary-card h3 {
                        margin-top: 0;
                        font-size: 16px;
                    }
                    .summary-card p {
                        color: #444;
                        margin-bottom: 0;
                    }
                    .summary-card-primary {
                        background: linear-gradient(135deg, rgba(212, 175, 55, 0.14), rgba(212, 175, 55, 0.05));
                        border-color: rgba(212, 175, 55, 0.25);
                    }
                    .summary-card-soft {
                        background: #fbfbf8;
                    }
                    .pdf-two-column {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 18px;
                        margin: 20px 0;
                    }
                    .signal-card {
                        background: #f9f9f9;
                        border-radius: 10px;
                        padding: 20px;
                        border-left: 4px solid #d4af37;
                    }
                    .signal-card h3 {
                        margin-top: 0;
                    }
                    .signal-list {
                        list-style: none;
                        padding: 0;
                        margin: 0;
                    }
                    .signal-list li {
                        position: relative;
                        padding-left: 18px;
                        margin-bottom: 10px;
                    }
                    .signal-list li::before {
                        content: '•';
                        position: absolute;
                        left: 0;
                        color: #d4af37;
                    }
                    .bridge-box {
                        background: linear-gradient(135deg, rgba(26, 26, 26, 0.04), rgba(26, 26, 26, 0.02));
                        border-radius: 10px;
                        padding: 20px;
                        margin: 22px 0;
                        border: 1px solid rgba(26, 26, 26, 0.08);
                    }
                    .bridge-box p:last-child {
                        margin-bottom: 0;
                    }
                    .premium-note {
                        font-size: 14px;
                        color: #666;
                    }
                    .plan-item {
                        margin-bottom: 8px;
                        padding-left: 20px;
                        position: relative;
                    }
                    .plan-item::before {
                        content: '•';
                        position: absolute;
                        left: 0;
                        color: #d4af37;
                    }
                    .practical-tip {
                        background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(212, 175, 55, 0.05));
                        padding: 20px;
                        border-radius: 8px;
                        margin: 20px 0;
                        border-left: 4px solid #d4af37;
                    }
                    .practical-tip h4 {
                        margin-top: 0;
                        color: #d4af37;
                    }
                    .reflection-question {
                        background: #f0f0f0;
                        padding: 16px;
                        border-radius: 8px;
                        margin: 12px 0;
                        font-style: italic;
                    }
                    .closing-message {
                        background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(212, 175, 55, 0.05));
                        padding: 24px;
                        border-radius: 8px;
                        text-align: center;
                        margin-top: 40px;
                    }
                    .page-break {
                        page-break-after: always;
                    }
                    @media (max-width: 700px) {
                        .metrics-grid,
                        .executive-grid,
                        .pdf-two-column,
                        .strengths-weaknesses {
                            grid-template-columns: 1fr;
                        }
                    }
                    @media print {
                        body { padding: 20px; }
                        .ebook-cover { padding: 40px 20px; }
                    }
                </style>
            </head>
            <body>
                <!-- CAPA DO EBOOK -->
                <div class="ebook-cover">
                    <h1>Despertar Relacionamentos</h1>
                    <div class="accent-line"></div>
                    <p class="subtitle">Sua Jornada de Reconstrução Pessoal</p>
                    <p>${diagnostic.userName ? `Relatório de: <strong>${diagnostic.userName}</strong>` : ''}</p>
                    <p class="date">Gerado em ${new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>

                <!-- RESUMO DA JORNADA -->
                <div class="section">
                    <h2>📊 Resumo da Sua Jornada</h2>
                    <div class="accent-line"></div>
                    <div class="metrics-grid">
                        <div class="metric-card">
                            <div class="metric-value">${diagnostic.completionPercent}%</div>
                            <div class="metric-label">Concluído</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-value">${diagnostic.totalXP}</div>
                            <div class="metric-label">XP Total</div>
                        </div>
                        <div class="metric-card">
                            <div class="metric-value">${Object.values(state.badges).filter(b => b).length}</div>
                            <div class="metric-label">Conquistas</div>
                        </div>
                    </div>
                </div>

                <!-- RESUMO CONSULTIVO -->
                <div class="section">
                    <h2>🧭 Resumo Consultivo</h2>
                    <div class="accent-line"></div>
                    <div class="executive-grid">
                        <div class="summary-card summary-card-primary">
                            <h3>Saúde relacional</h3>
                            <p><strong>${pdfSummary.relationshipHealth.title}</strong></p>
                            <p>${pdfSummary.relationshipHealth.body}</p>
                        </div>
                        <div class="summary-card summary-card-soft">
                            <h3>Integração afetiva e profissional</h3>
                            <p>${pdfSummary.emotionalProfessionalBridge}</p>
                        </div>
                        <div class="summary-card summary-card-soft">
                            <h3>Energia e autocontrole</h3>
                            <p><strong>${pdfSummary.masculineEnergy.title}</strong></p>
                            <p>${pdfSummary.masculineEnergy.dominantPattern}</p>
                        </div>
                        <div class="summary-card summary-card-soft">
                            <h3>Propósito e ação</h3>
                            <p><strong>${pdfSummary.vocationalInitial.title}</strong></p>
                            <p>${pdfSummary.vocationalInitial.dominantProfile} com apoio de ${pdfSummary.vocationalInitial.secondaryProfile}.</p>
                        </div>
                    </div>
                    <p class="premium-note">Este documento organiza seus principais sinais, eixos de reconstrução e próximos passos recomendados de forma prática e personalizada.</p>
                </div>

                <!-- SUFICIÊNCIA INTERNA -->
                <div class="section">
                    <h2>🧠 Eu Sou Suficiente na Prática</h2>
                    <div class="accent-line"></div>
                    <div class="bridge-box">
                        <p><strong>${pdfSummary.enoughness.title}</strong></p>
                        <p>${pdfSummary.enoughness.body}</p>
                        <p><strong>Ajuste-chave:</strong> ${pdfSummary.enoughness.practicalShift}</p>
                        ${pdfSummary.enoughness.actions.map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                    </div>
                </div>

                <!-- NECESSIDADES PERSONALIZADAS -->
                <div class="section">
                    <h2>🧩 Necessidades Humanas e Momento Relacional</h2>
                    <div class="accent-line"></div>
                    <p><strong>Status informado:</strong> ${pdfSummary.needsContext.relationshipStatusLabel}</p>
                    <p>Esta leitura ajusta as 6 necessidades humanas ao seu momento atual, para evitar orientação genérica.</p>
                    <div class="pdf-two-column">
                        ${pdfSummary.needsContext.topNeeds.map(need => `
                            <div class="signal-card">
                                <h3>${need.title}</h3>
                                <p><strong>Leitura:</strong> ${need.reading}</p>
                                <p><strong>Ação prática:</strong> ${need.action}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- PAINEL RELACIONAL -->
                <div class="section">
                    <h2>❤️ Saúde Relacional</h2>
                    <div class="accent-line"></div>
                    <div class="pdf-two-column">
                        <div class="signal-card">
                            <h3>O que hoje afeta química, conexão e admiração</h3>
                            <ul class="signal-list">
                                ${pdfSummary.affectingSignals.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="signal-card">
                            <h3>O que fortalece cumplicidade e presença</h3>
                            <ul class="signal-list">
                                ${pdfSummary.strengtheningSignals.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                    <div class="bridge-box">
                        <p><strong>Leitura personalizada:</strong></p>
                        ${pdfSummary.relationshipReading.map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                    </div>
                </div>

                <!-- RECONSTRUÇÃO RELACIONAL -->
                <div class="section">
                    <h2>🛠️ Plano de Reconstrução Relacional</h2>
                    <div class="accent-line"></div>
                    <div class="timeframe-plan">
                        <h3>Movimentos prioritários</h3>
                        <div class="plan-content">
                            ${pdfSummary.relationalRebuildPlan.map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                        </div>
                    </div>
                    <div class="practical-tip">
                        <h4>Recomendação prática para esta fase</h4>
                        <p>${pdfSummary.relationalNextMove}</p>
                    </div>
                </div>

                <!-- INTEGRAÇÃO AFETIVA E PROFISSIONAL -->
                <div class="section">
                    <h2>🔗 Vida Afetiva e Vida Profissional</h2>
                    <div class="accent-line"></div>
                    <div class="bridge-box">
                        <p>${pdfSummary.emotionalProfessionalBridge}</p>
                        ${pdfSummary.bridgeNextMoves.map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                    </div>
                </div>

                <!-- SAÚDE MASCULINA -->
                <div class="section">
                    <h2>🧭 Saúde Masculina, Energia e Autocontrole</h2>
                    <div class="accent-line"></div>
                    <div class="bridge-box">
                        <p><strong>Perfil identificado:</strong> ${pdfSummary.masculineEnergy.title}</p>
                        <p><strong>Padrão dominante:</strong> ${pdfSummary.masculineEnergy.dominantPattern}</p>
                        <p>${pdfSummary.masculineEnergy.body}</p>
                        <p><strong>Impacto na vida pessoal e nos relacionamentos:</strong> ${pdfSummary.masculineEnergy.consequence}</p>
                        <p><strong>Risco de bloqueio:</strong> ${pdfSummary.masculineEnergy.risk}</p>
                        <p><strong>Força escondida:</strong> ${pdfSummary.masculineEnergy.hiddenStrength}</p>
                        <p><strong>Frase de direção pessoal:</strong> ${pdfSummary.masculineEnergy.directionPhrase}</p>
                    </div>
                    <div class="pdf-two-column">
                        <div class="signal-card">
                            <h3>Hábitos recomendados</h3>
                            <ul class="signal-list">
                                ${pdfSummary.masculineEnergy.habits.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="signal-card">
                            <h3>Plano de 7 dias</h3>
                            <ul class="signal-list">
                                ${pdfSummary.masculineEnergy.sevenDayPlan.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- DIRECIONAMENTO DE PROPÓSITO -->
                <div class="section">
                    <h2>🧭 Direcionamento de Propósito</h2>
                    <div class="accent-line"></div>
                    <div class="bridge-box">
                        <p><strong>${pdfSummary.vocationalInitial.title}</strong></p>
                        <p>${pdfSummary.vocationalInitial.body}</p>
                        <p><strong>Perfil dominante:</strong> ${pdfSummary.vocationalInitial.dominantProfile}</p>
                        <p><strong>Perfil secundário:</strong> ${pdfSummary.vocationalInitial.secondaryProfile}</p>
                        <p><strong>Talentos percebidos:</strong> ${pdfSummary.vocationalInitial.talents.join(', ')}</p>
                        <p><strong>Riscos de bloqueio:</strong> ${pdfSummary.vocationalInitial.blockingRisks.join(', ')}</p>
                        <p><strong>Ambiente favorável:</strong> ${pdfSummary.vocationalInitial.favorableEnvironment}</p>
                        <p><strong>Habilidade a desenvolver:</strong> ${pdfSummary.vocationalInitial.skillToDevelop}</p>
                        <p><strong>Próxima ação recomendada:</strong> ${pdfSummary.vocationalInitial.nextStep}</p>
                        <p><strong>Frase de direção pessoal:</strong> ${pdfSummary.vocationalInitial.directionPhrase}</p>
                    </div>
                    <div class="pdf-two-column">
                        <div class="signal-card">
                            <h3>Talentos percebidos</h3>
                            <ul class="signal-list">
                                ${pdfSummary.vocationalInitial.talents.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="signal-card">
                            <h3>Plano simples de 7 dias</h3>
                            <ul class="signal-list">
                                ${pdfSummary.vocationalInitial.nextSteps.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- PRÓXIMOS PASSOS -->
                <div class="section">
                    <h2>🚀 Próximos Passos Recomendados</h2>
                    <div class="accent-line"></div>
                    <div class="timeframe-plan seven-days-plan">
                        <h3>O que sustentar agora</h3>
                        <div class="plan-content">
                            ${pdfSummary.nextRecommendedSteps.map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                        </div>
                    </div>
                </div>

                <!-- REVISÃO DE CONCEITOS -->
                <div class="page-break"></div>
                <div class="section">
                    <h2>📚Revisão dos Conceitos</h2>
                    <div class="accent-line"></div>
                    <p>Esta seção apresenta um resumo de cada conceito explorado durante sua jornada. Releia com atenção para Fixar o aprendizado.</p>
                    ${conceptsReview}
                </div>

                <!-- GUIA PRÁTICO -->
                <div class="page-break"></div>
                <div class="section">
                    <h2>🚀 Guia Prático do Dia a Dia</h2>
                    <div class="accent-line"></div>
                    ${practicalGuide}
                </div>

                <!-- REFLEXÕES FINAIS -->
                <div class="section">
                    <h2>💭Perguntas para Reflexão Contínua</h2>
                    <div class="accent-line"></div>
                    <div class="reflection-question">
                        <strong>Hoje:</strong> Qual foi meu momento de maior presença esta semana?
                    </div>
                    <div class="reflection-question">
                        <strong>Esta semana:</strong> Em que momento eu me adaptei demais e perdi minha verdade?
                    </div>
                    <div class="reflection-question">
                        <strong>Próximos 7 dias:</strong> Qual ação do meu microplano vou praticar com consistência?
                    </div>
                    <div class="reflection-question">
                        <strong>Próximos 21 dias:</strong> Como minha postura mudou nos relacionamentos?
                    </div>
                </div>

                <!-- MENSAGEM FINAL -->
                <div class="closing-message">
                    <p><strong>Obrigado por embarcar nesta jornada de autoconhecimento.</strong></p>
                    <p>Lembre-se: transformação não acontece por insight isolado. Ela acontece por ação coerente, dia após dia.</p>
                    <p><em>"Seu poder não está em ser perfeito. Está em ser consistente."</em></p>
                </div>
            </body>
            </html>
        `);

        exportWindow.document.close();
        exportWindow.focus();
        exportWindow.print();
    }

    // Gerar revisão dos conceitos
    generateConceptsReview() {
        const conceitos = [
            {
                titulo: '1. Entendendo seus Padrões',
                resumo: 'Reconhecer padrões repetitivos é o primeiro passo para mudança. Sem julgamento, só clareza.',
                pontosChave: [
                    'Você identificou comportamentos que se repetem em seus relacionamentos',
                    'Insegurança, busca por validação e dificuldade em expressar necessidades são sinais importantes',
                    'O primeiro passo é sempre a consciência'
                ],
                conclusao: 'Você reconheceu seus padrões. A partir de agora, pode fazer escolhas diferentes.'
            },
            {
                titulo: '2. As 6 Necessidades Humanas',
                resumo: 'Certeza, variedade, significância, conexão, crescimento e contribuição. Quando estas estão desbalanceadas, criamos problemas.',
                pontosChave: [
                    'Seus padrões existem para atender necessidades não atendidas',
                    'Identificar quais necessidades estão carentes dá clareza para construir',
                    'Necessidades equilibradas = vida mais plena'
                ],
                conclusao: 'Você mapeou suas necessidades reais. Agora pode atendê-las de formas mais saudáveis.'
            },
            {
                titulo: '3. Identidade Equilibrada',
                resumo: 'Integrar força com vulnerabilidade, ação com presença. O problema é quando exageramos uma ou outra qualidade.',
                pontosChave: [
                    'Você identificou padrões como rigidez, passividade, fuga emocional ou controle excessivo',
                    'Equilíbrio não é ser "mais masculino" ou "mais feminino"',
                    'Energia masculina saudável traz direção, estrutura e decisão; energia feminina saudável traz abertura, sensibilidade e leveza',
                    'Polaridade funciona como bateria: polos diferentes não competem, criam circulação de energia quando existe respeito',
                    'Maturidade é integração: firmeza com calor, ação com presença'
                ],
                conclusao: 'Você reconhece sua armadura. A questão agora é: ela protege ou aprisiona?'
            },
            {
                titulo: '4. A Crença "Eu Não Sou Suficiente"',
                resumo: 'Essa crença age em silêncio mas cobra caro. Ela gera carência, medo, tolerância ao mínimo e dificuldade em sustentar verdade.',
                pontosChave: [
                    'A crença filtrou como você se posicionou no amor, trabalho e vida',
                    'Você trocou prova por presença em pelo menos uma área',
                    'Uma crença pode ser trocada quando você a reconhece e age diferente'
                ],
                conclusao: 'Você identificou onde a crença limita. O próximo passo é substituir prova por presença.'
            },
            {
                titulo: '5. Como Seus Padrões Impactam Seus Relacionamentos',
                resumo: 'Seu mundo interno aparece no externo. Namoro, casamento, atração, comunicação e trabalho sentem quando você perde presença, valor próprio e direção.',
                pontosChave: [
                    'Perder presença e valor próprio enfraquece atração e verdade relacional',
                    'Carência vira cobrança invisível. Dureza mata leveza. Passividade mata admiração',
                    'Desequilíbrio interno contamina amor, rotina e vida profissional',
                    'Química saudável cresce com presença, verdade, leveza e responsabilidade'
                ],
                conclusao: 'Você percebeu que o problema não é sentir. É deixar o desequilíbrio comandar seu jeito de amar e se posicionar.'
            },
            {
                titulo: '6. Retrato Relacional Prático',
                resumo: 'Depois da consciência geral, você mapeou os sinais mais concretos que já estão ativos nas suas relações e no trabalho.',
                pontosChave: [
                    'Você identificou onde os sinais estão mais fortes no amor, na convivência e na presença profissional',
                    'Seu retrato relacional ficou mais prático e mais útil para ação',
                    'Quanto mais cedo você reconhece o padrão, mais fácil fica corrigir a rota'
                ],
                conclusao: 'Você saiu da percepção geral e entrou num diagnóstico mais claro do que já está ativo hoje.'
            },
            {
                titulo: '7. Poder Pessoal e Ação',
                resumo: 'Autoconfiança não vem de pensamento positivo. Vem de ação consistente. Cada pequena ação gera evidência de que você é capaz.',
                pontosChave: [
                    'Você selecionou ações práticas para os próximos 7 dias',
                    'Microplanos criam novos padrões quando sustentados',
                    'Pequenas vitórias diárias constroem confiança real'
                ],
                conclusao: 'Você criou seu plano de ação. Consistência é mais importante que perfeição.'
            },
            {
                titulo: '8. Reconstrução e Direcionamento',
                resumo: 'Você tem clareza. Agora vem a ação. Reconstrução é um processo que exige consistência, responsabilidade e postura.',
                pontosChave: [
                    'Você escolheu um caminho: refletir, agir, buscar apoio ou planejar',
                    'Seu plano agora precisa proteger presença, valor próprio e coerência',
                    'O próximo passo é ação coerente'
                ],
                conclusao: 'Você chegou ao final com clareza. Agora a jornada continua na prática.'
            },
            {
                titulo: '9. Saúde Masculina, Energia e Autocontrole',
                resumo: 'Você observou como direção, hábitos, prazer imediato, foco e disciplina influenciam energia diária, autoconfiança, relacionamentos, trabalho e propósito.',
                pontosChave: [
                    'Energia masculina saudável é direção, presença, disciplina, domínio próprio e responsabilidade',
                    'Pequenas repetições diárias constroem ou enfraquecem identidade',
                    'Você recebeu um perfil de energia, hábitos recomendados e um plano simples de 7 dias'
                ],
                conclusao: 'Você não recupera sua força apenas pensando. Você recupera quando começa a se conduzir.'
            },
            {
                titulo: '10. Direcionamento de Propósito e Perfil de Ação',
                resumo: 'Sua direção prática responde ao seu estado interno. Nesta etapa, você recebeu uma leitura de inclinações, talentos percebidos, energia de ação e próximos passos coerentes com sua fase atual.',
                pontosChave: [
                    'Você identificou um perfil dominante e um perfil secundário de ação',
                    'Seu resultado considera energia predominante, talentos percebidos, riscos de bloqueio e habilidade a desenvolver',
                    'Este direcionamento funciona como bússola prática de reflexão, não como sentença'
                ],
                conclusao: 'Você saiu com um eixo de propósito e ação mais coerente com o momento que está vivendo.'
            }
        ];

        return conceitos.map(c => `
            <div class="concept-card">
                <h4>${c.titulo}</h4>
                <p>${c.resumo}</p>
                <ul>
                    ${c.pontosChave.map(p => `<li>${p}</li>`).join('')}
                </ul>
                <p class="key-takeaway">💡 Conclusão: ${c.conclusao}</p>
            </div>
        `).join('');
    }

    // Gerar guia prático
    generatePracticalGuide() {
        return `
            <div class="practical-tip">
                <h4>🌅 Rotina Matinal (5 minutos)</h4>
                <p>Antes de verificar o celular, reserve 5 minutos para:</p>
                <ul>
                    <li>Respirar fundo 3x</li>
                    <li>Perguntar-se: "Como estou me sentindo hoje?"</li>
                    <li>Definir 1 intenção clara para o seu comportamento no dia</li>
                </ul>
            </div>

            <div class="practical-tip">
                <h4>💬 Comunicação Consciente</h4>
                <p>Antes de falar em situações importantes:</p>
                <ul>
                    <li>Respire antes de reagir</li>
                    <li>Verifique: estou falando minha verdade ou tentando agradar?</li>
                    <li>Escuta Ativa: espere o outro terminar antes de elaborar sua resposta</li>
                </ul>
            </div>

            <div class="practical-tip">
                <h4>🚪 Limites Saudáveis</h4>
                <p>Quando alguém passar dos limites:</p>
                <ul>
                    <li>Reconheça o momento sem julgamento</li>
                    <li>Respire e decida com calma</li>
                    <li>Diga "não" com clareza e respeito</li>
                    <li>Mantenha sua posição sem culpa</li>
                </ul>
            </div>

            <div class="practical-tip">
                <h4>🪞 Técnica do Espelho (Transformação Identidade)</h4>
                <p>Uma vez por dia, olhe-se nos olhos no espelho por 2 minutos:</p>
                <ul>
                    <li>Reconheça a pessoa que passou por todos os desafios até aqui</li>
                    <li>Afirme: "Eu sou responsável pela minha reconstrução e digno de relacionamentos verdadeiros"</li>
                    <li>Observe qualquer desconforto e apenas respire através dele</li>
                </ul>
            </div>

            <div class="practical-tip">
                <h4>📝 Mapeamento de Gatilhos (Diário de Bordo)</h4>
                <p>Sempre que sentir uma emoção forte de raiva ou medo:</p>
                <ul>
                    <li>Anote: o que aconteceu? Qual foi o pensamento automático?</li>
                    <li>Pergunte: "Isso é um padrão antigo tentando me proteger ou é a realidade atual?"</li>
                    <li>Escolha uma resposta 10% mais consciente que a anterior</li>
                </ul>
            </div>

            <div class="practical-tip">
                <h4>⚖️ Equilíbrio de Necessidades</h4>
                <p>Escolha uma necessidade que deu "baixo score" no seu teste:</p>
                <ul>
                    <li>Pense em uma pequena ação para atendê-la hoje sem depender de ninguém</li>
                    <li>Exemplo: Se falta Variedade, mude o caminho para o trabalho ou experimente um sabor novo</li>
                </ul>
            </div>

            <div class="practical-tip">
                <h4>🔄 Padrões de Recuperação</h4>
                <p>Ao notar que agiu por carência ou dureza excessiva:</p>
                <ul>
                    <li>Não se julgue - você está em fase de aprendizado</li>
                    <li>Observe o momento com curiosidade</li>
                    <li>Pergunte: "O que eu preciso agora?"</li>
                    <li>Ajuste um pequeno hábito e continue</li>
                </ul>
            </div>

            <div class="practical-tip">
                <h4>🤝 Presença Antes da Conversa Difícil</h4>
                <p>Antes de uma conversa importante no amor, em casa ou no trabalho:</p>
                <ul>
                    <li>Pare por 60 segundos e observe se você está indo para se defender, agradar ou controlar</li>
                    <li>Nomeie em uma frase o que você realmente quer preservar: verdade, respeito, clareza ou acordo</li>
                    <li>Entre na conversa com menos pressa e mais presença</li>
                </ul>
            </div>

            <div class="practical-tip">
                <h4>✨ Leveza e Cumplicidade</h4>
                <p>Relação saudável não vive só de conversa difícil. Ela também precisa respirar:</p>
                <ul>
                    <li>Crie um momento simples de presença sem cobrança: caminhar, rir, ouvir, cozinhar, sentar junto</li>
                    <li>Observe se você está trazendo peso demais para toda interação</li>
                    <li>Leveza madura não é fugir do problema; é lembrar que a relação também precisa de vida</li>
                </ul>
            </div>

            <div class="practical-tip">
                <h4>📅 Check-in Semanal</h4>
                <p>Reserve 30 minutos no domingo para:</p>
                <ul>
                    <li>Revisar a semana: o que funcionou na sua nova postura?</li>
                    <li>Identificar padrões que apareceram</li>
                    <li>Ajustar o microplano se necessário</li>
                    <li>Planejar a próxima semana com intenção renovada</li>
                </ul>
            </div>
        `;
    }

    // Reiniciar jornada
    resetJourney() {
        if (confirm('Deseja realmente reiniciar sua jornada? Todos os dados serão perdidos.')) {
            this.state = StateManager.resetAppState();
            this.navigateTo('welcome');
        }
    }

    // ===== HELPERS DE MISSÃO =====

    // Verificar se missão está desbloqueada (desbloqueio linear)
    isMissionUnlocked(missionId) {
        const mission = this.state.missions[missionId];
        if (mission?.completed) return true;

        // Missão 1 sempre desbloqueada
        if (missionId === 1) return true;
        
        // Demais missões desbloqueadas se a anterior foi completa
        const previousMissionId = missionId - 1;
        const previousMission = this.state.missions[previousMissionId];
        
        return previousMission && previousMission.completed;
    }

    // Calcular XP baseado em progresso e badges
    calculateXP() {
        const completed = this.state.progress.completedMissions;
        const totalXP = completed.reduce((sum, missionId) => sum + (MISSION_XP[missionId] || 0), 0);
        return totalXP;
    }

    // Obter XP da missão atual
    getMissionXP(missionId) {
        return MISSION_XP[missionId] || 0;
    }

    // Marcar missão como completada
    completeMission(missionId) {
        const mission = this.getMission(missionId);
        if (mission) {
            mission.completed = true;
            const completed = this.state.progress.completedMissions;
            if (!completed.includes(missionId)) {
                completed.push(missionId);
            }
            this.state = StateManager.updateProgress(this.state);
            this.saveState();
        }
    }

    // Verificar se todas missões foram completadas
    isJourneyComplete() {
        const missions = this.state.missions;
        return Object.values(missions).every(m => m.completed);
    }

    // ===== HELPERS DE RESPOSTAS =====

    // Salvar resposta de uma missão
    saveAnswer(missionId, answer) {
        this.state.answers[`mission_${missionId}`] = {
            answer: answer,
            savedAt: new Date().toISOString()
        };
        this.saveState();
    }

    // Obter resposta de uma missão
    getAnswer(missionId) {
        const key = `mission_${missionId}`;
        return this.state.answers[key] || null;
    }

    // ===== HELPERS DE BADGES =====

    // Desbloquear badge
    unlockBadge(badgeKey) {
        if (this.state.badges[badgeKey] !== undefined) {
            this.state.badges[badgeKey] = true;
            this.saveState();
            return true;
        }
        return false;
    }

    // Verificar badges de progresso
    checkBadges() {
        const completed = this.state.progress.completedMissions.length;

        if (completed >= 1 && !this.state.badges.firstStep) {
            this.unlockBadge('firstStep');
        }

        if (completed >= Math.ceil(this.getTotalMissions() / 2) && !this.state.badges.halfway) {
            this.unlockBadge('halfway');
        }

        if (this.isJourneyComplete() && !this.state.badges.completed) {
            this.unlockBadge('completed');
        }
    }

    checkConsistencyBadge() {
        const lastAccessAt = this.state.user.lastAccessAt;
        const completed = this.state.progress.completedMissions.length;

        if (!lastAccessAt || completed === 0 || this.state.badges.consistency) {
            return;
        }

        const msInDay = 1000 * 60 * 60 * 24;
        const daysSinceLastAccess = (Date.now() - new Date(lastAccessAt).getTime()) / msInDay;

        if (daysSinceLastAccess >= 7) {
            this.unlockBadge('consistency');
            this.state = StateManager.getAppState();
        }
    }
}

// ===== INICIALIZAR QUANDO DOM ESTIVER PRONTO =====
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
