# AI-Powered Cybersecurity Knowledge, Research & Learning Platform

A full-stack, data-driven cybersecurity learning ecosystem built from [Prompt.md](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/Prompt.md) and [Roadmap.txt](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/Roadmap.txt), following the 8-phase plan in [Implementation.md](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/Implementation.md).

## Project Structure

- `docs/` — Phase 1–4 & Phase 7 architecture, research, UI/UX, and testing documentation
- `db/` — PostgreSQL + Knowledge Graph schema ([schema.sql](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/db/schema.sql)) and idempotent seed ([seed.sql](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/db/seed.sql))
- `web/` — Next.js (App Router) + TypeScript + Tailwind CSS + React Flow application

## Setup Instructions

1. **Configure Environment Variables:**
   ```bash
   cp web/.env.example web/.env.local
   ```
   Fill in `DATABASE_URL`, `NEXTAUTH_SECRET`, and `OPENAI_API_KEY`.

2. **Initialize Database:**
   ```bash
   psql "$DATABASE_URL" -f db/schema.sql
   psql "$DATABASE_URL" -f db/seed.sql
   ```

3. **Install Dependencies & Run:**
   ```bash
   cd web
   npm install
   npm run dev
   ```

## Verification & Testing

```bash
node web/scripts/validate-knowledge.mjs
node --test web/scripts/test-platform.mjs
```

## Deployment

- **Frontend & API:** Deploy `web/` to Vercel or a Node.js container.
- **Database:** Hosted PostgreSQL (Supabase, Neon, or RDS).
- **PDF Generation:** Ensure headless Chromium (Playwright) is available in the server runtime.
