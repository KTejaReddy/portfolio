export type DepartmentId =
  | 'automation-lab'
  | 'website-studio'
  | 'saas-campus'
  | 'cyber-defense'
  | 'applications-workshop'
  | 'games-studio';

export interface DepartmentConfig {
  id: DepartmentId;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  accentColor: string;
  badgeColor: string;
  /** World center of the department room inside HQ */
  position: [number, number, number];
  /** Camera position when inspecting room */
  cameraPosition: [number, number, number];
  /** Camera lookAt target */
  cameraTarget: [number, number, number];
  /** Where Teja stands when arriving in this department */
  tejaSpot: [number, number, number];
  /** Energetic spoken/subtitled introduction for this room */
  tejaIntro: string;
  /** Normalized 2D coordinates (0..100) for the HQ floor map */
  mapCoords: { x: number; y: number };
}

export const DEPARTMENTS: DepartmentConfig[] = [
  {
    id: 'automation-lab',
    name: 'Automation Lab',
    shortName: 'Automation',
    subtitle: 'Autonomous Pipelines, Local Privacy & Algorithmic Systems',
    description:
      'An indoor automation engineering wing featuring live conveyor pipelines, robotic equipment, monitoring screens, and local-first system controls.',
    accentColor: '#0284c7',
    badgeColor: 'rgba(2, 132, 199, 0.14)',
    position: [-18, 0, -14.5],
    cameraPosition: [-12, 7.5, -5],
    cameraTarget: [-18, 1.4, -15.5],
    tejaSpot: [-16, 0, -11],
    tejaIntro:
      'Welcome to the Automation Lab! This is where autonomous pipelines, local privacy tools, and intelligent workflows come together. Let’s check out the projects!',
    mapCoords: { x: 20, y: 24 },
  },
  {
    id: 'website-studio',
    name: 'Website Studio',
    shortName: 'Web Studio',
    subtitle: 'Interactive Web Platforms & Developer Tools',
    description:
      'A sunlit modern digital product studio with multi-display workstations, natural wood desks, and creative web engineering setups.',
    accentColor: '#7c3aed',
    badgeColor: 'rgba(124, 58, 237, 0.14)',
    position: [0, 0, -15],
    cameraPosition: [5, 7, -6.5],
    cameraTarget: [0, 1.4, -16],
    tejaSpot: [0, 0, -11.5],
    tejaIntro:
      'Hey, welcome to the Website Studio! This wing is all about fast developer utilities, clear technical explainers, and AI-assisted web products.',
    mapCoords: { x: 50, y: 22 },
  },
  {
    id: 'saas-campus',
    name: 'SaaS Campus',
    shortName: 'SaaS Campus',
    subtitle: 'Cloud Infrastructure, Research & Digital Twins',
    description:
      'An architectural SaaS engineering room featuring miniature cloud campus models, server installations, and industrial digital-twin workstations.',
    accentColor: '#059669',
    badgeColor: 'rgba(5, 150, 105, 0.14)',
    position: [18, 0, -14.5],
    cameraPosition: [12, 7.5, -5],
    cameraTarget: [18, 1.4, -15.5],
    tejaSpot: [16, 0, -11],
    tejaIntro:
      'We’re in the SaaS Campus wing! Here we build scalable cloud control planes, scientific research workspaces, and 3D factory digital twins.',
    mapCoords: { x: 80, y: 24 },
  },
  {
    id: 'cyber-defense',
    name: 'Cyber Defense Center',
    shortName: 'Cyber Defense',
    subtitle: 'Security Operations, Threat Intelligence & AI Guardrails',
    description:
      'A bright, high-contrast security operations room with monitoring walls, perimeter laser gates, network topology displays, and subtle crimson security accents.',
    accentColor: '#e11d48',
    badgeColor: 'rgba(225, 29, 72, 0.14)',
    position: [-18, 0, 14.5],
    cameraPosition: [-12, 7.5, 5],
    cameraTarget: [-18, 1.4, 15.5],
    tejaSpot: [-16, 0, 11],
    tejaIntro:
      'Welcome to the Cyber Defense Center! Everything in this room focuses on defensive security operations, threat intelligence, and AI safety guardrails.',
    mapCoords: { x: 20, y: 76 },
  },
  {
    id: 'applications-workshop',
    name: 'Applications Workshop',
    shortName: 'Apps Workshop',
    subtitle: 'AI Studio Environments, Spatial Audio & Flight Simulation',
    description:
      'An experimental software and simulation workshop combining AI mentoring apps, spatial audio engineering, and a virtual fighter cockpit.',
    accentColor: '#d97706',
    badgeColor: 'rgba(217, 119, 6, 0.14)',
    position: [0, 0, 15],
    cameraPosition: [5, 7, 6.5],
    cameraTarget: [0, 1.4, 16],
    tejaSpot: [0, 0, 11.5],
    tejaIntro:
      'This is the Applications Workshop! Step inside to explore interactive AI mentoring, spatial soundscapes, and the 3D Virtual Fighter Cockpit.',
    mapCoords: { x: 50, y: 78 },
  },
  {
    id: 'games-studio',
    name: 'Games Studio',
    shortName: 'Games Studio',
    subtitle: 'Playable Worlds, Logistics Planets & Arcade Experiences',
    description:
      'A creative game development room featuring arcade cabinets, a rotating miniature Parcel Planet display, and a tropical Jungle Runner showcase.',
    accentColor: '#db2777',
    badgeColor: 'rgba(219, 39, 119, 0.14)',
    position: [18, 0, 14.5],
    cameraPosition: [12, 7.5, 5],
    cameraTarget: [18, 1.4, 15.5],
    tejaSpot: [16, 0, 11],
    tejaIntro:
      'Welcome to the Games Studio! Take a look around — we’ve got the rotating Parcel Planet globe, Jungle Runner scenery, and classic arcade stations.',
    mapCoords: { x: 80, y: 76 },
  },
];

export const DEPARTMENT_MAP: Record<DepartmentId, DepartmentConfig> =
  DEPARTMENTS.reduce(
    (acc, dept) => {
      acc[dept.id] = dept;
      return acc;
    },
    {} as Record<DepartmentId, DepartmentConfig>
  );
