import { DepartmentId } from './departments';

export type ProjectVisibility = 'public' | 'private' | 'in-development';

export interface ProjectConfig {
  id: string;
  name: string;
  departmentId: DepartmentId;
  tagline: string;
  description: string;
  visibility: ProjectVisibility;
  statusLabel: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  demoUrl?: string;
  screenshots?: string[];
  worldPosition: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  tejaSpot: [number, number, number];
  tejaPitch: string;
}

export const PROJECTS: ProjectConfig[] = [
  // ================= 1. AUTOMATION LAB =================
  {
    id: 'privacy-os',
    name: 'PrivacyOS',
    departmentId: 'automation-lab',
    tagline: 'Local-first privacy control and system automation environment',
    description:
      'PrivacyOS is focused on giving users transparent, local-first control over system telemetry, permissions, and privacy-preserving workflows without relying on external cloud tracking.',
    visibility: 'private',
    statusLabel: 'Private Architecture',
    technologies: ['TypeScript', 'Electron / Desktop', 'System Automation', 'Local-First'],
    highlights: [
      'Designed around local-first execution and user-controlled telemetry boundaries',
      'Modular automation rules for auditing and hardening workspace privacy',
    ],
    worldPosition: [-23.5, 0, -17.5],
    cameraPosition: [-19, 4.5, -13],
    cameraTarget: [-23.5, 1.2, -17.5],
    tejaSpot: [-22, 0, -14.5],
    tejaPitch:
      'PrivacyOS is built for local-first privacy control — keeping sensitive system workflows right on your own device!',
  },
  {
    id: 'gold-algo-trader',
    name: 'Gold Algo Trader',
    departmentId: 'automation-lab',
    tagline: 'Automated XAU/USD quantitative strategy & execution research',
    description:
      'An algorithmic trading research and automation system focused on gold market structure, signal evaluation, risk-managed position sizing, and backtesting pipelines.',
    visibility: 'private',
    statusLabel: 'Private Strategy',
    technologies: ['Python', 'Quantitative Analysis', 'Backtesting', 'Risk Engine'],
    highlights: [
      'Structured signal pipeline with configurable risk and drawdown guardrails',
      'Automated market data ingestion and historical strategy evaluation',
    ],
    worldPosition: [-18, 0, -19.5],
    cameraPosition: [-14.5, 4.5, -14.5],
    cameraTarget: [-18, 1.3, -19.5],
    tejaSpot: [-18, 0, -16],
    tejaPitch:
      'Gold Algo Trader explores systematic, risk-bounded automation for gold market analysis and backtesting.',
  },
  {
    id: 'techflux',
    name: 'TechFlux',
    departmentId: 'automation-lab',
    tagline: 'Automated technology news aggregation & intelligence feed',
    description:
      'TechFlux is a technology news automation system that gathers, filters, and organizes engineering, AI, and industry updates into a structured, signal-focused stream.',
    visibility: 'in-development',
    statusLabel: 'Active Build',
    technologies: ['Next.js', 'TypeScript', 'RSS / API Pipelines', 'AI Summarization'],
    highlights: [
      'Automated ingestion across curated engineering and AI sources',
      'Deduplicated topic clustering to reduce noise and surface key updates',
    ],
    worldPosition: [-12.5, 0, -17.5],
    cameraPosition: [-9.5, 4.4, -13],
    cameraTarget: [-12.5, 1.3, -17.5],
    tejaSpot: [-13.5, 0, -14.5],
    tejaPitch:
      'TechFlux automates technology news curation so the most important engineering updates surface without the noise!',
  },

  // ================= 2. WEBSITE STUDIO =================
  {
    id: 'techxplain',
    name: 'TechXplain',
    departmentId: 'website-studio',
    tagline: 'Clear visual explanations of complex technical concepts',
    description:
      'TechXplain is a web platform designed to break down software architecture, AI systems, and engineering topics into structured, approachable interactive explanations.',
    visibility: 'in-development',
    statusLabel: 'Web Platform',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Structured visual breakdown of engineering concepts',
      'Responsive reading and interactive diagram-friendly layout',
    ],
    worldPosition: [-4.2, 0, -17.5],
    cameraPosition: [-1.5, 4.2, -13],
    cameraTarget: [-4.2, 1.2, -17.5],
    tejaSpot: [-3.5, 0, -14.5],
    tejaPitch:
      'TechXplain turns dense engineering topics into clear, structured visual explanations on the web!',
  },
  {
    id: 'toolz-studio',
    name: 'Toolz Studio',
    departmentId: 'website-studio',
    tagline: 'Unified browser-based utility suite for builders and creators',
    description:
      'Toolz Studio brings everyday developer and productivity utilities into a single, fast, client-side web workspace with minimal friction.',
    visibility: 'in-development',
    statusLabel: 'Web Suite',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Web APIs'],
    highlights: [
      'Fast client-side execution without unnecessary round trips',
      'Consistent, keyboard-friendly interface across utilities',
    ],
    worldPosition: [0, 0, -19.5],
    cameraPosition: [3.2, 4.2, -14.5],
    cameraTarget: [0, 1.2, -19.5],
    tejaSpot: [0, 0, -16],
    tejaPitch:
      'Toolz Studio is a fast, browser-first utility workspace built for everyday developer ergonomics!',
  },
  {
    id: 'aidex',
    name: 'AIDex',
    departmentId: 'website-studio',
    tagline: 'Curated directory and discovery index for AI tools and workflows',
    description:
      'AIDex organizes AI models, developer tools, and workflow utilities into a searchable index so builders can compare capabilities and find the right tool quickly.',
    visibility: 'in-development',
    statusLabel: 'Discovery Index',
    technologies: ['Next.js', 'TypeScript', 'Search & Filtering', 'Tailwind CSS'],
    highlights: [
      'Structured categorization by use case, stack, and workflow fit',
      'Fast filtering and clean comparison cards',
    ],
    worldPosition: [4.2, 0, -17.5],
    cameraPosition: [6.8, 4.2, -13],
    cameraTarget: [4.2, 1.2, -17.5],
    tejaSpot: [3.5, 0, -14.5],
    tejaPitch:
      'AIDex helps builders navigate the fast-moving AI ecosystem with structured tool discovery!',
  },

  // ================= 3. SAAS CAMPUS =================
  {
    id: 'scilens',
    name: 'SciLens',
    departmentId: 'saas-campus',
    tagline: 'Research synthesis and scientific literature analysis workspace',
    description:
      'SciLens helps researchers and technical teams inspect papers, extract structured findings, and organize literature insights in a dedicated SaaS workspace.',
    visibility: 'private',
    statusLabel: 'Private SaaS',
    technologies: ['Next.js', 'TypeScript', 'AI Extraction', 'PostgreSQL'],
    highlights: [
      'Structured paper analysis and citation-aware summaries',
      'Workspace organization for multi-document research synthesis',
    ],
    worldPosition: [12.5, 0, -17.5],
    cameraPosition: [10, 4.5, -13],
    cameraTarget: [12.5, 1.3, -17.5],
    tejaSpot: [13.5, 0, -14.5],
    tejaPitch:
      'SciLens is a research workspace built to make reading and synthesizing scientific literature much faster!',
  },
  {
    id: 'cloudpilot',
    name: 'CloudPilot',
    departmentId: 'saas-campus',
    tagline: 'Cloud infrastructure visibility and deployment orchestration',
    description:
      'CloudPilot provides a unified operational view for managing cloud services, environment health, and deployment workflows from a clean control plane.',
    visibility: 'private',
    statusLabel: 'Private SaaS',
    technologies: ['TypeScript', 'Cloud APIs', 'Containers', 'Observability'],
    highlights: [
      'Centralized service status and environment configuration view',
      'Designed for predictable, repeatable deployment operations',
    ],
    worldPosition: [18, 0, -19.5],
    cameraPosition: [14.5, 4.6, -14.5],
    cameraTarget: [18, 1.4, -19.5],
    tejaSpot: [18, 0, -16],
    tejaPitch:
      'CloudPilot streamlines cloud infrastructure visibility and deployment control from one unified console!',
  },
  {
    id: 'factory-time-machine',
    name: 'Factory Time Machine',
    departmentId: 'saas-campus',
    tagline: 'Industrial digital-twin replay and operational timeline',
    description:
      'Factory Time Machine models industrial floor telemetry as a navigable digital twin, allowing operators to scrub back through production states and diagnose anomalies.',
    visibility: 'private',
    statusLabel: 'Digital Twin',
    technologies: ['TypeScript', 'Three.js', 'Time-Series Telemetry', 'Digital Twin'],
    highlights: [
      'Timeline scrubbing across historical machine and sensor states',
      'Spatial digital-twin visualization for root-cause inspection',
    ],
    worldPosition: [23.5, 0, -17.5],
    cameraPosition: [19, 4.5, -13],
    cameraTarget: [23.5, 1.3, -17.5],
    tejaSpot: [22, 0, -14.5],
    tejaPitch:
      'Factory Time Machine lets engineers rewind industrial telemetry inside an interactive 3D digital twin!',
  },

  // ================= 4. CYBER DEFENSE CENTER =================
  {
    id: 'sentinel-x',
    name: 'SENTINEL X',
    departmentId: 'cyber-defense',
    tagline: 'Unified security operations & threat monitoring command center',
    description:
      'SENTINEL X serves as the core security monitoring console, aggregating telemetry, network alerts, and defensive posture indicators in real time.',
    visibility: 'private',
    statusLabel: 'Private Security',
    technologies: ['TypeScript', 'Security Telemetry', 'SIEM Concepts', 'Real-Time UI'],
    highlights: [
      'High-contrast SOC interface designed for rapid triage',
      'Unified alert correlation across host and network signals',
    ],
    worldPosition: [-23.5, 0, 17.5],
    cameraPosition: [-19, 4.5, 13],
    cameraTarget: [-23.5, 1.3, 17.5],
    tejaSpot: [-22, 0, 14.5],
    tejaPitch:
      'SENTINEL X is the command console of our Cyber Defense Center, built for real-time threat visibility!',
  },
  {
    id: 'sentinelforge-ai',
    name: 'SentinelForge AI',
    departmentId: 'cyber-defense',
    tagline: 'AI-assisted threat analysis and defensive rule synthesis',
    description:
      'SentinelForge AI applies structured reasoning to security logs and incident patterns to assist defenders with triage, rule drafting, and posture hardening.',
    visibility: 'private',
    statusLabel: 'Private Security',
    technologies: ['Python', 'AI Agents', 'Detection Engineering', 'Security'],
    highlights: [
      'Assists analysts in summarizing and correlating suspicious events',
      'Drafts structured detection logic for review by security operators',
    ],
    worldPosition: [-18, 0, 19.5],
    cameraPosition: [-14.5, 4.6, 14.5],
    cameraTarget: [-18, 1.4, 19.5],
    tejaSpot: [-18, 0, 16],
    tejaPitch:
      'SentinelForge AI augments security analysts with structured log triage and detection engineering!',
  },
  {
    id: 'sentinelhive',
    name: 'SentinelHive',
    departmentId: 'cyber-defense',
    tagline: 'Distributed deception & honeypot telemetry network',
    description:
      'SentinelHive explores distributed decoy nodes and early-warning telemetry to detect lateral movement and probing activity before critical assets are reached.',
    visibility: 'private',
    statusLabel: 'Private Security',
    technologies: ['Network Security', 'Deception Tech', 'Telemetry', 'Go / Python'],
    highlights: [
      'Lightweight decoy sensors reporting into a central collector',
      'Early-warning visibility into reconnaissance and lateral probes',
    ],
    worldPosition: [-12.5, 0, 17.5],
    cameraPosition: [-9.5, 4.4, 13],
    cameraTarget: [-12.5, 1.3, 17.5],
    tejaSpot: [-13.5, 0, 14.5],
    tejaPitch:
      'SentinelHive uses distributed decoy telemetry to spot probing activity early!',
  },
  {
    id: 'ai-guard',
    name: 'AI Guard',
    departmentId: 'cyber-defense',
    tagline: 'Runtime guardrails and prompt-injection defense for LLM apps',
    description:
      'AI Guard provides policy enforcement, input/output inspection, and safety boundaries for LLM-powered applications.',
    visibility: 'private',
    statusLabel: 'Private Security',
    technologies: ['TypeScript', 'Python', 'LLM Safety', 'Policy Engine'],
    highlights: [
      'Inspects model inputs and outputs against configurable safety policies',
      'Helps mitigate prompt injection and sensitive data leakage',
    ],
    worldPosition: [-22, 0, 11.5],
    cameraPosition: [-17.5, 4.4, 8.5],
    cameraTarget: [-22, 1.3, 11.5],
    tejaSpot: [-19.5, 0, 11.5],
    tejaPitch:
      'AI Guard enforces runtime safety boundaries and prompt-injection defenses for language-model apps!',
  },

  // ================= 5. APPLICATIONS WORKSHOP =================
  {
    id: 'mentor-ai-studio-v3',
    name: 'Mentor AI Studio V3',
    departmentId: 'applications-workshop',
    tagline: 'Interactive AI mentoring and structured learning studio',
    description:
      'Mentor AI Studio V3 is an interactive learning and mentoring application built to guide users through technical topics with adaptive feedback and structured sessions.',
    visibility: 'in-development',
    statusLabel: 'V3 Build',
    technologies: ['Next.js', 'React', 'TypeScript', 'AI Workflows'],
    highlights: [
      'Iterative V3 architecture focused on responsive, guided learning flows',
      'Combines structured curriculum checkpoints with conversational mentoring',
    ],
    worldPosition: [-4.2, 0, 18.5],
    cameraPosition: [-1.5, 4.2, 13.5],
    cameraTarget: [-4.2, 1.2, 18.5],
    tejaSpot: [-3.5, 0, 15.5],
    tejaPitch:
      'Mentor AI Studio V3 brings structured, adaptive mentoring into a focused interactive workspace!',
  },
  {
    id: 'echoscape',
    name: 'EchoScape',
    departmentId: 'applications-workshop',
    tagline: 'Interactive spatial audio and ambient soundscape application',
    description:
      'EchoScape is an experimental audio-visual application for composing layered ambient soundscapes and spatial acoustic environments.',
    visibility: 'in-development',
    statusLabel: 'Experimental App',
    technologies: ['Web Audio API', 'TypeScript', 'React', 'Interactive UI'],
    highlights: [
      'Real-time procedural and layered audio mixing in the browser',
      'Designed for focus, atmosphere, and spatial listening',
    ],
    worldPosition: [4.2, 0, 18.5],
    cameraPosition: [6.8, 4.2, 13.5],
    cameraTarget: [4.2, 1.2, 18.5],
    tejaSpot: [3.5, 0, 15.5],
    tejaPitch:
      'EchoScape explores interactive spatial audio and ambient soundscape design right in the browser!',
  },
  {
    id: 'virtual-fighter-cockpit',
    name: 'Virtual Fighter Cockpit',
    departmentId: 'applications-workshop',
    tagline: '3D flight instrumentation and interactive cockpit simulation',
    description:
      'Virtual Fighter Cockpit is a 3D simulation project featuring cockpit instrumentation, HUD telemetry, and responsive flight-control feedback.',
    visibility: 'in-development',
    statusLabel: '3D Simulation',
    technologies: ['Three.js', 'React Three Fiber', 'TypeScript', 'HUD Systems'],
    highlights: [
      'Interactive 3D cockpit geometry paired with live HUD instrumentation',
      'Real-time attitude, heading, and control surface feedback',
    ],
    worldPosition: [0, 0, 15.5],
    cameraPosition: [3.6, 3.9, 11.0],
    cameraTarget: [0, 1.1, 15.5],
    tejaSpot: [0, 0, 12.2],
    tejaPitch:
      'Check out the Virtual Fighter Cockpit — a real-time 3D flight HUD and cockpit simulation!',
  },

  // ================= 6. GAMES STUDIO =================
  {
    id: 'parcel-planet',
    name: 'Parcel Planet',
    departmentId: 'games-studio',
    tagline: 'Miniature planetary logistics and delivery simulation game',
    description:
      'Parcel Planet is a stylized 3D game concept where players coordinate deliveries across a miniature rotating planet with routes, hubs, and timing challenges.',
    visibility: 'in-development',
    statusLabel: 'Game Prototype',
    technologies: ['Three.js', 'Game Design', 'TypeScript', 'Orbital Physics'],
    highlights: [
      'Miniature spherical world with route-planning and delivery loops',
      'Playful visual style inspired by tabletop dioramas',
    ],
    worldPosition: [14.5, 0, 16.5],
    cameraPosition: [11.5, 4.4, 11.5],
    cameraTarget: [14.5, 1.3, 16.5],
    tejaSpot: [14.5, 0, 13.5],
    tejaPitch:
      'Parcel Planet turns global logistics into a tactile miniature-planet delivery game!',
  },
  {
    id: 'jungle-runner',
    name: 'Jungle Runner',
    departmentId: 'games-studio',
    tagline: 'Fast-paced 3D obstacle runner through a stylized jungle',
    description:
      'Jungle Runner is an arcade-inspired 3D runner set in a lush tropical environment with dynamic obstacles, responsive controls, and momentum-based gameplay.',
    visibility: 'in-development',
    statusLabel: 'Arcade Game',
    technologies: ['Three.js', 'Game Loop', 'Procedural Obstacles', 'TypeScript'],
    highlights: [
      'Responsive lane/jump movement tuned for arcade feel',
      'Layered tropical foliage and environmental depth',
    ],
    worldPosition: [22.5, 0, 16.5],
    cameraPosition: [19.0, 4.5, 11.5],
    cameraTarget: [22.5, 1.3, 16.5],
    tejaSpot: [20.5, 0, 13.5],
    tejaPitch:
      'Jungle Runner is our tropical arcade runner — fast movement, obstacles, and lush 3D scenery!',
  },
];

export const PROJECT_MAP: Record<string, ProjectConfig> = PROJECTS.reduce(
  (acc, proj) => {
    acc[proj.id] = proj;
    return acc;
  },
  {} as Record<string, ProjectConfig>
);
