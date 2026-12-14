export interface SkillItem {
  name: string;
  category: 'Programming' | 'Frontend Development' | 'Development Tools' | 'AI & Automation';
}

export interface ProjectItem {
  id: string;
  title: string;
  status: string;
  description: string;
  technologies: string[];
  contribution: string;
  architectureFlow: string[];
  highlights?: string[];
  guardrailNote?: string;
  statusNote?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  tag: string;
  iconKey: 'workflow' | 'bot' | 'sparkles' | 'layout' | 'terminal';
  spanWide?: boolean;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const PORTFOLIO_DATA = {
  name: 'Zakaria HASSAK',
  location: 'Algeria',
  title: 'Computer Science Student | AI Automation & Software Development',
  intro:
    'I am a Computer Science student interested in building practical software solutions, AI-powered applications, and automation workflows.',
  about:
    'I study Computer Science at Université M’Hamed Bougara de Boumerdès (UMBB). I am interested in software development, AI automation, n8n workflows, and AI agents. I enjoy learning new technologies and building practical projects.',
  focusPillars: [
    'AI Automation',
    'n8n Workflow Engineering',
    'AI Agents',
    'Software & Frontend Dev',
  ],
  // Add your real portrait path in /public (e.g. '/portrait.jpg') when ready
  portraitUrl: null as string | null,
  education: {
    university: 'Université M’Hamed Bougara de Boumerdès (UMBB)',
    degree: "Bachelor's in Computer Science",
    location: 'Boumerdès, Algeria',
    // Set when ready to display publicly:
    academicYear: null as string | null,
    expectedGraduation: null as string | null,
    focusAreas: [
      'Algorithms & Systems Programming',
      'AI Automation & Agent Workflows',
      'Web & Frontend Engineering',
    ],
  },
  // Populate with confirmed languages & levels when ready (e.g., { name: 'Arabic', level: 'Native' })
  languages: [] as LanguageItem[],
  engineeringPrinciples: [
    {
      title: 'Human-in-the-Loop Safety',
      detail: 'AI workflows keep sensitive outbound messages in draft mode until explicitly approved.',
    },
    {
      title: 'Resilient Fallback Design',
      detail: 'Graceful local fallbacks and error handling when upstream APIs or services are unavailable.',
    },
    {
      title: 'Clean Foundations',
      detail: 'Combining low-level CS fundamentals (C, C++, Java, Assembly) with modern web & AI tools.',
    },
  ],
  skills: [
    { name: 'C', category: 'Programming' },
    { name: 'C++', category: 'Programming' },
    { name: 'Java', category: 'Programming' },
    { name: 'Assembly', category: 'Programming' },
    { name: 'JavaScript', category: 'Programming' },
    { name: 'HTML5', category: 'Frontend Development' },
    { name: 'CSS3', category: 'Frontend Development' },
    { name: 'JavaScript', category: 'Frontend Development' },
    { name: 'Git', category: 'Development Tools' },
    { name: 'GitHub', category: 'Development Tools' },
    { name: 'Docker', category: 'Development Tools' },
    { name: 'Linux', category: 'Development Tools' },
    { name: 'n8n', category: 'AI & Automation' },
    { name: 'Claude', category: 'AI & Automation' },
    { name: 'AI Agents', category: 'AI & Automation' },
    { name: 'Workflow Automation', category: 'AI & Automation' },
  ] as SkillItem[],
  projects: [
    {
      id: 'ai-lead-gen',
      title: 'AI Lead Generation System',
      status: 'Locally Tested Prototype',
      description:
        'A modular n8n lead generation and qualification platform featuring multilingual processing (Algerian Darija in Arabic & Arabizi, Modern Standard Arabic, French, and English), deterministic 0–100 lead scoring (HOT / WARM / COLD), 16-column Google Sheets CRM sync with SHA-256 deduplication, and real-time Telegram alerts with PII masking.',
      technologies: ['n8n', 'Docker', 'Google Gemini', 'Google Sheets', 'Telegram', 'Python'],
      contribution:
        'Designed the 10 modular n8n workflows, deterministic scoring logic, SHA-256 deduplication pipeline, local NLP & CRM outage fallbacks, and a 14-scenario automated test suite.',
      architectureFlow: [
        'Multi-Source Intake',
        'Dedup & Scoring (0–100)',
        'Sheets CRM + Telegram',
        'HITL Follow-up Drafts',
      ],
      highlights: [
        '10 modular n8n workflows',
        '14/14 automated test scenarios passing locally',
        'Darija (Arabizi/Arabic), MSA, French & English',
      ],
      guardrailNote:
        'Human-in-the-Loop: Can_Auto_Send is disabled; follow-up drafts (Email, WhatsApp, Messenger, IG DM) require explicit approval.',
      statusNote: 'Workflows validated locally; awaiting live API credentials for deployment.',
    },
    {
      id: 'social-ai-support',
      title: 'Social AI Customer Support System',
      status: 'In Development',
      description:
        'AI-powered customer support workflows built on n8n, connecting webhook triggers and messaging integrations to explore multilingual customer interactions.',
      technologies: ['n8n', 'Webhooks', 'Messaging Integrations', 'AI / LLM'],
      contribution:
        'Building webhook triggers, experimenting with multilingual prompt handling, and connecting messaging channels.',
      architectureFlow: [
        'Incoming Message',
        'Webhook Trigger',
        'Multilingual AI Node',
        'Response Flow',
      ],
      statusNote: 'Active experimental workflow.',
    },
  ] as ProjectItem[],
  services: [
    {
      index: '01',
      title: 'n8n Workflow Automation',
      description:
        'Exploring and building automated multi-step workflows connecting APIs, webhooks, spreadsheets, and messaging tools.',
      tag: 'Area of Interest',
      iconKey: 'workflow',
      spanWide: true,
    },
    {
      index: '02',
      title: 'AI Agent Integration',
      description:
        'Experimenting with LLM-powered agents for lead qualification, drafting responses, and structured data extraction.',
      tag: 'Area of Interest',
      iconKey: 'bot',
      spanWide: true,
    },
    {
      index: '03',
      title: 'AI Automation',
      description:
        'Designing practical AI-assisted pipelines that keep human-in-the-loop approval for sensitive actions.',
      tag: 'Area of Interest',
      iconKey: 'sparkles',
    },
    {
      index: '04',
      title: 'Frontend Web Development',
      description:
        'Creating clean, responsive user interfaces with modern web standards and interactive animations.',
      tag: 'Area of Interest',
      iconKey: 'layout',
    },
    {
      index: '05',
      title: 'Custom Software Solutions',
      description:
        'Developing foundational software and tooling using C, C++, Java, and JavaScript.',
      tag: 'Area of Interest',
      iconKey: 'terminal',
    },
  ] as ServiceItem[],
  contact: {
    // Populate with your real contact details and optional Formspree endpoint when ready:
    email: null as string | null,
    github: null as string | null,
    linkedin: null as string | null,
    formEndpoint: null as string | null,
  },
};
