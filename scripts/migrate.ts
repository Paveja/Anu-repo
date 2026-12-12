import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

async function main() {
  const { applyMigrations } = await import("../src/lib/migrations");
  await applyMigrations();
  console.log("Database migrations applied.");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Migration failed.");
  process.exitCode = 1;
});
