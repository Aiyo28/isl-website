# SEO ops: Yandex.Webmaster

1. Verify: Yandex.Webmaster, add site `isl.kz`, use the meta-tag method. Put the issued `<meta name="yandex-verification" content="…" />` where the comment in `index.html` marks it, deploy, then confirm in Webmaster.
2. Region: Site settings, Регион, set Kazakhstan (Атырауская область if a region-specific option exists).
3. Sitemap: Индексирование, Файлы Sitemap, add `https://isl.kz/sitemap.xml`.
4. Re-check indexing after 1-2 weeks. If `/resheniya/*` pages show the homepage's title or description in results, that is the client-side limitation in `docs/adr/0001-client-side-document-seo.md`, not a bug.
