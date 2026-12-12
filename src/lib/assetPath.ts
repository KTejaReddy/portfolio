/**
 * Prefix public asset paths with NEXT_PUBLIC_BASE_PATH when deployed under a
 * GitHub Pages repository subpath (e.g. `/portfolio`).
 */
export function assetPath(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  if (!path.startsWith('/')) {
    return `${base}/${path}`;
  }
  return `${base}${path}`;
}
