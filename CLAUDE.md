# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Always Do First

- Use the `/ui-design` skill before writing frontend code.

## Commands

- `npm run dev` — Start Vite dev server (port 4000, auto-increments if busy)
- `npm run build` — Production build to `dist/`
- `npm run lint` — ESLint (flat config, React hooks + refresh plugins)
- No test framework is configured

## Map

React 19 + Vite 7 + React Router 7, vanilla CSS (no Tailwind/SCSS/CSS modules). Deployed on Plesk.

- Routes: `src/App.jsx`. Pages and layout: `src/site/`. Shared hooks: `src/shared/`.
- Styles: all in `src/site/site.css`, scoped under `.isl`, classes prefixed `isl-`. Colour tokens and motion constants live at the top of that file; reuse them.
- Icons: Lucide only (`lucide-react`), mapped by role in `src/site/Icon.jsx` — don't hand-draw icons.
- Copy: `src/translations.js` (RU + EN, same shape) for site copy; `src/seo/scenarios.js` for scenario pages; `src/content/monitoring.js` for licences and objects. Don't hardcode display text in components.
- `src/content/monitoring.js`: don't add numbers its comments say were left out.
- SEO ops: `docs/ops-seo.md`. Decisions: `docs/adr/`.

## Conventions

- Screenshots go in `screenshots/` (project root), named by page and section, e.g. `screenshots/site-home-hero.jpeg`. Overwrite outdated ones.
- Google Fonts via CDN in `index.html`: Onest (all text) + JetBrains Mono (kickers, document numbers)
- Static assets in `public/assets/`; use `logo-mark.png` for the logo
- ESLint ignores unused vars starting with uppercase or underscore (`varsIgnorePattern: '^[A-Z_]'`)
