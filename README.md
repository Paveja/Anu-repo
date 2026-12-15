# Northstar Dashboard

A self-contained operations dashboard with a small Node.js backend and responsive static frontend.

## Requirements

- Node.js 22+

## Commands

```bash
npm test   # exercise the API and static server
npm run build
npm start  # serves on PORT, default 3000
npm run dev
```

The backend exposes `GET /api/health` and `GET /api/overview`. The dashboard data is demo data held in memory; no database or credentials are required.
