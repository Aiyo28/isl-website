# SEO — Intent-Driven Scenario Pages + Yandex/KZ Layer

## Scope note (read this first)

This repo is a **multi-design showcase**: 5 independent design variants
(`/1`–`/5`, plus `Design4` as the current default at `/`) built to let the
client pick a final look. No variant has been chosen yet (see `NEXT.md`).
Per the person who assigned this work, the scenario pages below were built
**once, against the current default (`Design4`)** — not duplicated across
all 5 variants, since that would mean polishing pages for designs that may
be discarded.

To make re-skinning cheap once a variant is chosen: all scenario copy
(titles, H1s, intro paragraphs, FAQ, Kazakh micro-blocks) lives in
`src/seo/scenarios.js`, a design-agnostic data module. It resolves real
services/industries/case studies by key against `src/translations.js` —
it never duplicates or invents facts. The only design-bound file is
`src/designs/Design4/ScenarioPage.jsx` (+ `scenario.css`), which is a thin
layout wrapper. **Re-skinning after the client picks a variant means
rewriting that one component against the new design's markup/CSS — the
content layer carries over unchanged.**

## Domain

Production domain is **`https://isl.kz`** (apex, non-www). This was
verified live before writing anything below — an earlier brief for this
task named `www.isl.group`, which does not resolve at all. `isl.kz` is
also what's already baked into `index.html` (canonical/OG), `robots.txt`,
`sitemap.xml`, and the working-tree `.htaccess` edit (unrelated to this
task) that 301s `www.isl.kz` → `isl.kz`.

## What was built

### 1. Five intent-driven scenario pages

Route: `/resheniya/<slug>` (single URL per scenario; language is the
existing RU/EN toggle, not a URL fork — matches the rest of the site's
i18n approach). All content is grounded in `src/translations.js` — no
invented certifications, clients, or claims.

| Slug | Targets | Grounded in |
|---|---|---|
| `videonablyudenie-promyshlennyh-obektov` | видеонаблюдение для промышленных объектов | `services.vision`, `services.faceRecognition` |
| `videoanalitika-neftegazovyh-obektov` | видеоаналитика для нефтегазовых объектов | `services.vision`, `services.monitoring`, KarazhanbasMunai case study |
| `skud-dlya-predpriyatiya` | СКУД для предприятия | `services.faceRecognition` |
| `zashita-ot-bpla-promyshlennyh-obektov` | защита от БПЛА для промышленных объектов | `services.defense` ("Рейдана") |
| `bezopasnost-atyrau` | системы безопасности + local intent (Atyrau, real HQ city) | company `about`/`contact` |

Each page: keyword in `<title>` → slug → `<h1>` → first sentence of the
intro paragraph (the requested title→slug→H1→first-sentence mechanic),
plus relevant service/industry blocks, an optional real case-study
callout, an FAQ (`<dl>`, no JS accordion needed), a small Kazakh-language
block (`lang="kk"`, heading + 2-3 terms — RU/EN stay primary since B2B
oil-gas procurement in KZ is RU-dominant), and the **real, working**
contact form (reused `Contact` component — same EmailJS wiring as the
homepage, nothing stubbed).

Files:
- `src/seo/scenarios.js` — content data (design-agnostic)
- `src/designs/Design4/ScenarioPage.jsx` — page component
- `src/designs/Design4/scenario.css` — styles, scoped `.design4`, reusing existing design tokens/classes (`d4-btn`, `d4-section-label`, `d4-industries__tag`, etc.) rather than inventing new visual language
- `src/App.jsx` — added the `/resheniya/:slug` route
- `src/shared/useDocumentSeo.js` — new shared hook (see caveat below)

Small additive fix in `src/designs/Design4/index.jsx`: the nav/footer
"scroll to section" links previously did nothing if the target `id`
wasn't on the current page (true for scenario pages, since they don't
render every home-page section). They now fall back to navigating to
`/#<id>` instead of silently no-op'ing. The logo click does the same
(scrolls to top on `/`, navigates home from anywhere else). Zero change
in behavior on the homepage itself.

