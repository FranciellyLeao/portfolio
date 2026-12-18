/* Projetos do portfólio. Cada texto tem versão pt e en; es usa a versão en. */
const PROJECTS = [
  {
    id: 'biosyn', cover: 'ops1', gallery: ['ops1', 'ops2'],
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
    id: 'floripa', cover: 'flo1', gallery: ['flo1', 'flo2', 'flo4', 'flo3'], behance: 'https://www.behance.net/gallery/224977839/Branding-Floripa',
    pt: {
      kind: 'Marca turística', year: '2025', title: 'Floripa', tagline: 'Energia que conecta.',
      facts: [['Cliente', 'Prefeitura de Florianópolis'], ['Meu papel', 'Conceito, lettering e sistema'], ['Onde', 'Tempo Brasil']],
      lead: 'Florianópolis precisava de uma marca turística oficial que desse conta de tudo que a ilha é, e que servisse de base para o plano de turismo dos próximos anos.',
      body: [
        'O conceito junta três ideias: os ritmos da ilha, os desafios e as oportunidades. A marca precisava ter movimento e calor, sem virar cartão-postal.',
        'Conduzi o conceito, o lettering da assinatura e o sistema gráfico que se desdobra em cor, forma e composição. Um sistema que funciona de um pin a um outdoor, passando por mobiliário urbano, peças promocionais e materiais de evento.'
      ],
      quote: 'Ritmos, desafios e oportunidades.',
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
      result: 'A short, warm brand that is easy to recognize, and the base for the packaging and the website.'
    }
  },
  {
    id: 'gabbia', cover: 'gab1', gallery: ['gab3', 'gab2', 'gab4'], behance: 'https://www.behance.net/gallery/259814555/Gabbia-Biotecnologia-Institutional-Materials',
    pt: {
      kind: 'Institucional e site', year: '', title: 'Gabbia Biotecnologia', tagline: 'Cinco linhas, uma empresa.',
      facts: [['Cliente', 'Gabbia Biotecnologia'], ['Meu papel', 'Direção de criação'], ['Onde', 'Sūrya Estúdio']],
      lead: 'A Gabbia tem cinco linhas de produto, cada uma falando com um público diferente. O site precisava apresentar todas sem virar cinco sites colados.',
      body: [
        'Criei uma estrutura única de página que muda de cor e de conteúdo por linha, mas mantém a mesma lógica de navegação. Páginas de linha, produto, blog e institucional seguem o mesmo sistema.',
        'Junto com o site veio a nova comunicação institucional, para a empresa se apresentar com a mesma clareza fora da tela.'
      ],
      quote: 'Uma linha nova entra no mesmo molde.',
      result: 'Um site que cresce com a empresa.'
    },
    en: {
      kind: 'Institutional and website', year: '', title: 'Gabbia Biotecnologia', tagline: 'Five lines, one company.',
      facts: [['Client', 'Gabbia Biotecnologia'], ['My role', 'Creative direction'], ['Where', 'Sūrya Estúdio']],
      lead: 'Gabbia has five product lines, each speaking to a different audience. The website had to present all of them without becoming five sites glued together.',
      body: [
        'I created a single page structure that changes color and content by line while keeping the same navigation logic. Line pages, product pages, blog and institutional pages all follow one system.',
        'Alongside the website came new institutional materials, so the company could present itself with the same clarity off screen.'
      ],
      quote: 'A new line fits the same mold.',
      result: 'A website that grows with the company.'
    }
  },
  {
    id: 'lypedepyl', cover: 'lyp1', gallery: ['lyp1', 'lyp2', 'lyp3'], behance: 'https://www.behance.net/gallery/166789639/LypeDepyl-Comunicacao-e-Pontos-de-Contato',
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
