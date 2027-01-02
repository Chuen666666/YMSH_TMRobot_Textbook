# Dependency security

Last reviewed: 2027-01-02

## Current build

The textbook is public. Only the static output in `docs/.vitepress/dist`
is deployed to GitHub Pages. PRs validate the site without deployment
permissions. The deployment job on protected `main` uses Pages and OIDC
permissions, not repository write access. Keep development and preview
servers on loopback; do not expose them to untrusted networks.

## Resolved development-server advisories

The previous lockfile selected VitePress 1.6.4, Vite 5.4.21, and esbuild
0.21.5. VitePress 1.x requires Vite 5, so an ordinary patch update could
not resolve all ten Dependabot findings. The current lockfile uses
VitePress 2.0.0-alpha.21 with Vite 8.4.6 shared by the PWA tooling.
The old esbuild dependency and its install-script permission are gone.

- [Vite development server remote code execution](https://github.com/advisories/GHSA-p4f5-76q4-ffq7)
  affected network-exposed development servers, not the static site.
- [esbuild cross-site reads](https://github.com/advisories/GHSA-67mh-4wv8-2f99)
  affected the esbuild development server.
- Other Vite advisories covered [source maps](https://github.com/advisories/GHSA-4w7w-66w2-5vf9),
  [Windows paths](https://github.com/advisories/GHSA-fx2h-pf6j-xcff),
  [file access](https://github.com/advisories/GHSA-rq7h-c2jc-7f22),
  [middleware](https://github.com/advisories/GHSA-9jrq-w75r-8gcw), and
  editor handling ([UNC paths](https://github.com/advisories/GHSA-v6wh-96g9-6wx3),
  [escaping](https://github.com/advisories/GHSA-698v-4r3x-3vcv),
  [path checks](https://github.com/advisories/GHSA-587h-7wmj-h5pm),
  [arguments](https://github.com/advisories/GHSA-r825-w8mm-5pxw)).

## Maintenance

VitePress 2 is a prerelease. Pin it exactly and re-evaluate when a stable
version supports patched Vite. Keep weekly Dependabot checks for npm and
GitHub Actions. Review new alerts, network exposure, and build changes
rather than dismissing advisories based on development scope alone.

Use `npm ci`, `npm audit`, and `npm run check` to verify proposed fixes.
Check generated pages in both languages and the PWA after toolchain changes.
Record changes here. Do not use forced audit fixes or unsupported overrides.
