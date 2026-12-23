package database

import (
	"context"
	"os"
	"testing"
	"testing/fstest"

	"github.com/NoomSai/Super-Community-Platform/backend/internal/config"
)

// Issue #6: "Given a migration fails halfway, then it rolls back, no partial tables remain."
func TestFailedMigrationLeavesNoPartialTables(t *testing.T) {
	if os.Getenv("POSTGRES_HOST") == "" {
		t.Skip("needs a database: set the POSTGRES_* variables")
	}
	cfg, err := config.Load()
	if err != nil {
		t.Fatal(err)
	}
	gormDB, err := Connect(cfg.DatabaseURL)
	if err != nil {
		t.Fatal(err)
	}
	db, err := gormDB.DB()
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()

	ctx := context.Background()
	broken := fstest.MapFS{"99999_broken.sql": {Data: []byte(
		"-- +goose Up\nCREATE TABLE half_done (id int);\nSELECT * FROM table_that_does_not_exist;\n",
	)}}
	if err := migrate(ctx, db, broken); err == nil {
		t.Fatal("want an error from the broken migration")
	}

	var exists bool
	if err := db.QueryRowContext(ctx, "SELECT to_regclass('half_done') IS NOT NULL").Scan(&exists); err != nil {
		t.Fatal(err)
	}
	if exists {
		t.Error("table half_done was left behind")
	}
}
