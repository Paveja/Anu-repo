import {
  createProfile,
  deleteProfile,
  getProfile,
  parseProfileInput,
  updateProfile,
} from "@/lib/data";
import { authenticatedUserId, isSameOrigin, jsonError, readJson } from "@/lib/http";

export async function GET(request: Request): Promise<Response> {
  const userId = await authenticatedUserId(request);
  if (!userId) return jsonError("Sign in to view your profile.", 401);

  return Response.json({ profile: getProfile(userId) });
}

export async function POST(request: Request): Promise<Response> {
  const userId = await authenticatedUserId(request);
  if (!userId) return jsonError("Sign in to create a profile.", 401);
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);

  const input = parseProfileInput(await readJson(request));
  if (!input) return jsonError("Enter a name and valid profile details.", 400);
  if (getProfile(userId)) return jsonError("A profile already exists.", 409);

  try {
    return Response.json({ profile: createProfile(userId, input) }, { status: 201 });
  } catch {
    return jsonError("Could not create your profile.", 500);
  }
}

export async function PUT(request: Request): Promise<Response> {
  const userId = await authenticatedUserId(request);
  if (!userId) return jsonError("Sign in to update your profile.", 401);
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);

  const input = parseProfileInput(await readJson(request));
  if (!input) return jsonError("Enter a name and valid profile details.", 400);

  const profile = updateProfile(userId, input);
  if (!profile) return jsonError("Create a profile before updating it.", 404);

  return Response.json({ profile });
}

export async function DELETE(request: Request): Promise<Response> {
  const userId = await authenticatedUserId(request);
  if (!userId) return jsonError("Sign in to delete your profile.", 401);
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);
  if (!deleteProfile(userId)) return jsonError("Profile not found.", 404);

  return new Response(null, { status: 204 });
}
