// Package config reads the settings of the API from environment variables.
package config

import (
	"fmt"
	"net"
	"net/url"
	"os"

	"github.com/joho/godotenv"
)

// Config holds every setting the API needs to start.
type Config struct {
	Port        string
	DatabaseURL string
}

// Load reads the environment. On a developer's machine it also reads backend/.env if the file exists.
func Load() (Config, error) {
	_ = godotenv.Load() // no .env file on the server: Docker Compose sets the variables

	required := []string{"POSTGRES_HOST", "POSTGRES_PORT", "POSTGRES_DB", "POSTGRES_APP_USER", "POSTGRES_APP_PASSWORD"}
	for _, name := range required {
		if os.Getenv(name) == "" {
			return Config{}, fmt.Errorf("environment variable %s is not set (see backend/.env.example)", name)
		}
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}

	// url.URL escapes special characters, so any password works.
	dbURL := url.URL{
		Scheme:   "postgres",
		User:     url.UserPassword(os.Getenv("POSTGRES_APP_USER"), os.Getenv("POSTGRES_APP_PASSWORD")),
		Host:     net.JoinHostPort(os.Getenv("POSTGRES_HOST"), os.Getenv("POSTGRES_PORT")),
		Path:     os.Getenv("POSTGRES_DB"),
		RawQuery: "sslmode=disable", // the database is only reachable inside the Docker network
	}

	return Config{Port: port, DatabaseURL: dbURL.String()}, nil
}
