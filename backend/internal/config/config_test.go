package config

import (
	"net/url"
	"testing"
)

func setEnv(t *testing.T, password string) {
	t.Helper()
	t.Setenv("PORT", "")
	t.Setenv("POSTGRES_HOST", "localhost")
	t.Setenv("POSTGRES_PORT", "5432")
	t.Setenv("POSTGRES_DB", "noomsai")
	t.Setenv("POSTGRES_APP_USER", "noomsai_app")
	t.Setenv("POSTGRES_APP_PASSWORD", password)
}

func TestLoadKeepsSpecialCharactersInPassword(t *testing.T) {
	const password = "p@ss/w:rd#1"
	setEnv(t, password)

	cfg, err := Load()
	if err != nil {
		t.Fatal(err)
	}
	parsed, err := url.Parse(cfg.DatabaseURL)
	if err != nil {
		t.Fatal(err)
	}
	if got, _ := parsed.User.Password(); got != password {
		t.Errorf("password = %q, want %q", got, password)
	}
	if cfg.Port != "3000" {
		t.Errorf("port = %q, want the default 3000", cfg.Port)
	}
}

func TestLoadFailsWhenAVariableIsMissing(t *testing.T) {
	setEnv(t, "")

	if _, err := Load(); err == nil {
		t.Error("want an error when POSTGRES_APP_PASSWORD is empty")
	}
}
