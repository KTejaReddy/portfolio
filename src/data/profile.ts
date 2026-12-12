export interface ProfileLink {
  label: string;
  href: string;
  handle: string;
}

export interface AboutChapter {
  index: string;
  title: string;
  paragraphs: string[];
}

export interface TejaProfile {
  name: string;
  fullName: string;
  role: string;
  tagline: string;
  introParagraph: string;
  bio: string[];
  focusAreas: string[];
  buildPhilosophy: string;
  aboutChapters: AboutChapter[];
  location: string;
  email: string;
  links: ProfileLink[];
}

export const TEJA_PROFILE: TejaProfile = {
  name: 'Teja',
  fullName: 'Katta Teja Reddy',
  role: 'Systems Builder, AI & Full-Stack Engineer',
  tagline:
    'I build local-first automation, defensive security tooling, SaaS platforms, and interactive 3D software.',
  introParagraph:
    'I turn complex technical ideas into software people can actually use — working across AI systems, privacy-first browser automation, cybersecurity, cloud infrastructure, and interactive 3D worlds.',
  bio: [
    'I focus on designing end-to-end systems from first principles: understanding the problem, defining clean boundaries between deterministic logic and AI models, and shipping interfaces that feel clear and dependable.',
    'Across 18 projects, my work spans autonomous browser and trading pipelines, developer utilities, multi-tenant SaaS and industrial digital twins, defensive security platforms, and browser-based 3D simulations.',
  ],
  focusAreas: [
    'AI Agents & Autonomous Workflows',
    'Defensive Cybersecurity & LLM Guardrails',
    'SaaS Architecture & Digital Twins',
    'Developer Tools & Web Platforms',
    'Interactive 3D, Simulation & Game Systems',
  ],
  buildPhilosophy:
    'Clear system boundaries, honest interfaces, and dependable execution under the hood — whether the product is a background automation pipeline or an interactive web system.',
  aboutChapters: [
    {
      index: '01',
      title: 'Experimentation',
      paragraphs: [
        'Most of my projects begin as direct experiments with a concrete constraint. PrivacyOS started from a simple question: how can an autonomous browser agent observe a page without sending sensitive DOM data or raw screenshots to external servers?',
        'Whether testing acoustic room sensing in EchoScape or deterministic rule evaluation in AI Guard, I prefer building working prototypes early so the architecture is shaped by real behavior rather than assumptions.',
      ],
    },
    {
      index: '02',
      title: 'Building',
      paragraphs: [
        'I build complete, usable software systems rather than isolated scripts. That includes developer-facing tools like TechXplain and Toolz Studio, collaborative learning environments like Mentor AI Studio, and research workspaces like SciLens.',
        'Every product is structured around what the person using it actually needs to see, verify, or control — with clean interfaces over complex underlying pipelines.',
      ],
    },
    {
      index: '03',
      title: 'Systems Thinking',
      paragraphs: [
        'I care deeply about architecture, automation, and predictable execution. In Gold Algo Trader, strategy rules and risk checks are kept deterministic and inspectable through backtesting and paper trading. In CloudPilot and Factory Time Machine, telemetry and forecasting drive infrastructure and industrial state.',
        'Across cybersecurity projects such as SENTINEL X, SentinelForge AI, and SentinelHive, the emphasis is on defensive visibility, deception telemetry, and verifiable guardrails.',
      ],
    },
    {
      index: '04',
      title: 'Interactive Experiences',
      paragraphs: [
        'Software does not have to feel flat to be serious. Alongside utility and security platforms, I build spatial and game-like interfaces in the browser — from the 3D Virtual Fighter Cockpit and this Shadow Spirit portfolio to browser games like Parcel Planet and Jungle Runner.',
        'The 3D Teja Campus at /workspace brings all six engineering wings together inside a single interactive environment.',
      ],
    },
    {
      index: '05',
      title: 'Learning',
      paragraphs: [
        'I learn by taking on systems that require connecting unfamiliar pieces — combining Chrome Manifest V3 with local vision pipelines, pairing Web Audio DSP with spatial telemetry, or orchestrating Next.js static exports with Three.js scenes.',
        'When an idea requires a technique I have not used before, I study it deeply enough to keep full control over performance, security, and maintainability.',
      ],
    },
    {
      index: '06',
      title: 'Current Focus',
      paragraphs: [
        'My current work centers on five interconnected areas: AI agents and autonomous workflows, defensive cybersecurity and LLM guardrails, SaaS architecture and digital twins, developer platforms, and interactive 3D simulation systems.',
      ],
    },
  ],
  location: 'India',
  email: 'tejareddykatta1@gmail.com',
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/KTejaReddy',
      handle: 'KTejaReddy',
    },
  ],
};
