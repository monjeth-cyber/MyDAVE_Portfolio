# MyDAVE_Portfolio

Interactive Mobile App Developer portfolio for **Bondave Monton**, built with Next.js (App Router), strict TypeScript, Tailwind CSS, Motion, React Three Fiber, and `@react-three/rapier` WebAssembly physics.

## Architecture Highlights

- **Single Source of Truth (`src/data/portfolio.ts`)**: All personal identity copy, badge credentials, metrics, shipped case studies, capabilities, experience entries, and social links live in one typed data file.
- **Physics-Driven 3D Hanging ID (`src/components/canvas/`)**:
  - Fixed Rapier ceiling anchor -> 3 damped `useRopeJoint` segments -> `useSphericalJoint` brushed metal clip -> procedural extruded beveled ID badge.
  - Allocation-free `useFrame` loop and `CatmullRomCurve3` woven ribbon strap with studio `<Lightformer>` reflections.
  - Progressive degradation across **Tier 1 (WebGL + Rapier)**, **Tier 2 (CSS 3D Tilt Fallback)**, and **Tier 3 (`prefers-reduced-motion: reduce`)**.
  - Mobile scroll safety (`touch-action: pan-y` by default, locking to `none` only during direct badge drag) and `IntersectionObserver` offscreen render/physics pause.
- **Zero-CLS Scroll Choreography (`src/components/motion/`)**: `ScrollProgress` 2px reading indicator and GPU-composited `RevealBlock` entrances.

## Local Development

**Prerequisites:** Node.js 20 LTS or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio locally with Hot Module Replacement.

## Pre-Push Quality Gate

Run strict type checking, ESLint, and production Next.js build before pushing:

```bash
npx tsc --noEmit && npm run lint && npm run build
```

## Swapping the Badge Portrait

1. Prepare a square `600x600px` to `800x800px` WebP portrait image.
2. Save it as `public/images/id-portrait.webp`.
3. Rebuild or refresh — the 3D badge and CSS fallback automatically render your portrait. When `id-portrait.webp` is absent, the badge cleanly renders the procedural `BM` monogram with zero broken-image network errors.

## Git & Vercel Deployment Runbook

Connect and push to GitHub:

```bash
git init
git branch -M main
git remote add origin https://github.com/monjeth-cyber/MyDAVE_Portfolio.git
git add .
git commit -m "feat: implement MyDAVE_Portfolio v2.0"
git push -u origin main
```

Deploy to **Vercel (Hobby Tier)**:

1. Sign in to Vercel with your GitHub account (`monjeth-cyber`).
2. Click **Add New → Project** and import `monjeth-cyber/MyDAVE_Portfolio`.
3. Keep the auto-detected **Next.js** build preset (`npm run build`, `.next` output) and click **Deploy**.
4. Subsequent pushes to `main` auto-deploy to production; `feat/*` or `fix/*` branches provision isolated Preview URLs.

