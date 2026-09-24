export type Lang = "pt" | "en";
export type ProfileKey = "qa" | "dev";
// "ai" desativado por enquanto — reative o bloco abaixo e inclua "ai" em ProfileKey quando for usar.

type Localized = { pt: string; en: string };

export interface ProfileData {
  key: ProfileKey;
  code: string;
  color: string;
  secondary: string;
  role: Localized;
  eyebrow: Localized;
  tagline: Localized;
  intro: Localized;
  about: Localized[];
  skills: { title: Localized; items: string[] }[];
  projects: {
    title: string;
    description: Localized;
    tech: string[];
    private?: boolean;
  }[];
  timeline: {
    type: Localized;
    title: Localized;
    description: Localized;
    points: Localized[];
  }[];
  stats: { value: number; suffix?: string; label: Localized }[];
}

export const ui = {
  nav: {
    home: { pt: "Início", en: "Home" },
    about: { pt: "Sobre", en: "About" },
    skills: { pt: "Skills", en: "Skills" },
    projects: { pt: "Projetos", en: "Projects" },
    experience: { pt: "Experiência", en: "Experience" },
    contact: { pt: "Contato", en: "Contact" },
  },
  common: {
    online: { pt: "SISTEMA ONLINE", en: "SYSTEM ONLINE" },
    selectPath: { pt: "SELECIONE UMA TRILHA", en: "SELECT A PATH" },
    explore: { pt: "Explorar perfil", en: "Explore profile" },
    back: { pt: "Trocar perfil", en: "Switch profile" },
    aboutMe: { pt: "Sobre Mim", en: "About Me" },
    capabilities: { pt: "Capacidades", en: "Capabilities" },
    projects: { pt: "Projetos em Destaque", en: "Featured Projects" },
    trajectory: { pt: "Trajetória", en: "Trajectory" },
    metrics: { pt: "Métricas do Sistema", en: "System Metrics" },
    contact: { pt: "Iniciar Contato", en: "Start Contact" },
    whatsapp: { pt: "WhatsApp", en: "WhatsApp" },
    github: { pt: "GitHub", en: "GitHub" },
    demo: { pt: "Demo", en: "Demo" },
    cv: { pt: "Download CV", en: "Download Résumé" },
    name: { pt: "Nome", en: "Name" },
    email: { pt: "E-mail", en: "E-mail" },
    message: { pt: "Mensagem", en: "Message" },
    send: { pt: "Enviar Mensagem", en: "Send Message" },
    typing: {
      pt: "Testando hoje. Construindo o amanhã.",
      en: "Testing today. Building tomorrow.",
    },
    footer: {
      pt: "Projetado com precisão. Construído para evoluir.",
      en: "Designed with precision. Built to evolve.",
    },
  },
} as const;

