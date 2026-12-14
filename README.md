# Apple — Make room for wonder

An unofficial, static React landing-page concept with a cinematic product-launch feel. It has no backend, external image or font dependencies, or runtime data services.

## Experience

- A dark, cool silver-and-blue hero featuring an original iPhone-style illustration drawn in CSS.
- Editorial story panels with CSS-rendered camera and orbital artwork.
- A three-option finish selector: Desert Titanium, Natural Titanium, and Black Titanium. Selecting a finish changes the device styling, selected-button state, and live finish label.
- Responsive layouts, keyboard-operable native buttons and links, visible focus states, and reduced-motion support.

The page is an independent concept, not an official Apple website or product announcement. It does not use Apple logos or product photography.

## Requirements

- Node.js 22.22.2 or later in the 22.x release line
- npm

## Quick start

```sh
npm ci
npm run dev
```

Vite starts the development server and prints its local URL in the terminal.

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

- `npm test` runs the Vitest suite once in jsdom. The finish-selector test checks that clicking an option updates its pressed state, visible label, and device finish class.
- `npm run lint` runs ESLint.
- `npm run format` checks the project's app and configuration files with Prettier.
- `npm run format:write` formats that same explicit file list; it does not process workspace-managed `.skills` files.
- `npm audit --audit-level=moderate` checks the installed dependency tree for reported vulnerabilities.

## Project structure

- `index.html` — document metadata and React mount point.
- `src/App.tsx` — page sections, navigation, CSS product illustration markup, and finish-selector state.
- `src/App.css` — cinematic visual treatment, product and story artwork, responsive layouts, transitions, and reduced-motion rules.
- `src/index.css` — global page defaults and typography.
- `src/App.test.tsx` — finish-selector interaction test.
- `vite.config.ts` — React/Vitest configuration and the restricted live-preview hostname allowlist.
- `.revolte/preview.json` — live-preview install, build, and start commands.

There are no application secrets or required environment variables. The only preview-specific value is supplied by the preview environment itself.
