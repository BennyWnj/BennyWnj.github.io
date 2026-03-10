export type NavItem = { label: string; href: string };

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  highlights: string[];
};

export type ProjectCategory = 'AI Systems' | 'Search' | 'Platform' | 'Side Projects';

export type ProjectItem = {
  title: string;
  summary: string;
  tags: string[];
  category: ProjectCategory;
  link?: string;
};

export type PublicationItem = {
  title: string;
  venue: string;
  year: string;
};

export const profile = {
  name: 'Bingyao Wang',
  title: 'Technical leader building AI systems, search products, and agentic tools.',
  intro:
    'Tech Lead at TikTok Search, former engineer at Meta and Lark. I build AI-powered product systems across visual search, LLM applications, backend infrastructure, and integrations with a strong focus on quality, speed, and practical business impact.',
  email: 'bingyaowang2023@gmail.com',
  github: 'https://github.com/BennyWnj',
  website: 'https://bennywnj.github.io',
  linkedin: 'https://www.linkedin.com/in/bingyaow/'
};

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Publications', href: '#publications' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' }
];

export const aboutSummary =
  'I lead and ship AI products end-to-end: from model strategy and retrieval design to backend implementation and product rollout. My work spans LLM systems, search and recommendation, multimodal understanding, and scalable platform engineering. I operate comfortably from 0-to-1 prototyping through production hardening.';

export const experiences: ExperienceItem[] = [
  {
    company: 'TikTok',
    role: 'Tech Lead Software Engineer, TikTok Search',
    period: 'Current',
    highlights: [
      'Led visual search initiatives that connect frame-level video understanding to interactive discovery experiences.',
      'Built Creator Search Insights capabilities to translate search demand into actionable creator guidance.',
      'Developed semantic video tagging and retrieval pipelines to improve ranking quality and search relevance.',
      'Scaled LLM infrastructure patterns for internal product teams across inference, evaluation, and integration.'
    ]
  },
  {
    company: 'Lark',
    role: 'Software Engineer / Tech Lead',
    period: 'Formerly',
    highlights: [
      'Built GTM and SEO-aligned growth systems with clear business and product feedback loops.',
      'Led development of third-party integration platform capabilities for enterprise workflows.',
      'Implemented SaaS connectors and automation primitives for authentication, synchronization, and event processing.'
    ]
  },
  {
    company: 'Meta',
    role: 'Software Engineer, Notifications ML',
    period: 'Formerly',
    highlights: [
      'Worked on ranking and delivery systems for high-scale notification surfaces.',
      'Improved infra efficiency for model-related services while maintaining strict reliability and latency targets.',
      'Contributed to large-scale ML production systems tied to measurable product engagement metrics.'
    ]
  }
];

export const projectCategories: Array<ProjectCategory | 'All'> = [
  'All',
  'AI Systems',
  'Search',
  'Platform',
  'Side Projects'
];

export const projects: ProjectItem[] = [
  {
    title: 'Visual Search Pause Tag',
    summary:
      'A 0-to-1 interactive visual search feature enabling users to pause a video, tap frame entities, and retrieve related content in real time.',
    tags: ['Visual Search', 'Video Understanding', 'Ranking'],
    category: 'Search'
  },
  {
    title: 'Intelligent Creator Tips',
    summary:
      'An LLM-powered creator guidance system combining retrieval, query mining, and generation to deliver topic insights, title suggestions, hashtags, and script drafts.',
    tags: ['LLM', 'RAG', 'Product AI'],
    category: 'AI Systems'
  },
  {
    title: 'Data360',
    summary:
      'A third-party SaaS integration platform supporting authentication, data synchronization, and scalable webhooks for enterprise workflow automation.',
    tags: ['Integrations', 'Backend', 'Webhooks'],
    category: 'Platform'
  },
  {
    title: 'Instant SEO Coze Bot',
    summary:
      'A multi-agent SEO content generator using workflow orchestration, domain knowledge retrieval, and structured prompting to produce optimized blog drafts.',
    tags: ['Agents', 'SEO', 'Automation'],
    category: 'AI Systems'
  },
  {
    title: 'BiteSafe',
    summary:
      'A practical AI side project focused on high-signal product UX and reliable behavior for real-world user decision support.',
    tags: ['iOS', 'AI Product', 'Consumer'],
    category: 'Side Projects',
    link: 'https://apps.apple.com/us/app/bitesafe/id6758557692'
  },
  {
    title: 'AI Travel Planner',
    summary:
      'An agentic planning experience that combines contextual retrieval and itinerary generation for actionable trip planning.',
    tags: ['Agents', 'Context Engineering', 'Planning'],
    category: 'Side Projects'
  },
  {
    title: 'Poker Rival',
    summary:
      'A poker training and analysis platform supporting both head-to-head and multiplayer games, configurable opponent play styles, and three-layer guidance from legacy strategy, platform recommendations, and pro-player insights.',
    tags: ['Game Analytics', 'Learning Product', 'Decision Support'],
    category: 'Side Projects',
    link: 'https://www.tells.poker/'
  },
  {
    title: 'Lingo Adventure',
    summary:
      'An adaptive reading experience that intelligently adjusts material difficulty to each reader level to improve comprehension and progression.',
    tags: ['Adaptive Learning', 'Personalization', 'EdTech'],
    category: 'Side Projects',
    link: 'https://lingoadv.netlify.app/'
  }
];

export const publications: PublicationItem[] = [
  {
    title:
      'CONFIT: Toward Faithful Dialogue Summarization with Linguistically-Informed Contrastive Fine-tuning',
    venue: 'NAACL',
    year: '2022'
  },
  {
    title: 'Approaching the Real-World: Supporting Activity Recognition Training with Virtual IMU Data',
    venue: 'IMWUT',
    year: '2021'
  }
];

export const skillGroups = [
  {
    title: 'AI / LLM',
    items: ['OpenAI', 'Azure OpenAI', 'Prompt Engineering', 'SFT', 'RAG', 'Agents', 'Tool Calling']
  },
  {
    title: 'Languages',
    items: ['Golang', 'Python', 'Java', 'C++', 'Scala', 'SQL', 'Swift', 'JavaScript/TypeScript']
  },
  {
    title: 'Frameworks / Platforms',
    items: ['React', 'Next.js', 'Node.js', 'Temporal', 'Kubernetes']
  },
  {
    title: 'Data / Infra',
    items: ['MySQL', 'MongoDB', 'Hive', 'Vector Retrieval', 'Scalable Pipelines']
  }
];
