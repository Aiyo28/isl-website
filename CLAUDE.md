# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Always Do First

- Use the `/ui-design` skill before writing frontend code.

## Commands

- `npm run dev` — Start Vite dev server (port 4000, auto-increments if busy)
- `npm run build` — Production build to `dist/`
- `npm run lint` — ESLint (flat config, React hooks + refresh plugins)
- No test framework is configured

## Architecture

**Stack**: React 19 + Vite 7 + React Router 7, vanilla CSS (no Tailwind/SCSS/CSS modules). Deployed on Plesk (isl.kz).

**One design** (the 5-variant showcase was removed 2026-10-13). Lead product: structural monitoring (AMS HT, ISL = official dealer of High tech XXI). Security / video analytics is the second line, on its own page.

| Route | Component | Content |
| ----- | --------- | ------- |
| `/` | `src/site/Home.jsx` | Landing: monitoring, Atyrau incidents, regulation, projects, licences, about |
| `/bezopasnost` | `src/site/SecurityPage.jsx` | Security & video analytics line |
| `/resheniya/:slug` | `src/site/ScenarioPage.jsx` | Intent SEO pages, copy in `src/seo/scenarios.js` |
| `*` (incl. old `/1`–`/5`) | redirect to `/` | |

- `src/site/Layout.jsx` — `SitePage` wrapper: `LangProvider`, header, contact section, footer. Every route renders inside it.
- `src/site/site.css` — all styles, scoped under `.isl`, classes prefixed `isl-`. Colour tokens are the ISL presentation's (`--isl-cyan #00abe3`, `--isl-navy #0e2a47`, …); `--isl-cyan-ink` is the text-safe cyan. Motion constants (easing, 3 durations, `[data-reveal]` entrance) are documented at the top of the file — reuse them.
- `src/site/HeroDiagram.jsx` — hero "sensors + loggers + server + control room = site under control" row with a sample signal under thresholds. Its loops (signal scroll, rising readings, ring) are paused while the hero is off screen (`is-live`) and off under reduced motion. Icons: Lucide only (`lucide-react`), mapped by role in `src/site/Icon.jsx` — don't hand-draw icons.
- `src/site/CertGallery.jsx` — documents carousel + `<dialog>` lightbox; scans in `public/assets/docs/` (`<name>.jpg` 1240px + `-thumb.jpg` 480px, isl.kz watermark), attached to licences via `scans` in `src/content/monitoring.js`.
- `src/content/monitoring.js` — licences (`LICENSES`) and AMS HT objects (`CASES`), with sourcing notes. Facts here are checked against the High tech XXI documents; don't add numbers the comments say were left out.

## Shared Infrastructure (`src/shared/`)

- **`useLang.jsx`** — `LangProvider` + `useLang()` (RU default, EN toggle). Returns `{ lang, toggle, t }`.
- **`useDocumentSeo.js`** — per-route title/description/canonical (client-side only, see `~/Documents/Developer/knowledge-os/Specs/isl-website/SEO.md`).
- **`useContactForm.js`** — contact form state, sends via EmailJS.

`src/translations.js` holds all display copy (RU + EN, same shape): `nav`, `home` (landing sections), `security`, `services`/`industries`/`caseStudies` (security line, also used by scenario pages), `contact`, `footer`.

## Screenshots

Save all Playwright/browser screenshots to `screenshots/` in the project root. Name by page and section, e.g. `screenshots/site-home-hero.jpeg`, `screenshots/site-security.jpeg`.

Keep screenshots for reference across sessions. Overwrite outdated ones when re-capturing the same view.

## Key Conventions

- All text content comes from `translations.js` — never hardcode display text in components
- Google Fonts via CDN in `index.html`: Onest (all text) + JetBrains Mono (kickers, document numbers)
- Static assets in `public/assets/` (`logo-mark.png` — the clean ISL mark; the old `logo.png` carried the twin company's name «Intelligent Solutions Laboratory» and was removed)
- ESLint ignores unused vars starting with uppercase or underscore (`varsIgnorePattern: '^[A-Z_]'`)
