import { createPost, listPosts } from "@/lib/data";
import { authenticatedUserId, isSameOrigin, jsonError, readJson } from "@/lib/http";

const maxPostLength = 5000;

export async function GET(request: Request): Promise<Response> {
  const userId = await authenticatedUserId(request);
  if (!userId) return jsonError("Sign in to view the feed.", 401);

  const params = new URL(request.url).searchParams;
  const limit = Number(params.get("limit") ?? 20);
  const offset = Number(params.get("offset") ?? 0);

  if (
    !Number.isSafeInteger(limit) ||
    limit < 1 ||
    limit > 50 ||
    !Number.isSafeInteger(offset) ||
    offset < 0 ||
    offset > 100000
  ) {
    return jsonError("Use a limit from 1 to 50 and a non-negative offset.", 400);
  }

  const posts = listPosts(limit, offset);
  return Response.json({
    posts,
    nextOffset: posts.length === limit ? offset + posts.length : null,
  });
}

export async function POST(request: Request): Promise<Response> {
  const userId = await authenticatedUserId(request);
  if (!userId) return jsonError("Sign in to create a post.", 401);
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);

  const value = await readJson(request);
  const content =
    typeof value === "object" && value !== null && "content" in value
      ? value.content
      : null;

  if (
    typeof content !== "string" ||
    content.trim().length === 0 ||
    content.trim().length > maxPostLength
  ) {
    return jsonError("Write a post with up to 5,000 characters.", 400);
  }

  try {
    return Response.json(
      { post: createPost(userId, content.trim()) },
      { status: 201 },
    );
  } catch {
    return jsonError("Could not create your post.", 500);
  }
}
