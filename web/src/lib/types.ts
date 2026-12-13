export type MasteryLevel = 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6';

export type TopicStatus =
  | 'not_started'
  | 'learning'
  | 'completed'
  | 'needs_revision'
  | 'locked';

export interface Branch {
  id: string;
  code: string;
  slug: string;
  title: string;
  description: string;
}

export interface Topic {
  id: string;
  branchCode: string;
  subbranchTitle: string;
  slug: string;
  title: string;
  level: MasteryLevel;
  architectureSummary: string;
  prerequisites: string[]; // topic IDs
  tools: string[];
  exercises: string[];
  projects: string[];
  certifications: string[];
  aiCapabilities: string;
  aiLimitations: string;
  isAiRelated: boolean;
  isDefenceRelated: boolean;
}

export interface GraphNodeData {
  id: string;
  label: string;
  nodeType: 'root' | 'branch' | 'topic';
  branchCode?: string;
  level?: MasteryLevel;
  status: TopicStatus;
  viewTags: string[];
}

export interface GraphEdgeData {
  id: string;
  source: string;
  target: string;
  edgeType: 'parent_child' | 'prerequisite' | 'cross_branch';
}
