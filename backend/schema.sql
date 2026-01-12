CREATE TABLE profile (
  id INTEGER PRIMARY KEY,
  name TEXT,
  email TEXT,
  education TEXT,
  github TEXT,
  linkedin TEXT,
  portfolio TEXT
);

CREATE TABLE skills (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  skill TEXT
);

CREATE TABLE projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  description TEXT,
  link TEXT,
  skill TEXT
);
