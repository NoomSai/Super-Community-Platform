# AGENTS.md — Super-Community-Platform (NoomSai)

## Project
Community platform for local communities: community pages, shops and products, workshops, bookings.
Roles: Super Admin > Community Admin > Shop Owner; Guest (tourist). Each role sees and edits only its own data.

## Commands
- Tech stack not chosen yet. Update this section when it is: install, run locally, lint, test, build.

## Code rules
- Never hard-code keys, passwords or tokens; read them from environment variables (see .env.example)
- Never use real client or personal data; fictional seed data only (PDPA)
- No new dependencies without a reason in the PR description
- Database changes only through migration files

## Definition of Done
- One test per acceptance criterion
- CI passes (lint, test, build)
- Small PR (about 300 changed lines at most), approved by 1 teammate
- AI line in the PR description when AI wrote a significant part
