import { readFileSync } from "node:fs";
import { join } from "node:path";
import { getMigrations } from "better-auth/db/migration";
import { getAuth } from "@/lib/auth";
import { database } from "@/lib/database";

export async function applyMigrations(): Promise<void> {
  const authMigrations = await getMigrations(getAuth().options);
  await authMigrations.runMigrations();

  database.exec(
    `CREATE TABLE IF NOT EXISTS app_migrations (
       name TEXT PRIMARY KEY,
       applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
     )`,
  );

  const migrationName = "0001_social_data.sql";
  const alreadyApplied = database
    .prepare("SELECT name FROM app_migrations WHERE name = ?")
    .get(migrationName);

  if (alreadyApplied) return;

  const migration = readFileSync(
    join(process.cwd(), "migrations", migrationName),
    "utf8",
  );
  const apply = database.transaction(() => {
    database.exec(migration);
    database
      .prepare("INSERT INTO app_migrations (name) VALUES (?)")
      .run(migrationName);
  });

  apply.immediate();
}
