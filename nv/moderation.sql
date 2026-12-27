BEGIN;
CREATE INDEX IF NOT EXISTS nv_session ON nv_users ((body->>'hash'));
CREATE INDEX IF NOT EXISTS nv_accessory ON nv_users ((body->>'accessoryHash'));
CREATE INDEX IF NOT EXISTS nv_members ON nv_pages USING gin ((body->'members'));
CREATE INDEX IF NOT EXISTS nv_pending ON nv_pages USING gin ((body->'pending'));
CREATE TABLE IF NOT EXISTS nv_reports(
 id uuid PRIMARY KEY, created_at timestamptz NOT NULL DEFAULT now(),
 reporter text NOT NULL, page text NOT NULL, content jsonb NOT NULL,
 resolved_at timestamptz);
REVOKE ALL ON nv_reports FROM PUBLIC;
COMMIT;
CREATE TABLE IF NOT EXISTS nv_media(
 path text PRIMARY KEY, payload bytea NOT NULL CHECK(octet_length(payload)<=1500000));
REVOKE ALL ON nv_media FROM PUBLIC;
