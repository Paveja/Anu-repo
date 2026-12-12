import { mkdirSync } from "node:fs";
import { join } from "node:path";
import Database from "better-sqlite3";

const dataDirectory = join(process.cwd(), ".data");
mkdirSync(dataDirectory, { recursive: true });

const filename = process.env.DATABASE_PATH || join(dataDirectory, "workwire.sqlite");

const globalDatabase = globalThis as typeof globalThis & {
  workwireDatabase?: Database.Database;
};

export const database =
  globalDatabase.workwireDatabase ?? new Database(filename);

database.pragma("foreign_keys = ON");
database.pragma("busy_timeout = 5000");

if (filename !== ":memory:") {
  database.pragma("journal_mode = WAL");
}

if (process.env.NODE_ENV !== "production") {
  globalDatabase.workwireDatabase = database;
}
