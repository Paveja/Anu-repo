export function GET(): Response {
  return Response.json({
    name: "Workwire API",
    status: "ok",
    endpoints: ["/api/auth/*", "/api/profile", "/api/posts", "/api/health"],
  });
}
