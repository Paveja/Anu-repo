CREATE TABLE profiles (
  user_id TEXT PRIMARY KEY REFERENCES user(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL CHECK (length(trim(display_name)) BETWEEN 1 AND 80),
  headline TEXT NOT NULL DEFAULT '' CHECK (length(headline) <= 120),
  location TEXT NOT NULL DEFAULT '' CHECK (length(location) <= 80),
  about TEXT NOT NULL DEFAULT '' CHECK (length(about) <= 2000),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  author_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  content TEXT NOT NULL CHECK (length(trim(content)) BETWEEN 1 AND 5000),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX posts_feed_order ON posts(created_at DESC, id DESC);
CREATE INDEX posts_by_author ON posts(author_id, created_at DESC, id DESC);
