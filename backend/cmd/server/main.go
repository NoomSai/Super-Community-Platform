// Command server runs the API.
//
//	server           start the API
//	server migrate   create or update the tables
//	server seed      add the sample data
package main

import (
	"context"
	"fmt"
	"log"
	"os"

	"github.com/NoomSai/Super-Community-Platform/backend/internal/community"
	"github.com/NoomSai/Super-Community-Platform/backend/internal/config"
	"github.com/NoomSai/Super-Community-Platform/backend/internal/database"
	"github.com/NoomSai/Super-Community-Platform/backend/internal/server"
)

// version is the Git commit of the build. The Dockerfile sets it.
var version = "dev"

func main() {
	command := "serve"
	if len(os.Args) > 1 {
		command = os.Args[1]
	}
	if err := run(context.Background(), command); err != nil {
		log.Fatal(err)
	}
}

func run(ctx context.Context, command string) error {
	cfg, err := config.Load()
	if err != nil {
		return err
	}
	db, err := database.Connect(cfg.DatabaseURL)
	if err != nil {
		return err
	}
	sqlDB, err := db.DB()
	if err != nil {
		return err
	}
	defer sqlDB.Close()

	switch command {
	case "migrate":
		return database.Migrate(ctx, sqlDB)
	case "seed":
		return database.Seed(ctx, sqlDB)
	case "serve":
		router, err := server.New(server.Deps{
			Version:     version,
			PingDB:      sqlDB.PingContext,
			Communities: community.NewStore(db),
		})
		if err != nil {
			return err
		}
		log.Printf("version %s listening on :%s", version, cfg.Port)
		return router.Run(":" + cfg.Port)
	default:
		return fmt.Errorf("unknown command %q: use serve, migrate or seed", command)
	}
}
