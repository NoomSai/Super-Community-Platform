# Super-Community-Platform

[![CI](https://github.com/NoomSai/Super-Community-Platform/actions/workflows/ci.yml/badge.svg)](https://github.com/NoomSai/Super-Community-Platform/actions/workflows/ci.yml)


Community platform for local communities: community pages, shops and products, workshops and bookings.
Course project for 261361 Software Engineering, CMU (2/2569), team **NoomSai**.

## Links

| | |
|---|---|
| Staging | _TBD (Sprint 0)_ |
| Production | _TBD (Release 1)_ |
| Product backlog | [Project board](https://github.com/orgs/NoomSai/projects/3) |
| Issues | [GitHub Issues](https://github.com/NoomSai/Super-Community-Platform/issues) |
| Notion | [NoomSai workspace](https://reminiscent-laser-90d.notion.site/NoomSai-Super-Community-Platform-4284e51dd32a80909946fa62d9091e7f) |
| Docs | [/docs](docs/) |
| PRD | _TBD_ |

## Team

| Student ID | Name | Role | GitHub |
|---|---|---|---|
| 670610671 | กฤตภาส สุพรรณกุล | Frontend, Backend | |
| 670610674 | กิตติภูมิ หนูอุดม | Frontend, Backend | |
| 670610675 | เกษมศักดิ์ สุทธใจ | BA, Backend | |
| 670610680 | จันทร์จิรา ธนโชคนาวี | Scrum Master, SA, QA | |
| 670610708 | ธีร์จุฑา ก้อนสมบัติ | Product Owner, BA, DevOps | |
| 670610722 | ภูมิพัฒน์ ลิขิตตระกูลวงศ์ | DevOps, Backend | |
| 670612130 | วรณัฏฐ์ ธรรมวิทย์ | Frontend, QA | |

## Folders

| Folder | What is in it |
|---|---|
| `frontend/` | Website: React, Vite, Tailwind CSS, shadcn/ui. One file per page in `src/pages/` |
| `backend/` | API: Go, Gin, GORM. One package per feature in `internal/`, such as `internal/community/` |
| `backend/internal/database/migrations/` | Database changes, one numbered SQL file each |
| `deploy/` | Docker Compose for the server. Steps are in [deploy/README.md](deploy/README.md) |
| `docs/` | Product requirements and other documents |

## Run locally

You need [Docker Desktop](https://www.docker.com/products/docker-desktop/), [Go 1.27](https://go.dev/dl/) and [Node.js 24](https://nodejs.org/).

1. Start the database, from the repo root:
   ```
   docker compose -f compose.dev.yml up -d
   ```
2. Start the API:
   ```
   cd backend
   cp .env.example .env
   go run ./cmd/server migrate
   go run ./cmd/server seed
   go run ./cmd/server
   ```
3. Start the website, in a second terminal:
   ```
   cd frontend
   corepack enable
   pnpm install
   pnpm dev
   ```
4. Open http://localhost:5173

Never commit `.env`.

## How we work

1. Pick an issue and create a branch from `main`
2. Open a pull request: fill in the template, including the AI use line
3. CI must pass and 1 teammate must approve
4. Merge; `main` deploys to staging (from Sprint 0)

Rules for AI-assisted work are in [AGENTS.md](AGENTS.md).


