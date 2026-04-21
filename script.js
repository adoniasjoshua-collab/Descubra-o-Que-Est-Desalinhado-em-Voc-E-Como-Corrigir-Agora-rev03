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
        content: 'Todos nós temos ambas as qualidades dentro. O problema começa quando reprimimos uma ou exageramos a outra. Alguns ficam duros demais (desconectados). Outros ficam muito moles (sem ação). A maturidade é o equilíbrio.',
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
            'No futuro, ela espalha dúvida sobre amor, profissão, postura e merecimento.'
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
                        text: 'Você percebe que ansiedade, carência ou medo de rejeição roubam sua leveza e sua atração.',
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
                title: 'Casamento, convivência e comunicação',
                description: 'Olhe para a rotina, a admiração, a leveza e o jeito como vocês se tratam no dia a dia.',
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
                title: 'Vida profissional e direção',
                description: 'Olhe para seu posicionamento, sua autoridade e o custo de carregar o desequilíbrio interno para o trabalho.',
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
        rewardDescription: 'Jornada completada com intencionalidade'
    },
    9: {
        title: 'Direcionamento vocacional final',
        subtitle: 'Onde sua força precisa ser investida agora?',
        intro: 'Antes de encerrar sua jornada, vamos transformar sua percepção atual em um direcionamento vocacional inicial. Não é uma verdade absoluta e nem um teste clínico. É uma leitura prática para ajudar você a perceber para onde sua energia pode render mais agora.',
        content: 'Seu trabalho também responde ao seu momento interno. Quando existe mais clareza, você para de se espalhar e começa a escolher melhor onde investir tempo, força e talento. A ideia aqui é simples: identificar inclinações, momento e caminhos que fazem sentido para a fase que você está vivendo.',
        questionType: 'vocational-assessment',
        supportingPoints: [
            'Direção profissional madura nasce de clareza, não de ansiedade.',
            'Seu melhor próximo passo precisa respeitar seu momento, sua energia e o que você consegue sustentar agora.',
            'O foco não é achar a profissão perfeita. É enxergar um eixo inicial mais coerente com você.',
            'Use este resultado como bússola de reflexão, não como sentença.'
        ],
        questions: [
            {
                id: 'energy',
                text: 'O que mais ativa sua energia de um jeito bom?',
                options: [
                    { id: 'lead_move', label: 'Organizar pessoas, decidir e puxar direção', profiles: ['leadership'] },
                    { id: 'care_support', label: 'Cuidar, apoiar e fortalecer pessoas', profiles: ['care'] },
                    { id: 'speak_connect', label: 'Falar, explicar, influenciar e conectar', profiles: ['communication'] },
                    { id: 'deliver_execute', label: 'Executar, fazer acontecer e sustentar rotina', profiles: ['execution'] },
                    { id: 'create_express', label: 'Criar, imaginar, dar forma e expressar ideias', profiles: ['creative'] },
                    { id: 'rebuild_reset', label: 'Reorganizar a vida, recomeçar e colocar base no lugar', profiles: ['rebuild'] }
                ]
            },
            {
                id: 'style',
                text: 'Quando precisa agir, qual jeito mais combina com você?',
                options: [
                    { id: 'style_lead', label: 'Assumo a frente e dou direção', profiles: ['leadership'] },
                    { id: 'style_care', label: 'Percebo necessidades e gero acolhimento', profiles: ['care'] },
                    { id: 'style_comm', label: 'Traduzo ideias e mobilizo pessoas', profiles: ['communication'] },
                    { id: 'style_exec', label: 'Organizo etapas e sustento consistência', profiles: ['execution'] },
                    { id: 'style_creative', label: 'Penso diferente e encontro novas formas', profiles: ['creative'] },
                    { id: 'style_rebuild', label: 'Primeiro arrumo a base para depois crescer', profiles: ['rebuild'] }
                ]
            },
            {
                id: 'moment',
                text: 'Seu momento hoje está pedindo mais o quê?',
                options: [
                    { id: 'moment_rebuild', label: 'Recomeço, estabilidade e reorganização', profiles: ['rebuild'], moment: 'rebuild' },
                    { id: 'moment_exec', label: 'Rotina melhor, disciplina e constância', profiles: ['execution'], moment: 'develop' },
                    { id: 'moment_care', label: 'Conexão, utilidade e presença com pessoas', profiles: ['care'], moment: 'connect' },
                    { id: 'moment_comm', label: 'Posicionamento, exposição e comunicação', profiles: ['communication'], moment: 'express' },
                    { id: 'moment_create', label: 'Espaço para criar e tirar ideia do papel', profiles: ['creative'], moment: 'express' },
                    { id: 'moment_lead', label: 'Mais protagonismo, decisão e liderança', profiles: ['leadership'], moment: 'lead' }
                ]
            },
            {
                id: 'skills',
                text: 'Qual habilidade você sente que já aparece em você, mesmo sem estar perfeita?',
                options: [
                    { id: 'skill_lead', label: 'Tomar decisão e enxergar o todo', profiles: ['leadership'] },
                    { id: 'skill_care', label: 'Ouvir bem e gerar confiança', profiles: ['care'] },
                    { id: 'skill_comm', label: 'Explicar, vender ideia ou inspirar', profiles: ['communication'] },
                    { id: 'skill_exec', label: 'Cumprir, organizar e manter padrão', profiles: ['execution'] },
                    { id: 'skill_creative', label: 'Criar conceito, estética ou solução', profiles: ['creative'] },
                    { id: 'skill_rebuild', label: 'Recuperar estrutura depois do caos', profiles: ['rebuild'] }
                ]
            },
            {
                id: 'desire',
                text: 'Que tipo de caminho volta na sua cabeça com frequência?',
                options: [
                    { id: 'desire_lead', label: 'Conduzir projetos, equipes ou decisões', profiles: ['leadership'] },
                    { id: 'desire_care', label: 'Trabalhar ajudando pessoas de forma útil', profiles: ['care'] },
                    { id: 'desire_comm', label: 'Viver de comunicação, influência ou ensino', profiles: ['communication'] },
                    { id: 'desire_exec', label: 'Construir algo sólido com método e consistência', profiles: ['execution'] },
                    { id: 'desire_creative', label: 'Expressar ideias, estética ou criatividade', profiles: ['creative'] },
                    { id: 'desire_rebuild', label: 'Encontrar um recomeço mais coerente para minha vida', profiles: ['rebuild'] }
                ]
            },
            {
                id: 'clarity',
                text: 'Qual frase descreve melhor seu grau de clareza hoje?',
                options: [
                    { id: 'clarity_high', label: 'Já sei mais ou menos para onde quero ir e preciso estruturar melhor', clarity: 'alta', profiles: ['execution', 'leadership'] },
                    { id: 'clarity_mid', label: 'Tenho pistas boas, mas ainda preciso testar e ganhar confiança', clarity: 'media', profiles: ['communication', 'creative'] },
                    { id: 'clarity_low', label: 'Ainda estou me reorganizando e preciso de direção inicial', clarity: 'baixa', profiles: ['rebuild'] },
                    { id: 'clarity_people', label: 'Sei que meu caminho passa por gente, conexão e utilidade', clarity: 'media', profiles: ['care'] }
                ]
            }
        ],
        reward: '180 XP',
        rewardDescription: 'Direcionamento vocacional inicial integrado ao seu plano final'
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
    9: 180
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
                name: null
            },
            progress: {
                currentMission: 0,
                completedMissions: [],
                totalProgress: 0
            },
            missions: {
                1: { id: 1, title: 'Entendendo seu momento', completed: false, startedAt: null },
                2: { id: 2, title: 'As 6 necessidades humanas', completed: false, startedAt: null },
                3: { id: 3, title: 'Masculinidade e feminilidade saudáveis', completed: false, startedAt: null },
                4: { id: 4, title: '"Eu não sou suficiente"', completed: false, startedAt: null },
                5: { id: 5, title: 'Como seus padrões estão impactando seus relacionamentos', completed: false, startedAt: null },
                6: { id: 6, title: 'Retrato relacional prático', completed: false, startedAt: null },
                7: { id: 7, title: 'Poder pessoal e autoconfiança', completed: false, startedAt: null },
                8: { id: 8, title: 'Plano de reconstrução', completed: false, startedAt: null },
                9: { id: 9, title: 'Direcionamento vocacional final', completed: false, startedAt: null }
            },
            answers: {},
            badges: {
                firstStep: false,
                halfway: false,
                completed: false,
                consistency: false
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
                vocationalDirection: null,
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
            const completedMissions = (merged.progress?.completedMissions || []).map(id => id >= 5 ? id + 1 : id);
            const currentMission = (merged.progress?.currentMission || 0) >= 5
                ? merged.progress.currentMission + 1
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
                    ...(savedState.missions?.[8] || defaultState.missions[9]),
                    id: 9,
                    title: defaultState.missions[9].title
                }
            };

            merged.answers = {
                ...(savedState.answers || {})
            };

            if (savedState.answers?.mission_8) {
                merged.answers.mission_9 = savedState.answers.mission_8;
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

        const totalMissions = Object.keys(defaultState.missions).length;
        if (merged.progress.currentMission > totalMissions) {
            merged.progress.currentMission = totalMissions;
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
            consistency: { name: 'Consistência', emoji: '🔥', desc: 'Reabrir após 7 dias' }
        };

        const totalBadges = Object.keys(badges).length;
        const unlockedCount = Object.values(badges).filter(b => b).length;
        const unlockedBadges = Object.entries(badges)
            .filter(([_, unlocked]) => unlocked)
            .map(([key, _]) => {
                const data = badgeData[key];
                return `<div class="badge-item-container" title="${data.desc}">
                    <span class="badge-item">${data.emoji}</span>
                    <span class="badge-name">${data.name}</span>
                </div>`;
            })
            .join('');

        const lockedBadges = Object.entries(badges)
            .filter(([_, unlocked]) => !unlocked)
            .map(([key, _]) => {
                const data = badgeData[key];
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
        } else if (missionData.questionType === 'vocational-assessment') {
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
                <p class="action-plan-instruction">Responda com leveza e honestidade. O objetivo aqui é ganhar direção inicial, não se colocar em uma caixa.</p>
                <div class="assessment-container" id="vocational-assessment-container">
                    ${questionsHtml}
                </div>

                <div class="feedback-container" id="feedback-container" style="display: none;">
                    <div class="feedback-message" id="feedback-message"></div>
                    <div class="reward-display" id="reward-display"></div>
                </div>

                <button class="btn btn-primary btn-complete-mission" id="btn-complete-mission">
                    Ver meu direcionamento vocacional inicial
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
        
        if (missionData && missionData.questionType !== 'assessment' && missionData.questionType !== 'assessment-needs' && missionData.questionType !== 'assessment-identity' && missionData.questionType !== 'relationship-awareness' && missionData.questionType !== 'relationship-impact' && missionData.questionType !== 'action-plan' && missionData.questionType !== 'vocational-assessment') {
            const optionInputs = document.querySelectorAll('.option-input');
            optionInputs.forEach(input => {
                input.addEventListener('change', () => this.showFeedback());
            });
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

        if (missionData.questionType === 'vocational-assessment') {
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

    // Analisar necessidades da Missão 2
    calculateMission2Needs(answers) {
        if (!answers || typeof answers !== 'object') return null;

        const needsAnalysis = {};
        const missionData = MissionContent[2];

        // Criar map de scores
        missionData.needs.forEach(need => {
            needsAnalysis[need.id] = {
                score: answers[need.id] || 0,
                title: need.title
            };
        });

        // Ordenar por score (maior = mais deficiente)
        const sorted = Object.entries(needsAnalysis)
            .sort(([_, a], [__, b]) => b.score - a.score)
            .slice(0, 3); // Pega top 3

        const topThree = sorted.map(([id, data]) => ({
            id,
            title: data.title,
            score: data.score
        }));

        return {
            allNeeds: needsAnalysis,
            topThree: topThree,
            averageScore: Object.values(needsAnalysis).reduce((sum, n) => sum + n.score, 0) / 6
        };
    }

    // Gerar feedback dinâmico da Missão 2
    generateMission2Feedback(needsAnalysis) {
        const topNeeds = needsAnalysis.topThree.map(n => `${n.title} (${n.score}/5)`).join(' • ');
        const average = needsAnalysis.averageScore.toFixed(1);

        if (average >= 3.5) {
            return {
                level: 'alto',
                title: 'Deficiência Severa de Necessidades',
                message: `Você está numa situação crítica: ${topNeeds}. Essas áreas vazias estão causando o sofrimento em seus relacionamentos. A boa notícia: a partir de agora você sabe o que procurar.`,
                insight: 'Seus padrões destrutivos são tentativas de compensar essas necessidades não atendidas.'
            };
        } 
        else if (average >= 2.5) {
            return {
                level: 'moderado',
                title: 'Necessidades Importantes Desatendidas',
                message: `Você tem buracos em: ${topNeeds}. Isso explica muito do que sente. Agora você pode ser intencional em atender essas necessidades.`,
                insight: 'O caminho para a saúde passa por reconhecer o que realmente você precisa.'
            };
        } 
        else {
            return {
                level: 'baixo',
                title: 'Necessidades Relativamente Balanceadas',
                message: `Você está mais equilibrado que o comum. Mesmo assim, há espaço: ${topNeeds}. Ótimo ponto de partida.`,
                insight: 'Você já tem uma base sólida. Agora é sobre otimizar.'
            };
        }
    }

    generateBeliefImpactSummary(beliefImpact) {
        const summaryMap = {
            relationships: {
                title: 'A crença está afetando seu amor',
                body: 'Você tende a ler valor próprio pela resposta do outro. Isso pode gerar carência, tolerância ao mínimo, medo de desagradar e dificuldade em sustentar verdade.',
                practicalShift: 'Seu eixo de reconstrução aqui é: respeito próprio, limite calmo e presença sem mendigar validação.'
            },
            work: {
                title: 'A crença está afetando sua postura profissional',
                body: 'Seu valor pode estar ficando refém de performance, comparação e aprovação. Isso enfraquece autoridade, clareza e iniciativa.',
                practicalShift: 'Seu eixo de reconstrução aqui é: posicionamento, constância e coragem para ocupar espaço.'
            },
            selfworth: {
                title: 'A crença está afetando sua base interna',
                body: 'A cobrança interna ficou maior do que o respeito por si. Quando isso acontece, toda área da vida perde estabilidade.',
                practicalShift: 'Seu eixo de reconstrução aqui é: dignidade interna, autoverdade e constância em pequenas promessas.'
            },
            all: {
                title: 'A crença está espalhada pela sua vida',
                body: 'Amor, trabalho, autoestima e escolhas estão sendo filtrados por uma lente de insuficiência. Isso pede reconstrução mais intencional.',
                practicalShift: 'Seu eixo de reconstrução aqui é: trocar prova por presença, culpa por responsabilidade e medo por direção.'
            }
        };

        return summaryMap[beliefImpact?.area] || {
            title: 'Sua crença central pede atenção',
            body: 'Existe uma área importante da sua vida sendo impactada pela sensação de insuficiência.',
            practicalShift: 'Comece observando onde você diminui sua presença para tentar ser aceito.'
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

    calculateMission9VocationalDirection(answers) {
        if (!answers || typeof answers !== 'object') return null;

        const missionData = MissionContent[9];
        const profileScores = {
            leadership: 0,
            care: 0,
            communication: 0,
            execution: 0,
            creative: 0,
            rebuild: 0
        };

        let clarityLevel = 'media';
        let currentMoment = 'explorar';
        const chosenLabels = {};

        missionData.questions.forEach(question => {
            const selectedId = answers[question.id];
            const selectedOption = question.options.find(option => option.id === selectedId);
            if (!selectedOption) return;

            chosenLabels[question.id] = selectedOption.label;

            (selectedOption.profiles || []).forEach(profileId => {
                profileScores[profileId] = (profileScores[profileId] || 0) + 1;
            });

            if (selectedOption.clarity) {
                clarityLevel = selectedOption.clarity;
            }

            if (selectedOption.moment) {
                currentMoment = selectedOption.moment;
            }
        });

        const rankedProfiles = Object.entries(profileScores)
            .sort(([, a], [, b]) => b - a)
            .map(([id, score]) => ({ id, score }));

        const primaryProfile = rankedProfiles[0];
        const supportProfile = rankedProfiles.find(profile => profile.id !== primaryProfile?.id) || rankedProfiles[1];

        const profileMap = {
            leadership: {
                id: 'leadership',
                legacyArea: 'lead',
                title: 'Perfil de liderança e direção',
                summary: 'Você tende a render melhor quando assume frente, organiza direção, enxerga o todo e sustenta decisão.',
                paths: ['liderança de equipe', 'coordenação', 'gestão', 'negócios próprios', 'condução de projetos'],
                nextSteps: [
                    'Escolha uma responsabilidade concreta para liderar melhor nos próximos 30 dias.',
                    'Fortaleça decisão, comunicação clara e senso de prioridade.',
                    'Evite querer liderar tudo ao mesmo tempo; liderança madura também sabe focar.'
                ]
            },
            care: {
                id: 'care',
                legacyArea: 'develop',
                title: 'Perfil de cuidado e conexão',
                summary: 'Você tende a gerar valor quando escuta, acolhe, fortalece pessoas e cria vínculos de confiança.',
                paths: ['atendimento', 'educação', 'mentoria', 'suporte humano', 'serviços de cuidado e relacionamento'],
                nextSteps: [
                    'Observe onde sua capacidade de cuidado pode virar entrega útil e sustentável.',
                    'Transforme sensibilidade em método, para não viver só de boa intenção.',
                    'Cuide sem se abandonar; vínculo saudável também precisa de limite.'
                ]
            },
            communication: {
                id: 'communication',
                legacyArea: 'express',
                title: 'Perfil de comunicação e influência',
                summary: 'Você tende a prosperar quando traduz ideias, conecta pessoas, movimenta conversas e gera clareza pelo que fala.',
                paths: ['vendas', 'conteúdo', 'ensino', 'comunicação', 'marketing', 'posicionamento de marca'],
                nextSteps: [
                    'Treine sua voz em contextos reais: conversas, conteúdos, apresentações ou vendas.',
                    'Organize melhor sua mensagem para não depender só do improviso.',
                    'Influência saudável nasce de verdade, utilidade e presença.'
                ]
            },
            execution: {
                id: 'execution',
                legacyArea: 'develop',
                title: 'Perfil de execução e consistência',
                summary: 'Você tende a render melhor quando há processo, constância, responsabilidade e entrega bem feita.',
                paths: ['operações', 'gestão de rotina', 'produção', 'áreas administrativas', 'execução de projetos'],
                nextSteps: [
                    'Escolha uma habilidade central e fortaleça repetição com método.',
                    'Use sua constância como ativo, não como prisão.',
                    'Seu crescimento costuma acontecer mais por disciplina do que por pressa.'
                ]
            },
            creative: {
                id: 'creative',
                legacyArea: 'express',
                title: 'Perfil criativo e expressão',
                summary: 'Você tende a gerar valor quando pode imaginar, criar novas formas, comunicar estética ou transformar ideia em experiência.',
                paths: ['design', 'criação', 'estética', 'conteúdo autoral', 'produtos criativos', 'solução de problemas'],
                nextSteps: [
                    'Pare de esperar o cenário ideal e produza um teste pequeno do que você quer criar.',
                    'Criação madura precisa de espaço, mas também de rotina mínima.',
                    'Transforme inspiração em portfólio, amostra ou entrega visível.'
                ]
            },
            rebuild: {
                id: 'rebuild',
                legacyArea: 'rebuild',
                title: 'Perfil de reconstrução e recomeço',
                summary: 'Seu momento sugere que o mais inteligente agora é reorganizar base, clareza, energia e direção antes de expandir demais.',
                paths: ['recolocação com estratégia', 'reorganização profissional', 'retomada de rotina', 'transição de carreira com base forte'],
                nextSteps: [
                    'Organize rotina, energia, prioridades e ambiente antes de se cobrar grandes saltos.',
                    'Volte a confiar em si por meio de constância pequena e repetida.',
                    'Recomeço não é atraso; pode ser a base certa para crescer melhor depois.'
                ]
            }
        };

        const currentMomentMap = {
            rebuild: 'Momento de reconstrução e recomeço',
            develop: 'Momento de desenvolvimento e constância',
            connect: 'Momento de conexão e utilidade',
            express: 'Momento de expressão e visibilidade',
            lead: 'Momento de direção e protagonismo',
            explorar: 'Momento de exploração com mais observação'
        };

        const clarityMap = {
            alta: 'clareza mais alta',
            media: 'clareza em construção',
            baixa: 'clareza inicial'
        };

        const primary = profileMap[primaryProfile?.id] || profileMap.rebuild;
        const support = profileMap[supportProfile?.id] || null;
        const recurringDesire = chosenLabels.desire || 'ganhar mais clareza sobre seu próximo passo';

        return {
            area: primary.legacyArea,
            label: primary.title,
            primaryProfile: primary,
            supportProfile: support,
            scores: profileScores,
            clarityLevel,
            clarityLabel: clarityMap[clarityLevel] || clarityMap.media,
            currentMoment,
            currentMomentLabel: currentMomentMap[currentMoment] || currentMomentMap.explorar,
            recurringDesire,
            energyLabel: chosenLabels.energy || '',
            styleLabel: chosenLabels.style || '',
            skillLabel: chosenLabels.skills || '',
            suggestedPaths: primary.paths,
            nextSteps: primary.nextSteps,
            analyzedAt: new Date().toISOString()
        };
    }

    generateMission9Feedback(vocationalDirection) {
        if (!vocationalDirection?.primaryProfile) {
            return {
                title: 'Seu direcionamento inicial ainda está em observação',
                message: 'Seu resultado sugere que você ainda está organizando base e clareza antes de definir um eixo profissional mais evidente.',
                actionable: 'Repare no que te dá energia real, no que você sustenta melhor e no tipo de entrega que mais combina com seu momento.'
            };
        }

        return {
            title: vocationalDirection.primaryProfile.title,
            message: `${vocationalDirection.primaryProfile.summary} Seu momento atual aponta para ${vocationalDirection.currentMomentLabel.toLowerCase()}, com ${vocationalDirection.clarityLabel}.`,
            actionable: vocationalDirection.nextSteps?.[0] || 'Escolha um próximo passo pequeno e consistente.'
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
                nextStep: vocationalDirection.nextSteps?.[0] || 'Escolha um eixo inicial e sustente por algumas semanas.',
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
            body: 'Seu próximo passo profissional precisa de mais observação e consistência.',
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
        const vocationalDirection = state.result.vocationalDirection || {};

        const interpretation = this.interpretDiagnosticData(situation, needs, identity, microplan, beliefImpact, relationshipAwareness, relationshipImpact, vocationalDirection);
        const actionPlan = this.generateActionPlan(needs, identity, microplan, relationshipImpact, beliefImpact, vocationalDirection);
        const beliefSummary = this.generateBeliefImpactSummary(beliefImpact);
        const relationshipAwarenessSummary = this.generateRelationshipAwarenessSummary(relationshipAwareness);
        const relationshipSummary = this.generateRelationshipConsultingSummary(relationshipImpact, beliefImpact, vocationalDirection);
        const relationalReconstruction = this.generateRelationalReconstructionSummary(identity, beliefImpact, relationshipImpact);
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
                        <div class="metric-label">Conquistas: ${Object.values(state.badges).filter(b => b).length}/4</div>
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

            <div class="diagnostic-section belief-section">
                <h2>🧠 Crença Central em Ação</h2>
                <div class="pattern-insight">
                    <p><strong>${beliefSummary.title}</strong></p>
                    <p>${beliefSummary.body}</p>
                    <p><strong>Ajuste-chave:</strong> ${beliefSummary.practicalShift}</p>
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

            <div class="diagnostic-section vocational-section">
                <h2>🧭 Direcionamento Vocacional</h2>
                <div class="pattern-insight">
                    <p><strong>${vocationalSummary.title}</strong></p>
                    <p>${vocationalSummary.body}</p>
                    <p><strong>Momento atual:</strong> ${vocationalSummary.currentMoment}</p>
                    <p><strong>Grau de clareza:</strong> ${vocationalSummary.clarity}</p>
                    <p><strong>Desejo recorrente:</strong> ${vocationalSummary.recurringDesire}</p>
                    <p><strong>Próximo passo:</strong> ${vocationalSummary.nextStep}</p>
                </div>
                <div class="relationship-diagnostic-grid">
                    <div class="diagnostic-mini-card diagnostic-mini-card-growth">
                        <h3>Caminhos com mais aderência agora</h3>
                        <div class="plan-content">
                            ${(vocationalSummary.suggestedPaths || []).slice(0, 3).map(item => `<div class="plan-item">• ${item}</div>`).join('')}
                        </div>
                    </div>
                    <div class="diagnostic-mini-card diagnostic-mini-card-neutral">
                        <h3>Próximos passos de teste</h3>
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
                vocationalBridge,
                vocationalSummary,
                actionPlan
            }
        };
    }

    generatePdfPremiumSummary(diagnostic) {
        const summaries = diagnostic?.summaries || {};
        const relationshipAwarenessSummary = summaries.relationshipAwarenessSummary || {};
        const relationshipSummary = summaries.relationshipSummary || {};
        const relationalReconstruction = summaries.relationalReconstruction || {};
        const vocationalBridge = summaries.vocationalBridge || {};
        const vocationalSummary = summaries.vocationalSummary || {};
        const actionPlan = summaries.actionPlan || {};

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
            ...(actionPlan.today || []),
            ...(relationshipSummary.recommendations || []),
            ...(vocationalSummary.nextSteps || []),
            ...(actionPlan.sevenDays || [])
        ], 6);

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
            vocationalInitial: {
                title: vocationalSummary.title || 'Direcionamento vocacional inicial',
                body: vocationalSummary.body || 'Seu resultado vocacional inicial sugere um eixo para explorar com mais consciência.',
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
    interpretDiagnosticData(situation, needs, identity, microplan, beliefImpact, relationshipAwareness, relationshipImpact, vocationalDirection = {}) {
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
    generateActionPlan(needs, identity, microplan, relationshipImpact, beliefImpact, vocationalDirection = {}) {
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
        
        // PRÓXIMOS 7 DIAS
        if (microplan && microplan.actions) {
            microplan.actions.forEach(action => {
                sevenDays.push(`${action.title} (${action.frequencyDisplay})`);
            });
        }
        if (relationshipImpact?.recommendations?.length) {
            sevenDays.push(...relationshipImpact.recommendations.slice(0, 2));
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
            twentyOneDays.push(`Sustente seu eixo vocacional atual: ${vocationalDirection.label.toLowerCase()}`);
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
                title: `Seu desequilíbrio já está cobrando preço em ${primaryArea}`,
                message: `Hoje ficou claro que ${patternLabel} não está afetando só seu emocional. Isso já mexe com atração, leveza, admiração, comunicação e até sua presença profissional.`,
                actionable: firstRecommendation,
                chemistryInsight: relationshipAwareness.chemistryInsight
            };
        }

        if (relationshipAwareness.severity === 'moderado') {
            return {
                level: 'moderado',
                title: `Você já sente o impacto em ${primaryArea}`,
                message: `Seu resultado mostra sinais reais de que seu mundo interno está entrando na relação. A boa notícia é que isso ainda pode ser corrigido com verdade, presença e postura.`,
                actionable: firstRecommendation,
                chemistryInsight: relationshipAwareness.chemistryInsight
            };
        }

        return {
            level: 'baixo',
            title: `Existe alerta importante em ${primaryArea}`,
            message: 'Seu resultado ainda mostra uma base razoável, mas já existem sinais de que sua presença pode melhorar para proteger atração, respeito e conexão.',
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

        if (missionData?.questionType === 'vocational-assessment' && !answer) {
            alert('Responda todas as perguntas para receber seu direcionamento vocacional inicial');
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
                analyzedAt: new Date().toISOString()
            });
            
            feedbackHtml = `
                <div class="mission2-feedback feedback-${feedback.level}">
                    <h3 class="feedback-title">${feedback.title}</h3>
                    <p class="feedback-body">${feedback.message}</p>
                    <p class="feedback-insight">💡 ${feedback.insight}</p>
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
                    <p class="feedback-insight">🎯 O próximo passo agora é alinhar essa reconstrução com sua direção vocacional.</p>
                </div>
            `;
        }
        else if (missionId === 9) {
            const vocationalDirection = this.calculateMission9VocationalDirection(answer);
            const feedback = this.generateMission9Feedback(vocationalDirection);

            this.updateState('result.vocationalDirection', {
                ...vocationalDirection
            });

            feedbackHtml = `
                <div class="mission6-feedback feedback-final">
                    <h3 class="feedback-title">${feedback.title}</h3>
                    <p class="feedback-body">${feedback.message}</p>
                    <p class="feedback-body"><strong>Direção prática:</strong> ${feedback.actionable}</p>
                    <p class="feedback-body"><strong>Momento atual:</strong> ${vocationalDirection.currentMomentLabel}</p>
                    <p class="feedback-body"><strong>Clareza:</strong> ${vocationalDirection.clarityLabel}</p>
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

        this.updateState('user.name', userName || null);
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
                            <h3>Vocacional inicial</h3>
                            <p><strong>${pdfSummary.vocationalInitial.title}</strong></p>
                            <p>${pdfSummary.vocationalInitial.currentMoment} com ${pdfSummary.vocationalInitial.clarity}.</p>
                        </div>
                    </div>
                    <p class="premium-note">Este documento organiza seus principais sinais, eixos de reconstrução e próximos passos recomendados de forma prática e personalizada.</p>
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

                <!-- DIRECIONAMENTO VOCACIONAL -->
                <div class="section">
                    <h2>🧭 Resultado Vocacional Inicial</h2>
                    <div class="accent-line"></div>
                    <div class="bridge-box">
                        <p><strong>${pdfSummary.vocationalInitial.title}</strong></p>
                        <p>${pdfSummary.vocationalInitial.body}</p>
                        <p><strong>Momento atual:</strong> ${pdfSummary.vocationalInitial.currentMoment}</p>
                        <p><strong>Grau de clareza:</strong> ${pdfSummary.vocationalInitial.clarity}</p>
                        <p><strong>Próximo passo:</strong> ${pdfSummary.vocationalInitial.nextStep}</p>
                    </div>
                    <div class="pdf-two-column">
                        <div class="signal-card">
                            <h3>Caminhos com mais aderência agora</h3>
                            <ul class="signal-list">
                                ${pdfSummary.vocationalInitial.suggestedPaths.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="signal-card">
                            <h3>Próximos testes vocacionais</h3>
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
                titulo: '9. Direcionamento Vocacional Final',
                resumo: 'Sua direção profissional responde ao seu estado interno. Nesta etapa, você recebeu um direcionamento inicial de perfil, momento e caminhos profissionais mais coerentes com sua fase atual.',
                pontosChave: [
                    'Você identificou um perfil predominante de direção vocacional e um perfil de apoio',
                    'Seu resultado considera energia predominante, clareza, estilo, habilidades e desejos recorrentes',
                    'Direção vocacional aqui funciona como bússola inicial de reflexão, não como sentença'
                ],
                conclusao: 'Você saiu com um eixo vocacional mais coerente com o momento que está vivendo.'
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