### 2. Yandex + KZ layer

- `public/robots.txt` already had a correct `Sitemap: https://isl.kz/sitemap.xml` directive from the Feb SEO commit — no change needed there.
- `public/sitemap.xml` — added the 5 new scenario URLs (priority 0.7, monthly).
- `index.html` — added a **placeholder** `<meta name="yandex-verification">` tag, clearly marked. Real token comes from Yandex.Webmaster (see runbook below).

**Honest limitation:** this is a client-only SPA with no SSR/prerendering.
`index.html` ships one static `<title>`/meta/canonical/OG block (the
homepage's). `useDocumentSeo.js` patches `<title>`, meta description,
canonical, OG, and Twitter tags client-side once React mounts a scenario
page, and restores the originals on unmount. This is correct for any
crawler that executes JavaScript (Googlebot does; Yandex increasingly
does for known/important domains, but not guaranteed, and definitely not
guaranteed for less crawl-budget-favored sites). A crawler that fetches
raw HTML only will see the **homepage's** static tags on every route,
not the scenario-specific ones. Fixing this for real needs SSR or
prerendering (e.g. `vite-plugin-ssr`, prerendering the 5 scenario routes
at build time to static HTML) — out of scope here; flagging it as the
main next lever if scenario pages don't get indexed with their own
titles/descriptions in Search Console.

## Yandex.Webmaster runbook

1. **Verify** — Yandex.Webmaster → Add site → `isl.kz`. Use the "meta tag" verification method; copy the token into `index.html`'s `yandex-verification` placeholder, replacing `PLACEHOLDER-REPLACE-WITH-REAL-TOKEN`, deploy, then confirm in Webmaster.
2. **Region** — Site settings → Регион — set to Kazakhstan (Атырауская область if a region-specific option exists) so results surface correctly on yandex.kz.
3. **Submit sitemap** — Индексирование → Файлы Sitemap → add `https://isl.kz/sitemap.xml`.
4. Re-check indexing status after ~1-2 weeks; if scenario pages show the homepage's title/description in search results (not their own), that's the SSR limitation above, not a bug in this implementation.

## GSC AI-mining prompts (RU)

For pulling query/impression data out of Google Search Console once
enough data has accumulated on the new pages:

1. «Покажи запросы со страницы `/resheniya/*` за последние 28 дней, отсортированные по показам, но с CTR ниже среднего по сайту — это точки роста метатайтлов и сниппетов.»
2. «Сравни позиции по ключевым словам "видеонаблюдение для промышленных объектов", "видеоаналитика для нефтегазовых объектов", "СКУД для предприятия", "защита от БПЛА", "безопасность Атырау" до и после публикации новых страниц-сценариев — есть ли рост позиций или показов за последние 4 недели?»
3. «Найди запросы, по которым сайт получает показы, но не входит в топ-10, и которые тематически близки к существующим `/resheniya/*` страницам — предложи, какие новые страницы-сценарии стоит добавить дальше.»

## What's placeholder / not yet real

- `yandex-verification` meta tag — placeholder token, needs real value from Yandex.Webmaster (step 1 above).
- No SSR/prerendering — per-route `<title>`/meta only applies client-side (see limitation above).

## Next actions

1. Run the Yandex.Webmaster runbook above once this branch is deployed.
2. Watch GSC/Yandex.Webmaster impressions on `/resheniya/*` for 2-4 weeks; use the mining prompts above to find the next scenario pages worth adding.
3. When the client picks a final design variant, port `ScenarioPage.jsx` + `scenario.css` to that design's markup — `src/seo/scenarios.js` needs no changes.
4. If indexing shows the SSR/prerendering limitation biting (scenario pages ranking under the homepage's title), evaluate a prerendering step in the Vite build for the 5 `/resheniya/*` routes.
