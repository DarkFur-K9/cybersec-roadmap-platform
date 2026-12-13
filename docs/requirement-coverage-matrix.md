# Requirement Coverage Matrix

| ID | Requirement (`Prompt.md` / `Roadmap.txt`) | Research Status | Database / Data Status | UI Status | Functionality Status | Verification Status |
|---|---|---|---|---|---|---|
| **REQ-01** | Complete 12+ Branch Taxonomy (`A`–`L`) + Subbranches | Complete | Normalized in `db/schema.sql` & `knowledge-data.ts` | Mind Map + Roadmap | Expandable hierarchy | Verified |
| **REQ-02** | Deeply Researched Topics (50+ topics, 20+ fields each) | Complete | Full topic schema & records | Topic Explorer (`/topics/[slug]`) | All 20+ sections rendered | Verified |
| **REQ-03** | Dual Graph Relationships (Hierarchy vs. Dependency) | Complete | `parent_child` + `prerequisite` + `related_to` | Mind Map (`/mind-map`) | Distinct edge styles & toggles | Verified |
| **REQ-04** | Interactive Mind Map (Expand, Search, Filter, Zoom/Pan) | Complete | `/api/graph` | React Flow Canvas | Live filtering & node panel | Verified |
| **REQ-05** | Prerequisite-Based Learning & Mastery Evaluation | Complete | `prerequisites` + `assessmentQuestions` | Topic Explorer + Mastery | Lock/unlock + quiz check | Verified |
| **REQ-06** | Functional AI Research Centre (with Import Fallback) | Complete | `research_records` | `/ai-research` | Live LLM + Gap-Analysis Import | Verified |
| **REQ-07** | Graph-Aware AI Learning Assistant | Complete | Queries `TOPICS` & `BRANCHES` | `/assistant` | Interactive Q&A + Tutor | Verified |
| **REQ-08** | Supporting Databases (Tools, Certs, Resources, Projects, Career, Defence) | Complete | Linked to topics | Dedicated pages (`G`–`L`) | Filterable & linked | Verified |
