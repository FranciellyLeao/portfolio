/* Projetos do portfólio. Cada texto tem versão pt e en; es usa a versão en. */
const PROJECTS = [
  {
    id: 'biosyn', cover: 'ges1', coverPos: '0 0', video: { src: 'gestor-demo.mp4', poster: 'img/gesv.jpg' }, gallery: ['ges1', 'ges2', 'ges3', 'ges4'],
    pt: {
      kind: 'Design Ops', year: '2026', title: 'Gestor de demandas BioSyn', tagline: 'Do corredor pra um lugar só.',
      facts: [['Empresa', 'BioSyn Saúde Animal'], ['Meu papel', 'Produto e design'], ['Junto com', 'TI da BioSyn'], ['Ano', '2026']],
      lead: 'Na BioSyn, os pedidos chegavam por e-mail, WhatsApp, Teams e no corredor. Ninguém sabia com quem estava cada demanda, e os prazos ficavam na cabeça das pessoas.',
      body: [
        'Desenhei e construí, junto com o time, um gestor de demandas feito para o jeito que o marketing trabalha: cada demanda tem etapa, responsável, prazo e tempo gasto. A revisão pede aprovação ou ajuste, sempre com motivo. Tem calendário editorial, eventos com orçamento por setor, planejador diário e um botão no Outlook que transforma uma mensagem em demanda.',
        'Comecei ouvindo como cada pessoa pedia e entregava, fiz um protótipo, migrei o que estava no Monday e fui ajustando em entregas curtas, com o uso real.'
      ],
      quote: 'Passar no teste não garante que o time entenda.',
      result: 'A versão 1.0 abriu pro time de marketing inteiro 40 dias antes da meta.',
      full: {
       "video": {
        "label": "Demo reel",
        "title": "Vê funcionando",
        "wait": "O demo reel entra aqui",
  "note": "No planejador, o Gestor sugere a semana. Nada muda sem a pessoa confirmar."
       },
       "open": {
        "text": "Todo mundo pedia. Ninguém sabia <em>com quem estava, nem pra quando.</em>",
        "who": [
         [
          "Eu",
          "Conduzi o produto: pesquisa com o time, decisões, telas, testes e apresentação."
         ],
         [
          "IA",
          "Usei o Claude pra escrever o código comigo."
         ],
         [
          "TI da BioSyn",
          "Revisou as entregas, integrou o Gestor à plataforma da empresa e publicou."
         ]
        ]
       },
       "nums": {
        "label": "O projeto em números",
        "big": [
         "67",
         "dias da primeira página à versão 1.0. A meta era 10 de janeiro, e abriu 40 dias antes."
        ],
        "items": [
         [
          "8",
          "pessoas do Marketing no público inicial"
         ],
         [
          "19",
          "entregas enviadas pra TI, com 18 aprovadas"
         ],
         [
          "55",
          "passos no roteiro de teste antes de lançar"
         ],
         [
          "400+",
          "testes automáticos na última entrega"
         ]
        ],
        "mon": [
         "Veio do Monday",
         [
          [
           "64",
           "demandas"
          ],
          [
           "55",
           "eventos"
          ],
          [
           "10",
           "fornecedores"
          ]
         ]
        ]
       },
       "flow": {
        "label": "O problema",
        "before": "Antes",
        "after": "Depois",
        "from": [
         "E-mail",
         "WhatsApp",
         "Teams",
         "Corredor"
        ],
        "beforeNote": "Cada pedido vinha de um lado, e ninguém tinha a visão do todo.",
        "into": [
         "Outlook",
         "No gestor",
         "Eventos"
        ],
        "hub": "Gestor",
        "out": [
         "Etapa",
         "Responsável",
         "Prazo"
        ],
        "afterNote": "Tudo entra no mesmo lugar e já sai com etapa, responsável e prazo."
       },
       "survey": {
        "label": "Pesquisa com o time",
        "title": "Antes da versão definitiva, <em>fui perguntar.</em>",
        "sub": "Questionário de outubro. Quatro pessoas responderam.",
        "of": "de 4",
        "rows": [
         [
          "As demandas chegam por muitos lugares",
          4
         ],
         [
          "Quero alternar entre mais de uma visualização",
          4
         ],
         [
          "Não sei exatamente o que está pendente",
          3
         ],
         [
          "É difícil enxergar as prioridades",
          3
         ],
         [
          "É difícil encontrar os arquivos",
          3
         ],
         [
          "Mensagens e comentários ficam espalhados",
          3
         ],
         [
          "Quero ser avisado a cada comentário",
          0
         ]
        ],
        "tale": [
         "40 comentários",
         "Num webinar com 40 comentários, uma tarefa se perdeu no meio. A pessoa não sabia quem tinha pedido, nem por quê."
        ]
       },
       "rule": {
        "label": "A regra que guiou tudo",
        "title": "Uma demanda, uma única fonte de verdade.",
        "views": [
         "Lista",
         "Quadro",
         "Agenda",
         "Calendário"
        ],
        "text": "Quatro jeitos de olhar a mesma demanda. Nunca cópias.",
        "cap": "Calendário editorial"
       },
       "time": {
        "label": "Linha do tempo",
        "title": "Cinco meses, <em>com idas e voltas.</em>",
        "phases": [
         [
          "A primeira ideia",
          "Julho a 2 de outubro",
          [
           [
            "17 e 18/07",
            "Primeiras conversas: ligar o Hub de Marca, que eu já estava criando, à ferramenta de chamados da empresa.",
            ""
           ],
           [
            "25/09",
            "Em vez de mandar o pedido pra fora, nasceram a página de solicitar demanda e o quadro. No mesmo dia, “Lead Time” virou “Prazo total”.",
            "Mudei de ideia"
           ],
           [
            "28/09",
            "A IA passa a preencher o pedido a partir de um texto livre.",
            ""
           ],
           [
            "29/09",
            "As demandas vão pra um banco de dados. Antes, ficavam só no navegador de cada pessoa.",
            ""
           ],
           [
            "02/10",
            "Abandonei de vez os chamados externos. Testei uma versão inspirada no Super Productivity, escondida do time.",
            "Voltei atrás"
           ]
          ]
         ],
         [
          "A versão própria",
          "10 a 23 de outubro",
          [
           [
            "10/10",
            "Vira projeto de verdade, com pesquisa, escopo e meta. Quadro, lista, subtarefas, classificações e Calendário editorial prontos.",
            ""
           ],
           [
            "11/10",
            "Entram Início, Planejador, Agenda e Recorrências.",
            ""
           ],
           [
            "12/10",
            "Duas rodadas de revisão das telas. Chega a Conversa dentro da demanda.",
            ""
           ],
           [
            "14/10",
            "Apaguei os dados de teste e comecei a usar no meu próprio trabalho.",
            ""
           ],
           [
            "15/10",
            "Primeira versão na internet, com acesso só meu.",
            ""
           ],
           [
            "21/10",
            "Auditoria geral: o que está pronto, o que falta e o que impede o lançamento.",
            ""
           ],
           [
            "22/10",
            "O Gestor se separa do Hub e vira um produto próprio, com login. As recorrências são refeitas.",
            "Refiz"
           ]
          ]
         ],
         [
          "A entrada na empresa",
          "17 de novembro a 1º de dezembro",
          [
           [
            "18/11",
            "Seis entregas aprovadas pela TI no mesmo dia: painel da demanda, menu, subtarefas, recorrências, classificações e o protótipo de Eventos.",
            ""
           ],
           [
            "25 e 26/11",
            "Ajustes da minha homologação. Eventos deixa de ser protótipo e passa a salvar de verdade.",
            ""
           ],
           [
            "30/11",
            "Teste completo, do começo ao fim.",
            ""
           ],
           [
            "01/12",
            "A versão 1.0 abre pro time.",
            "No ar"
           ]
          ]
         ],
         [
          "O time usando",
          "2 a 29 de dezembro",
          [
           [
            "02/12",
            "Reunião com o time. As etapas confundiam.",
            "Deu errado"
           ],
           [
            "03/12",
            "A TI aprova o novo modelo de etapas, os fornecedores e a importação do Monday.",
            ""
           ],
           [
            "09/12",
            "Os dados do Monday entram no Gestor.",
            ""
           ],
           [
            "14 e 15/12",
            "Mais três entregas aprovadas: avisos e conversa, botão pra Outlook e Teams, e etapas na setinha.",
            ""
           ],
           [
            "29/12",
            "Primeira versão da barrinha pro computador, com dados de teste.",
            ""
           ]
          ]
         ]
        ]
       },
       "turn": {
        "label": "O que deu errado",
        "title": "Passou no teste. O time se perdeu.",
        "text": "Testei os 55 passos e corrigi o que apareceu. Aí eu abri pro time e, no dia seguinte, na reunião, não ficava claro em que etapa a demanda estava. Não era defeito. Era o desenho. Voltei e refiz essa parte.",
        "was": "Como era",
        "wasA": "Subtarefa",
        "wasB": "Etiqueta de etapa",
        "wasNote": "Duas coisas separadas pra dizer uma só. As subtarefas ficavam soltas e pareciam outras demandas.",
        "now": "Como ficou",
        "nowNote": "Um trilho único: o que foi feito, de quem é a vez e quem vem depois. Na lista, só aparece a demanda principal, com as etapas numa setinha.",
        "cap": "O novo trilho de etapas"
       },
       "pass": {
        "label": "Junto com as etapas",
        "title": "Mudou também <em>quem faz o quê, e quando.</em>",
        "cap": "Um pedido de ajuste, com o motivo",
        "items": [
         [
          "Passagem de bastão",
          "A pessoa terminava, e a próxima não sabia. Agora “Concluir minha parte” avisa quem vem depois."
         ],
         [
          "Aprovação",
          "“Concluir” fechava a demanda inteira. Virou “Aprovar” ou “Pedir ajuste”, com motivo obrigatório."
         ],
         [
          "Status",
          "Era mudado sempre à mão. Agora acompanha as etapas sozinho."
         ]
        ]
       },
       "areas": {
        "label": "Melhorias por área",
        "title": "O resto <em>também mudou.</em>",
        "was": "Era",
        "now": "Ficou",
        "rows": [
         [
          "Eventos",
          "Protótipo que não salvava",
          "Orçamento por setor, checklist, gastos, fornecedores e conversa"
         ],
         [
          "Checklist de evento",
          "Separado das demandas",
          "Cada item vira demanda, com o prazo igual nos dois lugares"
         ],
         [
          "Recorrências",
          "Misturadas às demandas comuns",
          "Área própria, com rotinas editáveis"
         ],
         [
          "Planejador",
          "Um dia por demanda, igual pra todos",
          "Plano de cada pessoa, com manhã, tarde e cartão de vários dias"
         ],
         [
          "Tempo",
          "Um cronômetro por pessoa",
          "Vários ao mesmo tempo, com relatório por etapa e por marca"
         ],
         [
          "Avisos",
          "Uma lista só",
          "Abas por assunto, e cada pessoa escolhe o que recebe"
         ],
         [
          "Conversa",
          "Só texto",
          "Reações, mensagem programada, mensagem fixada e ditado por voz"
         ],
         [
          "Busca",
          "Só demandas",
          "“Perguntar ao Gestor” também procura em eventos, rotinas, conversas e links"
         ],
         [
          "Arquivos",
          "Área de envio que não funcionava",
          "Link da pasta do SharePoint, colado na mensagem"
         ],
         [
          "Ajuda",
          "Não existia",
          "Central de Ajuda com glossário e a janela “O que mudou” a cada atualização"
         ]
        ]
       },
       "bugs": {
        "label": "Problemas e soluções",
        "title": "15 problemas. <em>Todos corrigidos.</em>",
        "sub": "Num quadro, claro. Cada coluna é quem encontrou.",
        "hint": "Arrasta pro lado",
        "cols": [
         [
          "Auditoria",
          [
           [
            "21/10",
            "Sem login, qualquer visitante entrava como administrador",
            "Login próprio no dia seguinte. Depois, o acesso da plataforma da empresa"
           ],
           [
            "21/10",
            "As rotinas só eram criadas quando alguém abria o Gestor, e as atrasadas acumulavam",
            "Criação por agendamento, com escolha entre acumular ou substituir"
           ]
          ]
         ],
         [
          "Meus testes",
          [
           [
            "25/11",
            "Perguntar pelas demandas de uma pessoa trazia as do time todo",
            "A busca respeita a pessoa e o status"
           ],
           [
            "30/11",
            "Recarregar a página fechava o evento aberto",
            "Cada evento ganhou endereço próprio"
           ],
           [
            "30/11",
            "A rotina criada não aparecia na hora",
            "A tela atualiza sozinha"
           ],
           [
            "30/11",
            "Buscar um evento que não existe dava uma resposta sem sentido",
            "Agora diz que não achou nada"
           ]
          ]
         ],
         [
          "Revisão da TI",
          [
           [
            "26/11",
            "Perguntas com “lead” ou “evento” caíam na área errada",
            "A busca procura primeiro nas demandas"
           ],
           [
            "26/11",
            "Editar uma rotina podia trocar o responsável sem avisar",
            "Só muda se a coordenação trocar"
           ],
           [
            "07/12",
            "Mudar a largura de uma coluna da lista não funcionava direito",
            "Corrigido, junto com outros 7 avisos de qualidade do código"
           ]
          ]
         ],
         [
          "Time e dia a dia",
          [
           [
            "02/12",
            "Não ficava claro em que etapa a demanda estava",
            "Novo modelo de etapas"
           ],
           [
            "08/12",
            "A carga do time contava a mesma tarefa duas vezes",
            "Conta só a etapa, pra quem está com ela"
           ],
           [
            "14/12",
            "Quem pedia não sabia se a pessoa tinha visto",
            "“Quem viu” e o botão “Recebi”"
           ],
           [
            "15/12",
            "Ao esconder um tipo de demanda, as subtarefas dele continuavam na tela",
            "O filtro esconde as etapas junto"
           ]
          ]
         ],
         [
          "Migração",
          [
           [
            "08/12",
            "Os comentários do Monday não vinham na importação",
            "Entram na descrição, com autor, data e cara de conversa"
           ],
           [
            "09/12",
            "Itens arquivados não voltavam ao importar de novo",
            "O arquivado é ignorado, e a prévia avisa se achou os comentários"
           ]
          ]
         ]
        ]
       },
       "dec": {
        "label": "Decisões",
        "title": "O que eu escolhi, <em>e por quê.</em>",
        "priv": [
         "Privacidade antes de automação",
         "A TI alertou que ler os e-mails automaticamente daria acesso à caixa de todo mundo. Troquei por um botão.",
         [
          "A pessoa escolhe a mensagem",
          "Confere a prévia",
          "Confirma"
         ]
        ],
        "cut": [
         "Tirar também é projetar",
         "Confundiam ou ninguém usava. Saíram.",
         [
          "Projetos",
          "Cronograma geral",
          "Campo de esforço",
          "Minhas demandas"
         ]
        ],
        "items": [
         [
          "A IA sugere, a pessoa decide",
          "Nada é criado ou alterado sozinho por ela."
         ],
         [
          "Menos avisos",
          "Ninguém pediu alerta a cada comentário. Cada pessoa liga só o que quer."
         ],
         [
          "Arquivos no SharePoint",
          "O Gestor guarda o link. A empresa continua com um lugar só pros arquivos."
         ],
         [
          "Ajuda fora do caminho",
          "A explicação fica na Central de Ajuda, e a tela fica limpa."
         ]
        ]
       },
       "learn": {
        "label": "O que aprendi",
        "items": [
         [
          "Passar no teste não garante que o time entenda.",
          "Teste mostra se funciona. Quem mostra se faz sentido é o time."
         ],
         [
          "Usar no próprio trabalho revela o que a demonstração esconde.",
          "A contagem em dobro e as subtarefas soltas só apareceram no uso."
         ],
         [
          "Migrar dados é parte do design.",
          "O briefing do time morava nos comentários do Monday. Sem eles, a demanda chegava vazia."
         ]
        ]
       },
       "next": {
        "label": "E agora",
        "title": "O time começou a pedir mais.",
        "text": "Duas semanas depois do lançamento, uma pessoa do time me escreveu com uma sugestão: mostrar na aba do navegador quando tem notificação, igual no WhatsApp.",
        "tab": "Gestor de Demandas",
        "items": [
         [
          "Em teste",
          "Barrinha no computador",
          "Meu dia, checklist, prazos, avisos e cronômetro no topo da tela. A primeira versão roda em Windows. Faltam o login da empresa e o teste em Mac."
         ],
         [
          "Esperando a TI",
          "Botão no Teams",
          "Está pronto, mas falta testar dentro do Teams. O do Outlook já foi testado."
         ],
         [
          "Pedido do time",
          "Calendário geral da empresa",
          "Ligado aos Eventos."
         ]
        ]
       }
      }
    },
    en: {
      kind: 'Design Ops', year: '2026', title: 'BioSyn demand manager', tagline: 'From the hallway to one place.',
      facts: [['Company', 'BioSyn Animal Health'], ['My role', 'Product and design'], ['Together with', 'BioSyn IT'], ['Year', '2026']],
      lead: 'At BioSyn, requests came in through email, WhatsApp, Teams and the hallway. Nobody knew who had each task, and deadlines lived in people’s heads.',
      body: [
        'Together with the team, I designed and built a demand manager shaped around how marketing actually works: every task has a stage, an owner, a deadline and time spent. Reviews ask for approval or changes, always with a reason. It has an editorial calendar, events with budgets per department, a daily planner, and a button in Outlook that turns a message into a task.',
        'I started by listening to how each person asked for and delivered work, built a prototype, migrated what lived in Monday and kept adjusting in short releases, based on real use.'
      ],
      quote: 'Passing the test doesn’t mean the team gets it.',
      result: 'Version 1.0 opened to the whole marketing team 40 days ahead of the goal.',
      full: {
       "video": {
        "label": "Demo reel, in Portuguese",
        "title": "See it working",
        "wait": "The demo reel goes here",
  "note": "In the planner, the tool suggests the week. Nothing changes until the person confirms."
       },
       "open": {
        "text": "Everyone was asking. Nobody knew <em>who had it, or by when.</em>",
        "who": [
         [
          "Me",
          "I led the product: research with the team, decisions, screens, testing and presentation."
         ],
         [
          "AI",
          "I used Claude to write the code with me."
         ],
         [
          "BioSyn IT",
          "Reviewed the deliveries, integrated the tool into the company platform and published it."
         ]
        ]
       },
       "nums": {
        "label": "The project in numbers",
        "big": [
         "67",
         "days from the first page to version 1.0. The goal was January 10, and it opened 40 days early."
        ],
        "items": [
         [
          "8",
          "people in Marketing as the first audience"
         ],
         [
          "19",
          "deliveries sent to IT, 18 approved"
         ],
         [
          "55",
          "steps in the test script before launch"
         ],
         [
          "400+",
          "automated tests in the latest delivery"
         ]
        ],
        "mon": [
         "Brought from Monday",
         [
          [
           "64",
           "requests"
          ],
          [
           "55",
           "events"
          ],
          [
           "10",
           "suppliers"
          ]
         ]
        ]
       },
       "flow": {
        "label": "The problem",
        "before": "Before",
        "after": "After",
        "from": [
         "Email",
         "WhatsApp",
         "Teams",
         "Hallway"
        ],
        "beforeNote": "Every request came from a different side, and nobody had the full picture.",
        "into": [
         "Outlook",
         "In the tool",
         "Events"
        ],
        "hub": "Manager",
        "out": [
         "Stage",
         "Owner",
         "Deadline"
        ],
        "afterNote": "Everything enters in one place and leaves with a stage, an owner and a deadline."
       },
       "survey": {
        "label": "Research with the team",
        "title": "Before the final version, <em>I went and asked.</em>",
        "sub": "October survey. Four people answered.",
        "of": "of 4",
        "rows": [
         [
          "Requests come from too many places",
          4
         ],
         [
          "I want to switch between more than one view",
          4
         ],
         [
          "I don’t know exactly what is pending",
          3
         ],
         [
          "It’s hard to see the priorities",
          3
         ],
         [
          "It’s hard to find the files",
          3
         ],
         [
          "Messages and comments are scattered",
          3
         ],
         [
          "I want an alert for every comment",
          0
         ]
        ],
        "tale": [
         "40 comments",
         "In a webinar with 40 comments, one task got lost in the middle. The person didn’t know who had asked for it, or why."
        ]
       },
       "rule": {
        "label": "The rule behind everything",
        "title": "One request, one source of truth.",
        "views": [
         "List",
         "Board",
         "Agenda",
         "Calendar"
        ],
        "text": "Four ways to look at the same request. Never copies.",
        "cap": "Editorial calendar"
       },
       "time": {
        "label": "Timeline",
        "title": "Five months, <em>back and forth.</em>",
        "phases": [
         [
          "The first idea",
          "July to October 2",
          [
           [
            "Jul 17–18",
            "First conversations: connecting the Brand Hub, which I was already building, to the company’s ticket tool.",
            ""
           ],
           [
            "Sep 25",
            "Instead of sending requests elsewhere, the request page and the board were born. That same day, “Lead Time” became “Total deadline”.",
            "Changed my mind"
           ],
           [
            "Sep 28",
            "AI starts filling in the request from free text.",
            ""
           ],
           [
            "Sep 29",
            "Requests move to a database. Before, they lived only in each person’s browser.",
            ""
           ],
           [
            "Oct 2",
            "I dropped the external tickets for good. I tested a version inspired by Super Productivity, hidden from the team.",
            "Went back"
           ]
          ]
         ],
         [
          "Its own version",
          "October 10 to 23",
          [
           [
            "Oct 10",
            "It becomes a real project, with research, scope and a goal. Board, list, subtasks, categories and Editorial calendar ready.",
            ""
           ],
           [
            "Oct 11",
            "Home, Planner, Agenda and Recurring tasks come in.",
            ""
           ],
           [
            "Oct 12",
            "Two rounds of screen reviews. Conversation arrives inside the request.",
            ""
           ],
           [
            "Oct 14",
            "I deleted the test data and started using it for my own work.",
            ""
           ],
           [
            "Oct 15",
            "First version online, with access only for me.",
            ""
           ],
           [
            "Oct 21",
            "General audit: what is ready, what is missing and what blocks the launch.",
            ""
           ],
           [
            "Oct 22",
            "The tool splits from the Hub and becomes its own product, with a login. Recurring tasks are rebuilt.",
            "Rebuilt"
           ]
          ]
         ],
         [
          "Into the company",
          "November 17 to December 1",
          [
           [
            "Nov 18",
            "IT approves six deliveries on the same day: request panel, menu, subtasks, recurring tasks, categories and the Events prototype.",
            ""
           ],
           [
            "Nov 25–26",
            "Fixes from my own acceptance testing. Events stops being a prototype and starts saving for real.",
            ""
           ],
           [
            "Nov 30",
            "Full test, start to finish.",
            ""
           ],
           [
            "Dec 1",
            "Version 1.0 opens to the team.",
            "Live"
           ]
          ]
         ],
         [
          "The team using it",
          "December 2 to 29",
          [
           [
            "Dec 2",
            "Meeting with the team. The stages were confusing.",
            "Went wrong"
           ],
           [
            "Dec 3",
            "IT approves the new stage model, suppliers and the Monday import.",
            ""
           ],
           [
            "Dec 9",
            "The Monday data enters the tool.",
            ""
           ],
           [
            "Dec 14–15",
            "Three more deliveries approved: notices and conversation, a button for Outlook and Teams, and stages in an arrow.",
            ""
           ],
           [
            "Dec 29",
            "First version of the desktop bar, with test data.",
            ""
           ]
          ]
         ]
        ]
       },
       "turn": {
        "label": "What went wrong",
        "title": "It passed the test. The team got lost.",
        "text": "I tested all 55 steps and fixed what came up. Then I opened it to the team, and the next day, in our meeting, it wasn’t clear which stage a request was in. It wasn’t a bug. It was the design. I went back and redid that part.",
        "was": "How it was",
        "wasA": "Subtask",
        "wasB": "Stage label",
        "wasNote": "Two separate things to say a single one. Subtasks floated around and looked like other requests.",
        "now": "How it is now",
        "nowNote": "A single track: what is done, whose turn it is and who comes next. The list shows only the main request, with its stages behind an arrow.",
        "cap": "The new stage track"
       },
       "pass": {
        "label": "Along with the stages",
        "title": "Who does what, and when, <em>changed too.</em>",
        "cap": "A change request, with its reason",
        "items": [
         [
          "Handoff",
          "One person finished, and the next didn’t know. Now “Complete my part” notifies whoever comes next."
         ],
         [
          "Approval",
          "“Complete” used to close the whole request. It became “Approve” or “Ask for changes”, with a required reason."
         ],
         [
          "Status",
          "It was always changed by hand. Now it follows the stages by itself."
         ]
        ]
       },
       "areas": {
        "label": "Improvements by area",
        "title": "The rest <em>changed too.</em>",
        "was": "Was",
        "now": "Now",
        "rows": [
         [
          "Events",
          "A prototype that didn’t save",
          "Budget by department, checklist, expenses, suppliers and conversation"
         ],
         [
          "Event checklist",
          "Separate from requests",
          "Each item becomes a request, with the same deadline in both places"
         ],
         [
          "Recurring tasks",
          "Mixed with regular requests",
          "Their own area, with editable routines"
         ],
         [
          "Planner",
          "One day per request, the same for everyone",
          "A plan for each person, with morning, afternoon and multi-day cards"
         ],
         [
          "Time",
          "One timer per person",
          "Several at once, with reports by stage and by brand"
         ],
         [
          "Notices",
          "A single list",
          "Tabs by subject, and each person chooses what to receive"
         ],
         [
          "Conversation",
          "Text only",
          "Reactions, scheduled messages, pinned messages and voice dictation"
         ],
         [
          "Search",
          "Requests only",
          "“Ask the Manager” also searches events, routines, conversations and links"
         ],
         [
          "Files",
          "An upload area that didn’t work",
          "A SharePoint folder link, pasted in the message"
         ],
         [
          "Help",
          "Didn’t exist",
          "A Help Center with a glossary and a “What changed” window at every update"
         ]
        ]
       },
       "bugs": {
        "label": "Problems and fixes",
        "title": "15 problems. <em>All fixed.</em>",
        "sub": "On a board, of course. Each column is who found it.",
        "hint": "Swipe sideways",
        "cols": [
         [
          "Audit",
          [
           [
            "Oct 21",
            "With no login, any visitor came in as an administrator",
            "Its own login the next day. Later, the company platform’s access"
           ],
           [
            "Oct 21",
            "Routines were only created when someone opened the tool, and late ones piled up",
            "Scheduled creation, with a choice to pile up or replace"
           ]
          ]
         ],
         [
          "My own tests",
          [
           [
            "Nov 25",
            "Asking for one person’s requests brought the whole team’s",
            "Search respects the person and the status"
           ],
           [
            "Nov 30",
            "Reloading the page closed the open event",
            "Each event got its own address"
           ],
           [
            "Nov 30",
            "A new routine didn’t show up right away",
            "The screen updates by itself"
           ],
           [
            "Nov 30",
            "Searching for an event that doesn’t exist gave a nonsense answer",
            "Now it says nothing was found"
           ]
          ]
         ],
         [
          "IT review",
          [
           [
            "Nov 26",
            "Questions with “lead” or “event” landed in the wrong area",
            "Search looks at requests first"
           ],
           [
            "Nov 26",
            "Editing a routine could change its owner without warning",
            "It only changes if the coordinator changes it"
           ],
           [
            "Dec 7",
            "Resizing a list column didn’t work properly",
            "Fixed, along with 7 other code quality warnings"
           ]
          ]
         ],
         [
          "Team and daily use",
          [
           [
            "Dec 2",
            "It wasn’t clear which stage a request was in",
            "New stage model"
           ],
           [
            "Dec 8",
            "The team’s workload counted the same task twice",
            "It counts only the stage, for whoever has it"
           ],
           [
            "Dec 14",
            "The requester didn’t know if the person had seen it",
            "“Who saw it” and a “Got it” button"
           ],
           [
            "Dec 15",
            "Hiding a type of request left its subtasks on screen",
            "The filter hides the stages too"
           ]
          ]
         ],
         [
          "Migration",
          [
           [
            "Dec 8",
            "Monday comments didn’t come with the import",
            "They go into the description, with author, date and a chat look"
           ],
           [
            "Dec 9",
            "Archived items didn’t come back when importing again",
            "Archived ones are ignored, and the preview tells you if it found the comments"
           ]
          ]
         ]
        ]
       },
       "dec": {
        "label": "Decisions",
        "title": "What I chose, <em>and why.</em>",
        "priv": [
         "Privacy before automation",
         "IT warned that reading emails automatically would give access to everyone’s inbox. I replaced it with a button.",
         [
          "The person picks the message",
          "Checks the preview",
          "Confirms"
         ]
        ],
        "cut": [
         "Removing is designing too",
         "They were confusing or nobody used them. Gone.",
         [
          "Projects",
          "General timeline",
          "Effort field",
          "My requests"
         ]
        ],
        "items": [
         [
          "AI suggests, people decide",
          "It never creates or changes anything by itself."
         ],
         [
          "Fewer notices",
          "Nobody asked for an alert at every comment. Each person turns on only what they want."
         ],
         [
          "Files in SharePoint",
          "The tool keeps the link. The company still has one place for files."
         ],
         [
          "Help out of the way",
          "Explanations live in the Help Center, and the screen stays clean."
         ]
        ]
       },
       "learn": {
        "label": "What I learned",
        "items": [
         [
          "Passing the test doesn’t mean the team gets it.",
          "A test shows if it works. The team shows if it makes sense."
         ],
         [
          "Using it in your own work reveals what a demo hides.",
          "The double counting and the loose subtasks only showed up in use."
         ],
         [
          "Migrating data is part of the design.",
          "The team’s briefings lived in the Monday comments. Without them, requests arrived empty."
         ]
        ]
       },
       "next": {
        "label": "What’s next",
        "title": "The team started asking for more.",
        "text": "Two weeks after launch, someone on the team wrote to me with a suggestion: show notifications in the browser tab, like WhatsApp does.",
        "tab": "Request Manager",
        "items": [
         [
          "Testing",
          "Desktop bar",
          "My day, checklist, deadlines, notices and a timer at the top of the screen. The first version runs on Windows. Company login and Mac testing are still missing."
         ],
         [
          "Waiting for IT",
          "Teams button",
          "It’s ready, but still needs testing inside Teams. The Outlook one has been tested."
         ],
         [
          "Team request",
          "Company-wide calendar",
          "Connected to Events."
         ]
        ]
       }
      }
    }
  },
  {
    id: 'floripa', cover: 'flo1', gallery: ['flo5', 'flo1', 'flo3', 'flo2'], behance: 'https://www.behance.net/gallery/224977839/Branding-Floripa',
    pt: {
      kind: 'Marca turística', year: '2025', title: 'Floripa', tagline: 'Energia que conecta.',
      facts: [['Cliente', 'Prefeitura de Florianópolis'], ['Meu papel', 'Conceito, lettering e sistema'], ['Onde', 'Tempo Brasil']],
      lead: 'Florianópolis precisava de uma marca turística oficial que desse conta de tudo que a ilha é, e que servisse de base para o plano de turismo dos próximos anos.',
      body: [
        'O conceito junta três ideias: os ritmos da ilha, os desafios e as oportunidades. A marca precisava ter movimento e calor, sem virar cartão-postal.',
        'Conduzi o conceito, o lettering da assinatura e o sistema gráfico que se desdobra em cor, forma e composição. Um sistema que funciona de um pin a um outdoor, passando por mobiliário urbano, peças promocionais e materiais de evento.'
      ],
      quote: 'Ritmos, desafios e oportunidades.',
      process: ["Minha primeira leitura foi a Ilha da Magia. Coloquei uma estrela no pingo do i e achei que estava resolvido. A agência achou infantil, e depois eu concordei: a estrela contava a magia de um jeito literal, quase de parque de diversão, e uma marca de cidade precisa falar com o turista, com o morador e com a prefeitura ao mesmo tempo.", "Tirei o símbolo e levei a ideia pra dentro das letras. Montei dois caminhos: um mais quadrado, sólido e institucional, e outro com as letras em movimento, puxando o ritmo da ilha. O quadrado era seguro, mas tinha cara de órgão público. O dinâmico tinha o calor que o conceito pedia e foi o escolhido. Depois ainda ajustei detalhes com a agência até chegar na assinatura que foi lançada."],
      result: 'Lançada pela Prefeitura em 09/04/2025, a marca é a base do plano de turismo até 2033. No Behance, é o meu projeto mais visto, com 10,7 mil visualizações.'
    },
    en: {
      kind: 'Tourism brand', year: '2025', title: 'Floripa', tagline: 'Energy that connects.',
      facts: [['Client', 'City of Florianópolis'], ['My role', 'Concept, lettering and system'], ['Where', 'Tempo Brasil']],
      lead: 'Florianópolis needed an official tourism brand that could hold everything the island is, and serve as the base of its tourism plan for the coming years.',
      body: [
        'The concept brings together three ideas: the island’s rhythms, its challenges and its opportunities. The brand needed movement and warmth without turning into a postcard.',
        'I led the concept, the signature lettering and a graphic system that unfolds into color, shape and composition. It works from a pin to a billboard, including street furniture, promotional pieces and event materials.'
      ],
      quote: 'Rhythms, challenges and opportunities.',
      process: ["My first take was the Island of Magic, the city’s nickname. I put a star over the i and thought it was solved. The agency found it childish, and later I agreed: the star told the magic too literally, almost like a theme park, and a city brand has to speak to tourists, residents and the city government at once.", "I dropped the symbol and moved the idea into the letters. I built two directions: a squarer one, solid and institutional, and one with the letters in motion, carrying the island’s rhythm. The square one was safe, but it looked like a government agency. The dynamic one had the warmth the concept asked for and was chosen. I still refined details with the agency until it became the signature that launched."],
      result: 'Launched by the city on April 9, 2025, the brand guides the tourism plan until 2033. On Behance it is my most viewed project, with 10.7k views.'
    }
  },
  {
    id: 'emasa', cover: 'ema1', gallery: ['ema1', 'ema2', 'ema3'], behance: 'https://www.behance.net/gallery/237888641/EMASA-REBRANDING',
    pt: {
      kind: 'Rebranding', year: '2025', title: 'EMASA', tagline: 'A água que não para.',
      facts: [['Cliente', 'EMASA, Balneário Camboriú'], ['Meu papel', 'Estratégia, identidade e manual'], ['Onde', 'Tempo Brasil']],
      lead: 'A empresa de água e saneamento de Balneário Camboriú chegava aos 20 anos e precisava de uma marca que falasse de modernidade e de serviço público ao mesmo tempo.',
      body: [
        'Conduzi o projeto de ponta a ponta, da estratégia ao manual e às aplicações, alinhada com o diretor de arte.',
        'O conceito é o movimento contínuo da água. Dele nasce uma gota em espiral e um selo comemorativo em que o zero vira gota. A tipografia é a Albert Sans, geométrica e clara, e a paleta vai dos azuis institucionais aos verdes de sustentabilidade.'
      ],
      quote: 'O zero dos 20 anos vira gota.',
      process: ["Travei no ícone. O antigo tinha duas setas com água dentro, a ideia da água que entra e volta tratada. A intenção era boa, mas o desenho era quadrado e precisava de explicação pra fazer sentido.", "Meu primeiro instinto foi respeitar a história, e testei várias versões mantendo as setas. Nenhuma fechava, porque o conceito novo era o cuidado em cada gota, e seta fala de processo, não de cuidado. Então inverti a lógica: em vez de colocar água dentro de um símbolo, o símbolo virou a própria gota. A espiral no meio guarda o giro das setas antigas, pra marca nova não apagar os 20 anos da empresa."],
      result: 'A marca foi lançada em 30/10/2025, na cerimônia de 20 anos da empresa, com cobertura da Prefeitura, do BC Notícias e da ND+. Foi aplicada em outdoor e vídeo.'
    },
    en: {
      kind: 'Rebranding', year: '2025', title: 'EMASA', tagline: 'Water that never stops.',
      facts: [['Client', 'EMASA, Balneário Camboriú'], ['My role', 'Strategy, identity and guidelines'], ['Where', 'Tempo Brasil']],
      lead: 'Balneário Camboriú’s water and sanitation company was turning 20 and needed a brand that spoke of modernity and public service at the same time.',
      body: [
        'I led the project end to end, from strategy to guidelines and applications, aligned with the art director.',
        'The concept is the continuous movement of water. From it came a spiral drop and an anniversary seal where the zero becomes a drop. The typeface is Albert Sans, geometric and clear, and the palette goes from institutional blues to sustainability greens.'
      ],
      quote: 'The zero in 20 becomes a drop.',
      process: ["I got stuck on the icon. The old one had two arrows with water inside, the idea of water coming in and going back treated. The intention was good, but the drawing was boxy and needed explaining to make sense.", "My first instinct was to respect that history, and I tested several versions keeping the arrows. None of them worked, because the new concept was care in every drop, and arrows talk about process, not care. So I flipped the logic: instead of putting water inside a symbol, the symbol became the drop itself. The spiral inside keeps the turn of the old arrows, so the new brand doesn’t erase the company’s 20 years."],
      result: 'The brand launched on October 30, 2025, at the company’s 20th anniversary ceremony, covered by the city, BC Notícias and ND+. It was applied on billboards and video.'
    }
  },
  {
    id: 'about-skin', cover: 'abs1', gallery: ['abs2', 'abs3', 'abs4', 'emb1', 'emb2', 'emb3'], behance: 'https://www.behance.net/gallery/259832793/About-Skin-Branding-e-Identidade-Visual',
    pt: {
      kind: 'Branding e embalagem', year: '', title: 'About Skin', tagline: 'É isso, e ponto.',
      facts: [['Cliente', 'Gabbia Biotecnologia'], ['Meu papel', 'Identidade e rótulos'], ['Onde', 'Sūrya Estúdio']],
      lead: 'A Gabbia queria uma linha de ingredientes naturais para a pele com cara própria, natural e premium ao mesmo tempo.',
      body: [
        'O símbolo nasce do "a" de About. Dentro dele, o espaço vazio tem forma de gota, a gota do produto. O ponto final fecha a ideia: uma marca que não precisa explicar demais.',
        'O sistema usa duas cores, nude e marrom, e o monograma vira padrão para embalagem e papelaria. Nos rótulos, a mesma lógica se adapta a potes e pouches de tamanhos diferentes, com a fonte MADE Tommy Soft nas informações e um selo redondo que fecha a embalagem.'
      ],
      quote: 'Uma gota dentro do "a". Um ponto no final.',
      process: ["Nesse projeto o caminho veio cedo. Eu já conhecia uma tipografia que tinha umas curvas diferentes e pensei: vou partir dela.", "Em vez de criar um símbolo separado, decidi que a própria letra seria o símbolo. Peguei o \"a\", modifiquei o desenho e coloquei uma gota no espaço vazio dele, a gota do ingrediente. Assim a marca ficou curta, cabe num rótulo pequeno e vira padrão na embalagem."],
      result: 'Uma marca curta, quente e fácil de reconhecer, que virou a base da embalagem e do site.'
    },
    en: {
      kind: 'Branding and packaging', year: '', title: 'About Skin', tagline: 'That’s it. Period.',
      facts: [['Client', 'Gabbia Biotecnologia'], ['My role', 'Identity and labels'], ['Where', 'Sūrya Estúdio']],
      lead: 'Gabbia wanted a line of natural skin ingredients with a look of its own, natural and premium at the same time.',
      body: [
        'The symbol comes from the "a" in About. Inside it, the empty space is shaped like a drop, the product’s drop. The final dot closes the idea: a brand that doesn’t need to over-explain.',
        'The system uses two colors, nude and brown, and the monogram becomes a pattern for packaging and stationery. On the labels, the same logic adapts to jars and pouches of different sizes, with MADE Tommy Soft for information and a round seal that closes the pack.'
      ],
      quote: 'A drop inside the "a". A dot at the end.',
      process: ["In this project the direction came early. I already knew a typeface with some unusual curves, and thought: I’ll start from it.", "Instead of creating a separate symbol, I decided the letter itself would be the symbol. I took the \"a\", modified the drawing and placed a drop in its empty space, the ingredient’s drop. That kept the brand short, readable on a small label, and able to become the packaging pattern."],
      result: 'A short, warm brand that is easy to recognize, and the base for the packaging and the website.'
    }
  },
  {
    id: 'karmo', cover: 'kar1', gallery: ['kar1', 'kar2', 'kar3'], site: 'https://franciellyleao.github.io/karmo/',
    pt: {
      kind: 'Produto digital', year: '', title: 'Karmo', tagline: 'O timer que você não precisa ligar.',
      facts: [['Tipo', 'App para Windows'], ['Meu papel', 'Ideia, design e produto'], ['Para quem', 'Designers']],
      lead: 'Designer esquece de ligar o timer, e no fim do mês não sabe quanto tempo cada cliente levou. O Karmo resolve isso sozinho: abriu o PSD do cliente, ele já está contando.',
      body: [
        'Ele lê o nome do arquivo aberto, como Carrossel_verao_v3.psd, e soma o tempo no cliente certo. Funciona com Photoshop, Illustrator, InDesign, Figma, Canva e outros. Quando o nome não basta, olha a pasta e as palavras-chave do projeto.',
        'Além do tempo, ele controla as rodadas de ajuste, mostra quanto do dia foi criação e quanto foi responder mensagem, gera o relatório em PDF para cobrar e tem uma ilha no topo da tela com o que está rodando. Os dados ficam no computador de quem usa, sem conta e sem servidor.'
      ],
      quote: 'Abriu o arquivo, o tempo já está contando.',
      result: 'Um app grátis para Windows, com site próprio, feito do jeito que designer trabalha.'
    },
    en: {
      kind: 'Digital product', year: '', title: 'Karmo', tagline: 'The timer you don’t have to turn on.',
      facts: [['Type', 'Windows app'], ['My role', 'Idea, design and product'], ['For', 'Designers']],
      lead: 'Designers forget to start the timer, and at the end of the month they don’t know how long each client took. Karmo solves it on its own: open the client’s PSD and it is already counting.',
      body: [
        'It reads the name of the open file, like Carrossel_verao_v3.psd, and adds the time to the right client. It works with Photoshop, Illustrator, InDesign, Figma, Canva and more. When the name isn’t enough, it looks at the folder and the project keywords.',
        'Beyond time, it tracks revision rounds, shows how much of the day was creating versus replying, builds a PDF report for billing and has an island at the top of the screen with what’s running. Data stays on the user’s computer, with no account and no server.'
      ],
      quote: 'Open the file, and the time is already running.',
      result: 'A free Windows app with its own website, built around the way designers work.'
    }
  },
  {
    id: 'lypedepyl', cover: 'lyp1', gallery: ['lyp2', 'lyp1', 'lyp6', 'lyp3', 'lyp4', 'lyp5'], behance: 'https://www.behance.net/gallery/166789639/LypeDepyl-Comunicacao-e-Pontos-de-Contato',
    pt: {
      kind: 'Aplicação de marca', year: '2023–2024', title: 'LypeDepyl', tagline: 'A mesma marca em cada unidade.',
      facts: [['Empresa', 'Ley Franchising'], ['Meu papel', 'Aplicação da marca'], ['Ano', '2023–2024']],
      lead: 'A LypeDepyl é uma rede de depilação a laser que nasceu em Balneário Camboriú. A marca já existia, e o trabalho era fazer ela chegar igual em cada unidade nova.',
      body: [
        'Apliquei a marca em todos os pontos de contato: papelaria, cartão de boas-vindas, folders, cartazes, materiais de ponto de venda e campanhas, num sistema que qualquer unidade consegue replicar.',
        'Também participei da sessão de fotos institucional, cuidando da direção de arte das imagens da rede.'
      ],
      quote: 'Da papelaria à clínica, sem perder o jeito.',
      result: 'Um sistema de aplicação que acompanha a abertura de cada unidade.'
    },
    en: {
      kind: 'Brand rollout', year: '2023–2024', title: 'LypeDepyl', tagline: 'The same brand in every unit.',
      facts: [['Company', 'Ley Franchising'], ['My role', 'Brand rollout'], ['Year', '2023–2024']],
      lead: 'LypeDepyl is a laser hair removal franchise born in Balneário Camboriú. The brand already existed; the job was to make it arrive the same way in every new unit.',
      body: [
        'I applied the brand across every touchpoint: stationery, welcome cards, folders, posters, point of sale materials and campaigns, in a system any unit can replicate.',
        'I also took part in the institutional photo shoot, handling the art direction of the network’s images.'
      ],
      quote: 'From stationery to the clinic, without losing its way.',
      result: 'A rollout system that follows every new opening.'
    }
  }
];
