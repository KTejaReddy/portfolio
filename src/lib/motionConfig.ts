export const MOTION_TIMING = {
  micro: 0.35,
  hover: 0.42,
  small: 1.05,      // 900–1200 ms (small metadata)
  nav: 0.95,        // 850–1100 ms (navigation text)
  heading: 1.50,    // 1300–1700 ms (section headings)
  hero: 1.85,       // 1600–2200 ms (main headlines)
  paragraph: 1.35,  // 1100–1600 ms (paragraphs)
  card: 1.40,       // 1200–1700 ms (project names)
  description: 1.25,// 1000–1500 ms (project descriptions)
  contact: 1.60,    // 1400–1900 ms (contact headings)
  image: 1.25,      // 1000–1400 ms (project images)
  section: 1.35,    // 1100–1500 ms (section transitions)
  pose: 0.95,       // 850–1200 ms (shadow-spirit pose transitions)
  particle: 1.45,   // 1200–1800 ms (particle disturbances)
  graphic: 1.25,
} as const;

export type MasterTextVariant =
  | 'hero'
  | 'heading'
  | 'contact'
  | 'project'
  | 'paragraph'
  | 'description'
  | 'metadata'
  | 'nav';

export const MASTER_TEXT_CONFIG: Record<
  MasterTextVariant,
  { durationMs: number; scrambleWindow: number; intensity: number; interactive: boolean }
> = {
  hero: { durationMs: 1850, scrambleWindow: 0.42, intensity: 1.0, interactive: true },
  heading: { durationMs: 1500, scrambleWindow: 0.38, intensity: 0.85, interactive: true },
  contact: { durationMs: 1600, scrambleWindow: 0.38, intensity: 0.85, interactive: true },
  project: { durationMs: 1400, scrambleWindow: 0.36, intensity: 0.8, interactive: true },
  paragraph: { durationMs: 1350, scrambleWindow: 0.28, intensity: 0.45, interactive: false },
  description: { durationMs: 1250, scrambleWindow: 0.28, intensity: 0.45, interactive: false },
  metadata: { durationMs: 1050, scrambleWindow: 0.32, intensity: 0.35, interactive: false },
  nav: { durationMs: 950, scrambleWindow: 0.30, intensity: 0.35, interactive: false },
};

export const MOTION_STAGGER = {
  fast: 0.09,
  medium: 0.11,
  section: 0.14,
} as const;

export const EASE_SNAPPY: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_KINETIC: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 220,
  damping: 30,
};

export const SPRING_NAV = {
  type: 'spring' as const,
  stiffness: 200,
  damping: 32,
};

export const VIEWPORT_ONCE = {
  once: false,
  amount: 0.08,
} as const;

export const SHADOW_TIMING = {
  poseDamp: 3.4,
  positionDamp: 3.2,
  rotationDamp: 3.6,
  eyePulseSpeed: 1.7,
  smokeSpeed: 0.9,
} as const;
