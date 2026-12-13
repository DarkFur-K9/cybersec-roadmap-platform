-- Phase 3: Normalized PostgreSQL + Knowledge Graph Schema
-- Supports extensible branches, prerequisite DAG, progress tracking, AI research, and citations.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Users
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  display_name TEXT,
  role TEXT NOT NULL DEFAULT 'learner',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Learning Levels (L1 - L6)
CREATE TABLE IF NOT EXISTS learning_levels (
  id SERIAL PRIMARY KEY,
  code TEXT UNIQUE NOT NULL, -- L1..L6
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INT NOT NULL
);

-- 3. Knowledge Branches (A - L, extensible)
CREATE TABLE IF NOT EXISTS branches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Subbranches
CREATE TABLE IF NOT EXISTS subbranches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id UUID NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
  code TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

-- 5. Topics
CREATE TABLE IF NOT EXISTS topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subbranch_id UUID NOT NULL REFERENCES subbranches(id) ON DELETE CASCADE,
  level_id INT REFERENCES learning_levels(id),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  architecture_summary TEXT NOT NULL,
  internal_logic TEXT,
  ai_capabilities TEXT,
  ai_limitations TEXT,
  is_ai_related BOOLEAN NOT NULL DEFAULT false,
  is_defence_related BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Knowledge Graph Nodes & Edges
CREATE TABLE IF NOT EXISTS graph_nodes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  node_type TEXT NOT NULL CHECK (node_type IN ('root', 'branch', 'subbranch', 'topic', 'certification', 'tool')),
  ref_id UUID, -- references branches.id, subbranches.id, topics.id, etc.
  label TEXT NOT NULL,
  view_tags TEXT[] NOT NULL DEFAULT '{}', -- e.g., {'complete', 'offensive', 'ai'}
  pos_x DOUBLE PRECISION,
  pos_y DOUBLE PRECISION
);

CREATE TABLE IF NOT EXISTS graph_edges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_node_id UUID NOT NULL REFERENCES graph_nodes(id) ON DELETE CASCADE,
  target_node_id UUID NOT NULL REFERENCES graph_nodes(id) ON DELETE CASCADE,
  edge_type TEXT NOT NULL CHECK (edge_type IN ('parent_child', 'prerequisite', 'cross_branch', 'tool_link', 'cert_link')),
  UNIQUE (source_node_id, target_node_id, edge_type),
  CHECK (source_node_id <> target_node_id)
);

-- 7. Tools, Certifications, Resources, Exercises, Projects
CREATE TABLE IF NOT EXISTS tools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  level_id INT REFERENCES learning_levels(id),
  description TEXT NOT NULL,
  official_url TEXT
);

CREATE TABLE IF NOT EXISTS topic_tools (
  topic_id UUID NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  tool_id UUID NOT NULL REFERENCES tools(id) ON DELETE CASCADE,
  PRIMARY KEY (topic_id, tool_id)
);

CREATE TABLE IF NOT EXISTS certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  provider TEXT NOT NULL,
  level_id INT REFERENCES learning_levels(id),
  official_url TEXT,
  exam_objectives_url TEXT,
  prerequisites TEXT,
  approx_cost TEXT,
  validity_period TEXT,
  last_verified DATE
);

CREATE TABLE IF NOT EXISTS resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  url TEXT UNIQUE NOT NULL,
  provider TEXT NOT NULL,
  resource_type TEXT NOT NULL CHECK (resource_type IN (
    'video', 'course', 'docs', 'book', 'lab', 'paper', 'tool', 'assessment', 'project', 'certification'
  )),
  difficulty TEXT NOT NULL CHECK (difficulty IN (
    'Beginner', 'Intermediate', 'Advanced', 'Expert', 'Research'
  )),
  cost_category TEXT NOT NULL CHECK (cost_category IN (
    'free', 'free_registration', 'free_paid_certificate', 'freemium', 'paid', 'institutional'
  )),
  approx_cost TEXT,
  language TEXT NOT NULL DEFAULT 'English',
  description TEXT NOT NULL,
  prerequisites TEXT,
  learning_outcomes TEXT[] NOT NULL DEFAULT '{}',
  relevance TEXT,
  study_order INT NOT NULL DEFAULT 1,
  has_practical_exercises BOOLEAN NOT NULL DEFAULT false,
  verification_status TEXT NOT NULL DEFAULT 'verified_well_known' CHECK (
    verification_status IN ('verified_live', 'verified_well_known', 'needs_check', 'unavailable')
  ),
  last_verified DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Many-to-many mapping between resources and topics
CREATE TABLE IF NOT EXISTS resource_topics (
  resource_id UUID NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  topic_id UUID NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  PRIMARY KEY (resource_id, topic_id)
);

-- Per-user resource tracking, bookmarks, and personal notes
CREATE TABLE IF NOT EXISTS user_resource_progress (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  resource_id UUID NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'learning', 'completed')),
  is_bookmarked BOOLEAN NOT NULL DEFAULT false,
  notes TEXT,
  last_accessed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, resource_id)
);

CREATE TABLE IF NOT EXISTS exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  instructions TEXT NOT NULL,
  difficulty TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  architecture_brief TEXT NOT NULL,
  deliverables TEXT NOT NULL
);

-- 8. User Progress, Notes, Bookmarks
CREATE TABLE IF NOT EXISTS user_progress (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id UUID NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('not_started', 'learning', 'completed', 'needs_revision')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, topic_id)
);

CREATE TABLE IF NOT EXISTS notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id UUID NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookmarks (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id UUID NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, topic_id)
);

-- 9. AI Research, Citations & Conversations
CREATE TABLE IF NOT EXISTS research_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID REFERENCES topics(id) ON DELETE SET NULL,
  query TEXT NOT NULL,
  structured_output JSONB NOT NULL,
  validation_status TEXT NOT NULL DEFAULT 'pending_review' CHECK (validation_status IN ('pending_review', 'verified', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS citations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  research_record_id UUID REFERENCES research_records(id) ON DELETE CASCADE,
  topic_id UUID REFERENCES topics(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  source_type TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id UUID REFERENCES topics(id) ON DELETE SET NULL,
  messages JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
