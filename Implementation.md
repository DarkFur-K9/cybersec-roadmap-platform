# Phase-Wise Implementation Plan: AI-Powered Cybersecurity Knowledge, Research & Learning Platform

**Source Specifications:**
- [Prompt.md](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/Prompt.md) — Platform architecture, UI/UX, knowledge graph, AI research, and 8-phase development process.
- [Roadmap.txt](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/Roadmap.txt) — Master curriculum specification (12 cybersecurity branches A–L, prerequisite-based learning, defence/Indian national security focus, tools, certifications, earning opportunities, and AI-assisted learning).

---

## Phase 1: Analyse

**Goal:** Extract and lock down all curriculum, functional, data, AI, and technical requirements before any design or coding begins.

### Deliverables
1. **Requirements Matrix**
   - Map all 15 core questions from `Prompt.md` (§2) to concrete platform features.
   - Map all 14 main navigation sections (`A` Command Centre through `N` AI Learning Assistant) to user workflows.
   - Incorporate the learning philosophy from `Roadmap.txt` (§2): architecture-first, concept mastery over memorisation, AI-assisted implementation with human code review/debugging, and strict prerequisite ordering.
2. **Cybersecurity Taxonomy Inventory (12 Branches from `Roadmap.txt` §4)**
   - **A.** Computer Science & Technical Foundations
   - **B.** Network Security
   - **C.** System & Endpoint Security
   - **D.** Offensive Security
   - **E.** Defensive Security
   - **F.** Application & Software Security
   - **G.** Cloud & Infrastructure Security
   - **H.** Cryptography & Data Security
   - **I.** Hardware, Embedded & IoT Security
   - **J.** Industrial & Critical Infrastructure Security (OT/ICS)
   - **K.** Artificial Intelligence & Cybersecurity
   - **L.** Specialised & Emerging Domains (including Defence & Indian National Security / DRDO-aligned research)
3. **Technical Risk & Challenge Register**
   - Graph rendering performance for hundreds/thousands of nodes (viewport culling, lazy expansion, layout stability).
   - Preventing AI hallucinations and unverified citations in automated research.
   - Prerequisite cycle detection (DAG validation) and progress state calculation.
   - High-fidelity PDF generation with embedded diagrams, tables, and clickable links.

---

## Phase 2: Research

**Goal:** Build and validate the structured cybersecurity knowledge base before populating the database.

### Deliverables
1. **Complete Knowledge Taxonomy & DAG**
   - Expand each of the 12 branches into subbranches, individual topics, and deepest expert/researcher specialisations.
   - Define explicit `prerequisite` edges (strictly acyclic) and `cross-branch` relationship edges.
2. **Level-Wise Mapping (`Roadmap.txt` §6)**
   - Tag every topic, tool, exercise, project, and certification by mastery level (Absolute Beginner → Foundation → Intermediate → Advanced → Specialist → Architect / Researcher).
3. **Domain Mappings**
   - **Tools & Technologies (`Roadmap.txt` §7):** Map tools to topics, learning levels, and hands-on lab exercises.
   - **Certifications (`Roadmap.txt` §10):** Map certifications (e.g., beginner to expert/architect) to prerequisite topics and career tracks.
   - **Learning Resources (`Roadmap.txt` §11):** Curate and verify free and paid resources (docs, labs, courses, papers, CTFs).
   - **AI + Cybersecurity (`Roadmap.txt` §8):** Document what AI can do, how AI assists research/implementation/analysis, and AI limitations per domain.
   - **Career, Earning & Defence (`Roadmap.txt` §12, §14, §15):** Map bug bounty, freelancing, consulting, and Defence/DRDO/national security opportunities to readiness stages.
4. **Source Validation**
   - Verify all URLs, certification bodies, tool documentation, and research references; record citations for every entry.

---

## Phase 3: Architecture

**Goal:** Design a scalable, data-driven system architecture with explicit technology trade-offs.

### Deliverables
1. **Technology Stack & Trade-off Document**
   - **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS.
   - **Graph Visualisation:** React Flow (for interactive node/edge controls, custom node states, and sub-view filtering) or Cytoscape.js (for large-scale DAG layouts).
   - **Backend & AI Service:** Next.js API routes for CRUD/auth + Python FastAPI microservice (optional/recommended) for AI research orchestration, RAG, and citation verification.
   - **Database:** PostgreSQL (e.g., Supabase or self-hosted) with a normalized relational + adjacency/graph-edge schema (no monolithic JSON blobs).
   - **PDF Generation:** Server-side HTML-to-PDF (e.g., Playwright/Puppeteer or WeasyPrint) supporting diagrams, tables, and clickable links.
2. **Database & Knowledge Graph Schema**
   - Core entities: `users`, `branches`, `subbranches`, `topics`, `graph_nodes`, `graph_edges` (`parent_child`, `prerequisite`, `cross_branch`, `tool_link`, `cert_link`), `learning_levels`, `tools`, `certifications`, `resources`, `exercises`, `projects`, `assessments`, `research_records`, `citations`, `user_progress`, `bookmarks`, `notes`, `ai_conversations`, `research_history`.
