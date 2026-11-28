# HyperonX — Website

The public HyperonX-Team site: a single-file React + Vite build deployed to GitHub Pages.

## Stack

- React 19 + TypeScript
- Vite 7 with `vite-plugin-singlefile` — the whole site is inlined into one `index.html`
- Tailwind CSS 4
- Self-hosted Archivo / Archivo Black / IBM Plex Mono (woff2 in `public/fonts`)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # emits dist/index.html (self-contained) + dist/{fonts,images,favicon.svg}
npm run preview    # serve the production build locally
```

The build uses `base: "./"` so it works from any subpath — including
`https://hyperonx-team.github.io/hyperonx-site/`.

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and publishes
`dist/` to GitHub Pages via Actions. No manual step required.

One-time setup (already required): in the repo's **Settings → Pages**, set
**Source** to **GitHub Actions**.

## Structure

```
src/App.tsx      all sections + project data + diagrams
src/index.css    design system, @font-face, layout
public/          fonts, images, favicon (copied verbatim into the build)
```
