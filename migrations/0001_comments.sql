-- Comments. Applied by scripts/deploy.sh. Never edit this file after it is live: add 0002_something.sql instead.
CREATE TABLE comments (
  id INTEGER PRIMARY KEY,
  page TEXT NOT NULL,                                        -- the path it belongs to, such as /posts/my-post/
  parent INTEGER REFERENCES comments(id) ON DELETE CASCADE,  -- replies sit one level deep
  name TEXT NOT NULL,                                        -- empty for a guest
  text TEXT NOT NULL,
  time INTEGER NOT NULL,                                     -- milliseconds since 1970
  author INTEGER NOT NULL DEFAULT 0,                         -- written by the owner of the blog
  signed INTEGER NOT NULL DEFAULT 0,                         -- the name comes from a Google account
  waiting INTEGER NOT NULL DEFAULT 0,                        -- hidden until approved on /moderate/
  sender TEXT                                                -- scrambled address, for the posting limit. Cleared after a day.
);
CREATE INDEX comments_page ON comments(page, time);
CREATE INDEX comments_sender ON comments(sender, time);
