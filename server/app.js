import express from "express";

const MAX_TITLE_LENGTH = 200;

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export function createApp(store) {
  const app = express();
  app.use(express.json({ limit: "10kb" }));

  app.get("/api/tasks", (req, res) => {
    res.json(store.list());
  });

  app.post("/api/tasks", (req, res) => {
    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
    if (!title || title.length > MAX_TITLE_LENGTH) {
      return res.status(400).json({ error: `Title must be 1 to ${MAX_TITLE_LENGTH} characters.` });
    }
    res.status(201).json(store.create(title));
  });

  app.patch("/api/tasks/:id", (req, res) => {
    const id = parseId(req.params.id);
    if (id === null || typeof req.body?.done !== "boolean") {
      return res.status(400).json({ error: "Expected a task id and a boolean 'done'." });
    }
    const task = store.setDone(id, req.body.done);
    if (!task) return res.status(404).json({ error: "Task not found." });
    res.json(task);
  });

  app.delete("/api/tasks/:id", (req, res) => {
    const id = parseId(req.params.id);
    if (id === null || !store.remove(id)) {
      return res.status(404).json({ error: "Task not found." });
    }
    res.status(204).end();
  });

  return app;
}
