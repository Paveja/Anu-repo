import { betterAuth } from "better-auth";
import { database } from "@/lib/database";

function createAuth() {
  const secret = process.env.BETTER_AUTH_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("Set BETTER_AUTH_SECRET to a value of at least 32 characters.");
  }

  return betterAuth({
    appName: "Workwire",
    baseURL: process.env.BETTER_AUTH_URL,
    secret,
    database,
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
    },
  });
}

let authInstance: ReturnType<typeof createAuth> | undefined;

export function getAuth() {
  authInstance ??= createAuth();
  return authInstance;
}