3. **API & Auth Design**
   - Authenticated REST/RPC endpoints for graph queries, progress updates, notes, bookmarks, AI research jobs, AI assistant chat, and PDF exports.
   - Row-level / user-scoped protection for personal learning data.
4. **AI Research & Assistant Workflow**
   - Structured output schema (JSON-validated) with mandatory source URLs/citations.
   - Graph-aware RAG so the AI Assistant understands the user's current topic, completed prerequisites, and knowledge graph context.

---

## Phase 4: UI/UX

**Goal:** Create a dark-first, research-grade design system and wireframes/layouts for all 14 sections.

### Deliverables
1. **Design System**
   - Dark-first palette (with optional light mode), restrained animations, high-contrast typography for long-form technical reading, and accessible state indicators (icons + labels, never colour alone) for: `Not Started`, `Learning`, `Completed`, `Needs Revision`, and `Locked by Prerequisites`.
2. **Priority Layouts**
   - **Cybersecurity Mind Map (`B`):** Central `CYBERSECURITY` node, expand/collapse, zoom/pan, node drag, search, multi-filter (difficulty, career, AI-related), 9 specialised views (Complete, Foundations, Offensive, Defensive, AI, Cloud, Defence, Career, Certification Dependency), and side-drawer Topic Panel.
   - **Topic Explorer (`D`):** Architecture-first explanation, prerequisites, tools, exercises, projects, AI integration/limitations, citations, personal notes, and status controls.
3. **Remaining Navigation Layouts**
   - Command Centre (`A`), Complete Learning Roadmap (`C`), AI Research Centre (`E`), AI + Cybersecurity Explorer (`F`), Tools Laboratory (`G`), Certification Centre (`H`), Learning Resources Library (`I`), Project Studio (`J`), Career & Earning Centre (`K`), Defence & National Security Centre (`L`), Progress & Mastery Tracker (`M`), and AI Learning Assistant (`N`).

---

## Phase 5: Implementation

**Goal:** Build the full-stack application with persistent storage, interactive graph, AI integration, and PDF export.

### Build Order
1. **Foundation & Auth:** Next.js project setup, PostgreSQL/Supabase connection, migrations, user authentication, and layout shell with navigation (`A`–`N`).
2. **Core Knowledge Graph & Mind Map (`B`):** Graph API endpoints, DAG prerequisite lock/unlock engine, React Flow / Cytoscape canvas, all 19 mind map interactions, and 9 switchable views.
3. **Learning & Content Modules (`C`, `D`, `G`, `H`, `I`, `J`):** Complete Roadmap view, Topic Explorer, Tools Lab, Certification Centre, Resources Library, and Project Studio—all wired to live database queries.
4. **Progress, Notes & Dashboard (`A`, `M`):** Real-time calculated statistics (zero hardcoded numbers), status updates, bookmarks, personal notes, and mastery tracker.
5. **Specialised Centres (`F`, `K`, `L`):** AI + Cybersecurity Explorer, Career & Earning Centre, and Defence & National Security Centre.
6. **AI Research Centre & Assistant (`E`, `N`):** Live LLM + search integration, structured & cited research ingestion into the knowledge base, and graph-aware AI Learning Assistant.
7. **PDF & Data Export (`§9`):** Exportable reports (Complete Roadmap, Branch-wise, Topic, Prerequisite, Tool, Certification, AI Integration, Project, Career, and Progress reports) with diagrams, tables, and clickable links.

---

## Phase 6: Data Population

**Goal:** Populate the database with the complete, researched cybersecurity curriculum—not a small sample.

### Deliverables
1. **Seed & Ingestion Pipeline:** Idempotent scripts to populate all 12 branches (`A`–`L`), subbranches, topics, and validated prerequisite/cross-branch edges.
2. **Linked Entities:** Populate tools, exercises, projects, certifications, resources, AI capability mappings, and career/defence mappings with verified citations.
3. **Integrity Checks:** Automated validation ensuring no orphan nodes, no prerequisite cycles, and every topic has connected prerequisites, exercises, and projects.

---

## Phase 7: Testing

**Goal:** Verify every interactive control, data flow, AI output, and export against the non-negotiable requirements.

### Test Scope
- **Mind Map & Graph:** Node expand/collapse, zoom/pan, search, filters, view switching, and prerequisite lock/unlock logic.
- **Topic & Learning Workflows:** Status updates, persistent progress, notes, bookmarks, and dashboard metric recalculation.
- **AI & Citations:** AI research structured output, citation presence/validity, and AI Assistant graph awareness.
- **Auth & Security:** Protected personal data, session handling, and input validation.
- **PDF & Data Exports:** All 10 report types render cleanly with diagrams, tables, and clickable links.
- **Responsive Design:** Desktop, tablet, and mobile layout verification.

---

## Phase 8: Final Delivery

**Goal:** Deliver a production-ready, documented, and extensible cybersecurity learning ecosystem.

### Deliverables
1. Working application & full source code.
2. Database schema and migration scripts.
3. Environment variable documentation (`.env.example` + guide).
4. Setup, AI integration, and deployment instructions.
5. Research source documentation.
6. Testing report covering all Phase 7 checks.
