-- +goose Up
-- Address of the cover picture. NULL until the community adds one.
ALTER TABLE communities ADD COLUMN cover_url text;

-- +goose Down
ALTER TABLE communities DROP COLUMN cover_url;
