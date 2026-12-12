FROM node:26.15.0-bookworm-slim

WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends build-essential python3 \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ENV DATABASE_PATH=:memory:
RUN npm run build

ENV NODE_ENV=production \
  PORT=8080 \
  DATABASE_PATH=/app/.data/workwire.sqlite

RUN mkdir -p /app/.data && chown -R node:node /app
USER node

EXPOSE 8080

CMD ["sh", "-c", "if [ \"${#BETTER_AUTH_SECRET}\" -lt 32 ]; then echo 'BETTER_AUTH_SECRET must be at least 32 characters' >&2; exit 1; fi; exec npm start"]
