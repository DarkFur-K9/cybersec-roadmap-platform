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

export type ResourceCategory =
  | 'video'
  | 'course'
  | 'docs'
  | 'book'
  | 'lab'
  | 'paper'
  | 'tool'
  | 'assessment'
  | 'project'
  | 'certification';

export type ResourceDifficulty =
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'
  | 'Expert'
  | 'Research';

export type ResourceCostCategory =
  | 'free'
  | 'free_registration'
  | 'free_paid_certificate'
  | 'freemium'
  | 'paid'
  | 'institutional';

export type ResourceVerificationStatus =
  | 'verified_live'
  | 'verified_reference'
  | 'needs_check'
  | 'unavailable';

export interface LearningResource {
  id: string;
  topicIds: string[];
  branchCodes: string[];
  title: string;
  url: string;
  provider: string;
  category: ResourceCategory;
  difficulty: ResourceDifficulty;
  costCategory: ResourceCostCategory;
  approxCost?: string;
  language: string;
  description: string;
  prerequisites: string;
  learningOutcomes: string[];
  relevance: string;
  studyOrder: number;
  hasPracticalExercises: boolean;
  verificationStatus: ResourceVerificationStatus;
  lastVerified: string;
  accountRequired?: boolean;
}

export interface UserResourceProgress {
  status: 'not_started' | 'learning' | 'completed';
  bookmarked: boolean;
  notes: string;
  lastAccessedAt?: string;
}

export interface CertificationInfo {
  code: string;
  name: string;
  provider: string;
  level: MasteryLevel;
  branchCodes: string[];
  officialUrl: string;
  objectivesUrl?: string;
  prerequisites: string;
  costNote: string;
  validity: string;
  lastVerified: string;
}

export interface ResourceCoverageStats {
  totalTopics: number;
  topicsWithAnyResource: number;
  topicsWithVideo: number;
  topicsWithCourse: number;
  topicsWithDocs: number;
  topicsWithBook: number;
  topicsWithLab: number;
  topicsWithPaper: number;
  topicsWithTool: number;
  topicsWithAssessment: number;
  topicsWithProject: number;
  topicsWithCertification: number;
  topicsFullyCovered: number;
  topicsNeedingResearch: number;
  totalResources: number;
  uniqueUrls: number;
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
