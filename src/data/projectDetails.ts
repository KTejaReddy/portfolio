export type RepoVisibility = 'public' | 'private';

export interface ArchitectureNode {
  label: string;
  role: string;
}

export interface ProjectDetail {
  slug: string;
  /** Matches id in src/data/projects.ts */
  projectId: string;
  name: string;
  domain: string;
  accentColor: string;
  visibility: RepoVisibility;
  status: string;
  featured?: boolean;
  shortSummary: string;
  problem: string;
  goals: string[];
  solution: string;
  capabilities: string[];
  architecture: ArchitectureNode[];
  technologies: string[];
  decisions: string[];
  validation: string;
  /** ONLY populated for verified PUBLIC repositories */
  githubUrl?: string;
  /** ONLY populated when a live deployment URL is verified */
  demoUrl?: string;
  demoMode?: string;
  deploymentStatus?: 'live' | 'unavailable';
  relatedSlugs: string[];
}

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    slug: 'privacyos',
    projectId: 'privacy-os',
    name: 'PrivacyOS',
    domain: 'Cybersecurity & Privacy',
    accentColor: '#0284c7',
    visibility: 'private',
    status: 'Private Repository',
    featured: true,
    shortSummary:
      'A privacy-first autonomous browser agent that observes browser pages, sanitizes sensitive DOM data and screenshots locally, and executes validated browser actions.',
    problem:
      'Conventional browser agents often transmit raw page DOMs and screenshots to external services, risking exposure of personal identifiers, session tokens, and sensitive user context.',
    goals: [
      'Sanitize sensitive DOM content and screenshots locally before external reasoning.',
      'Validate browser actions before execution inside the active tab.',
      'Provide users with transparent visibility into what data is redacted.',
    ],
    solution:
      'Combines a Chrome Manifest V3 extension with a local privacy sanitizer, local vision support, a FastAPI backend, and a React privacy dashboard.',
    capabilities: [
      'Local DOM and screenshot sanitization pipeline',
      'Validated autonomous browser action execution',
      'React privacy dashboard for inspecting sanitization state',
      'Local vision support for page understanding',
    ],
    architecture: [
      { label: 'Chrome MV3 Extension', role: 'Observes DOM & executes validated actions' },
      { label: 'Local Privacy Sanitizer', role: 'Redacts sensitive text & visual regions on-device' },
      { label: 'FastAPI Backend', role: 'Coordinates agent planning & action validation' },
      { label: 'React Privacy Dashboard', role: 'Displays transparency & sanitization controls' },
    ],
    technologies: ['Chrome Manifest V3', 'React', 'FastAPI', 'Python', 'Local Vision'],
    decisions: [
      'Enforced local sanitization prior to any downstream agent step rather than relying on server-side filtering.',
      'Separated extension observation from action validation in the backend.',
    ],
    validation: 'Private repository — source code and internal test logs are kept confidential.',
    demoUrl: 'https://ktejareddy.github.io/privacyos-demo/',
    demoMode: 'Static web preview of the React privacy dashboard (Chrome MV3 extension & FastAPI backend disabled).',
    deploymentStatus: 'live',
    relatedSlugs: ['ai-guard', 'sentinel-x', 'sentinelforge-ai'],
  },
  {
    slug: 'gold-algo-trader',
    projectId: 'gold-algo-trader',
    name: 'Gold Algo Trader',
    domain: 'Automation & Decision Systems',
    accentColor: '#d97706',
    visibility: 'private',
    status: 'Private Repository · Paper Trading V1',
    shortSummary:
      'A local-first, deterministic algorithmic gold trading and backtesting platform supporting XAUUSD analysis, quantitative indicators, risk management and paper trading.',
    problem:
      'Discretionary gold trading and opaque black-box ML bots make it difficult to audit why a signal fired or how risk limits behaved over historical market regimes.',
    goals: [
      'Keep signal generation 100% deterministic using explicit mathematical rules.',
      'Enforce position-sizing and drawdown risk management in backtests and paper trading.',
      'Document historical market data provenance.',
    ],
    solution:
      'A local-first quantitative analysis and backtesting engine for XAUUSD with explicit indicator rules, risk controls, and paper-trading simulation (no AI/ML forecasting and no real-money execution in version 1).',
    capabilities: [
      'Deterministic XAUUSD quantitative indicator evaluation',
      'Configurable risk management and position sizing',
      'Historical backtesting with documented data provenance',
      'Paper-trading execution mode (no live capital execution in V1)',
    ],
    architecture: [
      { label: 'Market Data Store', role: 'Historical XAUUSD series with provenance metadata' },
      { label: 'Rule & Indicator Engine', role: 'Deterministic mathematical signal evaluation' },
      { label: 'Risk Manager', role: 'Position sizing & drawdown boundary enforcement' },
      { label: 'Paper Execution Simulator', role: 'Records simulated fills & backtest metrics' },
    ],
    technologies: ['Python', 'Quantitative Indicators', 'Backtesting', 'Risk Management'],
    decisions: [
      'Explicitly excluded AI/ML forecasting in V1 so every trade signal remains mathematically auditable.',
      'Restricted V1 to paper trading and historical backtesting rather than live brokerage execution.',
    ],
    validation:
      'Simulated paper-trading and historical backtest platform; simulated results do not represent real-money profitability.',
    demoUrl: 'https://ktejareddy.github.io/gold-algo-trader-demo/',
    demoMode: 'Read-only interactive terminal with labelled historical XAUUSD sample candles (broker & order execution disabled).',
    deploymentStatus: 'live',
    relatedSlugs: ['factory-time-machine', 'cloudpilot', 'privacyos'],
  },
  {
    slug: 'techflux',
    projectId: 'techflux',
    name: 'TechFLUX',
    domain: 'Web & Automation',
    accentColor: '#0284c7',
    visibility: 'private',
    status: 'Private · Early Stage',
    shortSummary:
      'A private Next.js project currently in early repository setup.',
    problem:
      'Public documentation for TechFLUX is not yet finalized; the repository currently contains a baseline Next.js starter scaffold.',
    goals: [
      'Establish a clean Next.js TypeScript foundation.',
      'Iterate privately before publishing detailed architecture and capabilities.',
    ],
    solution:
      'Private Next.js application scaffold under early development.',
    capabilities: [
      'Next.js App Router baseline configuration',
      'TypeScript project structure',
    ],
    architecture: [
      { label: 'Next.js App Router', role: 'Frontend & routing foundation' },
      { label: 'TypeScript', role: 'Type-safe application scaffold' },
    ],
    technologies: ['Next.js', 'TypeScript'],
    decisions: [
      'Kept private while the product scope and implementation are still being defined.',
    ],
    validation: 'Early-stage private repository; public feature claims are intentionally withheld.',
    demoUrl: 'https://ktejareddy.github.io/techflux-demo/',
    demoMode: 'Static frontend preview of the TechFlux UI shell (live PostgreSQL/Prisma ingestion feed offline).',
    deploymentStatus: 'live',
    relatedSlugs: ['toolz-studio', 'techxplain', 'aidex'],
  },
  {
    slug: 'techxplain',
    projectId: 'techxplain',
    name: 'TechXplain',
    domain: 'Software & Product',
    accentColor: '#2563eb',
    visibility: 'public',
    status: 'Public Repository',
    featured: true,
    shortSummary:
      'A visual technical glossary for beginners and students, with searchable concepts, analogies, diagrams, real-world examples and deeper explanations.',
    problem:
      'Technical documentation often assumes prior jargon knowledge, making core software and computing concepts intimidating for beginners and students.',
    goals: [
      'Explain 253 technical concepts using plain-language analogies and visual diagrams.',
      'Provide fast client-side search across concepts and deeper technical breakdowns.',
      'Deliver a lightweight static frontend with zero backend overhead.',
    ],
    solution:
      'A static frontend glossary covering 253 concepts, each structured with a core definition, relatable analogy, diagram, real-world example, and deeper explanation.',
    capabilities: [
      '253 searchable technical concepts',
      'Analogies, visual diagrams, and real-world examples',
      'Layered beginner-to-deeper explanations',
      'Static frontend architecture',
    ],
    architecture: [
      { label: 'Concept Knowledge Base', role: '253 structured technical entries' },
      { label: 'Client Search Index', role: 'Instant keyword & topic filtering' },
      { label: 'Visual Diagram Layer', role: 'Illustrates mental models per concept' },
      { label: 'Static Frontend', role: 'Fast, zero-server web delivery' },
    ],
    technologies: ['JavaScript', 'HTML / CSS', 'Static Frontend', 'Search'],
    decisions: [
      'Chose a static frontend architecture so all 253 concepts load and filter instantaneously without API latency.',
    ],
    validation: 'Publicly hosted repository with 253 documented concepts.',
    githubUrl: 'https://github.com/KTejaReddy/TechXplain',
    demoUrl: 'https://ktejareddy.github.io/TechXplain/',
    demoMode: 'Full static application with bundled 253-concept glossary, search, and visual lessons.',
    deploymentStatus: 'live',
    relatedSlugs: ['toolz-studio', 'aidex', 'scilens'],
  },
  {
    slug: 'toolz-studio',
    projectId: 'toolz-studio',
    name: 'Toolz Studio',
    domain: 'Software & Product',
    accentColor: '#7c3aed',
    visibility: 'public',
    status: 'Public · Live Demo Available',
    featured: true,
    shortSummary:
      'A curated AI tools directory with Free, Freemium and Open Source classifications, verified official sources, individual tool descriptions and data validation.',
    problem:
      'AI tool directories often suffer from broken links, unclear pricing tiers, and unverified third-party aggregator URLs.',
    goals: [
      'Classify tools cleanly into Free, Freemium, and Open Source tiers.',
      'Link strictly to verified official sources.',
      'Validate directory data integrity before rendering.',
    ],
    solution:
      'A Next.js application styled with Tailwind CSS and animated with Framer Motion, backed by validated structured tool metadata.',
    capabilities: [
      'Free, Freemium, and Open Source pricing classifications',
      'Verified official source links per tool',
      'Individual tool detail descriptions',
      'Automated data validation checks',
    ],
    architecture: [
      { label: 'Validated Tool Dataset', role: 'Checked schemas & verified official URLs' },
      { label: 'Next.js App', role: 'Server/static rendering & routing' },
      { label: 'Tailwind CSS + Framer Motion', role: 'Responsive UI & micro-interactions' },
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    decisions: [
      'Added explicit data validation so malformed or unverified tool entries fail early rather than reaching visitors.',
    ],
    validation: 'Public repository with a live Vercel deployment verified.',
    githubUrl: 'https://github.com/KTejaReddy/toolz-studio',
    demoUrl: 'https://ktejareddy.github.io/toolz-studio/',
    demoMode: 'Full static directory with 392 verified AI tools, category filtering, and client-side search.',
    deploymentStatus: 'live',
    relatedSlugs: ['aidex', 'techxplain', 'mentor-ai-studio'],
  },
  {
    slug: 'aidex',
    projectId: 'aidex',
    name: 'AIDex',
    domain: 'Software & Product',
    accentColor: '#7c3aed',
    visibility: 'private',
    status: 'Private Repository',
    shortSummary:
      'A universal AI skills discovery and indexing platform for finding, searching, classifying, verifying and documenting AI skills, tools, workflows, MCP servers and prompts.',
    problem:
      'As AI workflows expand across skills, MCP servers, prompts, and tools, teams lack a unified registry to classify, verify, and document them consistently.',
    goals: [
      'Index AI skills, MCP servers, tools, workflows, and prompts in one searchable catalog.',
      'Support structured classification and verification metadata.',
    ],
    solution:
      'A centralized discovery and indexing platform for searching, classifying, verifying, and documenting AI ecosystem building blocks.',
    capabilities: [
      'Unified search across skills, tools, workflows, MCP servers, and prompts',
      'Classification and verification workflows',
      'Structured capability documentation',
    ],
    architecture: [
      { label: 'Catalog Indexer', role: 'Normalizes skills, MCP servers & prompts' },
      { label: 'Verification & Taxonomy', role: 'Classifies & validates entries' },
      { label: 'Discovery Interface', role: 'Fast search & structured inspection' },
    ],
    technologies: ['Next.js', 'TypeScript', 'Search & Indexing', 'MCP Ecosystem'],
    decisions: [
      'Treated skills, MCP servers, and prompts as first-class indexed entities under a shared taxonomy.',
    ],
    validation: 'Private repository — source code is not publicly available.',
    demoUrl: 'https://ktejareddy.github.io/aidex-demo/',
    demoMode: 'Static directory preview with sample skills, categories, and slash-command fixtures (backend indexing offline).',
    deploymentStatus: 'live',
    relatedSlugs: ['toolz-studio', 'techxplain', 'scilens'],
  },
  {
    slug: 'scilens',
    projectId: 'scilens',
    name: 'SciLens',
    domain: 'AI Systems & Research',
    accentColor: '#059669',
    visibility: 'public',
    status: 'Public Repository',
    featured: true,
    shortSummary:
      'A scientific research intelligence platform with semantic search, retrieval-augmented research assistance, citation analysis, knowledge graphs, topic discovery and literature review workflows.',
    problem:
      'Navigating dense scientific literature across disconnected PDFs and citation trails slows down literature reviews and hypothesis synthesis.',
    goals: [
      'Combine semantic search with retrieval-augmented research assistance.',
      'Visualize citation relationships and topic clusters via knowledge graphs.',
      'Streamline structured literature review workflows.',
    ],
    solution:
      'A Python-backed scientific knowledge discovery platform integrating retrieval-augmented NLP, semantic citation analysis, knowledge graphs, and topic discovery.',
    capabilities: [
      'Semantic search across scientific corpora',
      'Retrieval-augmented research assistant',
      'Citation analysis & knowledge graph visualization',
      'Topic discovery & literature review workflows',
    ],
    architecture: [
      { label: 'Document & Citation Parser', role: 'Extracts text, metadata & citation edges' },
      { label: 'Semantic Embedding Index', role: 'Powers similarity & topic retrieval' },
      { label: 'RAG & Citation Analyzer', role: 'Grounds answers in retrieved paper context' },
      { label: 'Knowledge Graph UI', role: 'Interactive exploration of papers & topics' },
    ],
    technologies: ['Python', 'Retrieval-Augmented NLP', 'Semantic Search', 'Knowledge Graphs'],
    decisions: [
      'Paired RAG responses directly with semantic citation analysis to keep research synthesis traceable.',
    ],
    validation: 'Publicly available repository on GitHub.',
    githubUrl:
      'https://github.com/KTejaReddy/Scientific-Knowledge-Discovery-using-Retrieval-Augmented-NLP-and-Semantic-Citation-Analysis',
    demoUrl: 'https://ktejareddy.github.io/Scientific-Knowledge-Discovery-using-Retrieval-Augmented-NLP-and-Semantic-Citation-Analysis/',
    demoMode: 'Read-only interactive demo with bundled sample papers and citation fixtures (live RAG & ML runtime disabled).',
    deploymentStatus: 'live',
    relatedSlugs: ['cloudpilot', 'factory-time-machine', 'sentinelforge-ai'],
  },
  {
    slug: 'cloudpilot',
    projectId: 'cloudpilot',
    name: 'CloudPilot',
    domain: 'AI & Cloud Infrastructure',
    accentColor: '#059669',
    visibility: 'public',
    status: 'Public Repository',
    featured: true,
    shortSummary:
      'A predictive cloud resource management platform combining workload forecasting, proactive scaling recommendations and Kubernetes-oriented infrastructure management.',
    problem:
      'Reactive autoscaling often responds after CPU/memory spikes have already degraded latency, while static over-provisioning wastes cloud budget.',
    goals: [
      'Forecast upcoming workload demand ahead of traffic spikes.',
      'Generate proactive scaling recommendations aligned with Kubernetes workloads.',
    ],
    solution:
      'A Python predictive workload forecasting and container orchestration management platform that translates demand forecasts into proactive Kubernetes scaling recommendations.',
    capabilities: [
      'Predictive workload demand forecasting',
      'Proactive scaling recommendations',
      'Kubernetes-oriented container infrastructure management',
    ],
    architecture: [
      { label: 'Telemetry Collector', role: 'Ingests workload & resource utilization metrics' },
      { label: 'Forecasting Engine', role: 'Predicts short-horizon workload demand' },
      { label: 'Scaling Recommender', role: 'Computes proactive replica/resource targets' },
      { label: 'Kubernetes Control Layer', role: 'Interfaces with container orchestration' },
    ],
    technologies: ['Python', 'Workload Forecasting', 'Kubernetes', 'Container Orchestration'],
    decisions: [
      'Framed scaling as proactive recommendations with clear forecasts rather than blind black-box mutations.',
    ],
    validation: 'Publicly available repository on GitHub.',
    githubUrl:
      'https://github.com/KTejaReddy/Intelligent-Cloud-Resource-Scaling-using-Predictive-Workload-Forecasting-and-Container-Orchestration',
    demoUrl: 'https://ktejareddy.github.io/Intelligent-Cloud-Resource-Scaling-using-Predictive-Workload-Forecasting-and-Container-Orchestration/',
    demoMode: 'Interactive multi-cloud console with sample cluster topology and metrics (live scaling mutations disabled).',
    deploymentStatus: 'live',
    relatedSlugs: ['factory-time-machine', 'scilens', 'sentinel-x'],
  },
  {
    slug: 'factory-time-machine',
    projectId: 'factory-time-machine',
    name: 'Factory Time Machine',
    domain: 'Automation & Decision Systems',
    accentColor: '#059669',
    visibility: 'public',
    status: 'Public Repository',
    shortSummary:
      'A manufacturing forensic decision-support platform that analyses production datasets to identify process deviations, anomaly patterns, defect propagation, bottlenecks and potential cost impacts.',
    problem:
      'When defects appear at the end of a manufacturing line, tracing which upstream station deviation caused cascading failures and cost impact is slow and manual.',
    goals: [
      'Analyze historical production datasets for process deviations and anomalies.',
      'Trace defect propagation and line bottlenecks across stages.',
      'Quantify potential operational cost impacts for decision support.',
    ],
    solution:
      'A Python manufacturing forensic analytics platform that reconstructs production timelines to surface deviations, defect propagation chains, bottlenecks, and cost impacts.',
    capabilities: [
      'Process deviation and anomaly pattern detection',
      'Upstream-to-downstream defect propagation tracing',
      'Production bottleneck identification',
      'Cost-impact estimation for forensic review',
    ],
    architecture: [
      { label: 'Production Dataset Loader', role: 'Ingests multi-stage manufacturing logs' },
      { label: 'Deviation & Anomaly Analyzer', role: 'Flags out-of-spec process windows' },
      { label: 'Propagation & Bottleneck Tracer', role: 'Links upstream anomalies to defects' },
      { label: 'Decision-Support Dashboard', role: 'Presents timeline & cost-impact insights' },
    ],
    technologies: ['Python', 'Forensic Analytics', 'Anomaly Detection', 'Decision Support'],
    decisions: [
      'Focused on explainable forensic timelines and propagation tracing so plant engineers can verify root causes.',
    ],
    validation: 'Publicly available repository on GitHub.',
    githubUrl: 'https://github.com/KTejaReddy/factory-time-machine',
    demoUrl: 'https://ktejareddy.github.io/factory-time-machine/',
    demoMode: 'Interactive forensic dashboard with bundled SECOM manufacturing sample fixture (uploads & retraining disabled).',
    deploymentStatus: 'live',
    relatedSlugs: ['cloudpilot', 'gold-algo-trader', 'scilens'],
  },
  {
    slug: 'sentinel-x',
    projectId: 'sentinel-x',
    name: 'SENTINEL X',
    domain: 'Cybersecurity & Privacy',
    accentColor: '#e11d48',
    visibility: 'public',
    status: 'Public Repository',
    featured: true,
    shortSummary:
      'An authorized continuous offensive and defensive security platform combining asset discovery, scoped security assessments, threat monitoring, detection, response and control validation.',
    problem:
      'Security teams often juggle disconnected tools for asset inventory, authorized offensive validation, and defensive threat monitoring without unified scope enforcement.',
    goals: [
      'Enforce explicit authorization and target scope boundaries on all assessments.',
      'Unify asset discovery, threat monitoring, detection, response, and control validation.',
    ],
    solution:
      'A Python security operations platform uniting continuous authorized assessments with defensive monitoring, detection, and control validation.',
    capabilities: [
      'Asset discovery with explicit authorization & scope boundaries',
      'Scoped offensive security assessments',
      'Continuous threat monitoring, detection & response',
      'Security control validation',
    ],
    architecture: [
      { label: 'Authorization & Scope Gate', role: 'Enforces permitted targets & boundaries' },
      { label: 'Asset Discovery Engine', role: 'Maps authorized surface & services' },
      { label: 'Assessment & Validation', role: 'Tests controls within approved scope' },
      { label: 'SOC Monitoring & Response', role: 'Tracks alerts & detection telemetry' },
    ],
    technologies: ['Python', 'Security Operations', 'Asset Discovery', 'Control Validation'],
    decisions: [
      'Built authorization and scope validation as a mandatory boundary rather than an optional flag.',
    ],
    validation: 'Publicly available repository on GitHub; intended strictly for authorized environments.',
    githubUrl: 'https://github.com/KTejaReddy/SENTINEL-X',
    demoUrl: 'https://ktejareddy.github.io/SENTINEL-X/',
    demoMode: 'Read-only controlled-lab security console with sample asset & finding fixtures (active scanning disabled).',
    deploymentStatus: 'live',
    relatedSlugs: ['sentinelforge-ai', 'sentinelhive', 'ai-guard'],
  },
  {
    slug: 'sentinelforge-ai',
    projectId: 'sentinelforge-ai',
    name: 'SentinelForge AI',
    domain: 'Cybersecurity & Privacy',
    accentColor: '#e11d48',
    visibility: 'public',
    status: 'Public Repository',
    shortSummary:
      'An application security and QA platform that operates on uploaded projects inside isolated sandboxes, assesses issues, generates candidate fixes, rebuilds and validates the results.',
    problem:
      'Running untrusted or vulnerable uploaded code directly on a host machine poses security risks, and static-only scanners rarely verify whether a suggested fix actually builds and passes.',
    goals: [
      'Execute assessment, candidate fix generation, rebuilds, and validation inside isolated sandboxes.',
      'Verify that candidate remediations rebuild cleanly before presenting them.',
    ],
    solution:
      'A Python application security and QA pipeline that isolates uploaded projects in sandboxes, identifies issues, generates candidate fixes, and validates rebuilds.',
    capabilities: [
      'Isolated sandbox execution for uploaded projects',
      'Automated security & QA issue assessment',
      'Candidate fix generation',
      'Automated rebuild & validation loop',
    ],
    architecture: [
      { label: 'Project Upload & Sandbox', role: 'Isolates untrusted codebases safely' },
      { label: 'Security & QA Analyzer', role: 'Identifies vulnerabilities & defects' },
      { label: 'Candidate Fix Generator', role: 'Proposes targeted code remediations' },
      { label: 'Rebuild & Validator', role: 'Verifies build & check outcomes inside sandbox' },
    ],
    technologies: ['Python', 'Sandbox Isolation', 'AppSec', 'Automated Validation'],
    decisions: [
      'Mandated isolated sandbox boundaries for all uploaded project builds and validation runs.',
    ],
    validation: 'Publicly available repository on GitHub.',
    githubUrl: 'https://github.com/KTejaReddy/SentinelForge-AI',
    demoUrl: 'https://ktejareddy.github.io/SentinelForge-AI/',
    demoMode: 'Interactive product interface with sample project & finding fixtures (sandbox execution & patching disabled).',
    deploymentStatus: 'live',
    relatedSlugs: ['sentinel-x', 'ai-guard', 'privacyos'],
  },
  {
    slug: 'sentinelhive',
    projectId: 'sentinelhive',
    name: 'SentinelHive',
    domain: 'Cybersecurity & Privacy',
    accentColor: '#e11d48',
    visibility: 'public',
    status: 'Public Repository',
    shortSummary:
      'An adaptive honeypot and cyber deception platform for campus help portals, using behavioral signals, decoy content, threat classification and SOC-style incident workflows.',
    problem:
      'Campus help portals attract automated probing and credential-stuffing traffic that can blend into normal student/staff requests.',
    goals: [
      'Engage suspicious actors with adaptive decoy content.',
      'Capture behavioral signals and classify threats into SOC-style incident workflows.',
    ],
    solution:
      'A Python adaptive honeypot and deception platform tailored for campus resource help portals, combining behavioral telemetry, decoy responses, and threat classification.',
    capabilities: [
      'Adaptive decoy content for suspicious sessions',
      'Behavioral signal capture and analysis',
      'Automated threat classification',
      'SOC-style incident triage workflows',
    ],
    architecture: [
      { label: 'Portal Decoy Layer', role: 'Serves adaptive honeypot endpoints & content' },
      { label: 'Behavioral Telemetry', role: 'Captures interaction & probing signals' },
      { label: 'Threat Classifier', role: 'Categorizes attacker patterns' },
      { label: 'SOC Incident Queue', role: 'Structures alerts for operator review' },
    ],
    technologies: ['Python', 'Cyber Deception', 'Honeypot', 'SOC Workflows'],
    decisions: [
      'Focused deception specifically on campus help portal workflows to surface realistic probing behavior.',
    ],
    validation: 'Publicly available repository on GitHub.',
    githubUrl:
      'https://github.com/KTejaReddy/Dynamic-Adaptive-Honeypot-System-for-Campus-Resource-Help-Portals',
    demoUrl: 'https://ktejareddy.github.io/Dynamic-Adaptive-Honeypot-System-for-Campus-Resource-Help-Portals/',
    demoMode: 'Static deception console with labelled decoy demonstration telemetry (live honeypot sensor offline).',
    deploymentStatus: 'live',
    relatedSlugs: ['sentinel-x', 'sentinelforge-ai', 'ai-guard'],
  },
  {
    slug: 'ai-guard',
    projectId: 'ai-guard',
    name: 'AI Guard',
    domain: 'Cybersecurity & Privacy',
    accentColor: '#e11d48',
    visibility: 'public',
    status: 'Public Repository · Zero-AI Engine',
    featured: true,
    shortSummary:
      'A deterministic browser extension that checks AI-generated answers against stored facts, requirements and goals using verification rules, arithmetic checks, privacy protection, security checks and citation validation.',
    problem:
      'Using another probabilistic LLM to fact-check an LLM output introduces circular uncertainty, latency, and potential privacy leaks.',
    goals: [
      'Verify AI-generated answers using a deterministic, zero-AI internal engine.',
      'Check arithmetic, stored facts, requirements, privacy, security, and citations locally.',
    ],
    solution:
      'A TypeScript browser extension powered by a zero-AI deterministic verification engine that audits AI responses against user-defined facts, rules, and constraints.',
    capabilities: [
      'Zero-AI deterministic verification engine',
      'Stored facts, requirements, and goal alignment checks',
      'Arithmetic verification and citation validation',
      'Built-in privacy and security checks',
    ],
    architecture: [
      { label: 'Browser Extension Observer', role: 'Captures AI-generated responses in-page' },
      { label: 'Zero-AI Rule Engine', role: 'Runs deterministic fact & requirement checks' },
      { label: 'Arithmetic & Citation Verifier', role: 'Validates numbers & source references' },
      { label: 'Privacy & Security Guard', role: 'Flags unsafe or leaky content locally' },
    ],
    technologies: ['TypeScript', 'Browser Extension', 'Deterministic Rules', 'Zero-AI Engine'],
    decisions: [
      'Designed the verification core as a zero-AI deterministic engine so checks are predictable, fast, and auditable.',
    ],
    validation: 'Publicly available repository on GitHub.',
    githubUrl: 'https://github.com/KTejaReddy/AI-guard',
    demoUrl: 'https://ktejareddy.github.io/AI-guard/',
    demoMode: 'Web preview of the Chrome MV3 deterministic privacy, audit dashboard, and verification sandbox UI.',
    deploymentStatus: 'live',
    relatedSlugs: ['privacyos', 'sentinel-x', 'sentinelforge-ai'],
  },
  {
    slug: 'mentor-ai-studio',
    projectId: 'mentor-ai-studio-v3',
    name: 'Mentor AI Studio',
    domain: 'Software & Product',
    accentColor: '#d97706',
    visibility: 'private',
    status: 'Private Repository',
    shortSummary:
      'An interactive AI mentoring and structured learning studio currently maintained in a private repository.',
    problem:
      'Open-ended AI chat interfaces often lack structured learning progression and milestone checkpoints.',
    goals: [
      'Combine guided learning sessions with interactive mentoring feedback.',
      'Keep private application code protected until public release.',
    ],
    solution:
      'A private interactive mentoring application structured around guided sessions and adaptive feedback (note: internal README references V2 while repository is labeled V3).',
    capabilities: [
      'Structured learning & mentoring sessions',
      'Interactive web studio interface',
    ],
    architecture: [
      { label: 'Studio Frontend', role: 'Guided mentoring & session interface' },
      { label: 'Workflow Layer', role: 'Manages checkpoints & feedback flow' },
    ],
    technologies: ['React', 'TypeScript', 'AI Workflows'],
    decisions: [
      'Kept private while reconciling version documentation and feature polish.',
    ],
    validation: 'Private repository — source code and internal details are not publicly exposed.',
    demoUrl: 'https://ktejareddy.github.io/mentor-ai-studio-demo/',
    demoMode: 'Interactive frontend workspace including Compiler Lab, Career Roadmap, and Simulations (AI backend offline).',
    deploymentStatus: 'live',
    relatedSlugs: ['techxplain', 'toolz-studio', 'aidex'],
  },
  {
    slug: 'echoscape',
    projectId: 'echoscape',
    name: 'EchoScape',
    domain: 'Interactive 3D & Simulation',
    accentColor: '#d97706',
    visibility: 'public',
    status: 'Public Repository · Experimental Prototype',
    shortSummary:
      'An experimental spatial sensing prototype that uses a laptop’s speaker and microphones with acoustic signal processing to estimate movement and visualize it in a 3D room.',
    problem:
      'Dedicated spatial tracking hardware (depth cameras, LiDAR, UWB) is not always available on standard laptops.',
    goals: [
      'Explore whether built-in laptop speakers and microphones can estimate coarse movement.',
      'Visualize estimated acoustic reflections and movement inside a 3D room.',
    ],
    solution:
      'An experimental Python acoustic signal-processing prototype that emits audio probes from a laptop speaker, analyzes microphone echoes, and renders estimated movement in 3D. Experimental only — does not provide centimetre-perfect tracking.',
    capabilities: [
      'Acoustic probing via standard laptop speaker & microphones',
      'Signal processing for coarse movement estimation',
      '3D room visualization of estimated motion',
    ],
    architecture: [
      { label: 'Audio I/O & Probe Generator', role: 'Drives laptop speaker & captures mic input' },
      { label: 'Acoustic DSP Pipeline', role: 'Extracts reflection & Doppler/movement cues' },
      { label: '3D Room Visualizer', role: 'Renders estimated spatial position in 3D' },
    ],
    technologies: ['Python', 'Acoustic Signal Processing', '3D Visualization'],
    decisions: [
      'Documented clearly as an experimental sensing prototype rather than a precision tracking system.',
    ],
    validation:
      'Publicly available experimental prototype; accuracy is constrained by commodity laptop audio hardware.',
    githubUrl: 'https://github.com/KTejaReddy/EchoScape',
    demoUrl: 'https://ktejareddy.github.io/EchoScape/',
    demoMode: 'Live 3D spatial room visualization with simulated acoustic signal in Demo Room (Python audio backend offline).',
    deploymentStatus: 'live',
    relatedSlugs: ['virtual-fighter-cockpit', 'parcel-planet', 'jungle-runner'],
  },
  {
    slug: 'virtual-fighter-cockpit',
    projectId: 'virtual-fighter-cockpit',
    name: 'Virtual Fighter Cockpit',
    domain: 'Interactive 3D & Simulation',
    accentColor: '#d97706',
    visibility: 'public',
    status: 'Public Repository',
    shortSummary:
      'A Vite + React + TypeScript interactive virtual cockpit web application with modular state, UI components, and simulation systems.',
    problem:
      'Browser-based cockpit and instrumentation interfaces require responsive state updates across layered UI panels and simulation systems.',
    goals: [
      'Organize cockpit instrumentation into modular React components, state, and systems.',
      'Deliver a fast, client-side Vite web simulation.',
    ],
    solution:
      'A Vite-bundled React/TypeScript web application (`src/App.tsx`, `components/`, `state/`, `systems/`, `lib/`) implementing an interactive virtual cockpit interface.',
    capabilities: [
      'Modular cockpit UI components (`src/components`)',
      'Dedicated simulation systems (`src/systems`) and state (`src/state`)',
      'Vite + TypeScript client bundle',
    ],
    architecture: [
      { label: 'Vite + React Entry', role: 'Hosts interactive cockpit application' },
      { label: 'State & Systems Layer', role: 'Drives cockpit controls & instrument updates' },
      { label: 'Component & HUD Layer', role: 'Renders cockpit panels & styling' },
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
    decisions: [
      'Separated simulation logic (`src/systems`) from UI presentation (`src/components`).',
    ],
    validation: 'Public repository verified on GitHub (`src/` structure inspected; no README present).',
    githubUrl: 'https://github.com/KTejaReddy/virtual-cockpit',
    demoUrl: 'https://ktejareddy.github.io/virtual-cockpit/',
    demoMode: 'Full browser-side Three.js F-16 3D cockpit and MediaPipe hand-tracking experience.',
    deploymentStatus: 'live',
    relatedSlugs: ['echoscape', 'parcel-planet', 'jungle-runner'],
  },
  {
    slug: 'parcel-planet',
    projectId: 'parcel-planet',
    name: 'Parcel Planet',
    domain: 'Interactive 3D & Simulation',
    accentColor: '#db2777',
    visibility: 'public',
    status: 'Public Repository',
    featured: true,
    shortSummary:
      'A browser-based 3D idle simulation and logistics tycoon game presented through a geographically accurate low-poly Earth.',
    problem:
      'Many browser tycoon games flatten global logistics onto 2D maps, losing the spatial intuition of planetary routes.',
    goals: [
      'Present a geographically accurate low-poly 3D Earth in the browser.',
      'Combine idle simulation loops with global parcel logistics mechanics.',
    ],
    solution:
      'A TypeScript browser-based 3D idle simulation and logistics tycoon game built around a low-poly Earth.',
    capabilities: [
      'Geographically accurate low-poly 3D Earth',
      'Idle simulation & logistics tycoon progression',
      'Browser-native TypeScript execution',
    ],
    architecture: [
      { label: 'Low-Poly 3D Earth', role: 'Renders planetary geography & hubs' },
      { label: 'Logistics & Route Loop', role: 'Simulates parcel flow & capacity' },
      { label: 'Tycoon Progression UI', role: 'Manages upgrades & idle income' },
    ],
    technologies: ['TypeScript', '3D Web Graphics', 'Game Simulation'],
    decisions: [
      'Built around a geographically accurate low-poly globe for immediate visual recognition.',
    ],
    validation: 'Publicly available repository on GitHub.',
    githubUrl: 'https://github.com/KTejaReddy/parcel-planet',
    demoUrl: 'https://ktejareddy.github.io/parcel-planet/',
    demoMode: 'Full playable 3D logistics simulation game with bundled globe geometry, GLB models, and local saves.',
    deploymentStatus: 'live',
    relatedSlugs: ['jungle-runner', 'virtual-fighter-cockpit', 'echoscape'],
  },
  {
    slug: 'jungle-runner',
    projectId: 'jungle-runner',
    name: 'Jungle Runner',
    domain: 'Interactive 3D & Simulation',
    accentColor: '#db2777',
    visibility: 'public',
    status: 'Public Repository · Browser Game',
    shortSummary:
      'A TypeScript browser game featuring modular world, platform, obstacle, character, input, audio, and UI systems.',
    problem:
      'Structuring a responsive browser runner requires clean separation between input handling, world/platform generation, obstacle spawning, audio, and UI.',
    goals: [
      'Keep game subsystems modular in TypeScript (`world.ts`, `platform.ts`, `obstacles.ts`, `characters.ts`, `input.ts`, `audio.ts`, `ui.ts`).',
      'Document third-party asset licenses clearly (`LICENSES.txt`).',
    ],
    solution:
      'A modular TypeScript browser game with dedicated modules for character control, platforms, obstacles, world rendering, audio, and UI.',
    capabilities: [
      'Character, platform, and obstacle gameplay modules',
      'Keyboard/input and Web audio integration',
      'Explicit asset license tracking (`LICENSES.txt`)',
    ],
    architecture: [
      { label: 'Game Loop & World', role: '`main.ts` & `world.ts` drive frame updates' },
      { label: 'Gameplay Entities', role: '`characters.ts`, `platform.ts` & `obstacles.ts`' },
      { label: 'Input, Audio & UI', role: '`input.ts`, `audio.ts` & `ui.ts`' },
    ],
    technologies: ['TypeScript', 'HTML5', 'Game Audio', 'Modular Game Loop'],
    decisions: [
      'Split each gameplay concern into its own TypeScript module for maintainability.',
    ],
    validation: 'Public repository verified on GitHub (`src/` modules and `LICENSES.txt` inspected; no README present).',
    githubUrl: 'https://github.com/KTejaReddy/jungle-runner',
    demoUrl: 'https://ktejareddy.github.io/jungle-runner/',
    demoMode: 'Full playable 3D Three.js + Rapier endless runner game in the browser.',
    deploymentStatus: 'live',
    relatedSlugs: ['parcel-planet', 'virtual-fighter-cockpit', 'echoscape'],
  },
];

export const PROJECT_DETAIL_MAP: Record<string, ProjectDetail> =
  PROJECT_DETAILS.reduce(
    (acc, item) => {
      acc[item.slug] = item;
      return acc;
    },
    {} as Record<string, ProjectDetail>
  );
