# Anshu Yadav — Portfolio 2026

React + Vite portfolio recreating the dark burgundy velvet damask aesthetic of Anshu Yadav's **Portfolio 2026 — Graphic Designer & Branding**, enhanced with:

- **0.7s animated velvet curtain loader** (`src/components/Loader.jsx`)
- **Theme-matched floating glass navbar** with live scroll progress hairline, active section tracking, and responsive mobile drawer (`src/components/Navbar.jsx`)
- **GSAP + ScrollTrigger** entrance, stagger, filter, and parallax animations
- **Lenis** smooth scrolling synced with GSAP
- **Interactive poster category filter** (`All`, `Automotive`, `Y2K Editorial`, `Cultural`, `Metaphoric`) + keyboard-accessible **Lightbox modal**
- **Interactive social media carousels** (`Aurify Marketing` & `Career Thirst`) with `Grid` and `Swipe Deck` modes
- **One-click email copy**, WhatsApp, and Behance links
- **70 optimized local WebP assets** (3.82 MB total) ready for instant CDN caching on Vercel

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the repository on [Vercel](https://vercel.com/new).
3. Vercel auto-detects **Vite** using the included `vercel.json` (`buildCommand: npm run build`, `outputDirectory: dist`).
4. Click **Deploy**.
