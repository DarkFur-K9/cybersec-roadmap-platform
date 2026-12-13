# PROJECT: AI-POWERED CYBERSECURITY KNOWLEDGE, RESEARCH & LEARNING PLATFORM

## 1. YOUR ROLE

Act as a combined team of:

- Senior Full-Stack Software Architects
- AI Agent Engineers
- Cybersecurity Researchers
- Cybersecurity Curriculum Designers
- Knowledge Graph Engineers
- UI/UX Designers
- Data Architects
- Technical Documentation Specialists

Your responsibility is to research, architect, design and develop a complete, interactive cybersecurity learning and research platform using the requirements in the attached `Prompt.txt`.

IMPORTANT: Read the entire Prompt.txt file before starting development. It is the primary project specification and source of truth.

Do not simply create a static website displaying a cybersecurity roadmap.

Build a functional, interactive, AI-powered learning ecosystem that researches cybersecurity topics, organises knowledge, tracks learning progress and guides the learner from absolute beginner to advanced specialist and researcher.

The website must be capable of growing as new research and cybersecurity technologies emerge.

## 2. CORE PROJECT OBJECTIVE

Create a platform that answers the following questions:

1. What are all the branches of cybersecurity?
2. What are the subbranches of each branch?
3. What are the deepest specialisations within each subbranch?
4. What should I learn before studying each topic?
5. Which tools should I learn at each stage?
6. Which tools should I practise?
7. Which exercises should I complete?
8. What projects should I build after learning each concept?
9. Which certifications should I obtain and at what stage?
10. Which free and paid resources should I use?
11. At which stage can I start earning through bug bounty, freelancing and other opportunities?
12. What can AI do in each cybersecurity domain?
13. How can AI assist with research, implementation and security analysis?
14. What are the limitations of AI?
15. What is required to become an expert, architect or researcher in each specialisation?

The platform must provide answers through structured research, interactive visualisation and personalised learning workflows.

## 3. WEBSITE DESIGN AND USER EXPERIENCE

Create a premium, modern, technically sophisticated interface.

Design direction:

- Professional cybersecurity research platform.
- Dark-first interface with optional light mode.
- Rich visual hierarchy.
- Modern typography.
- Carefully designed cards and panels.
- Interactive graphs and diagrams.
- Smooth but restrained animations.
- Responsive desktop, tablet and mobile layouts.
- Excellent readability for long technical content.

Avoid:
- Generic admin dashboard appearance.
- Excessive neon effects.
- Unnecessary animations.
- Overcrowded screens.
- Excessive decorative cybersecurity imagery.
- Static cards that do not perform meaningful actions.

The design should feel like a combination of a professional research workspace, knowledge graph explorer and advanced learning management platform.

## 4. MAIN WEBSITE NAVIGATION

Create the following primary sections.

### A. Command Centre / Dashboard

Create an overview of the entire learning ecosystem.

Display:

- Overall learning progress.
- Current learning level.
- Current cybersecurity branch.
- Current topic.
- Completed concepts.
- Pending prerequisites.
- Projects completed.
- Certifications obtained.
- Upcoming recommended learning activities.
- Research updates.
- AI research activity.
- Learning statistics.
- Recommended next action.

Include a visual representation of the learner's journey from beginner to expert.

All statistics must be calculated from actual saved data, not hardcoded numbers.

### B. Cybersecurity Mind Map

THIS IS THE MOST IMPORTANT FEATURE OF THE WEBSITE.

Build a complete, interactive cybersecurity knowledge mind map.

The central node should be:

CYBERSECURITY

It should branch into every major cybersecurity domain identified in Prompt.txt.

For example:

CYBERSECURITY
- Foundations
- Network Security
- System Security
- Offensive Security
- Defensive Security
- Application Security
- Cloud Security
- Cryptography
- Hardware Security
- IoT Security
- OT/ICS Security
- AI & Cybersecurity
- Digital Forensics
- Threat Intelligence
- Defence Cybersecurity
- Emerging Technologies
- Additional researched specialisations

Every branch must expand into its subbranches.

Every subbranch must expand into individual topics.

Every individual topic must connect to its prerequisites, tools, exercises, projects, certifications and advanced specialisations.

#### Mind Map Interactions

Implement:

