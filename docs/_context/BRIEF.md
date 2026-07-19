# BRIEF — isl-website

> Stub generated from existing CLAUDE.md / README.md / NEXT.md content only. No invented facts.

## What this is

React 19 + Vite 7 + React Router 7 site, vanilla CSS (no Tailwind/SCSS/CSS modules). Deployed on Plesk (isl.kz).

**Multi-design showcase**: renders 5 independent design variants of the same ISL corporate website, routed by path:

| Route | Component | Folder                 | Aesthetic                      |
| ----- | --------- | ---------------------- | ------------------------------ |
| `/1`  | Design2   | `src/designs/Design2/` | NTechLab dark/cyan tech        |
| `/2`  | Design3   | `src/designs/Design3/` | McKinsey editorial (light)     |
| `/3`  | Design4   | `src/designs/Design4/` | Sitronics premium dark         |
| `/4`  | Design5   | `src/designs/Design5/` | Verkada AI-forward + dashboard |
| `/5`  | Design6   | `src/designs/Design6/` | Data Terminal monospace        |

`/` redirects to `/1`. Each design is a self-contained single-page app in its own folder (`index.jsx` + `style.css`), scoped under a root class (`.design2`, `.design3`, etc.) with a unique prefix (`d2-`…`d6-`).

## Shared infrastructure (`src/shared/`)

- `useLang.jsx` — RU/EN toggle (`LangProvider` + `useLang()`)
- `translations.js` — centralized bilingual content
- `useScrollReveal.js` — IntersectionObserver fade-in/translateY reveal
- `useCounter.js` — animated number counter
- `useContactForm.js` — form state, client-side only, no backend
- `Logo.jsx`, `HeroMedia.jsx` — image components with fallbacks

## Current state (from NEXT.md, updated 2026-03-11)

**Continue:**
- Finalize remaining design variants (if any incomplete)
- Add contact form backend or mailto fallback
- Deploy and test production build

**Decide:**
- Which design variant to present as primary to client

**Blocked:** Nothing blocked.

## SEO work

See `docs/specs/SEO.md` for the intent-driven scenario pages + Yandex/KZ SEO layer spec.
