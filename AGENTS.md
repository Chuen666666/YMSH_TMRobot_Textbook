# TM Robot Textbook

## Bilingual source

- Public VitePress textbook at `https://tm.chuen666666.com/` with base `/`. Traditional Chinese lives in `docs/` and English in `docs/en/`. Pair all lesson and supporting pages, keeping technical meaning, safety warnings, links, and tasks equivalent. Root Markdown is repository documentation; `docs/**/*.md` is published.
- Organize lessons under `basic/`, `intermediate/`, and `advanced/`. Keep nav and sidebars synchronized in `docs/.vitepress/config.mts`. Put static assets in `docs/public/` and reference them with root-relative paths.
- `name-translations.json` is authoritative. Look up names by exact Chinese spelling and use `english.default` or `english.award` as applicable. Record sources and use `accepted` for approved values or `needs-confirmation` for draft transliterations. Update the registry before revising existing names and propagate changes to both locales.
- For award names, reuse a supplied anonymous display name exactly. Use supplied romanized spelling in passport format `SURNAME, GIVEN-NAME` when available. Otherwise draft with the Bureau of Consular Affairs standard and flag it for confirmation.
- Keep lessons accessible to first-time operators. Match numbered lesson headings and exact TMflow control names. Use ordered procedures, warning/danger blocks for hazards, captioned screenshots near the relevant steps, and Task / Verification / Answer for practice.

## Build and release

- Use Node.js 22.14+ and `npm ci`. `npm run docs:dev` previews the site. Keep the public build independent of secrets. Review `SECURITY.md` before changing VitePress/Vite/esbuild/PWA dependencies and keep the lockfile and risk register current.
- Keep PWA manifest `id`, `start_url`, and `scope` aligned with deployment and preserve automatic updates. Regenerate icons with `npm run pwa:assets` when the source logo changes.
- Use the repository's Prettier settings, and VS Code's built-in CSS formatter for standalone CSS. Markdownlint applies to lessons and root Markdown. Prefer self-explanatory code. Add comments only to explain non-obvious constraints or decisions.
- Run `npm run check` for site or configuration changes. Check the bilingual pairs and run `npm run validate:names` for registry changes or affected name references. Use package scripts for validation.
- Confirm the batch with the owner before committing or pushing. Monitor CI after authorized pushes. Root Markdown-only changes use `repository-docs.yml`. Site changes use `deploy.yml` and deploy from protected `main`.
