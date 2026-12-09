# Snakes & Ladders

A local pass-and-play Snakes and Ladders game for 2–4 players. It uses classic rules: tokens begin off the board, snakes and ladders move you immediately, and you need an exact roll to finish on square 100.

## Requirements

- Node.js 18 or newer (for the built-in test runner)
- Python 3 (to serve the static app locally)

## Run

From this directory, start a local static server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser. Stop the server with Ctrl+C.

## Test

```sh
npm test
```

The project has no install step or third-party runtime dependencies.
