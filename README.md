# Tiny Focus

A small, browser-based focus timer with focus, short-break, and long-break sessions. It runs as a static page and does not need an account or send timer data anywhere.

## Use

From this directory, start a local static server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a modern browser. Choose a session, then start, pause, resume, or reset the timer.

## Development checks

```sh
npm install
npm run check
```

The check runs ESLint, Prettier's formatting check, and the Node.js unit tests. There is no compile/build step; the browser loads the native JavaScript modules directly.
