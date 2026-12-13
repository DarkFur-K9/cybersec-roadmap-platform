# Phase 4: UI/UX — Design System & Page Layouts

**Project:** AI-Powered Cybersecurity Knowledge, Research & Learning Platform  
**Previous Phase:** [phase-3-architecture.md](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/docs/phase-3-architecture.md)

---

## 1. Design System

### 1.1 Aesthetic & Theme (`Prompt.md` §3)
- **Direction:** Professional cybersecurity research workspace + knowledge graph explorer (dark-first with optional light mode toggle).
- **Avoid:** Excessive neon, generic admin templates, decorative-only cards, or overcrowded screens.
- **Color Tokens (Dark-First):**
  - `--bg-canvas`: `#0B0F17` (deep slate-navy)
  - `--bg-surface`: `#131A26` (elevated panel/card)
  - `--bg-elevated`: `#1B2434` (hover/active)
  - `--border-subtle`: `#263248`
  - `--text-primary`: `#F1F5F9`
  - `--text-secondary`: `#94A3B8`
  - `--accent-primary`: `#38BDF8` (cyan-blue)
  - `--accent-defence`: `#F59E0B` (amber for Defence/DRDO highlights)
- **Typography:**
  - UI & Headings: `Inter` / `Plus Jakarta Sans`
  - Technical / Code / Node IDs: `JetBrains Mono`
  - Long-form Topic Explorer reading width: `68ch`–`75ch` max-width for readability.

### 1.2 Accessible Node States (Icons + Labels + Colour)
Every Mind Map node and Roadmap item displays an explicit icon + text badge:
- **Not Started:** `○` (Circle) + `Not Started` (`#64748B`)
- **Learning:** `◐` (Half-circle / Pulse) + `Learning` (`#38BDF8`)
- **Completed:** `✓` (Checkmark) + `Completed` (`#10B981`)
- **Needs Revision:** `↻` (Refresh) + `Needs Revision` (`#F59E0B`)
- **Locked by Prerequisites:** `🔒` (Lock) + `Locked` (`#475569`, dashed border)

---

## 2. Priority Layouts

### 2.1 Cybersecurity Mind Map (`B`)
- **Top Control Bar:**
  - View Switcher (9 views): `Complete`, `Foundations`, `Offensive`, `Defensive`, `AI & Cyber`, `Cloud`, `Defence`, `Career`, `Certification Dependency`.
  - Search input (instant node highlight & pan-to-node).
  - Filter pills: Difficulty (`L1`–`L6`), Career Track, AI-Related.
  - Graph controls: `Fit View`, `Reset`, `Zoom +/-`, `Expand All / Collapse`.
- **Main Canvas (React Flow):**
  - Central `CYBERSECURITY` root node branching into `A`–`L`.
  - Distinct edge styles: solid for `parent_child`, dashed arrow for `prerequisite`, dotted for `cross_branch`.
- **Right Slide-Over Topic Panel:**
  - Opens on node click without leaving the graph.
  - Shows status selector, prerequisite checklist (clickable to jump), summary, tools, exercises, and "Open Full Topic Explorer" button.

### 2.2 Topic Explorer (`D`)
- **Header:** Breadcrumb (`Branch > Subbranch > Topic`), Mastery Level badge (`L1`–`L6`), Status selector, Bookmark toggle, and `Export Topic PDF` button.
- **Tabbed / Structured Body:**
  1. **Architecture & Internal Logic** (concept-first, diagrams)
  2. **Prerequisites & Graph Links** (incoming prerequisites + unlocked next topics)
  3. **Tools & Exercises** (hands-on practice)
  4. **Projects** (architecture brief + deliverables)
  5. **AI Integration & Limitations** (what AI can do vs. human review required)
  6. **Resources & Citations** (verified free/paid links)
  7. **Personal Notes** (persistent markdown notes)

---

## 3. Navigation Shell & Remaining Sections (`A`, `C`, `E`–`N`)

- **Persistent Left Sidebar (collapsible):** Grouped into:
  - *Core:* Command Centre (`A`), Mind Map (`B`), Complete Roadmap (`C`), Topic Explorer (`D`)
  - *Practice & Credentials:* Tools Lab (`G`), Certification Centre (`H`), Resources Library (`I`), Project Studio (`J`)
  - *AI & Specialisations:* AI Research Centre (`E`), AI + Cyber Explorer (`F`), Career & Earning (`K`), Defence & National Security (`L`)
  - *Tracking:* Progress & Mastery (`M`), AI Learning Assistant (`N` — also accessible as a dockable drawer)
- **Responsive Behaviour:** Desktop (sidebar + canvas/content + optional drawer), Tablet (collapsible rail), Mobile (bottom nav + list/card fallback for graph exploration).
