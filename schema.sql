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
  status TEXT NOT NULL DEFAULT 'new'
);
