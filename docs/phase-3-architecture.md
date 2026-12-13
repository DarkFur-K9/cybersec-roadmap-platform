# Phase 3: Architecture — System, Database, Graph, AI & PDF Design

**Project:** AI-Powered Cybersecurity Knowledge, Research & Learning Platform  
**Previous Phase:** [phase-2-research.md](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/docs/phase-2-research.md)  
**Database Schema:** [schema.sql](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/db/schema.sql)

---

## 1. Technology Stack & Trade-Offs

| Layer | Selected Technology | Rationale & Trade-Offs |
|---|---|---|
| **Frontend** | **Next.js (App Router) + React + TypeScript + Tailwind CSS** | Server components for fast initial loads, strong typing across graph/API contracts, rapid dark-first UI development. |
| **Graph Visualisation** | **React Flow (`@xyflow/react`) + `elkjs`** | Custom React node rendering (icons, labels, lock badges, progress rings), smooth zoom/pan/drag, and deterministic hierarchical DAG layouts via `elkjs`. Trade-off: heavier than raw SVG, but far more maintainable than D3 for interactive panels. |
| **Backend & API** | **Next.js Route Handlers + Optional Python FastAPI AI Worker** | Keeps CRUD, auth, and graph queries in one TypeScript codebase; isolates heavy LLM/RAG/citation-verification pipelines if needed. |
| **Database** | **PostgreSQL (Supabase or self-hosted)** | Normalized relational tables + explicit `graph_edges` adjacency table. Avoids Neo4j operational overhead while supporting recursive CTEs for prerequisite DAG traversal and cycle checks. |
| **Authentication** | **Supabase Auth / NextAuth (JWT + Row-Level Security)** | Protects personal notes, bookmarks, progress, and AI chat history per user. |
| **PDF Generation** | **Playwright (Headless Chromium) HTML-to-PDF** | Renders exact SVG Mind Map diagrams, structured tables, and clickable hyperlinks from dedicated print routes. |

---

## 2. System & Knowledge Graph Architecture

```
[Next.js Client (React Flow + Tailwind)]
       │
       ├──► /api/graph          (Nodes, Edges, 9 Sub-views, Prerequisite Lock Engine)
       ├──► /api/topics         (Topic Explorer, Tools, Exercises, Projects, Certs)
       ├──► /api/progress       (User status, Notes, Bookmarks, Dashboard stats)
       ├──► /api/ai/research    (Structured + Cited AI Research Pipeline)
       ├──► /api/ai/assistant   (Graph-Aware RAG Learning Assistant)
       └──► /api/export/pdf     (Playwright Print-to-PDF for 10 Report Types)
               │
               ▼
       [PostgreSQL Database]
```

### Prerequisite Lock/Unlock Engine
- Every `prerequisite` edge `(source_node_id -> target_node_id)` is validated for acyclicity (no cycles allowed).
- A topic's effective state for a user is computed as:
  - `Completed` / `Learning` / `Needs Revision` if explicitly set by the user.
  - `Locked by Prerequisites` if any incoming `prerequisite` source node is not `Completed`.
  - `Not Started` if all prerequisites are `Completed` (or none exist).

---

## 3. API Structure

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/health` | `GET` | Service & DB health check |
| `/api/graph` | `GET` | Fetch nodes & edges filtered by view (`complete`, `offensive`, `defensive`, `ai`, `cloud`, `defence`, `career`, `cert`), level, or search |
| `/api/topics/[slug]` | `GET` | Full topic details: architecture, prerequisites, tools, exercises, projects, certs, resources, AI capabilities/limitations, citations |
| `/api/progress` | `GET`, `POST` | Fetch dashboard stats (calculated from DB) or update topic status |
| `/api/notes` | `GET`, `POST`, `DELETE` | CRUD for user's personal topic notes |
| `/api/bookmarks` | `GET`, `POST`, `DELETE` | CRUD for bookmarked topics/resources |
| `/api/ai/research` | `POST` | Trigger structured AI research on a topic/branch; returns JSON + verified citations |
| `/api/ai/assistant` | `POST` | Graph-aware chat using user's current topic, completed prerequisites, and curriculum context |
| `/api/export/pdf` | `POST` | Generate PDF report for any of the 10 report types |

---

## 4. AI Research & Assistant Workflow

1. **Structured Research Pipeline (`/api/ai/research`):**
   - Accepts `{ topic, branch, depth }`.
   - Prompts LLM with strict JSON schema: `summary`, `architecture_notes`, `prerequisites[]`, `tools[]`, `ai_capabilities[]`, `ai_limitations[]`, `citations[]` (each with `title`, `url`, `source_type`).
   - Stores output in `research_records` with `status = 'pending_review' | 'verified'`.
2. **Graph-Aware Assistant (`/api/ai/assistant`):**
   - Injects the user's current `topic_id`, completed `prerequisite` titles, and `learning_level` into the system prompt.
   - Enforces the `Roadmap.txt` learning philosophy: explain architecture first, then guide AI-assisted implementation and code review.

---

## 5. PDF Generation Architecture

- Dedicated Next.js print routes (`/print/roadmap`, `/print/topic/[slug]`, `/print/progress`, etc.) styled with `@media print` CSS.
- Playwright launches headless Chromium, loads the print route with an authenticated session token, waits for SVG diagrams to render, and outputs a paginated PDF with clickable links, tables, and source references.
