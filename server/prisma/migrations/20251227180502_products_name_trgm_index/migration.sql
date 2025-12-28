-- This is an empty migration.
CREATE INDEX IF NOT EXISTS "Products_name_trgm_idx"
ON "Products"
USING gin ("name" gin_trgm_ops);
