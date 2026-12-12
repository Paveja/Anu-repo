import { deletePost, getPost, updatePost } from "@/lib/data";
import { authenticatedUserId, isSameOrigin, jsonError, readJson } from "@/lib/http";

type RouteContext = { params: Promise<{ id: string }> };

function postId(value: string): number | null {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export async function GET(
  request: Request,
  context: RouteContext,
): Promise<Response> {
  const userId = await authenticatedUserId(request);
  if (!userId) return jsonError("Sign in to view posts.", 401);

  const id = postId((await context.params).id);
  if (id === null) return jsonError("Post not found.", 404);

  const post = getPost(id);
  return post ? Response.json({ post }) : jsonError("Post not found.", 404);
}

export async function PATCH(
  request: Request,
  context: RouteContext,
): Promise<Response> {
  const userId = await authenticatedUserId(request);
  if (!userId) return jsonError("Sign in to update posts.", 401);
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);

  const id = postId((await context.params).id);
  if (id === null) return jsonError("Post not found.", 404);

  const value = await readJson(request);
  const content =
    typeof value === "object" && value !== null && "content" in value
      ? value.content
      : null;

  if (
    typeof content !== "string" ||
    content.trim().length === 0 ||
    content.trim().length > 5000
  ) {
    return jsonError("Write a post with up to 5,000 characters.", 400);
  }

  const post = updatePost(id, userId, content.trim());
  return post ? Response.json({ post }) : jsonError("Post not found.", 404);
}

export async function DELETE(
  request: Request,
  context: RouteContext,
): Promise<Response> {
  const userId = await authenticatedUserId(request);
  if (!userId) return jsonError("Sign in to delete posts.", 401);
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);

  const id = postId((await context.params).id);
  if (id === null) return jsonError("Post not found.", 404);
  if (!deletePost(id, userId)) return jsonError("Post not found.", 404);

  return new Response(null, { status: 204 });
}
