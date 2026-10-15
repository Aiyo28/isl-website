# Per-route SEO tags are patched client-side, not prerendered

The site is a client-only SPA: `index.html` ships one static `<title>`, description, canonical and OG block (the homepage's). `src/shared/useDocumentSeo.js` patches those tags once React mounts a route and restores the originals on unmount. We accepted this over SSR or build-time prerendering to keep the Vite SPA and its manual Plesk upload simple.

Consequences: crawlers that execute JavaScript (Googlebot, increasingly Yandex) see per-route tags; a crawler that fetches raw HTML sees the homepage's tags on every route. If `/resheniya/*` pages index under the homepage's title, the next step is prerendering those routes in the Vite build.
