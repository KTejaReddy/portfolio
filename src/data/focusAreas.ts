export interface FocusArea {
  id: string;
  title: string;
  summary: string;
  technologies: string[];
  accentColor: string;
  representativeSlugs: string[];
  diagramType: 'product' | 'ai' | 'security' | 'automation' | 'simulation';
}

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: 'software-product',
    title: 'Software & Product Developer',
    summary:
      'Building complete software products, web platforms, browser extensions, developer tools and practical applications.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    accentColor: '#2563eb',
    representativeSlugs: ['techxplain', 'toolz-studio', 'aidex', 'mentor-ai-studio'],
    diagramType: 'product',
  },
  {
    id: 'ai-systems',
    title: 'AI Systems & Intelligent Applications Builder',
    summary:
      'Designing systems involving retrieval-augmented generation, intelligent agents, automation, research discovery and application intelligence.',
    technologies: ['Python', 'RAG & NLP', 'FastAPI', 'Local Vision', 'Agent Workflows'],
    accentColor: '#7c3aed',
    representativeSlugs: ['scilens', 'privacyos', 'sentinelforge-ai', 'cloudpilot'],
    diagramType: 'ai',
  },
  {
    id: 'cybersecurity-privacy',
    title: 'Cybersecurity & Privacy Engineer',
    summary:
      'Developing privacy-first browser systems, security testing platforms, honeypots, deterministic verification tools and security monitoring systems.',
    technologies: ['Chrome MV3', 'Sandbox Isolation', 'Deception Telemetry', 'Rule Engines'],
    accentColor: '#e11d48',
    representativeSlugs: [
      'sentinel-x',
      'sentinelforge-ai',
      'sentinelhive',
      'ai-guard',
      'privacyos',
    ],
    diagramType: 'security',
  },
  {
    id: 'automation-data',
    title: 'Automation, Data & Decision Systems Developer',
    summary:
      'Building deterministic systems, predictive infrastructure tools, quantitative platforms and evidence-driven decision-support applications.',
    technologies: ['Python', 'Backtesting', 'Time-Series', 'Kubernetes', 'Analytics'],
    accentColor: '#059669',
    representativeSlugs: ['gold-algo-trader', 'factory-time-machine', 'cloudpilot'],
    diagramType: 'automation',
  },
  {
    id: 'interactive-3d',
    title: 'Interactive 3D & Simulation Developer',
    summary:
      'Creating interactive 3D environments, spatial sensing prototypes, simulations and browser-based games.',
    technologies: ['Three.js', 'React Three Fiber', 'Web Audio / DSP', 'TypeScript'],
    accentColor: '#d97706',
    representativeSlugs: [
      'echoscape',
      'virtual-fighter-cockpit',
      'parcel-planet',
      'jungle-runner',
    ],
    diagramType: 'simulation',
  },
];