1. Expand and collapse nodes.
2. Zoom in and zoom out.
3. Pan across the knowledge graph.
4. Drag nodes where appropriate.
5. Search for any branch or topic.
6. Highlight selected branches.
7. Display parent-child relationships.
8. Display prerequisite relationships.
9. Display connections between different branches.
10. Highlight completed topics.
11. Highlight currently learning topics.
12. Highlight locked topics whose prerequisites are incomplete.
13. Highlight recommended next topics.
14. Filter by difficulty and learning level.
15. Filter by career specialisation.
16. Filter by AI-related topics.
17. Reset graph view.
18. Fit the complete graph to the screen.
19. Open a detailed topic panel by selecting a node.

Use different visual states for:

- Not started.
- Learning.
- Completed.
- Needs revision.
- Locked by prerequisites.

Do not use colour alone; provide labels or icons as well.

#### Mind Map Views

Create multiple ways to explore the knowledge graph:

- Complete Cybersecurity Map.
- Foundations Map.
- Offensive Security Map.
- Defensive Security Map.
- AI & Cybersecurity Map.
- Cloud Security Map.
- Defence Cybersecurity Map.
- Career Specialisation Map.
- Certification Dependency Map.

Allow switching between these views without losing the underlying knowledge structure.

#### Critical Mind Map Requirement

The mind map must be data-driven.

Do not manually hardcode a small demonstration graph.

All researched branches, subbranches and topics must be represented through a structured knowledge graph stored in the database.

The graph must support future expansion without redesigning the entire application.

### C. Complete Learning Roadmap

Create a detailed level-based roadmap.

Levels should be derived from Prompt.txt and expanded when necessary.

Each level must contain:

- Learning objectives.
- Required knowledge.
- Prerequisite topics.
- Concepts to master.
- Tools to study.
- Practical exercises.
- Projects.
- Assessments.
- Recommended resources.
- Certifications.
- Completion criteria.
- Next eligible learning level.

Do not impose a fixed completion deadline.

Learning progression must depend on demonstrated mastery.

### D. Topic Explorer

Create a searchable database of all cybersecurity topics.

Every topic must have an individual detailed page.

Use the following structure:

**1. Topic Overview**
- Topic name.
- Definition.
- Difficulty.
- Cybersecurity branch.
- Learning level.
- Why it matters.
- Real-world applications.

**2. Prerequisites**
- Required previous topics.
- Recommended knowledge.
- Mathematical requirements.
- Programming requirements.
- Architecture concepts.
- Links to prerequisite topic pages.

**3. Concept Learning**
- Detailed explanation.
- Internal working principles.
- Architecture.
- Diagrams.
- Real-world examples.
- Security implications.
- Common misconceptions.

**4. Tools**
- Tool name.
- Purpose.
- Installation requirements.
- How it works.
- What to practise.
- Free or paid.
- Official documentation.

**5. Practical Exercises**
- Beginner exercises.
- Intermediate exercises.
- Advanced exercises.
- Independent challenges.

**6. Projects**
- Project problem statement.
- Objective.
- Prerequisites.
- Architecture.
- Components.
- Required tools.
- AI-assisted implementation possibilities.
- Testing requirements.
- Expected deliverables.

**7. Certifications**
- Relevant certifications.
- Recommended stage.
- Prerequisites.
- Examination details.
- Official links.

**8. Resources**
- Free courses.
- Paid courses.
- Videos.
- Documentation.
- Research papers.
- Practical labs.

**9. AI Integration**
- What AI can do for this topic.
- What tasks can be automated.
- How AI assists professionals.
- AI limitations.
- Relevant AI tools.
- AI-assisted exercises.
- Advanced AI research possibilities.

**10. Mastery Assessment**
- Knowledge questions.
- Architecture questions.
- Scenario-based questions.
- Practical challenges.
- Completion criteria.

**11. Advanced Path**
- Next topics.
- Advanced specialisations.
- Research directions.
- Related branches.

Every topic page must be connected to the relevant knowledge graph nodes.

### E. AI Research Centre

Build an AI-powered research workspace.

The AI must be able to research cybersecurity topics using reliable external sources.

Provide research functions for:

- Research an entire cybersecurity branch.
- Research a subbranch.
- Research an individual concept.
- Find prerequisites.
- Find relevant tools.
- Discover certifications.
- Discover free resources.
- Discover paid resources.
- Research career opportunities.
- Discover earning opportunities.
- Research AI applications.
- Discover emerging technologies.
- Find research papers.
- Compare different technologies.

#### AI Research Workflow

The AI should:

