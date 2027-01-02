# TM Robot Textbook

## Write and review lessons

- Use Traditional Chinese for collaboration and primary drafts. Write naturally
  for first-time operators, using 我們 or 你. Explain the purpose before the
  procedure, introduce prerequisites first, and link to earlier lessons.
- Pair every lesson and supporting page in `docs/` with its counterpart under
  `docs/en/`. Translate missing content yourself from whichever version exists.
  Use natural English, not a literal translation. Check both versions together
  for section order, technical meaning, prerequisites, actions, warnings, task
  requirements, and links. Keep both sidebars and navigation in
  `docs/.vitepress/config.mts` in sync.
- Match the lesson's single numbered H1 to its sidebar entry. Use H2 for
  concepts and H3/H4 for variants or setup. Number sequential steps; list
  options separately. Quote exact TMflow controls, nodes, keys, values, and
  variables in inline code. State the expected result and any skip conditions.
- Use VitePress warning or danger blocks for safety, collisions, and recovery
  constraints. Reserve tips for optional shortcuts. Organize practice as
  題目／驗證／答案 (Task / Verification / Answer). Explain each node's purpose
  in execution order.
- Contributors choose whether, where, and which images to use. Do not suggest
  placements. Use descriptive alt text and root-relative URLs for files in
  `docs/public/`. Both languages can use the same image.

## Personal names

- Look up the exact Chinese spelling in `name-translations.json` first.
  Reuse accepted English values exactly: `english.default` normally and
  `english.award` for awards. Do not reconfirm accepted names.
- Add new names or requested corrections to the registry first, recording
  source and status. Update every reference in both languages and run
  `npm run validate:names` when the registry, schema, or referenced pages change.
- For awards, preserve a supplied alias verbatim. Otherwise preserve supplied
  romanization in ROC passport format (`SURNAME, GIVEN-NAME`). If none is
  provided, draft a Bureau of Consular Affairs transliteration in that format,
  mark it `needs-confirmation`, and ask the contributor to verify it. Mark
  approved spellings `accepted`.

## Build and validate

- Use Node.js 22.14+ and `npm ci`. Preview locally with `npm run docs:dev`.
  Keep the public build independent of secrets. Edit sources, not generated
  output. Keep Node requirements aligned in CI, package.json, and README.
- Read `SECURITY.md` before changing build dependencies. Update the lockfile
  and risk register together; verify with `npm ci`, `npm audit`, and
  `npm run check`. Avoid forced audit fixes or incompatible overrides.
- Use `npm run lint:md` and `npm run format:md:check` for root Markdown and
  `docs/**/*.md` only. Use `npm run format:md` for intentional Markdown
  formatting. Follow repository Prettier settings for other supported formats
  and VS Code's built-in formatter for standalone CSS. Run `npm run check`
  for site or configuration changes.
- Keep the canonical URL `https://tm.chuen666666.com/`, base and PWA
  id/start_url/scope at `/`, and automatic service worker updates. Regenerate
  and commit icons with `npm run pwa:assets` after changing the source logo.
  Cloudflare redirects the legacy main-domain path.

## Publish and monitor

- Handle Git for contributors. At the end of each batch, proactively confirm
  the edits are complete unless the user already authorized publishing that
  batch. Run the relevant checks, commit only intended files, push a short-lived
  branch, and open a PR to protected `main`. Clean up merged branches.
- Monitor all triggered GitHub Actions runs for every push, PR, and merge.
  Root Markdown-only changes use lightweight checks. Site changes build in
  `deploy.yml`; only `main` publishes the verified artifact directly to Pages.
  Keep `main` as the only permanent branch.
- Report failures with workflow, job, step, affected file, and diagnosis.
  Specifically for Markdown lint or formatting failures after a push,
  explain the issue and ask whether to fix it before rewriting and repushing.
  This question does not apply to other file types.
