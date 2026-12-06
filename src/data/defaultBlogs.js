export const BLOG_CATEGORIES_BY_LANG = {
  en: [
    { id: 'all', label: 'All Publications' },
    { id: 'ia', label: 'Artificial Intelligence' },
    { id: 'blockchain', label: 'Blockchain & Cryptography' },
    { id: 'strategie', label: 'Management & Strategy' },
    { id: 'organisation', label: 'Organizational Sciences' },
    { id: 'infrastructure', label: 'Infrastructure & Resilience' }
  ],
  pt: [
    { id: 'all', label: 'Todas as Publicações' },
    { id: 'ia', label: 'Inteligência Artificial' },
    { id: 'blockchain', label: 'Blockchain & Criptografia' },
    { id: 'strategie', label: 'Gestão & Estratégia' },
    { id: 'organisation', label: 'Ciências Organizacionais' },
    { id: 'infrastructure', label: 'Infraestrutura & Soberania' }
  ],
  fr: [
    { id: 'all', label: 'Toutes les publications' },
    { id: 'ia', label: 'Intelligence Artificielle' },
    { id: 'blockchain', label: 'Blockchain & Cryptographie' },
    { id: 'strategie', label: 'Management & Stratégie' },
    { id: 'organisation', label: "Sciences de l'Organisation" },
    { id: 'infrastructure', label: 'Infrastructures & Souveraineté' }
  ]
};

