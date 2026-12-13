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
  subbranches: string[];
}

export interface ResourceLink {
  title: string;
  url: string;
  type: 'docs' | 'course' | 'paper' | 'lab' | 'book';
}

export interface ToolEntry {
  name: string;
  category: string;
  installHint: string;
  usageUrl: string;
}

export interface AssessmentQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Topic {
  id: string;
  branchCode: string;
  subbranchTitle: string;
  slug: string;
  title: string;
  level: MasteryLevel;
  definition: string;
  learningObjectives: string[];
  prerequisites: string[];
  prerequisiteRationale: string;
  relatedTopics: string[];
  mathPrerequisites: string[];
  programmingPrerequisites: string[];
  architectureSummary: string;
  internalWorkingPrinciples: string;
  detailedExplanation: string;
  tools: ToolEntry[];
  freeResources: ResourceLink[];
  paidResources: ResourceLink[];
  guidedExercises: string[];
  independentExercises: string[];
  advancedChallenges: string[];
  practicalProjects: string[];
  aiCapabilities: string;
  aiLimitations: string;
  certifications: string[];
  assessmentQuestions: AssessmentQuestion[];
  masteryCriteria: string;
  advancedTopics: string[];
  researchOpportunities: string[];
  isAiRelated: boolean;
  isDefenceRelated: boolean;
}

export interface GraphNodeData {
  id: string;
  label: string;
  nodeType: 'root' | 'branch' | 'subbranch' | 'topic';
  branchCode?: string;
  subbranchTitle?: string;
  slug?: string;
  level?: MasteryLevel;
  status: TopicStatus;
  viewTags: string[];
}

export interface GraphEdgeData {
  id: string;
  source: string;
  target: string;
  edgeType: 'belongs_to' | 'subbranch_of' | 'requires' | 'related_to';
}