1. Understand the selected research subject.
2. Identify its subtopics.
3. Discover prerequisite concepts.
4. Search authoritative sources.
5. Analyse the information.
6. Compare multiple sources.
7. Identify outdated information.
8. Verify relevant facts.
9. Organise findings.
10. Generate structured topic records.
11. Identify connections to existing topics.
12. Propose updates to the knowledge graph.
13. Preserve source citations.
14. Flag uncertain information.

Never allow AI to silently overwrite existing research.

New findings must be reviewed before becoming part of the permanent knowledge base, unless the user explicitly enables trusted automatic updates.

Provide a research history with source URLs, dates and research status.

### F. AI + Cybersecurity Explorer

Create a dedicated section explaining how AI applies to every cybersecurity branch.

For each branch, show:

- Traditional working methodology.
- AI-assisted methodology.
- Available AI capabilities.
- Automation possibilities.
- Human responsibilities.
- AI limitations.
- Relevant AI tools.
- Required AI knowledge.
- Practical projects.
- Advanced research possibilities.

Include a comparison view:

Traditional Cybersecurity vs AI-Assisted Cybersecurity.

Allow selecting a cybersecurity branch and viewing its AI integration opportunities.

### G. Tools Laboratory

Create a searchable cybersecurity tools database.

Organise tools by:

- Cybersecurity branch.
- Learning level.
- Purpose.
- Free or paid.
- Operating system.
- Required prerequisites.

Each tool must have:

- Description.
- Use cases.
- Installation guide.
- Official documentation.
- Prerequisite concepts.
- Guided exercises.
- Independent challenges.
- Related projects.
- Alternatives.

Include a personal tool-learning tracker.

Do not confuse knowing a tool's name with being proficient in it.

### H. Certification Centre

Create a complete certification database.

Organise certifications by:

- Beginner.
- Intermediate.
- Advanced.
- Expert.
- Specialist.
- AI security.
- Cloud security.
- Offensive security.
- Defensive security.
- Governance and management.

Each certification must display:

- Full name.
- Provider.
- Relevant branch.
- Recommended learning level.
- Prerequisites.
- Difficulty.
- Exam format.
- Cost.
- Renewal requirements.
- Official URL.
- Career relevance.
- Preparation resources.

Add:
- Certification progression map.
- Certification comparison.
- Obtained certifications tracker.
- Planned certifications.
- Budget estimation.
- Renewal reminders.

Verify current certification details using official provider sources.

### I. Learning Resources Library

Create a central learning resource library.

Separate resources into:

- Free.
- Freemium.
- Paid.
- University courses.
- YouTube.
- Official documentation.
- Research papers.
- Practical laboratories.
- Certification preparation.

Provide search, filtering, bookmarking and completion tracking.

Every resource must link to relevant topics and branches.

Show when resource availability or pricing was last verified.

### J. Project Studio

Create a project management and practical learning section.

Projects must be connected to topics and learning levels.

Every project should have:

- Project name.
- Problem statement.
- Objective.
- Prerequisites.
- Architecture.
- Required tools.
- Project stages.
- Exercises.
- Testing methodology.
- Deliverables.
- Assessment rubric.
- GitHub repository link.
- Project status.

Project states:

- Not started.
- Planning.
- In progress.
- Testing.
- Completed.
- Needs improvement.

Include beginner-to-research-level projects.

Prioritise architectural understanding and meaningful security outcomes.

### K. Career & Earning Centre

Create a section for cybersecurity career and earning opportunities.

Include:

- Bug bounty.
- Vulnerability disclosure.
- Freelancing.
- Penetration testing.
- SOC roles.
- Security research.
- Cloud security.
- AI security.
- Security consulting.
- Digital forensics.
- Research positions.
- Defence R&D.

For every opportunity, display:

- Prerequisite knowledge.
- Recommended learning stage.
- Required tools.
- Practical experience.
- Portfolio expectations.
- Platforms and official opportunity links.
- Typical earning model.
- Risks and limitations.
- Readiness assessment.

Create a readiness tracker to help determine when I am prepared to attempt an opportunity.

Do not imply that completing a course or certificate guarantees earnings.

### L. Defence & National Security Centre

Create a dedicated section for defence-oriented cybersecurity research.

Include:

- Military cyber defence.
- Secure communication.
- Critical infrastructure.
- Satellite security.
- Aerospace cybersecurity.
- Embedded security.
- Firmware security.
- Industrial control systems.
- AI security in defence.
- Autonomous systems.
- Cryptography.
- Cyber resilience.
- Threat intelligence.
- Digital forensics.

