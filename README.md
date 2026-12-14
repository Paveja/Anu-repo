# Apple — Stories and ideas

An unofficial static React concept with a cinematic, editorial feel. It includes a Blogs index as the default landing destination and preserves the original iPhone product story page at its own route. All editorial cards and artwork are static; there is no backend, CMS, or runtime content service.

## Routes

- `/` automatically redirects to `/blogs` (replacing the root history entry).
- `/blogs` displays the Stories index with three sample editorial cards.
- `/home` displays the original iPhone product page, including its interactive titanium-finish selector.
- Unknown client-side paths also redirect to `/blogs`.

The blog cards are sample concept content and are not official Apple articles. They do not link to individual article pages because those routes are not part of this project.

## Requirements

- Node.js 22.22.2 or later in the 22.x release line
- npm

## Quick start

```sh
npm ci
npm run dev
```

Vite starts the development server and prints its local URL in the terminal. The client router serves the same React app for direct visits to `/blogs` and `/home`.

## Build and preview

```sh
npm run build
npm run preview
```

The build command runs the TypeScript project checks and writes the production site to `dist/`. Run `npm run build` before `npm run preview` to serve that output locally.

The Revolte live preview is configured in `.revolte/preview.json`. It builds into `.preview-dist/` and serves on the assigned `PORT`; this output directory is ignored by Git. In the preview environment, Vite permits the assigned hostname derived from `REVOLTE_PREVIEW_DOMAIN` and keeps its host check enabled for other hostnames.

## Quality checks

```sh
npm test
npm run lint
npm run format
npm audit --audit-level=moderate
```

- `npm test` runs the Vitest suite once in jsdom. It covers the root redirect to `/blogs`, direct access to the Blogs page, the preserved `/home` product page, and its finish selector.
- `npm run lint` runs ESLint.
- `npm run format` checks the project's app and configuration files with Prettier.
- `npm run format:write` formats that same explicit file list; it does not process workspace-managed `.skills` files.
- `npm audit --audit-level=moderate` checks the installed dependency tree for reported vulnerabilities.

## Project structure

- `index.html` — document metadata and React mount point.
- `src/App.tsx` — BrowserRouter routes and the root redirect.
- `src/BlogsPage.tsx` — static editorial index and navigation to the product page.
- `src/BlogPage.css` — responsive Blogs page layout and CSS artwork.
- `src/ProductPage.tsx` — original iPhone product page and finish selector.
- `src/App.css` — shared/product visual styling, responsive behavior, and reduced-motion rules.
- `src/index.css` — global page defaults and typography.
- `src/App.test.tsx` — route, redirect, and finish-selector tests.
- `vite.config.ts` — React/Vitest configuration and the restricted live-preview hostname allowlist.
- `.revolte/preview.json` — live-preview install, build, and start commands.

There are no application secrets or required environment variables. The only preview-specific value is supplied by the preview environment itself.
