/* Projetos do portfólio. Cada texto tem versão pt e en; es usa a versão en. */
const PROJECTS = [
  {
    id: 'biosyn', cover: 'ges1', gallery: ['ges1', 'ges2', 'ges3', 'ges4'],
    pt: {
      kind: 'Design Ops', year: '2025–2026', title: 'Gestor de demandas BioSyn', tagline: 'O design organizado virou a ferramenta do marketing inteiro.',
      facts: [['Empresa', 'BioSyn Saúde Animal'], ['Meu papel', 'Design e construção'], ['Ano', '2025–2026']],
      lead: 'Na BioSyn, os pedidos chegavam por e-mail, WhatsApp, Teams e no corredor. Ninguém sabia com quem estava cada demanda, e os prazos ficavam na cabeça das pessoas.',
      body: [
        'Antes de mexer no fluxo, organizei a marca. Criei o Hub BioSyn, um lugar só com o manual, o design system e um editor onde os materiais já nascem dentro das regras da marca.',
        'Com a marca no lugar, o gargalo passou a ser o caminho de cada pedido. Desenhei e construí, junto com o time, um gestor de demandas feito para o jeito que o marketing trabalha: cada demanda tem etapa, responsável, prazo e tempo gasto. A revisão pede aprovação ou ajuste, sempre com motivo. Tem calendário editorial, eventos com orçamento por setor, planejador diário e um botão no Outlook e no Teams que transforma uma mensagem em demanda.',
        'Comecei ouvindo como cada pessoa pedia e entregava, fiz um protótipo, migrei o que estava no Monday e fui ajustando em entregas curtas, com o uso real.'
      ],
      quote: 'A marca fica no Hub. O fluxo fica no gestor.',
      result: 'Hoje o gestor é usado pelo time de marketing inteiro.'
    },
    en: {
      kind: 'Design Ops', year: '2025–2026', title: 'BioSyn demand manager', tagline: 'Organizing design turned into the whole marketing team’s tool.',
      facts: [['Company', 'BioSyn Animal Health'], ['My role', 'Design and build'], ['Year', '2025–2026']],
      lead: 'At BioSyn, requests came in through email, WhatsApp, Teams and the hallway. Nobody knew who had each task, and deadlines lived in people’s heads.',
      body: [
        'Before touching the workflow, I organized the brand. I created the BioSyn Hub: one place for the guidelines, the design system and an editor where materials are born inside the brand rules.',
        'With the brand in place, the bottleneck became the path of each request. Together with the team, I designed and built a demand manager shaped around how marketing actually works: every task has a stage, an owner, a deadline and time spent. Reviews ask for approval or changes, always with a reason. It has an editorial calendar, events with budgets per department, a daily planner, and a button in Outlook and Teams that turns a message into a task.',
        'I started by listening to how each person asked for and delivered work, built a prototype, migrated what lived in Monday and kept adjusting in short releases, based on real use.'
      ],
      quote: 'The brand lives in the Hub. The flow lives in the manager.',
      result: 'Today the whole marketing team uses it.'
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
      lead: 'A Gabbia queria uma linha de ingredientes naturais para a pele com cara própria. Natural e premium, mas sem folha verde e sem clichê de cosmético.',
      body: [
        'O símbolo nasce do "a" de About. Dentro dele, o espaço vazio tem forma de gota, a gota do produto. O ponto final fecha a ideia: uma marca que não precisa explicar demais.',
        'O sistema usa duas cores, nude e marrom, e o monograma vira padrão para embalagem e papelaria. Nos rótulos, a mesma lógica se adapta a potes e pouches de tamanhos diferentes, com a fonte MADE Tommy Soft nas informações e um selo redondo que fecha a embalagem.'
      ],
      quote: 'Uma gota dentro do "a". Um ponto no final.',
      process: ["A Gabbia queria natural e premium, sem folha e sem clichê de cosmético. Isso já cortava o caminho mais óbvio, que seria um símbolo de planta ao lado do nome.", "Eu já conhecia uma tipografia com formas redondas na estrutura das letras, e aquelas curvas tinham a maciez que a marca pedia. Decidi que a própria letra seria o símbolo. Modifiquei o desenho e coloquei uma gota no espaço vazio do \"a\", a gota do ingrediente. Assim a marca ficou curta, funciona num rótulo pequeno e vira padrão na embalagem sem precisar de mais nada."],
      result: 'Uma marca curta, quente e fácil de reconhecer, que virou a base da embalagem e do site.'
    },
    en: {
      kind: 'Branding and packaging', year: '', title: 'About Skin', tagline: 'That’s it. Period.',
      facts: [['Client', 'Gabbia Biotecnologia'], ['My role', 'Identity and labels'], ['Where', 'Sūrya Estúdio']],
      lead: 'Gabbia wanted a line of natural skin ingredients with a look of its own. Natural and premium, but without green leaves or cosmetic clichés.',
      body: [
        'The symbol comes from the "a" in About. Inside it, the empty space is shaped like a drop, the product’s drop. The final dot closes the idea: a brand that doesn’t need to over-explain.',
        'The system uses two colors, nude and brown, and the monogram becomes a pattern for packaging and stationery. On the labels, the same logic adapts to jars and pouches of different sizes, with MADE Tommy Soft for information and a round seal that closes the pack.'
      ],
      quote: 'A drop inside the "a". A dot at the end.',
      process: ["Gabbia wanted natural and premium, without leaves or cosmetic clichés. That ruled out the most obvious route, a plant symbol next to the name.", "I already knew a typeface with round shapes built into its letters, and those curves had the softness the brand needed. I decided the letter itself would be the symbol. I modified the drawing and placed a drop in the empty space of the \"a\", the ingredient’s drop. That kept the brand short, readable on a small label, and able to become the packaging pattern with nothing else added."],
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
