import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../server/app.js";
import { createTaskStore, openDatabase } from "../server/db.js";

describe("tasks API", () => {
  let app;

  beforeEach(() => {
    app = createApp(createTaskStore(openDatabase(":memory:")));
  });

  it("starts with an empty list", async () => {
    const res = await request(app).get("/api/tasks");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("creates a trimmed task that is not done", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "  Buy milk  " });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ id: 1, title: "Buy milk", done: false });
    expect(typeof res.body.createdAt).toBe("string");
  });

  it("rejects an empty or too long title", async () => {
    const empty = await request(app).post("/api/tasks").send({ title: "   " });
    expect(empty.status).toBe(400);
    const long = await request(app).post("/api/tasks").send({ title: "x".repeat(201) });
    expect(long.status).toBe(400);
    const missing = await request(app).post("/api/tasks").send({});
    expect(missing.status).toBe(400);
  });

  it("toggles done on a task", async () => {
    await request(app).post("/api/tasks").send({ title: "Write tests" });
    const res = await request(app).patch("/api/tasks/1").send({ done: true });
    expect(res.status).toBe(200);
    expect(res.body.done).toBe(true);
    const list = await request(app).get("/api/tasks");
    expect(list.body[0].done).toBe(true);
  });

  it("returns 400 for a non-boolean done value", async () => {
    await request(app).post("/api/tasks").send({ title: "Task" });
    const res = await request(app).patch("/api/tasks/1").send({ done: "yes" });
    expect(res.status).toBe(400);
  });

  it("returns 404 when updating or deleting an unknown task", async () => {
    const patch = await request(app).patch("/api/tasks/99").send({ done: true });
    expect(patch.status).toBe(404);
    const del = await request(app).delete("/api/tasks/99");
    expect(del.status).toBe(404);
    const badId = await request(app).delete("/api/tasks/abc");
    expect(badId.status).toBe(404);
  });

  it("deletes a task", async () => {
    await request(app).post("/api/tasks").send({ title: "Temporary" });
    const res = await request(app).delete("/api/tasks/1");
    expect(res.status).toBe(204);
    const list = await request(app).get("/api/tasks");
    expect(list.body).toEqual([]);
  });
});
