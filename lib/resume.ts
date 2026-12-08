// Conteúdo do currículo, resumido, nos dois idiomas do site.
type Text = { pt: string; en: string }

export const experiences: { company: string; role: Text; period: Text; highlights: Text[]; tags: string[] }[] = [
  {
    company: "CI&T",
    role: { pt: "Desenvolvedor Full-Stack", en: "Full-Stack Developer" },
    period: { pt: "Jan 2026 - Atual", en: "Jan 2026 - Present" },
    highlights: [
      {
        pt: "Evolução do Cockpit Financeiro, sistema de gestão de honorários médicos, faturamento e integração com operadoras de saúde.",
        en: "Building the Financial Cockpit, a system for medical fees, billing and health insurer integration.",
      },
      {
        pt: "Faturamento no padrão TISS e comunicação assíncrona entre serviços com Kafka.",
        en: "TISS-standard billing and asynchronous communication between services with Kafka.",
      },
      {
        pt: "Testes automatizados, observabilidade com rastreamento distribuído e revisões de código.",
        en: "Automated tests, observability with distributed tracing, and code reviews.",
      },
    ],
    tags: ["React", "TypeScript", "Node.js", "Express", "Prisma", "Kafka", "Jest"],
  },
  {
    company: "AZX",
    role: { pt: "Desenvolvedor Full-Stack", en: "Full-Stack Developer" },
    period: { pt: "Mar 2025 - Dez 2025", en: "Mar 2025 - Dec 2025" },
    highlights: [
      {
        pt: "Criação do design e da base técnica de um produto white-label para plataformas de apostas.",
        en: "Helped create the design and technical foundation of a white-label product for betting platforms.",
      },
      {
        pt: "Funcionalidade de Clipes de ponta a ponta, com microsserviços, packages compartilhados e WebSockets.",
        en: "Delivered the Clips feature end to end, with microservices, shared packages and WebSockets.",
      },
      {
        pt: "Backend com TDD e Clean Architecture.",
        en: "Backend built with TDD and Clean Architecture.",
      },
    ],
    tags: ["React", "Tailwind CSS", "Node.js", "Prisma", "WebSockets"],
  },
  {
    company: "Info Eletrons",
    role: { pt: "Coordenador de T.I.", en: "IT Coordinator" },
    period: { pt: "Out 2024 - Mar 2025", en: "Oct 2024 - Mar 2025" },
    highlights: [
      {
        pt: "Liderança técnica de um sistema ERP escalável, com decisões de arquitetura e boas práticas.",
        en: "Technical lead of a scalable ERP system, covering architecture decisions and best practices.",
      },
      {
        pt: "Aplicativos mobile, automação de testes e monitoramento de performance.",
        en: "Mobile apps, test automation and performance monitoring.",
      },
    ],
    tags: ["Node.js", "Next.js", "React Native", "Firebase", "Prometheus", "Grafana"],
  },
  {
    company: "Sambatech",
    role: { pt: "Desenvolvedor Full-Stack", en: "Full-Stack Developer" },
    period: { pt: "Jul 2022 - Set 2023", en: "Jul 2022 - Sep 2023" },
    highlights: [
      {
        pt: "Consultoria de tecnologia para empresas de diversos segmentos, com foco em mobile e frontend.",
        en: "Technology consulting for companies across several industries, focused on mobile and frontend.",
      },
      {
        pt: "Publicação de apps, rollout progressivo, feature flags, testes A/B e animações avançadas.",
        en: "App publishing, progressive rollout, feature flags, A/B testing and advanced animations.",
      },
    ],
    tags: ["React", "Vue.js", "React Native", "Expo", "Node.js"],
  },
  {
    company: "Chama Inovação",
    role: { pt: "Tech Lead", en: "Tech Lead" },
    period: { pt: "Dez 2021 - Dez 2022", en: "Dec 2021 - Dec 2022" },
    highlights: [
      {
        pt: "Liderança técnica e gestão de pessoas nos projetos Chama Moto, Mais Saúde, CMU e Descontos Nordestes.",
        en: "Technical leadership and people management on Chama Moto, Mais Saúde, CMU and Descontos Nordestes.",
      },
      {
        pt: "Infraestrutura, CI/CD e monitoramento das aplicações.",
        en: "Infrastructure, CI/CD and application monitoring.",
      },
    ],
    tags: ["Docker", "Nginx", "AWS", "New Relic", "Datadog"],
  },
  {
    company: "Câmara Municipal de Cajazeiras",
    role: { pt: "Desenvolvedor Full-Stack (freelance)", en: "Full-Stack Developer (freelance)" },
    period: { pt: "Jan 2020 - Jan 2021", en: "Jan 2020 - Jan 2021" },
    highlights: [
      {
        pt: "Dashboard de gestão de documentos digitalizados, do levantamento de requisitos à entrega em produção.",
        en: "Dashboard for managing digitized documents, from requirements gathering to production.",
      },
    ],
    tags: ["React", "Electron", "Node.js", "DigitalOcean Spaces", "Docker"],
  },
  {
    company: "Chama Inovação",
    role: { pt: "Desenvolvedor Full-Stack", en: "Full-Stack Developer" },
    period: { pt: "Abr 2019 - Dez 2021", en: "Apr 2019 - Dec 2021" },
    highlights: [
      {
        pt: "Soluções web e mobile de mobilidade urbana para órgãos públicos e projetos privados.",
        en: "Web and mobile urban mobility solutions for public agencies and private projects.",
      },
      {
        pt: "Microsserviços com comunicação em tempo real e pipelines de CI/CD.",
        en: "Microservices with real-time communication and CI/CD pipelines.",
      },
    ],
    tags: ["React Native", "Node.js", "Python", "PostgreSQL", "MongoDB", "Redis", "Kubernetes"],
  },
]

export const education: { school: string; course: Text; period: Text }[] = [
  {
    school: "Instituto Federal da Paraíba (IFPB)",
    course: { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development" },
    period: { pt: "Abr 2017 - Nov 2022", en: "Apr 2017 - Nov 2022" },
  },
  {
    school: "EAG - Empresa Autogerenciável",
    course: {
      pt: "Capacitação de colaboradores para empresas autogerenciáveis",
      en: "Training course on building self-managing companies",
    },
    period: { pt: "Nov 2024 - Jan 2025", en: "Nov 2024 - Jan 2025" },
  },
  {
    school: "MicroCenter",
    course: { pt: "Técnico em Tecnologia da Informação", en: "Information Technology Technician" },
    period: { pt: "Jul 2015 - Jul 2016", en: "Jul 2015 - Jul 2016" },
  },
]

export const languages: Text[] = [
  { pt: "Português (nativo)", en: "Portuguese (native)" },
  { pt: "Inglês (B2)", en: "English (B2)" },
]
