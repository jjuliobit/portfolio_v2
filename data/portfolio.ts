export type Lang = "pt" | "en";
export type ProfileKey = "qa" | "ai" | "dev";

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
        pt: "Atuo garantindo qualidade de software por meio de testes funcionais, exploratórios e automatizados.",
        en: "I ensure software quality through functional, exploratory and automated testing.",
      },
      {
        pt: "Uno análise de requisitos, validação de APIs e banco de dados para antecipar riscos antes que cheguem ao usuário.",
        en: "I combine requirements analysis, API validation and databases to identify risks before they reach users.",
      },
      {
        pt: "Com Spec-Driven Development e OpenSpec, transformo especificações em critérios rastreáveis e verificáveis.",
        en: "With Spec-Driven Development and OpenSpec, I turn specifications into traceable, verifiable criteria.",
      },
    ],
    skills: [
      { title: { pt: "Estratégia de Testes", en: "Test Strategy" }, items: ["Testes Manuais", "Testes Funcionais", "Testes Exploratórios", "BDD"] },
      { title: { pt: "Automação", en: "Automation" }, items: ["Cypress", "Playwright", "Selenium", "CI/CD"] },
      { title: { pt: "API & Dados", en: "API & Data" }, items: ["Postman", "REST API", "SQL", "PostgreSQL", "MySQL"] },
      { title: { pt: "Processos", en: "Processes" }, items: ["Jira", "Agile", "OpenSpec", "Spec-Driven Development"] },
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
          { pt: "Testes manuais, funcionais, exploratórios e de regressão", en: "Manual, functional, exploratory, and regression testing" },
          { pt: "Automação E2E com Cypress e validação de APIs REST com Postman", en: "Cypress E2E automation and REST API validation with Postman" },
          { pt: "Criação e execução de casos de teste e validação de regras de negócio", en: "Test case design and execution, plus business rule validation" },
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
      { title: "Ops Agent Network", description: { pt: "Rede de agentes para triagem e execução de rotinas operacionais.", en: "Agent network for triaging and executing operational routines." }, tech: ["AI Agents", "MCP", "TypeScript"] },
      { title: "n8n Revenue Flow", description: { pt: "Automação de leads, enriquecimento e follow-up multicanal.", en: "Lead enrichment and multichannel follow-up automation." }, tech: ["n8n", "Webhooks", "CRM"] },
      { title: "Knowledge Navigator", description: { pt: "Assistente RAG com fontes, permissões e avaliação contínua.", en: "RAG assistant with sources, permissions and continuous evaluation." }, tech: ["RAG", "Vector DB", "Evals"] },
      { title: "MCP Control Plane", description: { pt: "Catálogo seguro de ferramentas MCP para equipes.", en: "Secure catalog of MCP tools for teams." }, tech: ["MCP", "OAuth", "Node.js"] },
      { title: "Spec Agent", description: { pt: "Agente que transforma objetivos em especificações implementáveis.", en: "Agent turning goals into implementation-ready specifications." }, tech: ["OpenSpec", "Agents", "Git"] },
      { title: "Support Autopilot", description: { pt: "Triagem inteligente com contexto, SLA e revisão humana.", en: "Intelligent support triage with context, SLA and human review." }, tech: ["n8n", "LLM", "PostgreSQL"] },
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
  dev: {
    key: "dev",
    code: "DEV.03",
    color: "#00F5FF",
    secondary: "#FF007F",
    role: { pt: "Full Stack Developer", en: "Full Stack Developer" },
    eyebrow: { pt: "Interfaces e sistemas que sustentam produtos", en: "Interfaces and systems that power products" },
    tagline: { pt: "Do pixel à API. Tudo com qualidade.", en: "From pixel to API. Quality at every layer." },
    intro: {
      pt: "Aplicações modernas, escaláveis e performáticas com visão de qualidade desde o início.",
      en: "Modern, scalable and high-performance apps with quality built in from day one.",
    },
    about: [
      { pt: "Estou migrando de QA para Desenvolvimento Full Stack, levando comigo uma forte cultura de qualidade.", en: "I am transitioning from QA to Full Stack Development, bringing a strong quality mindset." },
      { pt: "Crio interfaces acessíveis, APIs robustas e experiências consistentes com tecnologias modernas.", en: "I build accessible interfaces, robust APIs and consistent experiences with modern technologies." },
      { pt: "Desenvolvo a partir de especificações claras usando OpenSpec, automação e testes profissionais.", en: "I build from clear specifications using OpenSpec, automation and professional testing." },
    ],
    skills: [
      { title: { pt: "Front-end", en: "Front-end" }, items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
      { title: { pt: "Back-end", en: "Back-end" }, items: ["Node.js", "Express", "Nest.js", "PHP", "Laravel", "REST API"] },
      { title: { pt: "Dados", en: "Data" }, items: ["MySQL", "PostgreSQL", "SQL", "MongoDB"] },
      { title: { pt: "Ferramentas", en: "Tools" }, items: ["Git", "GitHub", "Bitbucket", "Docker", "Figma", "Jira", "OpenSpec"] },
    ],
    projects: [
      { title: "Neon Commerce", description: { pt: "Plataforma headless de comércio com checkout otimizado.", en: "Headless commerce platform with optimized checkout." }, tech: ["Next.js", "Nest.js", "PostgreSQL"] },
      { title: "Orbit Finance", description: { pt: "Dashboard financeiro em tempo real com controle de acesso.", en: "Real-time financial dashboard with access control." }, tech: ["React", "Node.js", "MongoDB"] },
      { title: "Flow Board", description: { pt: "Gestão colaborativa de projetos com atualizações ao vivo.", en: "Collaborative project management with live updates." }, tech: ["Next.js", "WebSocket", "Docker"] },
      { title: "Health Connect", description: { pt: "Portal seguro para agendamentos e prontuários.", en: "Secure portal for appointments and medical records." }, tech: ["Laravel", "MySQL", "React"] },
      { title: "Dev Pulse API", description: { pt: "API de métricas de engenharia com arquitetura modular.", en: "Engineering metrics API with modular architecture." }, tech: ["Nest.js", "PostgreSQL", "OpenAPI"] },
      { title: "Design Core", description: { pt: "Design system acessível, documentado e testado.", en: "Accessible, documented and tested design system." }, tech: ["React", "Storybook", "Playwright"] },
    ],
    timeline: [
      { type: { pt: "Fundação", en: "Foundation" }, title: { pt: "Qualidade de Software", en: "Software Quality" }, description: { pt: "Visão sistêmica construída em QA.", en: "Systems thinking built through QA." }, points: [{ pt: "Testes e requisitos", en: "Testing and requirements" }, { pt: "APIs e bancos de dados", en: "APIs and databases" }] },
      { type: { pt: "Objetivo", en: "Goal" }, title: { pt: "Full Stack Developer", en: "Full Stack Developer" }, description: { pt: "Construindo produtos completos com qualidade desde o design.", en: "Building complete products with quality from design onward." }, points: [{ pt: "Front-end moderno", en: "Modern front-end" }, { pt: "Back-end escalável", en: "Scalable back-end" }] },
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
  cv: "/julio-rocha-cv.txt",
};
