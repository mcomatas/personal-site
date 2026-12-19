---
title: "Nexus"
summary: "A social discovery site where you find, log and rate video games."
meta: "In progress"
order: 4
stack: "Next.js, Bun, PostgreSQL, Tailwind, IGDB"
group: "personal"
links:
  - { label: "Source", href: "https://github.com/mcomatas/Nexus" }
---

Nexus is a full-stack app for finding games, logging them, and rating them. Each game page shows other people's reviews and an average score.

It's currently being rebuilt from a single Next.js monorepo into separate pieces, so the frontend and backend can each be built and tested on their own.

- **Backend:** a [Bun](https://bun.sh) HTTP API backed by PostgreSQL, with SQL migrations for users, sessions, games and game logs. Game data comes from [IGDB](https://www.igdb.com).
- **Frontend:** a Next.js (App Router) and Tailwind app that only renders what the API returns. The backend is the single source of truth.
- **Auth:** cookie-based sessions, shared across the frontend and API origins.
