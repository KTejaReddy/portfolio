export interface ProjectScreenshot {
  title: string;
  caption: string;
  path: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProjectScreenshotEntry {
  slug: string;
  status: 'captured' | 'partial-auth-gate' | 'blocked';
  captureNote?: string;
  screenshots: ProjectScreenshot[];
}

export const SCREENSHOT_MANIFEST: Record<string, ProjectScreenshotEntry> = {};

export function getProjectScreenshots(slug: string): ProjectScreenshotEntry | undefined {
  return SCREENSHOT_MANIFEST[slug];
}
