# Imran Israr — Portfolio

Personal portfolio of Imran Israr, Senior Frontend Developer in Lahore. Dark, lime-green design with Hero, About, Experience & Skills, Services, Portfolio, and Contact sections.

**Stack:** Next.js 16.4.6 · React 19.3.1 · TypeScript (strict) · plain CSS (`src/app/globals.css`). Fonts (Oswald + Inter) load via `next/font/google`.

## Run it

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build (includes TypeScript checks)
npm run start     # serve production build
npm run typecheck # tsc --noEmit
```

## Architecture — feature-based, under `src/`

```
src/
├── app/                        # Routes, app shell only
│   ├── layout.tsx              # Fonts, metadata, <html>/<body>
│   ├── page.tsx                # Pure composition of feature sections
│   └── globals.css
├── features/                   # One folder per page section / domain
│   ├── site-layout/            # Header, footer, back-to-top, logo
│   ├── hero/                   # Hero slider (+ hooks/useHeroSlider)
│   ├── about/
│   ├── experience/             # Experience cards + skill gauges (+ hooks/useCountUp)
│   ├── services/
│   └── portfolio/
│       ├── components/         # Feature-only UI
│       ├── hooks/              # Feature-only hooks (only where genuinely needed)
│       ├── services/           # Async data providers simulating API calls
│       ├── types.ts            # Feature types
│       └── index.ts            # Public exports — import ONLY from here
└── shared/                     # Reusable across 2+ features
    ├── components/             # Container, Section, ArrowButton, ArrowControls, MintIcon
    ├── hooks/                  # useCarousel, useInView
    └── utils/                  # cx(), padIndex()
```