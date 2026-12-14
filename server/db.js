import Database from "better-sqlite3";

export function openDatabase(file) {
  const db = new Database(file);
  db.pragma("journal_mode = WAL");
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      done INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);
  return db;
}

const toTask = (row) => ({ id: row.id, title: row.title, done: row.done === 1, createdAt: row.created_at });

export function createTaskStore(db) {
  const selectAll = db.prepare("SELECT * FROM tasks ORDER BY id");
  const selectOne = db.prepare("SELECT * FROM tasks WHERE id = ?");
  const insert = db.prepare("INSERT INTO tasks (title) VALUES (?)");
  const updateDone = db.prepare("UPDATE tasks SET done = ? WHERE id = ?");
  const remove = db.prepare("DELETE FROM tasks WHERE id = ?");

  return {
    list: () => selectAll.all().map(toTask),
    get(id) {
      const row = selectOne.get(id);
      return row ? toTask(row) : null;
    },
    create(title) {
      return toTask(selectOne.get(insert.run(title).lastInsertRowid));
    },
    setDone(id, done) {
      const result = updateDone.run(done ? 1 : 0, id);
      return result.changes === 0 ? null : toTask(selectOne.get(id));
    },
    remove(id) {
      return remove.run(id).changes > 0;
    },
  };
}
