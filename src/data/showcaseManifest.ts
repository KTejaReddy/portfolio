import { PROJECT_DETAILS } from './projectDetails';

export interface ShowcaseVisual {
  slug: string;
  path: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export const SHOWCASE_MANIFEST: Record<string, ShowcaseVisual> = Object.fromEntries(
  PROJECT_DETAILS.map((p) => [
    p.slug,
    {
      slug: p.slug,
      path: `/projects/showcase/${p.slug}.webp`,
      width: 1600,
      height: 1000,
      alt: `${p.name} — ${p.domain} interface showcase`,
      caption: `${p.name} · ${p.domain} (${p.status})`,
    },
  ])
);

export function getProjectShowcase(slug: string): ShowcaseVisual | undefined {
  return SHOWCASE_MANIFEST[slug];
}
