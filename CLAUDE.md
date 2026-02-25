# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Always Do First

- **Invoke the 'frontend-design' • skill** code, every session, no exceptions.
  before writing any frontend

## Commands

- `npm run dev` — Start Vite dev server (port 4000, auto-increments if busy)
- `npm run build` — Production build to `dist/`
- `npm run lint` — ESLint (flat config, React hooks + refresh plugins)
- No test framework is configured

## Architecture

**Stack**: React 19 + Vite 7 + React Router 7, vanilla CSS (no Tailwind/SCSS/CSS modules).

**Multi-design showcase**: The site renders 5 independent design variants of the same ISL corporate website, routed by path:

| Route | Component | Folder                 | Aesthetic                      |
| ----- | --------- | ---------------------- | ------------------------------ |
| `/1`  | Design2   | `src/designs/Design2/` | NTechLab dark/cyan tech        |
| `/2`  | Design3   | `src/designs/Design3/` | McKinsey editorial (light)     |
| `/3`  | Design4   | `src/designs/Design4/` | Sitronics premium dark         |
| `/4`  | Design5   | `src/designs/Design5/` | Verkada AI-forward + dashboard |
| `/5`  | Design6   | `src/designs/Design6/` | Data Terminal monospace        |

Each design is a self-contained single-page app in its own folder with `index.jsx` + `style.css`. The root `App.jsx` maps routes to designs. `/` redirects to `/1`.

**CSS scoping convention**: Each design scopes all styles under a root class (`.design2`, `.design3`, etc.) with a unique prefix (`d2-`, `d3-`, `d4-`, `d5-`, `d6-`). This prevents cross-design CSS collisions. When creating a new design, always follow this pattern.

## Shared Infrastructure (`src/shared/`)

All designs import from the same shared modules:

- **`useLang.jsx`** — `LangProvider` + `useLang()` hook for RU/EN toggle. Every design wraps its root in `<LangProvider>`. The hook returns `{ lang, toggle, t }` where `t` is the active translation object.
- **`translations.js`** — Centralized bilingual content. Keys: `nav`, `hero`, `services` (6), `industries` (4), `caseStudies` (3), `partners`, `metrics`, `about` (with `stats` and `compliance`), `clients` (projects), `contact`, `footer`.
- **`useScrollReveal.js`** — IntersectionObserver-based fade-in + translateY reveal animation.
- **`useCounter.js`** — Animated number counter triggered by IntersectionObserver.
- **`useContactForm.js`** — Form state management (client-side only, no backend).
- **`Logo.jsx`** — Logo image with text fallback on error.
- **`HeroMedia.jsx`** — Hero image with gradient fallback.

## Adding a New Design

1. Create `src/designs/DesignN/index.jsx` + `style.css`
2. Scope all CSS under `.designN` with prefix `dN-`
3. Export default component wrapping content in `<LangProvider>`
4. Import shared hooks and use `t` object for all text content
5. Add route in `App.jsx`

## Screenshots

Save all Playwright/browser screenshots to `screenshots/` in the project root. Organize by design and section, e.g.:
- `screenshots/design4-hero-dark.png`
- `screenshots/design4-about-light.png`
- `screenshots/design2-full-page.png`

Keep screenshots for reference across sessions. Overwrite outdated ones when re-capturing the same view.

## Key Conventions

- All text content comes from `translations.js` — never hardcode display text in components
- Google Fonts loaded via CDN in `index.html` (Inter, Manrope, Space Grotesk, Plus Jakarta Sans, IBM Plex Mono/Sans, JetBrains Mono)
- Static assets in `public/assets/` (logo.png, data-center.jpg)
- ESLint ignores unused vars starting with uppercase or underscore (`varsIgnorePattern: '^[A-Z_]'`)
