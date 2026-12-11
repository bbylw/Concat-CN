# Fumadocs

This site is built with [Fumadocs](https://fumadocs.dev) on Astro. The APIs and conventions of Fumadocs may differ from your training data, so check its docs for the task at hand:

- Writing pages: https://fumadocs.dev/docs/astro/markdown.md
- Organizing pages and folders: https://fumadocs.dev/docs/astro/page-conventions.md
- Customizing the UI: https://fumadocs.dev/docs/astro/guides/customize-ui.md
- Changing the theme and colors: https://fumadocs.dev/docs/ui/theme.md
- Upgrading Fumadocs: https://fumadocs.dev/docs/astro/upgrade.md
- Other tasks: https://fumadocs.dev/llms.txt lists every docs page.

## Development

When starting the dev server, use background mode:

```
pnpm dev
```

The Chinese landing page and the fixes below are project-specific; preserve them when aligning with upstream templates:

- `src/lib/i18n.ts`: registers simplified-Chinese UI strings (68 keys) via `uiTranslations()`.
- `src/components/provider.tsx`: forces dark theme and passes `i18nProvider(zhTranslations)`.
- `src/components/search.tsx`: keeps the `page.url.includes('#')` filter and the Chinese placeholder; the search index uses `language: 'multilingual'`.
- `src/lib/shared.ts`: `appName` / `gitConfig` point at Concat (`jub0t/Concat`).
- `src/layouts/Layout.astro`: `lang="zh-CN"`, forced `dark` class, dark body.
- `astro.config.mjs`: `@` Vite alias and `devToolbar: { enabled: false }`.
