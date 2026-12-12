import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const baseURL = "http://localhost:3000";

function request(
  path: string,
  options: {
    method?: string;
    cookie?: string;
    body?: unknown;
    origin?: string;
  } = {},
): Request {
  const headers = new Headers({
    host: "localhost:3000",
    origin: options.origin ?? baseURL,
  });
  if (options.cookie) headers.set("cookie", options.cookie);
  if (options.body !== undefined) headers.set("content-type", "application/json");

  return new Request(`${baseURL}${path}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });
}

function sessionCookie(response: Response): string {
  return response.headers
    .getSetCookie()
    .map((cookie) => cookie.split(";", 1)[0])
    .join("; ");
}

test("authenticated profile and post CRUD uses isolated SQLite persistence and ownership", async () => {
  const directory = mkdtempSync(join(tmpdir(), "workwire-test-"));
  process.env.DATABASE_PATH = join(directory, "test.sqlite");
  process.env.BETTER_AUTH_SECRET = "test-only-secret-with-at-least-thirty-two-characters";
  process.env.BETTER_AUTH_URL = baseURL;

  let database: { close: () => void } | undefined;

  try {
    const { applyMigrations } = await import("../src/lib/migrations");
    const [{ database: testDatabase }, authRoute, profileRoute, postsRoute, postRoute] =
      await Promise.all([
        import("../src/lib/database"),
        import("../src/app/api/auth/[...all]/route"),
        import("../src/app/api/profile/route"),
        import("../src/app/api/posts/route"),
        import("../src/app/api/posts/[id]/route"),
      ]);
    database = testDatabase;

    const { getAuth } = await import("../src/lib/auth");
    const validSecret = process.env.BETTER_AUTH_SECRET;
    delete process.env.BETTER_AUTH_SECRET;
    assert.throws(() => getAuth(), /at least 32 characters/);
    process.env.BETTER_AUTH_SECRET = validSecret;

    await applyMigrations();
    await applyMigrations();

    const anonymous = await postsRoute.GET(request("/api/posts"));
    assert.equal(anonymous.status, 401);

    const register = async (name: string, email: string) => {
      const response = await authRoute.POST(
        request("/api/auth/sign-up/email", {
          method: "POST",
          body: { name, email, password: "ValidTestPassword123!" },
        }),
      );
      assert.equal(response.status, 200);
      const cookie = sessionCookie(response);
      assert.ok(cookie);
      return cookie;
    };

    const alice = await register("Alice Example", "alice@example.test");
    const bob = await register("Bob Example", "bob@example.test");

    const createProfile = await profileRoute.POST(
      request("/api/profile", {
        method: "POST",
        cookie: alice,
        body: {
          displayName: "Alice Example",
          headline: "Software engineer",
          location: "Remote",
          about: "Building useful tools.",
        },
      }),
    );
    assert.equal(createProfile.status, 201);
    assert.equal((await createProfile.json()).profile.displayName, "Alice Example");

    const duplicateProfile = await profileRoute.POST(
      request("/api/profile", {
        method: "POST",
        cookie: alice,
        body: { displayName: "Another Alice" },
      }),
    );
    assert.equal(duplicateProfile.status, 409);

    const updateProfile = await profileRoute.PUT(
      request("/api/profile", {
        method: "PUT",
        cookie: alice,
        body: {
          displayName: "Alice Updated",
          headline: "Senior engineer",
          location: "Remote",
          about: "Still building useful tools.",
        },
      }),
    );
    assert.equal((await updateProfile.json()).profile.headline, "Senior engineer");

    const missingBobProfile = await profileRoute.PUT(
      request("/api/profile", {
        method: "PUT",
        cookie: bob,
        body: { displayName: "Bob Example" },
      }),
    );
    assert.equal(missingBobProfile.status, 404);

    const invalidOrigin = await postsRoute.POST(
      request("/api/posts", {
        method: "POST",
        cookie: alice,
        origin: "https://attacker.example",
        body: { content: "Cross-origin post" },
      }),
    );
    assert.equal(invalidOrigin.status, 403);

    const invalidPost = await postsRoute.POST(
      request("/api/posts", {
        method: "POST",
        cookie: alice,
        body: { content: "   " },
      }),
    );
    assert.equal(invalidPost.status, 400);

    const createPost = await postsRoute.POST(
      request("/api/posts", {
        method: "POST",
        cookie: alice,
        body: { content: "A useful professional update." },
      }),
    );
    assert.equal(createPost.status, 201);
    const { post } = await createPost.json();
    assert.equal(post.authorName, "Alice Updated");

    const bobFeed = await postsRoute.GET(request("/api/posts", { cookie: bob }));
    assert.equal((await bobFeed.json()).posts.length, 1);

    const excessiveLimit = await postsRoute.GET(
      request("/api/posts?limit=51", { cookie: bob }),
    );
    assert.equal(excessiveLimit.status, 400);

    const forbiddenUpdate = await postRoute.PATCH(
      request(`/api/posts/${post.id}`, {
        method: "PATCH",
        cookie: bob,
        body: { content: "Attempted edit" },
      }),
      { params: Promise.resolve({ id: String(post.id) }) },
    );
    assert.equal(forbiddenUpdate.status, 404);

    const forbiddenDelete = await postRoute.DELETE(
      request(`/api/posts/${post.id}`, { method: "DELETE", cookie: bob }),
      { params: Promise.resolve({ id: String(post.id) }) },
    );
    assert.equal(forbiddenDelete.status, 404);

    const updatePost = await postRoute.PATCH(
      request(`/api/posts/${post.id}`, {
        method: "PATCH",
        cookie: alice,
        body: { content: "Updated professional update." },
      }),
      { params: Promise.resolve({ id: String(post.id) }) },
    );
    assert.equal((await updatePost.json()).post.content, "Updated professional update.");

    const deleteProfile = await profileRoute.DELETE(
      request("/api/profile", { method: "DELETE", cookie: alice }),
    );
    assert.equal(deleteProfile.status, 204);

    const remainingPost = await postsRoute.GET(request("/api/posts", { cookie: bob }));
    const remainingPostBody = await remainingPost.json();
    assert.equal(remainingPostBody.posts[0].content, "Updated professional update.");
    assert.equal(remainingPostBody.posts[0].authorName, "Alice Example");

    const deletePost = await postRoute.DELETE(
      request(`/api/posts/${post.id}`, { method: "DELETE", cookie: alice }),
      { params: Promise.resolve({ id: String(post.id) }) },
    );
    assert.equal(deletePost.status, 204);

    const emptyFeed = await postsRoute.GET(request("/api/posts", { cookie: bob }));
    assert.deepEqual((await emptyFeed.json()).posts, []);
  } finally {
    database?.close();
    rmSync(directory, { recursive: true, force: true });
  }
});
