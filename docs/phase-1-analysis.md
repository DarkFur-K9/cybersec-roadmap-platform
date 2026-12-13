# Phase 1: Analyse — Requirements, Taxonomy & Risk Register

**Project:** AI-Powered Cybersecurity Knowledge, Research & Learning Platform  
**Source Specifications:** [Prompt.md](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/Prompt.md) | [Roadmap.txt](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/Roadmap.txt) | [Implementation.md](file:///c:/Users/jagad/OneDrive/Desktop/Roadmap/Implementation.md)

---

## 1. Requirements Matrix

### 1.1 Core Questions → Platform Features (`Prompt.md` §2)

| # | Core Question | Platform Feature / Module | Data Entity |
|---|---|---|---|
| 1 | What are all the branches of cybersecurity? | Interactive Mind Map (`B`), Complete Roadmap (`C`) | `branches` |
| 2 | What are the subbranches of each branch? | Expandable Mind Map nodes (`B`), Roadmap hierarchy (`C`) | `subbranches` |
| 3 | What are the deepest specialisations within each subbranch? | Topic Explorer (`D`), Career & Specialisation views | `topics` |
| 4 | What should I learn before studying each topic? | Prerequisite DAG edges, Locked/Unlocked state (`B`, `D`) | `graph_edges` (`prerequisite`) |
| 5 | Which tools should I learn at each stage? | Tools Laboratory (`G`), Topic Explorer (`D`) | `tools`, `learning_levels` |
| 6 | Which tools should I practise? | Tools Laboratory (`G`) with lab/practice links | `tools`, `exercises` |
| 7 | Which exercises should I complete? | Topic Explorer (`D`), Progress Tracker (`M`) | `exercises` |
| 8 | What projects should I build after learning each concept? | Project Studio (`J`), Topic Explorer (`D`) | `projects` |
| 9 | Which certifications should I obtain and at what stage? | Certification Centre (`H`), Certification Dependency Map (`B`) | `certifications` |
| 10 | Which free and paid resources should I use? | Learning Resources Library (`I`), Topic Explorer (`D`) | `resources` |
| 11 | At which stage can I start earning (bug bounty, freelancing, etc.)? | Career & Earning Centre (`K`) | `career_tracks`, `earning_stages` |
| 12 | What can AI do in each cybersecurity domain? | AI + Cybersecurity Explorer (`F`) | `ai_capabilities` |
| 13 | How can AI assist with research, implementation, and analysis? | AI Research Centre (`E`), AI Learning Assistant (`N`) | `research_records`, `ai_conversations` |
| 14 | What are the limitations of AI? | AI + Cybersecurity Explorer (`F`), Topic Explorer (`D`) | `ai_limitations` |
| 15 | What is required to become an expert, architect, or researcher? | Mastery Tracker (`M`), Defence & National Security Centre (`L`) | `learning_levels`, `assessments` |

### 1.2 Navigation Sections (`A`–`N`) → User Workflows (`Prompt.md` §4)

| Section | Name | Primary User Workflow |
|---|---|---|
| **A** | Command Centre / Dashboard | View live calculated progress, current level/branch/topic, pending prerequisites, and recommended next action. |
| **B** | Cybersecurity Mind Map | Explore the central `CYBERSECURITY` graph, expand/collapse branches, filter by level/career/AI, switch 9 views, and open Topic Panel. |
| **C** | Complete Learning Roadmap | Browse the sequential, prerequisite-ordered curriculum from Absolute Beginner to Architect/Researcher. |
| **D** | Topic Explorer | Study architecture-first explanations, review prerequisites, practice exercises, build projects, and save personal notes/status. |
| **E** | AI Research Centre | Trigger structured, cited AI research on emerging topics and ingest validated findings into the knowledge graph. |
| **F** | AI + Cybersecurity Explorer | Inspect AI capabilities, automation workflows, and AI limitations mapped across every cybersecurity branch. |
| **G** | Tools Laboratory | Browse tools by branch and learning level, view practice exercises, and track tool proficiency. |
| **H** | Certification Centre | Explore certifications mapped to prerequisites, difficulty levels, and career tracks; track obtained certs. |
| **I** | Learning Resources Library | Filter verified free and paid courses, docs, papers, and labs; bookmark and track completion. |
| **J** | Project Studio | Select hands-on projects tied to completed concepts; track build status and portfolio readiness. |
| **K** | Career & Earning Centre | Identify readiness milestones for bug bounty, freelancing, consulting, and international roles. |
| **L** | Defence & National Security Centre | Explore Indian national security, DRDO-aligned research, cyber defence architecture, and critical infrastructure tracks. |
| **M** | Progress & Mastery Tracker | Audit concept mastery, revision needs, assessment scores, and historical learning velocity. |
| **N** | AI Learning Assistant | Chat with a graph-aware AI tutor that knows the user's current topic, completed prerequisites, and curriculum context. |

### 1.3 Learning Philosophy Constraints (`Roadmap.txt` §2)
- **Architecture-First:** Every topic must present system architecture and internal logic before implementation or tool usage.
- **AI-Assisted, Human-Verified:** Code/script generation is AI-assisted, but learners must review, test, debug, and identify security flaws.
- **Strict Prerequisites:** Topics with incomplete prerequisites must be visually marked as `Locked by Prerequisites` (with override/preview clearly distinguished).
- **Zero Fake Data:** All dashboard metrics, progress percentages, research citations, and certifications must be computed from persistent user and knowledge-base records.

---

## 2. Cybersecurity Taxonomy Inventory (12 Branches from `Roadmap.txt` §4)

| Code | Branch | Core Focus Areas |
|---|---|---|
| **A** | Computer Science & Technical Foundations | Computer architecture, OS (Linux/Windows internals), TCP/IP, routing/switching, DNS/DHCP/HTTP(S), cryptography math, databases, virtualisation, cloud, programming, algorithms & data structures. |
| **B** | Network Security | Network architecture, protocols, firewalls, IDS/IPS, VPN, segmentation, Zero Trust, wireless security, traffic analysis, network forensics, advanced defence. |
| **C** | System & Endpoint Security | OS security (Windows/Linux), EDR, kernel security, memory security, privilege escalation, sandboxing, secure boot, hardware security. |
| **D** | Offensive Security | Ethical hacking, pentesting (web, API, network, wireless, mobile, cloud, AD), vulnerability research, exploit dev, reverse engineering, binary exploitation, red teaming, adversary emulation. |
| **E** | Defensive Security | SOC, SIEM, threat detection engineering, incident response, digital forensics, malware analysis, threat intelligence, threat hunting, SOAR. |
| **F** | Application & Software Security | Secure architecture, SDLC, OWASP, web/API/database security, authN/authZ, IAM, supply chain security, DevSecOps, container & Kubernetes security. |
| **G** | Cloud & Infrastructure Security | AWS, Azure, GCP, cloud architecture, cloud IAM, workload protection, IaC security, containers/K8s, serverless, multi-cloud security. |
| **H** | Cryptography & Data Security | Classical & modern crypto, symmetric/asymmetric, hashing, digital signatures, PKI, key management, TLS, homomorphic encryption, ZKPs, post-quantum crypto, privacy engineering. |
| **I** | Hardware, Embedded & IoT Security | Hardware security, firmware security, embedded systems, IoT, automotive cybersecurity, industrial device security. |
| **J** | Industrial & Critical Infrastructure Security | OT/ICS security, SCADA, critical infrastructure protection, cyber-physical resilience. |
| **K** | Artificial Intelligence & Cybersecurity | AI for cyber defence/offence, adversarial ML, LLM security, prompt injection, model security, AI governance & safety. |
| **L** | Specialised & Emerging Domains | Defence cybersecurity, Indian national security, DRDO-aligned research, cyber warfare/resilience, quantum-safe systems, emerging tech. |

---

## 3. Technical Risk & Challenge Register

| Risk ID | Challenge | Impact | Mitigation Strategy |
|---|---|---|---|
| **R1** | **Large Graph Rendering Performance** (hundreds/thousands of nodes & edges in Mind Map) | UI lag, unreadable hairball layouts | Use lazy branch expansion, viewport culling, hierarchical/elkjs layouting, and 9 filtered sub-views. |
| **R2** | **AI Hallucinations & Unverified Citations** | False technical claims or broken/fabricated URLs | Enforce structured JSON output schemas, require source URLs/citations per claim, and store `research_records` with validation status. |
| **R3** | **Prerequisite Cycles (Invalid DAG)** | Infinite loops in lock/unlock calculation | Validate acyclic graph (topological sort check) on every `prerequisite` edge insertion in DB/API. |
| **R4** | **PDF Export Fidelity** | Broken diagrams, missing tables, or non-clickable links | Use server-side headless browser rendering (Playwright/Puppeteer) or WeasyPrint with dedicated print CSS and SVG diagram embedding. |
| **R5** | **Monolithic Data Coupling** | Hard to add new branches or topics without redesign | Normalize relational tables (`branches`, `subbranches`, `topics`, `graph_nodes`, `graph_edges`) with extensible metadata. |