Connect every area to its prerequisites, projects, tools, certifications and research opportunities.

Use publicly available information only.

### M. Progress & Mastery Tracker

Track progress at the individual topic level.

Record:

- Topic.
- Branch.
- Learning level.
- Start date.
- Completion date.
- Time spent.
- Resources completed.
- Exercises completed.
- Project status.
- Assessment results.
- Mastery level.
- Revision status.
- Notes.
- Next recommended topic.

Do not mark a topic complete merely because the learner opened its page.

Completion must depend on the defined assessment criteria.

Include:
- Learning history.
- Progress charts.
- Branch-wise progress.
- Level-wise progress.
- Project statistics.
- Certification progress.
- Knowledge gaps.
- Revision queue.

### N. AI Learning Assistant

Create an integrated AI assistant.

The assistant must understand the platform's knowledge graph and the learner's progress.

It should be capable of:

- Explaining a selected concept.
- Teaching prerequisites.
- Creating exercises.
- Evaluating answers.
- Explaining incorrect answers.
- Generating architecture diagrams.
- Reviewing project architecture.
- Suggesting projects.
- Comparing tools.
- Helping analyse security reports.
- Explaining AI-generated code.
- Identifying knowledge gaps.
- Recommending the next topic.

Important learning rule:

The AI must not encourage skipping prerequisites.

When I select an advanced topic without completing its foundations, show the missing prerequisite path.

Allow the learner to ask questions without automatically changing completion status.

## 5. INTERACTIVE KNOWLEDGE GRAPH ARCHITECTURE

Implement a proper knowledge graph, not a decorative mind map.

Each knowledge node should contain:

- Unique ID.
- Name.
- Description.
- Node type.
- Parent ID.
- Learning level.
- Difficulty.
- Branch.
- Prerequisite IDs.
- Related topic IDs.
- Tools.
- Resources.
- Exercises.
- Projects.
- Certifications.
- AI capabilities.
- Research references.
- Completion status.

Relationships must support:

- Parent-child.
- Requires prerequisite.
- Related to.
- Part of.
- Specialises into.
- Uses tool.
- Practised through.
- Leads to certification.
- Leads to career.
- Uses AI.

The graph must be capable of showing multiple relationships without creating duplicate topic nodes.

Support circular-dependency detection and validation.

Provide an option to export the graph data.

## 6. AI RESEARCH AND DATA QUALITY

Research must be conducted using current and trustworthy information.

Prioritise:

- Official technical documentation.
- OWASP.
- NIST.
- MITRE.
- CISA.
- ENISA.
- CERT-In.
- Government institutions.
- University publications.
- Recognised research journals.
- Official certification providers.
- Reputable cybersecurity training organisations.

For each researched record, store:

- Source title.
- Source URL.
- Publisher.
- Publication date, if available.
- Last verified date.
- Research date.
- Source type.
- Confidence.
- Relevant claims.

Never fabricate certifications, courses, tools, prices or source URLs.

Separate verified information from recommendations and emerging research.

Provide source citations on individual topic pages.

## 7. TECHNICAL ARCHITECTURE

Before coding, design a scalable architecture.

Choose an appropriate technology stack based on the requirements.

Suggested technologies to evaluate:

Frontend:
- React.
- Next.js.
- TypeScript.
- Tailwind CSS.

Visualisation:
- React Flow, Cytoscape.js, D3.js or another suitable graph visualisation library.

Backend:
- Next.js API routes or a separate backend.
- Python FastAPI where AI research and processing require it.

Database:
- PostgreSQL.
- Supabase as an option.
- Graph-compatible relational schema or a dedicated graph database if justified.

AI:
- LLM API integration.
- Research/search integration.
- Structured output generation.
- Retrieval-augmented generation where appropriate.

Authentication:
- Secure user authentication.
- Protected personal learning data.

File handling:
- Research documents.
- Exportable reports.
- PDF generation.

Do not select technologies blindly.

Explain the architecture and trade-offs before implementation.

## 8. DATABASE AND DATA MANAGEMENT

Design the database around:

- Users.
- Knowledge branches.
- Topics.
- Knowledge graph nodes.
- Relationships.
- Prerequisites.
- Learning levels.
- Tools.
- Certifications.
- Resources.
- Exercises.
- Projects.
- Assessments.
- Research records.
- Citations.
- Learning progress.
- Bookmarks.
- Personal notes.
- AI conversations.
- Research history.

