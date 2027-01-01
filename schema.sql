CREATE TABLE IF NOT EXISTS stories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  received_at TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  city TEXT,
  state TEXT NOT NULL,
  headline TEXT,
  story TEXT NOT NULL,
  consent TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  kind TEXT DEFAULT 'story',   -- story, poem, essay, photo, art
  print TEXT DEFAULT 'no',     -- yes = may be considered for the zine and the annual book
  files TEXT                   -- JSON list of storage keys for photos and art
);
-- For a database made before January 2027, run once:
-- ALTER TABLE stories ADD COLUMN kind TEXT DEFAULT 'story';
-- ALTER TABLE stories ADD COLUMN print TEXT DEFAULT 'no';
-- ALTER TABLE stories ADD COLUMN files TEXT;
