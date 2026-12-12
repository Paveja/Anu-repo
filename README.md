# Workwire API

A small multi-user backend for a professional network. It provides email/password authentication, member-owned profiles, and a shared paginated post feed with server-enforced post ownership. The app exposes JSON APIs only; it does not include a social feed interface.

## Requirements

- Node.js 22 or newer
- npm

## Local setup

```sh
npm ci
cp .env.example .env.local
```

Set `BETTER_AUTH_SECRET` in `.env.local` to a random value of at least 32 characters (for example, generate one with `openssl rand -base64 32`). Keep `.env.local` private. `DATABASE_PATH` defaults to `.data/workwire.sqlite`.

```sh
npm run db:migrate
npm run dev
```

The service listens on port 3000 by default. For a production build, run `npm run build` followed by `npm start`. The app does not run migrations automatically at startup; apply them explicitly with `npm run db:migrate`.

## API

All `/api/profile` and `/api/posts` endpoints require a Better Auth session. Register and sign in through Better Auth's email endpoints:

- `POST /api/auth/sign-up/email`
- `POST /api/auth/sign-in/email`
- `POST /api/auth/sign-out`

Profile operations apply only to the signed-in member:

- `GET /api/profile` — return the member's profile, or `null` if not created
- `POST /api/profile` — create a profile (`displayName`, optional `headline`, `location`, `about`)
- `PUT /api/profile` — replace the member's profile fields
- `DELETE /api/profile` — delete the profile; existing posts remain

Post operations:

- `GET /api/posts?limit=20&offset=0` — list the authenticated shared feed (limit 1–50)
- `POST /api/posts` — create a post (`content`, up to 5,000 characters)
- `GET /api/posts/:id` — read a post
- `PATCH /api/posts/:id` — update a post owned by the signed-in member
- `DELETE /api/posts/:id` — delete a post owned by the signed-in member

Mutations require a same-origin `Origin` header. Attempts to update or delete another member's post return `404` without revealing whether the post exists.

`GET /` and `GET /api/health` return JSON health information.

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm audit --omit=dev
```

The backend integration test creates an isolated SQLite database under the system temporary directory and removes it afterward. It exercises authentication, CRUD operations, pagination validation, ownership, and same-origin enforcement.

## Deliberate MVP limits

No connections, jobs, comments, reactions, image uploads, account deletion, email verification, password recovery, or frontend UI are included.
