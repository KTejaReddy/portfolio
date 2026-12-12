# Production Deployment Guide

This application is a Next.js 16 (App Router) + React Three Fiber 3D portfolio with all 3D models and textures stored locally under `public/models/`.

## Environment Variables

Set the public canonical URL in your hosting environment:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

This is used for `metadataBase`, Open Graph URLs, `sitemap.xml`, and `robots.txt`.

## Build & Run Locally

```bash
npm install
npm run lint
npm run build
npm run start
```

## Deploying to Vercel (Recommended)

1. Push this repository to GitHub (or connect via Vercel CLI: `npx vercel`).
2. Set `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings -> Environment Variables.
3. Build command: `npm run build` (default).
4. Ensure `public/models/` is committed so all local `.glb`, `.gltf`, `.bin`, and `.png` files are served statically with zero external runtime dependencies.

## Updating Portfolio Content

- **Personal Profile**: `src/data/profile.ts` (update email, GitHub/LinkedIn handles, bio)
- **Projects (18)**: `src/data/projects.ts` (add verified `githubUrl`, `demoUrl`, or `screenshots` paths under `public/screenshots/`)
- **Departments (6)**: `src/data/departments.ts`
- **3D Asset Manifest**: `src/data/assetManifest.ts`

## Post-Deploy Verification Checklist

- Confirm `/` returns HTTP 200 and renders the Welcome screen + WebGL canvas.
- Confirm `/sitemap.xml`, `/robots.txt`, and `/opengraph-image` return HTTP 200.
- Confirm zero 404s on `/models/...` in browser DevTools Network tab.
- Test desktop and physical mobile touch orbit/tap interactions on the live URL.
