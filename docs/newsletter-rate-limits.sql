CREATE TABLE IF NOT EXISTS newsletter_rate_limit (
  bucket TEXT PRIMARY KEY,
  hits INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS newsletter_rate_limit_expiry ON newsletter_rate_limit(expires_at);
