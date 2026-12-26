-- +goose Up
-- What the community list needs to tell many communities apart.
-- theme is a key from the checked palette in frontend/src/lib/themes.ts (issue #32).
ALTER TABLE communities
    ADD COLUMN district  text NOT NULL DEFAULT '',
    ADD COLUMN known_for text NOT NULL DEFAULT '',
    ADD COLUMN theme     text NOT NULL DEFAULT 'brick';

-- +goose Down
ALTER TABLE communities
    DROP COLUMN district,
    DROP COLUMN known_for,
    DROP COLUMN theme;