export const profiles: Record<ProfileKey, ProfileData> = {
  qa: {
    key: "qa",
    code: "QA.01",
    color: "#FFD60A",
    secondary: "#FF007F",
    role: { pt: "QA Tester", en: "QA Tester" },
    eyebrow: { pt: "Qualidade que sustenta produtos reais", en: "Quality that powers real products" },
    tagline: { pt: "Qualidade não é uma etapa. É arquitetura.", en: "Quality is not a phase. It is architecture." },
    intro: {
      pt: "Testes manuais, automação e estratégia para experiências digitais confiáveis.",
      en: "Manual testing, automation and strategy for reliable digital experiences.",
    },
    about: [
      {
        pt: "Atuo garantindo qualidade de software por meio de testes funcionais, não funcionais, exploratórios e automatizados.",
        en: "I ensure software quality through functional, non-functional, exploratory and automated testing.",
      },
      {
        pt: "Uno análise de requisitos, validação de APIs, banco de dados e testes de usabilidade, desempenho e compatibilidade para antecipar riscos antes que cheguem ao usuário.",
        en: "I combine requirements analysis, API validation, database checks, and usability, performance, and compatibility testing to identify risks before they reach users.",
      },
      {
        pt: "Crio e executo casos de teste em planilhas do Google Sheets, validando cenários, critérios de aceite e evidências para garantir cobertura e rastreabilidade em cada entrega.",
        en: "I create and run test cases in Google Sheets, validating scenarios, acceptance criteria, and evidence to ensure coverage and traceability on every delivery.",
      },
      {
        pt: "Organizo cenários, critérios e evidências em planilhas do Google Sheets e, com Spec-Driven Development e OpenSpec, transformo especificações em critérios rastreáveis e verificáveis.",
        en: "I organize scenarios, acceptance criteria and evidence in Google Sheets and, with Spec-Driven Development and OpenSpec, turn specifications into traceable, verifiable criteria.",
      },
    ],
    skills: [
      { title: { pt: "Estratégia de Testes", en: "Test Strategy" }, items: ["Testes Manuais", "Testes Funcionais", "Testes Não Funcionais", "Testes Exploratórios", "BDD"] },
      { title: { pt: "Automação", en: "Automation" }, items: ["Cypress", "Playwright", "Selenium", "CI/CD"] },
      { title: { pt: "API & Dados", en: "API & Data" }, items: ["Postman", "REST API", "SQL", "PostgreSQL", "MySQL"] },
      { title: { pt: "Processos", en: "Processes" }, items: ["Jira", "Google Sheets", "Agile", "OpenSpec", "Spec-Driven Development"] },
    ],
    projects: [
      {
        title: "Turismo Pago",
        description: {
          pt: "Plataforma proprietária de pagamentos. Execução de testes manuais em fluxos críticos, validação de APIs REST com Postman e testes funcionais, exploratórios e de regressão. Registro e validação de bugs no Jira e homologação antes das liberações.",
          en: "Proprietary payment platform. Manual testing of critical flows, REST API validation with Postman, and functional, exploratory, and regression testing. Bug tracking and validation in Jira, plus release acceptance testing.",
        },
        tech: ["Postman", "REST API", "Jira", "Testes Manuais"],
        private: true,
      },
      {
        title: "Portal BRT",
        description: {
          pt: "Plataforma B2B para agências de turismo. Planejamento, criação e execução de casos de teste nos módulos de hotéis, voos, carros, rodoviário e seguros, com validação de regras de negócio, regressão e homologação de novas funcionalidades.",
          en: "B2B platform for travel agencies. Test case planning, design, and execution across hotels, flights, car rental, bus travel, and insurance modules, including business rule validation, regression testing, and feature acceptance.",
        },
        tech: ["Testes Funcionais", "Regressão", "Casos de Teste", "Homologação"],
        private: true,
      },
      {
        title: "Nexxus",
        description: {
          pt: "Plataforma para gestão de viagens corporativas (TMC). Desenvolvimento e manutenção de testes E2E com Cypress, automação dos principais fluxos e validação funcional, de regressão, de APIs e de integrações nos módulos de turismo.",
          en: "Corporate travel management platform (TMC). Development and maintenance of Cypress E2E tests, automation of key flows, and functional, regression, API, and integration validation across travel modules.",
        },
        tech: ["Cypress", "E2E", "REST API", "Automação"],
        private: true,
      },
    ],
    timeline: [
      {
        type: { pt: "Experiência", en: "Experience" },
        title: { pt: "QA Tester — Grupo BRT", en: "QA Tester — Grupo BRT" },
        description: {
          pt: "Atuação em plataformas de pagamentos, turismo B2B e gestão de viagens corporativas.",
          en: "Quality assurance across payment, B2B travel, and corporate travel management platforms.",
        },
        points: [
          { pt: "Testes manuais, funcionais, não funcionais, exploratórios e de regressão", en: "Manual, functional, non-functional, exploratory, and regression testing" },
          { pt: "Automação E2E com Cypress e validação de APIs REST com Postman", en: "Cypress E2E automation and REST API validation with Postman" },
          { pt: "Criação e execução de casos de teste em planilhas do Google Sheets e validação de regras de negócio", en: "Test case design and execution in Google Sheets, plus business rule validation" },
          { pt: "Gestão de bugs no Jira e homologação antes das releases", en: "Bug management in Jira and acceptance testing before releases" },
          { pt: "Colaboração contínua com as equipes de Desenvolvimento e Produto", en: "Ongoing collaboration with Development and Product teams" },
        ],
      },
    ],
    stats: [
      { value: 24, suffix: "+", label: { pt: "Projetos testados", en: "Projects tested" } },
      { value: 12, suffix: "+", label: { pt: "Tecnologias", en: "Technologies" } },
      { value: 800, suffix: "+", label: { pt: "Cenários", en: "Scenarios" } },
      { value: 3, suffix: "+", label: { pt: "Anos de experiência", en: "Years of experience" } },
    ],
  },
  /*
  ai: {
    key: "ai",
    code: "AI.02",
    color: "#8A2BE2",
    secondary: "#00F5FF",
    role: { pt: "Arquiteto de Soluções em IA", en: "AI Solutions Architect" },
    eyebrow: { pt: "IA no dia a dia, sem hype", en: "Practical AI, beyond the hype" },
    tagline: { pt: "Agentes, skills, MCPs e workflows que funcionam.", en: "Agents, skills, MCPs and workflows that work." },
    intro: {
      pt: "Automação inteligente para eliminar tarefas repetitivas e ampliar resultados.",
      en: "Intelligent automation that eliminates repetitive work and amplifies results.",
    },
    about: [
      { pt: "Projeto automações e sistemas agênticos que conectam ferramentas, dados e decisões.", en: "I design automations and agentic systems connecting tools, data and decisions." },
      { pt: "Uso n8n, Agents, Skills e MCPs para criar fluxos confiáveis, observáveis e preparados para produção.", en: "I use n8n, Agents, Skills and MCPs to build reliable, observable, production-ready workflows." },
      { pt: "Spec-Driven Development e OpenSpec mantêm intenção, implementação e validação alinhadas.", en: "Spec-Driven Development and OpenSpec keep intent, implementation and validation aligned." },
    ],
    skills: [
      { title: { pt: "Automação", en: "Automation" }, items: ["n8n", "Webhooks", "Workflows", "API Integration"] },
      { title: { pt: "Sistemas Agênticos", en: "Agentic Systems" }, items: ["AI Agents", "Agent Skills", "MCPs", "Tool Calling"] },
      { title: { pt: "Engenharia de IA", en: "AI Engineering" }, items: ["Prompt Engineering", "RAG", "Guardrails", "Observability"] },
      { title: { pt: "Especificações", en: "Specifications" }, items: ["OpenSpec", "Spec-Driven Development", "Evals", "Traceability"] },
    ],
    projects: [
      {
        title: "Harness",
        description: {
          pt: "O colete salva-vidas do seu agente: skills, rules, MCPs e contexto organizado para a IA trabalhar com endpoints, dados e regras de negócio reais, com menos alucinações e retrabalho.",
          en: "The safety harness for your agent: skills, rules, MCPs, and organized context that keep AI grounded in real endpoints, data, and business rules, reducing hallucinations and rework.",
        },
        tech: ["Agent Skills", "Rules", "MCPs", "Context Engineering"],
        private: true,
      },
      {
        title: "Spec-Driven Development",
        description: {
          pt: "A especificação vem antes do código: primeiro definimos o que construir e os critérios de aceite; depois, como implementar. Isso reduz surpresas na revisão e mantém pessoas e agentes alinhados.",
          en: "The specification comes before the code: first we define what to build and its acceptance criteria, then how to implement it. This reduces review surprises and keeps people and agents aligned.",
        },
        tech: ["Specifications", "Acceptance Criteria", "Traceability", "AI Agents"],
        private: true,
      },
      {
        title: "OpenSpec",
        description: {
          pt: "Um contrato aberto entre Produto, Desenvolvimento e agentes. Specs legíveis, versionadas e vivas preservam requisitos, orientam a execução e evitam mudanças inventadas durante o desenvolvimento.",
          en: "An open contract between Product, Development, and agents. Readable, versioned, living specs preserve requirements, guide execution, and prevent invented changes during development.",
        },
        tech: ["OpenSpec", "Git", "Product", "Engineering"],
        private: true,
      },
    ],
    timeline: [
      { type: { pt: "Especialização", en: "Specialization" }, title: { pt: "Automação Inteligente", en: "Intelligent Automation" }, description: { pt: "Workflows conectando sistemas e pessoas.", en: "Workflows connecting systems and people." }, points: [{ pt: "n8n e integrações", en: "n8n and integrations" }, { pt: "Orquestração de processos", en: "Process orchestration" }] },
      { type: { pt: "Agora", en: "Now" }, title: { pt: "Arquitetura Agêntica", en: "Agentic Architecture" }, description: { pt: "Agentes orientados por especificação e segurança.", en: "Specification-driven, secure agents." }, points: [{ pt: "Agents, Skills e MCPs", en: "Agents, Skills and MCPs" }, { pt: "Evals e observabilidade", en: "Evals and observability" }] },
    ],
    stats: [
      { value: 18, suffix: "+", label: { pt: "Automações", en: "Automations" } },
      { value: 8, suffix: "+", label: { pt: "Agentes", en: "Agents" } },
      { value: 15, suffix: "+", label: { pt: "Integrações", en: "Integrations" } },
      { value: 200, suffix: "h", label: { pt: "Horas economizadas", en: "Hours saved" } },
    ],
  },
  */
  dev: {
    key: "dev",
    code: "DEV.02",
    color: "#00F5FF",
    secondary: "#FF007F",
    role: {
      pt: "Full Stack Developer",
      en: "Full Stack Developer",
    },
    eyebrow: {
      pt: "Interfaces, APIs e sistemas que transformam ideias em produtos",
      en: "Interfaces, APIs and systems that turn ideas into products",
    },
    tagline: {
      pt: "Do pixel à API. Código com qualidade em cada camada.",
      en: "From pixel to API. Quality at every layer.",
    },
    intro: {
      pt: "Desenvolvimento de aplicações modernas, escaláveis e performáticas, combinando boas práticas de engenharia, arquitetura e qualidade de software.",
      en: "Development of modern, scalable and high-performance applications, combining engineering best practices, architecture and software quality.",
    },
    about: [
      {
        pt: "Desenvolvo aplicações Full Stack, atuando da interface ao back-end e às integrações entre sistemas.",
        en: "I develop Full Stack applications, working across the interface, back end, and system integrations.",
      },
      {
        pt: "Crio interfaces responsivas, APIs robustas e experiências consistentes utilizando tecnologias modernas.",
        en: "I build responsive interfaces, robust APIs and consistent experiences using modern technologies.",
      },
      {
        pt: "Tenho uma abordagem orientada à qualidade, com foco em código sustentável, testes, arquitetura e confiabilidade.",
        en: "I take a quality-driven approach, focusing on maintainable code, testing, architecture and reliability.",
      },
    ],
    skills: [
      {
        title: { pt: "Front-end", en: "Front-end" },
        items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
      },
      {
        title: { pt: "Back-end", en: "Back-end" },
        items: ["Node.js", "NestJS", "PHP", "Laravel", "REST API"],
      },
      {
        title: { pt: "Dados", en: "Data" },
        items: ["MySQL", "PostgreSQL", "SQL", "MongoDB"],
      },
      {
        title: { pt: "Ferramentas", en: "Tools" },
        items: ["Git", "GitHub", "Bitbucket", "Docker", "Figma", "Jira"],
      },
    ],
    projects: [
      {
        title: "Plataforma SaaS de Liquidez DeFi",
        description: {
          pt: "Plataforma Full Stack multi-chain para gerenciamento de posições de liquidez em protocolos DeFi. Consolida ativos, métricas on-chain e operações de Swap e Claim em dashboards em tempo real, com conexão de carteiras Web3 e assinaturas recorrentes via Stripe.",
          en: "Multi-chain Full Stack platform for managing liquidity positions across DeFi protocols. It consolidates assets, on-chain metrics and Swap and Claim operations in real-time dashboards, with Web3 wallet connections and recurring Stripe subscriptions.",
        },
        tech: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Node.js",
          "Solidity",
          "Hardhat",
          "Ethers.js",
          "Stripe",
          "MetaMask",
          "WalletConnect",
          "Uniswap Wallet",
          "Git",
        ],
        private: true,
      },
    ],
    timeline: [
      {
        type: { pt: "Fundação", en: "Foundation" },
        title: { pt: "Engenharia de Software", en: "Software Engineering" },
        description: {
          pt: "Base sólida em desenvolvimento, qualidade e engenharia de software.",
          en: "Strong foundation in software development, quality and engineering.",
        },
        points: [
          { pt: "Desenvolvimento web e APIs", en: "Web development and APIs" },
          { pt: "Testes, bancos de dados e integração entre sistemas", en: "Testing, databases and system integration" },
        ],
      },
      {
        type: { pt: "Projeto Pessoal", en: "Personal Project" },
        title: { pt: "SaaS para Gestão de Liquidez DeFi Multi-Chain", en: "Multi-Chain DeFi Liquidity Management SaaS" },
        description: {
          pt: "Desenvolvimento ponta a ponta de uma plataforma para consolidar, monitorar e gerenciar posições de liquidez em diferentes protocolos e redes blockchain.",
          en: "End-to-end development of a platform for consolidating, monitoring and managing liquidity positions across different protocols and blockchain networks.",
        },
        points: [
          { pt: "Front-end responsivo desenvolvido com Next.js, React, TypeScript e Tailwind CSS", en: "Responsive front end built with Next.js, React, TypeScript and Tailwind CSS" },
          { pt: "Back-end Node.js para regras de negócio, integrações blockchain e processamento de dados on-chain", en: "Node.js back end for business rules, blockchain integrations and on-chain data processing" },
          { pt: "Smart Contracts desenvolvidos em Solidity para operações de Swap e Claim de Rewards", en: "Solidity smart contracts for Swap and Reward Claim operations" },
          { pt: "Integração com Uniswap V3/V4 e PancakeSwap V3 para gerenciamento de posições, liquidez, taxas e métricas de pools", en: "Integration with Uniswap V3/V4 and PancakeSwap V3 for position, liquidity, fee and pool metric management" },
          { pt: "Integração Web3 utilizando Ethers.js, MetaMask, WalletConnect e Uniswap Wallet", en: "Web3 integration using Ethers.js, MetaMask, WalletConnect and Uniswap Wallet" },
          { pt: "Dashboards com TVL, APR, APY, PnL, Impermanent Loss, Fees e desempenho das posições", en: "Dashboards with TVL, APR, APY, PnL, Impermanent Loss, Fees and position performance" },
          { pt: "Assinaturas SaaS, checkout e controle de acesso implementados com Stripe", en: "SaaS subscriptions, checkout and access control implemented with Stripe" },
          { pt: "Suporte a Ethereum, Arbitrum, Base, Polygon, Optimism, BNB Chain e Avalanche via RPC", en: "Support for Ethereum, Arbitrum, Base, Polygon, Optimism, BNB Chain and Avalanche via RPC" },
          { pt: "Arquitetura modular e componentes reutilizáveis com foco em escalabilidade e manutenção", en: "Modular architecture and reusable components focused on scalability and maintainability" },
        ],
      },
    ],
    stats: [
      { value: 12, suffix: "+", label: { pt: "Projetos", en: "Projects" } },
      { value: 20, suffix: "+", label: { pt: "Tecnologias", en: "Technologies" } },
      { value: 1200, suffix: "+", label: { pt: "Commits", en: "Commits" } },
      { value: 3, suffix: "+", label: { pt: "Anos em tecnologia", en: "Years in tech" } },
    ],
  },
};

export const getText = (value: Localized, lang: Lang) => value[lang];

// Replace these placeholders with Julio's real contact details.
export const personalLinks = {
  whatsapp: "https://wa.me/5541991021197",
  email: "stenghelj@gmail.com",
  github: "https://github.com/",
  cv: "/curriculo17_07_2026.pdf",
};
