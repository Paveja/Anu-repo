import { database } from "@/lib/database";

export type Profile = {
  displayName: string;
  headline: string;
  location: string;
  about: string;
  createdAt: string;
  updatedAt: string;
};

export type Post = {
  id: number;
  authorId: string;
  authorName: string;
  authorHeadline: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

export type ProfileInput = Pick<Profile, "displayName" | "headline" | "location" | "about">;

export function parseProfileInput(value: unknown): ProfileInput | null {
  if (typeof value !== "object" || value === null) return null;

  const input = value as Record<string, unknown>;
  const displayName = input.displayName;
  const headline = input.headline ?? "";
  const location = input.location ?? "";
  const about = input.about ?? "";

  if (
    typeof displayName !== "string" ||
    typeof headline !== "string" ||
    typeof location !== "string" ||
    typeof about !== "string"
  ) {
    return null;
  }

  const normalized = {
    displayName: displayName.trim(),
    headline: headline.trim(),
    location: location.trim(),
    about: about.trim(),
  };

  if (
    normalized.displayName.length < 1 ||
    normalized.displayName.length > 80 ||
    normalized.headline.length > 120 ||
    normalized.location.length > 80 ||
    normalized.about.length > 2000
  ) {
    return null;
  }

  return normalized;
}

export function getProfile(userId: string): Profile | null {
  return (
    (database
      .prepare(
        `SELECT display_name AS displayName, headline, location, about,
                created_at AS createdAt, updated_at AS updatedAt
         FROM profiles WHERE user_id = ?`,
      )
      .get(userId) as Profile | undefined) ?? null
  );
}

export function createProfile(userId: string, input: ProfileInput): Profile {
  database
    .prepare(
      `INSERT INTO profiles (user_id, display_name, headline, location, about)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(userId, input.displayName, input.headline, input.location, input.about);

  return getProfile(userId)!;
}

export function updateProfile(
  userId: string,
  input: ProfileInput,
): Profile | null {
  const result = database
    .prepare(
      `UPDATE profiles
       SET display_name = ?, headline = ?, location = ?, about = ?, updated_at = ?
       WHERE user_id = ?`,
    )
    .run(
      input.displayName,
      input.headline,
      input.location,
      input.about,
      new Date().toISOString(),
      userId,
    );

  return result.changes ? getProfile(userId) : null;
}

export function deleteProfile(userId: string): boolean {
  return database
    .prepare("DELETE FROM profiles WHERE user_id = ?")
    .run(userId).changes > 0;
}

export function listPosts(limit: number, offset: number): Post[] {
  return database
    .prepare(
      `SELECT p.id, p.author_id AS authorId,
              COALESCE(profile.display_name, user.name) AS authorName,
              COALESCE(profile.headline, '') AS authorHeadline,
              p.content, p.created_at AS createdAt, p.updated_at AS updatedAt
       FROM posts p
       JOIN user ON user.id = p.author_id
       LEFT JOIN profiles profile ON profile.user_id = p.author_id
       ORDER BY p.created_at DESC, p.id DESC
       LIMIT ? OFFSET ?`,
    )
    .all(limit, offset) as Post[];
}

export function getPost(id: number): Post | null {
  return (
    (database
      .prepare(
        `SELECT p.id, p.author_id AS authorId,
                COALESCE(profile.display_name, user.name) AS authorName,
                COALESCE(profile.headline, '') AS authorHeadline,
                p.content, p.created_at AS createdAt, p.updated_at AS updatedAt
         FROM posts p
         JOIN user ON user.id = p.author_id
         LEFT JOIN profiles profile ON profile.user_id = p.author_id
         WHERE p.id = ?`,
      )
      .get(id) as Post | undefined) ?? null
  );
}

export function createPost(authorId: string, content: string): Post {
  const result = database
    .prepare("INSERT INTO posts (author_id, content) VALUES (?, ?)")
    .run(authorId, content);

  return getPost(Number(result.lastInsertRowid))!;
}

export function updatePost(
  id: number,
  authorId: string,
  content: string,
): Post | null {
  const result = database
    .prepare(
      "UPDATE posts SET content = ?, updated_at = ? WHERE id = ? AND author_id = ?",
    )
    .run(content, new Date().toISOString(), id, authorId);

  return result.changes ? getPost(id) : null;
}

export function deletePost(id: number, authorId: string): boolean {
  return database
    .prepare("DELETE FROM posts WHERE id = ? AND author_id = ?")
    .run(id, authorId).changes > 0;
}
