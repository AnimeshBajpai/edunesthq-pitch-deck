# EduNestHQ Product Bible

Premium, MDX-driven product vision site for EduNestHQ's School Intelligence Layer.

## Stack
- Vite + React + TypeScript
- TailwindCSS
- shadcn/ui-style component primitives
- Framer Motion
- Mermaid diagrams with source/copy controls
- MDX content pages
- React Router (`HashRouter`) for GitHub Pages-safe routing
- Local inline comments + optional Giscus discussions

## Local development
```bash
cd product-bible
npm install
npm run dev
```

## Production build
```bash
cd product-bible
npm run build
```

## Content architecture
- `src/content/` holds all authored MDX pages.
- `src/contentRegistry.ts` maps MDX files to routes and sidebar groups.
- `src/components/` contains the reusable product bible component library, including Mermaid, comments, export, changelog, decision log, and conceptual mockups.

## GitHub Pages approach
This repository already has a root-level pitch deck (`index.html` + `assets/`). The deploy workflow preserves that root site and publishes the Product Bible at:

`https://<username>.github.io/edunesthq-pitch-deck/product-bible/`

Implementation details:
1. Vite builds the Product Bible with `GITHUB_PAGES=true`, which sets the asset base path to `/edunesthq-pitch-deck/product-bible/`.
2. The GitHub Actions workflow copies the existing root `index.html` and `assets/` into the Pages artifact unchanged.
3. It then copies `product-bible/dist` into `pages-site/product-bible/`.
4. Routing uses `HashRouter`, so deep links remain stable on GitHub Pages.

## Giscus manual setup
`src/config/giscus.ts` contains placeholder values by design.

To enable Giscus:
1. Enable GitHub Discussions for the repository.
2. Install/configure the Giscus GitHub App for this repo.
3. Replace the placeholder `repo`, `repoId`, `category`, and `categoryId` values in `src/config/giscus.ts`.
4. Redeploy.

Until then, the site shows a clear placeholder state while inline local comments continue to work.

## Export + collaboration features
- Print / PDF / Markdown export per page
- Inline comment threads persisted to `localStorage`
- Search across MDX content
- Decision Log, Product Reviews, and Changelog routes

## Notes
- The Product Bible is fully self-contained inside `product-bible/`.
- The unrelated pitch-deck files at repo root remain untouched.
