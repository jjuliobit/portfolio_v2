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
    exploreQA: { pt: "Explorar experiência QA", en: "Explore QA experience" },
    exploreProjects: { pt: "Explorar projetos", en: "Explore projects" },
    back: { pt: "Trocar perfil", en: "Switch profile" },
    aboutMe: { pt: "Sobre Mim", en: "About Me" },
    capabilities: { pt: "Capacidades", en: "Capabilities" },
    projects: { pt: "Projetos em Destaque", en: "Featured Projects" },
    trajectory: { pt: "Trajetória", en: "Trajectory" },
    metrics: { pt: "Métricas do Sistema", en: "System Metrics" },
    contact: { pt: "Iniciar Contato", en: "Start Contact" },
    whatsapp: { pt: "WhatsApp", en: "WhatsApp" },
    github: { pt: "GitHub", en: "GitHub" },
    linkedin: { pt: "LinkedIn", en: "LinkedIn" },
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
    color: "#00F5FF",
    secondary: "#FF007F",
    role: { pt: "QA Tester Pleno", en: "Mid-Level QA Tester" },
    eyebrow: { pt: "Quality Assurance", en: "Quality Assurance" },
    tagline: { pt: "Qualidade não é uma etapa. É arquitetura.", en: "Quality is not a phase. It is architecture." },
    intro: {
      pt: "Atuo na validação de aplicações web, investigando falhas, analisando regras de negócio e garantindo a qualidade das funcionalidades antes de chegarem aos usuários.",
      en: "I work on web application validation, investigating failures, analyzing business rules and ensuring feature quality before reaching end users.",
    },
    about: [
      {
        pt: "Atuo como QA Tester Pleno realizando testes funcionais, exploratórios, regressivos e de API REST em plataformas web B2B, garantindo a qualidade das funcionalidades antes da entrega.",
        en: "I work as a Mid-Level QA Tester performing functional, exploratory, regression and REST API testing on B2B web platforms, ensuring feature quality before delivery.",
      },
      {
        pt: "Analiso requisitos, critérios de aceite e regras de negócio, elaboro e executo cenários de teste, valido funcionalidades em ambientes de QA e homologação, e documento bugs com evidências detalhadas no Jira.",
        en: "I analyze requirements, acceptance criteria and business rules, design and execute test scenarios, validate features in QA and staging environments, and document bugs with detailed evidence in Jira.",
      },
      {
        pt: "Realizo testes de APIs REST utilizando Postman e cURL, analiso respostas HTTP, comportamento de APIs e possíveis falhas de integração, além de acompanhar branches e Pull Requests no Bitbucket.",
        en: "I perform REST API testing using Postman and cURL, analyze HTTP responses, API behavior and potential integration failures, and track branches and Pull Requests in Bitbucket.",
      },
      {
        pt: "Utilizo agentes de inteligência artificial para apoiar atividades de QA, ampliar a cobertura de validações e otimizar tarefas de teste e documentação, mantendo supervisão humana e decisão final sob minha responsabilidade.",
        en: "I use artificial intelligence agents to support QA activities, expand validation coverage and optimize testing and documentation tasks, while maintaining human oversight and final decision-making under my responsibility.",
      },
    ],
    skills: [
      { 
        title: { pt: "Testes e Qualidade", en: "Testing & Quality" }, 
        items: ["Testes Funcionais", "Testes Manuais", "Testes Exploratórios", "Testes de Regressão", "Testes End-to-End", "Testes de API REST", "Testes de Integração", "Homologação", "Análise de Requisitos", "Documentação de Bugs"] 
      },
      { 
        title: { pt: "Ferramentas de Teste", en: "Testing Tools" }, 
        items: ["Postman", "cURL", "Cypress", "Playwright", "Google Sheets"] 
      },
      { 
        title: { pt: "Gestão e Colaboração", en: "Management & Collaboration" }, 
        items: ["Jira", "Confluence", "Bitbucket", "Git", "Metodologias Ágeis"] 
      },
      { 
        title: { pt: "IA Aplicada ao QA", en: "AI-Assisted QA" }, 
        items: ["Grok Bot", "OpenBot", "Automação Assistida por IA", "Validação de Fluxos", "Documentação Automatizada"] 
      },
    ],
    projects: [
      {
        title: "Turismo Pago",
        description: {
          pt: "Plataforma proprietária de pagamentos do Grupo BRT. Execução de testes funcionais, exploratórios e de regressão em fluxos críticos de pagamento, validação de APIs REST com Postman e registro de bugs no Jira.",
          en: "Grupo BRT's proprietary payment platform. Execution of functional, exploratory and regression testing on critical payment flows, REST API validation with Postman and bug tracking in Jira.",
        },
        tech: ["Testes Funcionais", "Testes de Regressão", "Postman", "REST API", "Jira"],
        private: true,
      },
      {
        title: "Portal BRT",
        description: {
          pt: "Plataforma B2B para agências de turismo. Planejamento, criação e execução de casos de teste nos módulos de hotéis, voos, carros, rodoviário e seguros, com validação de regras de negócio e homologação de funcionalidades.",
          en: "B2B platform for travel agencies. Test case planning, design and execution across hotels, flights, car rental, bus and insurance modules, with business rule validation and feature acceptance testing.",
        },
        tech: ["Testes Funcionais", "Testes Exploratórios", "Casos de Teste", "Homologação", "Jira"],
        private: true,
      },
      {
        title: "Nexxus",
        description: {
          pt: "Plataforma para gestão de viagens corporativas (TMC). Validação funcional, de regressão e de APIs REST, além de suporte na automação de testes E2E com Cypress nos principais fluxos de negócio.",
          en: "Corporate travel management platform (TMC). Functional, regression and REST API validation, plus support for Cypress E2E test automation on key business flows.",
        },
        tech: ["Cypress", "Testes E2E", "REST API", "Postman", "Automação"],
        private: true,
      },
    ],
    timeline: [
      {
        type: { pt: "Experiência Profissional", en: "Professional Experience" },
        title: { pt: "QA Tester — Grupo BRT", en: "QA Tester — Grupo BRT" },
        description: {
          pt: "Abril de 2024 – Atual | Atuação em Quality Assurance em plataformas web B2B, realizando testes funcionais, exploratórios, regressivos e de API REST.",
          en: "April 2024 – Present | Quality Assurance work on B2B web platforms, performing functional, exploratory, regression and REST API testing.",
        },
        points: [
          { pt: "Análise de requisitos, critérios de aceite e regras de negócio", en: "Requirements analysis, acceptance criteria and business rules" },
          { pt: "Elaboração e execução de cenários de teste", en: "Test scenario design and execution" },
          { pt: "Validação de funcionalidades em ambientes de QA e homologação", en: "Feature validation in QA and staging environments" },
          { pt: "Testes de APIs REST utilizando Postman e cURL", en: "REST API testing using Postman and cURL" },
          { pt: "Identificação, investigação e documentação de bugs no Jira", en: "Bug identification, investigation and documentation in Jira" },
          { pt: "Registro de evidências e acompanhamento de correções", en: "Evidence recording and fix tracking" },
          { pt: "Retestes e validação de funcionalidades corrigidas", en: "Retesting and validation of fixed features" },
          { pt: "Acompanhamento de branches e Pull Requests no Bitbucket", en: "Branch and Pull Request tracking in Bitbucket" },
          { pt: "Análise de respostas HTTP, comportamento de APIs e falhas de integração", en: "HTTP response analysis, API behavior and integration failure analysis" },
          { pt: "Utilização de agentes de IA para apoiar atividades de QA", en: "Use of AI agents to support QA activities" },
        ],
      },
      {
        type: { pt: "Especialização", en: "Specialization" },
        title: { pt: "AI-Assisted Quality Assurance", en: "AI-Assisted Quality Assurance" },
        description: {
          pt: "Utilização de agentes de inteligência artificial para apoiar atividades de Quality Assurance, ampliar a cobertura de validações e otimizar tarefas de teste e documentação.",
          en: "Use of artificial intelligence agents to support Quality Assurance activities, expand validation coverage and optimize testing and documentation tasks.",
        },
        points: [
          { pt: "Utilização de Grok Bot e OpenBot", en: "Use of Grok Bot and OpenBot" },
          { pt: "Organização e utilização de agentes especializados em atividades de QA", en: "Organization and use of specialized agents for QA activities" },
          { pt: "Análise de requisitos e critérios de aceite", en: "Requirements and acceptance criteria analysis" },
          { pt: "Execução assistida de testes em interfaces web", en: "Assisted execution of web interface tests" },
          { pt: "Validação de fluxos funcionais e regras de negócio", en: "Functional flow and business rule validation" },
          { pt: "Testes de API REST", en: "REST API testing" },
          { pt: "Captura e organização de evidências", en: "Evidence capture and organization" },
          { pt: "Apoio na documentação de bugs e atualização de tarefas no Jira", en: "Support in bug documentation and Jira task updates" },
          { pt: "Supervisão humana, definição dos cenários e validação dos resultados", en: "Human supervision, scenario definition and result validation" },
        ],
      },
    ],
    stats: [
      { value: 3, suffix: "", label: { pt: "Produtos em produção", en: "Products in production" } },
      { value: 1, suffix: "", label: { pt: "Ano de experiência", en: "Year of experience" } },
      { value: 10, suffix: "+", label: { pt: "Tecnologias", en: "Technologies" } },
      { value: 500, suffix: "+", label: { pt: "Cenários de teste", en: "Test scenarios" } },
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
      pt: "Full Stack Development",
      en: "Full Stack Development",
    },
    tagline: {
      pt: "Do pixel à API. Código com qualidade em cada camada.",
      en: "From pixel to API. Quality at every layer.",
    },
    intro: {
      pt: "Desenvolvimento de aplicações modernas, com foco em interfaces, APIs, integração de sistemas e boas práticas de desenvolvimento.",
      en: "Development of modern applications, focusing on interfaces, APIs, system integration and development best practices.",
    },
    about: [
      {
        pt: "Desenvolvo aplicações Full Stack utilizando tecnologias modernas para criar soluções web completas, da interface ao back-end.",
        en: "I develop Full Stack applications using modern technologies to create complete web solutions, from interface to back end.",
      },
      {
        pt: "Trabalho com React, Vue.js, NestJS, Laravel e outras tecnologias para construir interfaces responsivas, APIs robustas e experiências consistentes.",
        en: "I work with React, Vue.js, NestJS, Laravel and other technologies to build responsive interfaces, robust APIs and consistent experiences.",
      },
      {
        pt: "Tenho conhecimento em bancos de dados relacionais (PostgreSQL, MySQL), integração de sistemas e boas práticas de desenvolvimento de software.",
        en: "I have knowledge of relational databases (PostgreSQL, MySQL), system integration and software development best practices.",
      },
    ],
    skills: [
      {
        title: { pt: "Front-end", en: "Front-end" },
        items: ["JavaScript", "TypeScript", "HTML", "CSS", "React", "Vue.js"],
      },
      {
        title: { pt: "Back-end", en: "Back-end" },
        items: ["Node.js", "NestJS", "PHP", "Laravel", "REST API"],
      },
      {
        title: { pt: "Banco de Dados", en: "Database" },
        items: ["PostgreSQL", "MySQL", "Prisma"],
      },
      {
        title: { pt: "Ferramentas", en: "Tools" },
        items: ["Git", "GitHub", "Bitbucket", "Postman", "Jira"],
      },
    ],
    projects: [
      {
        title: "Lar de Patas",
        description: {
          pt: "Plataforma voltada à adoção responsável de animais e divulgação de animais perdidos, conectando protetores independentes, ONGs e pessoas interessadas em adoção.",
          en: "Platform focused on responsible animal adoption and reporting lost animals, connecting independent protectors, NGOs and people interested in adoption.",
        },
        tech: ["React", "Node.js", "Prisma", "PostgreSQL"],
        private: true,
      },
    ],
    timeline: [
      {
        type: { pt: "Projeto Pessoal", en: "Personal Project" },
        title: { pt: "Lar de Patas", en: "Lar de Patas" },
        description: {
          pt: "Plataforma para adoção responsável de animais e divulgação de animais perdidos.",
          en: "Platform for responsible animal adoption and reporting lost animals.",
        },
        points: [
          { pt: "Desenvolvimento Full Stack com React e Node.js", en: "Full Stack development with React and Node.js" },
          { pt: "Integração com banco de dados PostgreSQL utilizando Prisma", en: "PostgreSQL database integration using Prisma" },
          { pt: "Implementação de funcionalidades de cadastro e busca de animais", en: "Implementation of animal registration and search features" },
          { pt: "Interface responsiva para desktop e dispositivos móveis", en: "Responsive interface for desktop and mobile devices" },
        ],
      },
    ],
    stats: [
      { value: 1, suffix: "", label: { pt: "Projeto pessoal", en: "Personal project" } },
      { value: 10, suffix: "+", label: { pt: "Tecnologias", en: "Technologies" } },
      { value: 2, suffix: "", label: { pt: "Anos em tecnologia", en: "Years in tech" } },
    ],
  },
};

export const getText = (value: Localized, lang: Lang) => value[lang];

// Replace these placeholders with Julio's real contact details.
export const personalLinks = {
  whatsapp: "https://wa.me/5541991021197",
  email: "stenghelj@gmail.com",
  linkedin: "https://www.linkedin.com/in/julio-s-rispoli",
  github: "https://github.com/juliorispoli",
  cv: "/curriculo-julio-rispoli-qa-tester.pdf",
};
