# Ali Javani — Personal Site

Minimal, static-first researcher & engineer portfolio built with **Astro 7**, **React 19** islands, **Tailwind CSS v4**, and **TypeScript**.

## Stack

- **Framework:** Astro 7 (`@astrojs/sitemap`, `@astrojs/react`)
- **Styling & Typography:** Tailwind CSS v4 (`@tailwindcss/vite`), Geist Variable (sans body), JetBrains Mono Variable (kickers, badges, metrics)
- **Tooling & QA:** Bun, `@astrojs/check`, TypeScript strict mode, Biome, GitHub Actions CI
- **Hosting & Telemetry:** Vercel Edge, `@vercel/analytics`, `@vercel/speed-insights`

## Structure

```text
├── public/
│   ├── favicon.svg / favicon.ico
│   ├── og-image.png
│   ├── llms.txt
│   └── robots.txt
└── src/
    ├── components/     # Zero-JS .astro sections + interactive React Hero island
    ├── data/           # Typed portfolio & research entries
    ├── layouts/        # Base SEO, Open Graph & JSON-LD Person schema layout
    ├── pages/          # Entry route
    └── styles/         # Tailwind v4 @theme & oklch tokens
```

## Commands

```sh
bun install          # Install dependencies
bun run dev          # Start local dev server (localhost:4321)
bun run check        # Run Astro + TypeScript checks
bun run lint         # Run Biome lint & formatting checks
bun run build        # Build production site to ./dist/
bun run preview      # Preview built output locally
```