export const DEFAULT_BLOGS_BY_LANG = {
  en: [
    {
      id: "virus-ia",
      categoryKey: "ia",
      category: "Artificial Intelligence & Strategic Foresight",
      date: "April 22, 2023",
      readTime: "5 min read",
      lead: true,
      image: "/assets/ai-executive-lead.jpg",
      title: "Beware the Artificial Intelligence 'Virus': Understanding the Shift Without Panicking",
      intro: "An essential historical perspective to look beyond media hype and identify true, high-ROI AI enterprise use cases.",
      abstract: "Artificial intelligence was not born yesterday with ChatGPT. Between uncritical hype and anxious rejection, corporate executives must isolate genuine profitability drivers from mere marketing novelties. This research paper traces AI milestones since its formal inception and outlines a sober, sovereign integration framework.",
      history: [
        { year: "1943", desc: "Warren McCulloch & Walter Pitts model the first formal artificial neurons." },
        { year: "1956", desc: "The Dartmouth Conference and the official birth of AI as an academic discipline." },
        { year: "1950-1990", desc: "Expert systems, fuzzy logic, and early multilayer neural networks." },
        { year: "2000-2010", desc: "Statistical voice recognition and statistical machine translation." },
        { year: "2010 to Present", desc: "The Deep Learning revolution and the rise of foundational generative models." }
      ],
      keyTakeaway: "For an operating enterprise, the immediate challenge is not training giant foundation models from scratch, but intelligently automating value extraction from proprietary internal data while safeguarding trade secrets.",
      sectors: "B2B Services, manufacturing, banking, public sector administration",
      whatsappPayload: "Hello, I read your research whitepaper on Artificial Intelligence ('Beware the AI Virus'). I would like to explore concrete data automation and monetization opportunities for our organization."
    },
    {
      id: "bitcoin-blockchain",
      categoryKey: "blockchain",
      category: "Blockchain & Cryptography",
      date: "April 23, 2023",
      readTime: "4 min read",
      image: "/assets/code-screen.jpg",
      title: "Bitcoin is a Technological Tour de Force: What Businesses Must Take Away",
      intro: "Presenting Bitcoin as an authentic cryptographic breakthrough: creating absolute non-duplicable digital scarcity constitutes a monumental paradigm shift for economic systems.",
      abstract: "Beyond volatile market speculation, the architecture designed in 2008 solves the fundamental Byzantine Generals Problem: coordinating decentralized economic actors without requiring a centralized trusted third party. For enterprises, concrete applications span ledger resilience, global supply chain provenance, and irrevocable contract automation.",
      keyTakeaway: "Blockchain solves 5 core challenges: tamper-proof security, verifiable transparency, disintermediated efficiency, industrial traceability, and contractual automation.",
      sectors: "Finance & FinTech, real estate, international logistics, pharmaceuticals",
      whatsappPayload: "Hello, following your publication on Bitcoin and blockchain architectures, I would like to discuss potential industrial applications (traceability, smart contracts, decentralization) for our operations."
    },
    {
      id: "quand-consulter",
      categoryKey: "strategie",
      category: "Management & Strategy",
      date: "April 21, 2023",
      readTime: "4 min read",
      image: "/assets/strategic-audit.jpg",
      title: "Hiring an External Advisory Firm: When Exactly Should You Take the Step?",
      intro: "Digital modernization is not an IT gadget but a comprehensive profitability driver: operational efficiency, service excellence, margin expansion, and organizational agility.",
      abstract: "Many companies wait until an open crisis or severe budget overrun erupts before seeking outside perspective. Yet the highest yield of multidisciplinary consulting occurs upstream, at the weak-signals stage: when profitability erodes despite full order books, or when a sudden technological pivot triggers executive paralysis.",
      keyTakeaway: "The optimal time to engage advisory counsel is before the crisis: as soon as the cost of inaction or misdirection vastly exceeds the fee of an independent strategic scoping mandate.",
      sectors: "Growth-stage SMBs, family corporate groups, fast-scaling startups",
      whatsappPayload: "Hello, your analysis regarding the right moment to engage external strategic counsel resonates strongly with our current operational situation. Could we schedule a discovery call?"
    },
    {
      id: "eustress-organisation",
      categoryKey: "organisation",
      category: "Organizational Sciences",
      date: "May 15, 2023",
      readTime: "6 min read",
      image: "/assets/eustress-team.jpg",
      title: "Transforming Workplace Stress into 'Eustress' for Sustainable Innovation",
      intro: "Why 70% of enterprise technology transformation initiatives fail not due to software bugs, but because of toxic distress and psychological resistance within operational teams.",
      abstract: "Technological shifts place massive cognitive burdens on staff. When unmanaged, this pressure morphs into distress (passive friction, turnover, loss of focus). Conversely, when channeled under the principles of eustress—stimulating, constructive stress—it becomes the single most potent catalyst for collective adoption.",
      keyTakeaway: "Technical architecture is sterile without psychological alignment. Lasting modernization requires engineering workflows around the human ecology of teams.",
      sectors: "Executive Leadership, HR directors, operational managers, project leaders",
      whatsappPayload: "Hello, I was deeply interested in your methodology regarding organizational eustress during technology transformations. How do you intervene on the human alignment dimension of our teams?"
    },
    {
      id: "souverainete-resilience",
      categoryKey: "infrastructure",
      category: "Infrastructure & Resilience",
      date: "June 8, 2023",
      readTime: "5 min read",
      image: "/assets/workshop-meeting.jpg",
      title: "Digital Sovereignty and Systems Resilience in Emerging Markets",
      intro: "How to engineer fault-tolerant, offline-first data architectures that withstand connectivity outages while strictly upholding local sovereignty regulations.",
      abstract: "Regional enterprises face unique operational realities: international bandwidth instability, high transit costs, and stringent regulatory demands. This study lays out the blueprint for a hybrid offline-first architecture capable of preserving critical workflows continuously without data loss.",
      keyTakeaway: "True technological modernity does not mean blindly replicating Silicon Valley cloud setups, but building resilient systems capable of operating under demanding local field realities.",
      sectors: "FinTech, mobile payments, logistics, network infrastructure, telecoms",
      whatsappPayload: "Hello, your work on digital sovereignty and infrastructure resilience directly addresses our company's core challenges. Let's schedule a technical review?"
    }
  ],
  pt: [
    {
      id: "virus-ia",
      categoryKey: "ia",
      category: "Inteligência Artificial & Prospecção",
      date: "22 de abril de 2023",
      readTime: "5 min de leitura",
      lead: true,
      image: "/assets/ai-executive-lead.jpg",
      title: "Cuidado com o 'Vírus' da Inteligência Artificial: Compreendendo a Evolução sem Pânico",
      intro: "Uma perspectiva histórica essencial para olhar além do ruído da mídia e identificar o valor real da IA para as empresas.",
      abstract: "A inteligência artificial não nasceu ontem com o ChatGPT. Entre o entusiasmo exagerado e a rejeição ansiosa, executivos devem distinguir casos de uso lucrativos de modismos passageiros. Este estudo traça a trajetória da IA e propõe um modelo de integração sóbrio e soberano.",
      history: [
        { year: "1943", desc: "Warren McCulloch & Walter Pitts modelam os primeiros neurônios artificiais formais." },
        { year: "1956", desc: "Conferência de Dartmouth e o nascimento oficial da IA como disciplina." },
        { year: "1950-1990", desc: "Sistemas especialistas, lógica difusa e primeiras redes neurais." },
        { year: "2000-2010", desc: "Reconhecimento de voz estatístico e tradução automática." },
        { year: "2010 até Hoje", desc: "A revolução do Deep Learning e o surgimento dos modelos generativos." }
      ],
      keyTakeaway: "Para empresas em operação, o desafio imediato não é treinar modelos gigantes do zero, mas automatizar a extração de valor a partir de dados internos proprietários com segurança.",
      sectors: "Serviços B2B, manufatura, bancos, administração pública",
      whatsappPayload: "Olá, li seu estudo sobre Inteligência Artificial ('Cuidado com o Vírus da IA'). Gostaria de explorar oportunidades concretas de automação e monetização de dados para nossa empresa."
    },
    {
      id: "bitcoin-blockchain",
      categoryKey: "blockchain",
      category: "Blockchain & Criptografia",
      date: "23 de abril de 2023",
      readTime: "4 min de leitura",
      image: "/assets/code-screen.jpg",
      title: "Bitcoin é um Feito Tecnológico: O que as Empresas Devem Absorver",
      intro: "Apresentando o Bitcoin como um avanço criptográfico autêntico: criar escassez digital não duplicável representa uma mudança histórica para os sistemas econômicos.",
      abstract: "Além da especulação de mercado, a arquitetura concebida em 2008 resolve o Problema dos Generais Bizantinos: coordenar agentes econômicos descentralizados sem um terceiro centralizado. Para empresas, as aplicações vão de auditoria imutável a contratos automatizados.",
      keyTakeaway: "A blockchain resolve 5 desafios centrais: segurança inviolável, transparência verificável, eficiência sem intermediários, rastreabilidade industrial e automação contratual.",
      sectors: "Finanças & FinTech, mercado imobiliário, logística internacional, farmacêutica",
      whatsappPayload: "Olá, após ler sua publicação sobre Bitcoin e blockchain, gostaria de discutir aplicações industriais potenciais (rastreabilidade, smart contracts, descentralização) para nossas operações."
    },
    {
      id: "quand-consulter",
      categoryKey: "strategie",
      category: "Gestão & Estratégia",
      date: "21 de abril de 2023",
      readTime: "4 min de leitura",
      image: "/assets/strategic-audit.jpg",
      title: "Contratar uma Consultoria Externa: Qual o Momento Exato de Dar Esse Passo?",
      intro: "A modernização digital não é um acessório de TI, mas um motor abrangente de lucratividade: eficiência operacional, excelência no serviço, expansão de margens e agilidade.",
      abstract: "Muitas companhias esperam uma crise aberta ou estouros de orçamento antes de buscar visão externa. Contudo, o maior retorno da consultoria multidisciplinar ocorre na fase preventiva, quando a lucratividade cai apesar das vendas cheias ou diante de pivôs tecnológicos.",
      keyTakeaway: "O momento ideal de contratar uma consultoria é antes da crise: assim que o custo da inação superar amplamente o investimento em uma sessão de diagnóstico independente.",
      sectors: "PMEs em crescimento, grupos familiares, startups em escala",
      whatsappPayload: "Olá, sua análise sobre o momento certo para buscar consultoria estratégica externa ressoou muito com nossa situação atual. Podemos agendar uma reunião inicial?"
    },
    {
      id: "eustress-organisation",
      categoryKey: "organisation",
      category: "Ciências Organizacionais",
      date: "15 de maio de 2023",
      readTime: "6 min de leitura",
      image: "/assets/eustress-team.jpg",
      title: "Transformando o Estresse Corporativo em 'Eustress' para Inovação Sustentável",
      intro: "Por que 70% das iniciativas de transformação tecnológica falham não por falhas no software, mas por estresse tóxico e resistência psicológica das equipes operacionais.",
      abstract: "Mudanças tecnológicas impõem uma carga cognitiva enorme. Quando não gerida, a pressão gera resistência passiva e rotatividade. Canalizada pelos princípios do eustress — estresse construtivo e estimulante — torna-se o mais forte catalisador de adoção.",
      keyTakeaway: "A arquitetura técnica é estéril sem alinhamento psicológico. Modernização duradoura exige desenhar processos em torno da ecologia humana das equipes.",
      sectors: "Diretoria Executiva, RH, gerentes operacionais, líderes de projeto",
      whatsappPayload: "Olá, fiquei muito interessado na sua metodologia sobre eustress organizacional durante transformações tecnológicas. Como vocês atuam na dimensão humana das equipes?"
    },
    {
      id: "souverainete-resilience",
      categoryKey: "infrastructure",
      category: "Infraestrutura & Soberania",
      date: "8 de junho de 2023",
      readTime: "5 min de leitura",
      image: "/assets/workshop-meeting.jpg",
      title: "Soberania Digital e Resiliência de Sistemas em Mercados Emergentes",
      intro: "Como estruturar arquiteturas de dados tolerantes a falhas e offline-first que resistam a instabilidades de conexão mantendo conformidade regulatória local.",
      abstract: "Empresas regionais lidam com desafios singulares: oscilação na banda internacional, altos custos de tráfego e exigências regulatórias. Este estudo detalha um modelo híbrido offline-first capaz de preservar operações críticas continuamente.",
      keyTakeaway: "A verdadeira modernidade tecnológica não significa replicar cegamente infraestruturas do Vale do Silício, mas construir sistemas resilientes às realidades operacionais locais.",
      sectors: "FinTech, pagamentos móveis, logística, redes e telecomunicações",
      whatsappPayload: "Olá, seu trabalho sobre soberania digital e resiliência de infraestrutura atende diretamente aos desafios da nossa empresa. Vamos agendar uma reunião técnica?"
    }
  ],
  fr: [
    {
      id: "virus-ia",
      categoryKey: "ia",
      category: "Intelligence Artificielle & Prospective",
      date: "22 avril 2023",
      readTime: "5 min de lecture",
      lead: true,
      image: "/assets/ai-executive-lead.jpg",
      title: "Attention au « virus » de l'intelligence artificielle : Comprendre l'évolution sans panique",
      intro: "Une mise en perspective historique indispensable pour dépasser le bruit médiatique et identifier la valeur réelle de l'IA pour l'entreprise.",
      abstract: "L'intelligence artificielle n'est pas née avec ChatGPT. Entre fascination démesurée et rejet craintif, les dirigeants d'entreprise doivent discerner les véritables cas d'usage à fort retour sur investissement des simples gadgets commerciaux. Cette étude retrace la trajectoire de l'IA depuis sa formalisation pionnière et propose un cadre méthodologique d'intégration sobre et souverain.",
      history: [
        { year: "1943", desc: "Warren McCulloch & Walter Pitts modélisent les premiers neurones formels." },
        { year: "1956", desc: "Conférence de Dartmouth et naissance officielle du concept d'IA." },
        { year: "1950-1990", desc: "Systèmes experts, logique floue et réseaux de neurones pionniers." },
        { year: "2000-2010", desc: "Reconnaissance vocale statistique et traduction automatique." },
        { year: "2010 à aujourd'hui", desc: "Révolution du Deep Learning et essor des modèles génératifs." }
      ],
      keyTakeaway: "Pour une PME, l'enjeu immédiat n'est pas de courir après les modèles géants de la Silicon Valley, mais d'automatiser sobrement l'extraction de valeur dans ses données internes tout en sanctuarisant ses secrets d'affaires.",
      sectors: "Services B2B, industrie manufacturière, banques, administration publique",
      whatsappPayload: "Bonjour, j'ai lu votre dossier de recherche sur l'Intelligence Artificielle (« Attention au virus de l'IA »). J'aimerais échanger avec vous sur les opportunités concrètes d'automatisation et de valorisation des données pour notre entreprise."
    },
    {
      id: "bitcoin-blockchain",
      categoryKey: "blockchain",
      category: "Blockchain & Cryptographie",
      date: "23 avril 2023",
      readTime: "4 min de lecture",
      image: "/assets/code-screen.jpg",
      title: "Bitcoin est un tour de force technologique : Ce que les entreprises doivent en retenir",
      intro: "Présente Bitcoin comme une authentique réussite cryptographique : réussir à créer un bien non-duplicable dans un univers purement numérique constitue une rupture fondamentale pour l'économie.",
      abstract: "Au-delà de la spéculation financière, l'architecture conçue en 2008 résout le problème fondamental des généraux byzantins : coordonner des acteurs économiques sans nécessiter un tiers de confiance centralisé. Pour les organisations, les applications concrètes touchent la résilience des registres, la traçabilité des chaînes d'approvisionnement et l'automatisation contractuelle irrévocable.",
      keyTakeaway: "La blockchain résout 5 verrous fondamentaux : sécurité inviolable, transparence vérifiable, efficacité sans tiers, traçabilité industrielle intégrale et automatisation contractuelle.",
      sectors: "Finance & FinTech, immobilier, logistique internationale, santé pharmaceutique",
      whatsappPayload: "Bonjour, suite à la lecture de votre publication sur Bitcoin et la blockchain, j'aimerais explorer avec vous les applications potentielles (traçabilité, smart contracts, décentralisation) pour nos activités."
    },
    {
      id: "quand-consulter",
      categoryKey: "strategie",
      category: "Management & Stratégie",
      date: "21 avril 2023",
      readTime: "4 min de lecture",
      image: "/assets/strategic-audit.jpg",
      title: "Faire appel à un consultant pour son entreprise : À quel moment précis franchir le pas ?",
      intro: "La transformation digitale n'est pas un gadget technique mais un levier de rentabilité globale (efficacité, qualité de service, expansion des parts de marché, agilité organisationnelle).",
      abstract: "Beaucoup d'entreprises attendent la crise ouverte ou le dérapage budgétaire majeur avant de solliciter un regard externe. Or, la valeur maximale d'un conseil pluridisciplinaire se situe en amont, au moment des signaux faibles : quand la rentabilité s'érode malgré des carnets de commandes pleins, ou quand un virage technologique crée une paralysie décisionnelle.",
      keyTakeaway: "Le moment optimal pour consulter survient avant l'urgence : dès que le coût de l'inaction ou de l'erreur d'aiguillage dépasse de loin l'investissement d'une mission de cadrage stratégique indépendant.",
      sectors: "PME en croissance, groupes familiaux, startups en accélération",
      whatsappPayload: "Bonjour, votre analyse sur le moment opportun pour faire appel à un consultant a particulièrement résonné avec la situation actuelle de notre entreprise. Pouvons-nous convenir d'un échange découverte ?"
    },
    {
      id: "eustress-organisation",
      categoryKey: "organisation",
      category: "Sciences de l'Organisation",
      date: "15 mai 2023",
      readTime: "6 min de lecture",
      image: "/assets/eustress-team.jpg",
      title: "Transformer le stress organisationnel en « Eustress » d'innovation durable",
      intro: "Pourquoi 70% des projets de transformation technologique échouent non pas à cause du code informatique, mais en raison du stress toxique et du blocage psychologique des équipes.",
      abstract: "Le changement impose une charge cognitive colossale aux collaborateurs. Lorsque ce stress n'est pas régulé, il se mue en détresse (résistance passive, démotivation, turn-over). À l'inverse, canalisé selon les principes de l'eustress — le stress positif et stimulant — il devient le plus puissant catalyseur d'adoption collective.",
      keyTakeaway: "L'ingénierie technique est stérile sans alignement psychologique. Réussir une modernisation exige de concevoir les processus autour de l'écologie humaine des équipes.",
      sectors: "Directions Générales, RH, équipes opérationnelles, managers de projets",
      whatsappPayload: "Bonjour, j'ai été très intéressé par votre approche de l'eustress organisationnel dans la transformation numérique. Comment intervenez-vous concrètement sur la dimension humaine de nos équipes ?"
    },
    {
      id: "souverainete-resilience",
      categoryKey: "infrastructure",
      category: "Infrastructures & Souveraineté",
      date: "8 juin 2023",
      readTime: "5 min de lecture",
      image: "/assets/workshop-meeting.jpg",
      title: "Souveraineté numérique et résilience des systèmes en Afrique de l'Ouest",
      intro: "Comment concevoir des architectures d'information robustes, tolérantes aux pannes de connectivité et conformes aux exigences de souveraineté locale.",
      abstract: "Les entreprises régionales font face à des contraintes spécifiques : instabilité des débits internationaux, coûts élevés du transit de données et exigences des régulateurs sur la protection des données. Cette étude expose les principes d'une architecture hybride 'offline-first' capable de maintenir les opérations critiques en continu.",
      keyTakeaway: "La véritable modernité ne consiste pas à copier aveuglément les architectures californiennes, mais à forger des systèmes d'une robustesse à toute épreuve face aux réalités environnementales du terrain.",
      sectors: "FinTech & Mobile Money, distribution, logistique portuaire, télécoms",
      whatsappPayload: "Bonjour, votre travail sur la souveraineté numérique et la résilience d'infrastructure en Afrique de l'Ouest correspond directement aux défis de notre structure. Échangeons sur notre schéma directeur."
    }
  ]
};
