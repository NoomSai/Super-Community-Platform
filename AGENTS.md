# AGENTS.md — Super-Community-Platform (NoomSai)

## Project
Community platform for local communities: community pages, shops and products, workshops, bookings.
Roles: Super Admin > Community Admin > Shop Owner; Guest (tourist). Each role sees and edits only its own data.

## Commands
Stack: React + Vite + Tailwind + shadcn/ui (`frontend/`), Go + Gin + GORM (`backend/`), PostgreSQL 18.

| | In `backend/` | In `frontend/` |
|---|---|---|
| Install | `go mod download` | `pnpm install` |
| Run | `go run ./cmd/server` | `pnpm dev` |
| Lint | `gofmt -l .` and `go vet ./...` | `pnpm lint` |
| Test | `go test ./...` | `pnpm test` |
| Build | `go build ./cmd/server` | `pnpm build` |

- Local database: `docker compose -f compose.dev.yml up -d`, then `go run ./cmd/server migrate` and `go run ./cmd/server seed`
- New table or column: add the next numbered file in `backend/internal/database/migrations/`. Never edit a file that is already on `main`, and never use GORM AutoMigrate
- The frontend calls the API with `/api/...` paths only; the backend's routes have no `/api` prefix

## Code rules
- Never hard-code keys, passwords or tokens; read them from environment variables (see `backend/.env.example` and `deploy/.env.example`)
- Never use real client or personal data; fictional seed data only (PDPA)
- No new dependencies without a reason in the PR description
- Database changes only through migration files

## Definition of Done
- One test per acceptance criterion
- CI passes (lint, test, build)
- Small PR (about 300 changed lines at most), approved by 1 teammate
- AI line in the PR description when AI wrote a significant part
