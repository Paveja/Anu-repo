import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { createApp } from "./app.js";
import { createTaskStore, openDatabase } from "./db.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dbFile = process.env.DATABASE_FILE || path.join(root, "data", "todos.db");
fs.mkdirSync(path.dirname(dbFile), { recursive: true });

const app = createApp(createTaskStore(openDatabase(dbFile)));

const distDir = path.join(root, "dist");
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get(/^(?!\/api\/).*/, (req, res) => res.sendFile(path.join(distDir, "index.html")));
}

const port = Number(process.env.PORT) || 3000;
app.listen(port, "0.0.0.0", () => {
  console.log(`Todo app listening on http://localhost:${port}`);
});