Avoid storing the entire roadmap in one enormous JSON field.

Use structured, validated data models.

Support future expansion of cybersecurity branches without requiring database redesign.

## 9. PDF AND REPORT GENERATION

Allow generating reports from the website.

Include:

- Complete cybersecurity roadmap.
- Branch-wise roadmap.
- Individual topic reports.
- Prerequisite reports.
- Tool learning reports.
- Certification reports.
- AI integration reports.
- Project reports.
- Career reports.
- Learning progress reports.

PDF reports must include diagrams, source references, tables and clickable links.

Allow exporting the complete knowledge tree and selected branches.

## 10. FUNCTIONAL REQUIREMENTS

All visible controls must work.

Implement:

- Search.
- Filters.
- Graph interactions.
- Topic navigation.
- Learning status updates.
- Progress tracking.
- Personal notes.
- Bookmarks.
- Resource tracking.
- Project tracking.
- Certification tracking.
- AI research.
- AI assistant.
- PDF export.
- Data export.
- Authentication.
- Persistent storage.

Do not build non-functional buttons or decorative interactions.

Do not display fake progress, fake research results or fabricated certifications.

## 11. DEVELOPMENT PROCESS

Follow this sequence.

### Phase 1: Analyse

1. Read Prompt.txt completely.
2. Extract all requirements.
3. Identify all cybersecurity branches.
4. Identify functional requirements.
5. Identify data requirements.
6. Identify AI research requirements.
7. Identify the mind map requirements.
8. Identify possible technical challenges.

### Phase 2: Research

1. Research the cybersecurity knowledge taxonomy.
2. Identify branches and subbranches.
3. Build prerequisite relationships.
4. Research tools and technologies.
5. Research certifications.
6. Research learning resources.
7. Research AI integration possibilities.
8. Research career and earning opportunities.
9. Validate information against reliable sources.

### Phase 3: Architecture

Produce:
- System architecture.
- Database schema.
- Knowledge graph schema.
- AI research workflow.
- API structure.
- Authentication design.
- Frontend architecture.
- PDF generation architecture.

### Phase 4: UI/UX

Create the full design system and page layouts.

Prioritise the interactive mind map and topic explorer.

### Phase 5: Implementation

Develop the actual website with functional backend, database, research integration and AI assistant.

### Phase 6: Data Population

Populate the website with researched, structured cybersecurity knowledge.

Do not leave the application with only a handful of sample topics.

### Phase 7: Testing

Test:

- Mind map expansion and navigation.
- Prerequisite relationships.
- Search.
- Topic pages.
- Data persistence.
- AI research.
- Citation handling.
- Progress tracking.
- Authentication.
- PDF exports.
- Responsive design.

### Phase 8: Final Delivery

Provide:

- Working application.
- Source code.
- Database schema and migrations.
- Environment variable documentation.
- Setup instructions.
- AI integration instructions.
- Research source documentation.
- Testing report.
- Deployment instructions.

## 12. NON-NEGOTIABLE REQUIREMENTS

1. Prompt.txt is the primary curriculum specification.
2. The website must be interactive.
3. The mind map is a central feature, not an optional visual.
4. Every major branch must have expandable subbranches.
5. Individual topics must contain prerequisite information.
6. AI research must produce structured and cited results.
7. The platform must support continuous expansion.
8. Progress must be stored persistently.
9. AI must understand the knowledge graph.
10. Every concept must connect to exercises and projects.
11. Tools and certifications must be mapped to learning levels.
12. AI capabilities must be mapped across cybersecurity branches.
13. The website must support PDF export.
14. The system must not fabricate research or progress.
15. Do not compromise functionality for visual appearance.

## 13. FINAL OBJECTIVE

Build a complete, functioning AI-powered cybersecurity knowledge and learning platform.

I should be able to open the website, explore the entire cybersecurity field through a mind map, select any branch, understand its prerequisites, study the concepts, discover tools, practise exercises, complete projects, obtain relevant certifications, explore earning opportunities and progress towards expert-level specialisation.

The AI research system must continuously help expand and improve the knowledge base.

This is intended to become my long-term cybersecurity research and learning environment.

Do not stop after creating a prototype or landing page.

Build the actual application, connect the necessary services, populate the knowledge base, test the interactions and deliver a working system.