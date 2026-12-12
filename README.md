# Morrow Studio landing page

A small, responsive static landing page built with plain HTML and CSS. The brand name and copy are sample content, and the contact link uses the reserved `example.com` domain so it can be replaced safely.

## Requirements

- Node.js 22 or newer
- Python 3 (used by the static development server)

## Commands

```sh
npm ci
npm run build
npm test
npm run lint
npm run format:check
npm start
```

`npm start` builds the site and serves it at `http://localhost:3000`. Set `PORT` to use a different port, for example `PORT=3001 npm start`. The build output is written to `dist/`.

To format the source files, run `npm run format`.
