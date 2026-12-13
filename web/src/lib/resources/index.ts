import { TOPICS } from '../knowledge-data';
import {
  CertificationInfo,
  LearningResource,
  ResourceCategory,
  ResourceCostCategory,
  ResourceCoverageStats,
} from '../types';
import { RESOURCES_APPLIED } from './catalog-applied';
import { RESOURCES_CORE } from './catalog-core';
import { RESOURCES_EXPANSION } from './catalog-expansion';
import { RESOURCES_SPECIALIZED } from './catalog-specialized';

export const LEARNING_RESOURCES: LearningResource[] = [
  ...RESOURCES_CORE,
  ...RESOURCES_APPLIED,
  ...RESOURCES_SPECIALIZED,
  ...RESOURCES_EXPANSION,
];

export const CERTIFICATIONS_CATALOG: CertificationInfo[] = [
  {
    code: 'ISC2-CC',
    name: 'Certified in Cybersecurity (CC)',
    provider: 'ISC2',
    level: 'L1',
    branchCodes: ['A', 'B', 'C'],
    officialUrl: 'https://www.isc2.org/certifications/cc',
    prerequisites: 'None (entry-level)',
    costNote: 'Check official site (ISC2 periodically offers 1M Certified promotional access)',
    validity: '3 years (with CPEs & annual fee)',
    lastVerified: '2026-12-13',
  },
  {
    code: 'SEC+',
    name: 'CompTIA Security+ (SY0-701)',
    provider: 'CompTIA',
    level: 'L2',
    branchCodes: ['A', 'B', 'C', 'E'],
    officialUrl: 'https://www.comptia.org/certifications/security',
    objectivesUrl: 'https://www.comptia.org/training/resources/exam-objectives',
    prerequisites: 'Network+ & 2 yrs IT security recommended (not mandatory)',
    costNote: 'Paid exam voucher — check official regional pricing',
    validity: '3 years',
    lastVerified: '2026-12-13',
  },
  {
    code: 'BTL1',
    name: 'Blue Team Level 1 (BTL1)',
    provider: 'Security Blue Team',
    level: 'L3',
    branchCodes: ['B', 'C', 'E'],
    officialUrl: 'https://www.securityblue.team/certifications/blue-team-level-1',
    prerequisites: 'Basic networking & security fundamentals',
    costNote: 'Paid training + 24-hr practical exam — check official site',
    validity: 'Lifetime (verify current policy on site)',
    lastVerified: '2026-12-13',
  },
  {
    code: 'BSCP',
    name: 'Burp Suite Certified Practitioner',
    provider: 'PortSwigger',
    level: 'L3',
    branchCodes: ['D', 'F'],
    officialUrl: 'https://portswigger.net/web-security/certification',
    prerequisites: 'PortSwigger Web Security Academy labs + Burp Suite Pro license',
    costNote: 'Paid exam — check official site',
    validity: 'Check official site for current validity policy',
    lastVerified: '2026-12-13',
  },
  {
    code: 'OSCP',
    name: 'OffSec Certified Professional (PEN-200)',
    provider: 'OffSec',
    level: 'L4',
    branchCodes: ['D'],
    officialUrl: 'https://www.offsec.com/courses/pen-200/',
    prerequisites: 'TCP/IP, Linux/Windows CLI, scripting & web/AD fundamentals',
    costNote: 'Paid course + 24-hr practical exam — check official site',
    validity: 'Does not expire',
    lastVerified: '2026-12-13',
  },
  {
    code: 'CKS',
    name: 'Certified Kubernetes Security Specialist',
    provider: 'CNCF / Linux Foundation',
    level: 'L4',
    branchCodes: ['F', 'G'],
    officialUrl: 'https://training.linuxfoundation.org/certification/certified-kubernetes-security-specialist/',
    prerequisites: 'Active CKA (Certified Kubernetes Administrator) required',
    costNote: 'Paid performance-based exam — check official site',
    validity: '2 years',
    lastVerified: '2026-12-13',
  },
  {
    code: 'AWS-SEC',
    name: 'AWS Certified Security — Specialty',
    provider: 'Amazon Web Services',
    level: 'L4',
    branchCodes: ['G'],
    officialUrl: 'https://aws.amazon.com/certification/certified-security-specialty/',
    prerequisites: 'Hands-on AWS workload & IAM security experience recommended',
    costNote: 'Paid exam — check official AWS pricing',
    validity: '3 years',
    lastVerified: '2026-12-13',
  },
  {
    code: 'CISSP',
    name: 'Certified Information Systems Security Professional',
    provider: 'ISC2',
    level: 'L5',
    branchCodes: ['B', 'C', 'F', 'G', 'H', 'L'],
    officialUrl: 'https://www.isc2.org/certifications/cissp',
    prerequisites: '5 years cumulative paid work experience in 2+ domains (or 4 yrs with degree/approved cert)',
    costNote: 'Paid exam + annual maintenance fee — check official site',
    validity: '3 years',
    lastVerified: '2026-12-13',
  },
  {
    code: 'SABSA',
    name: 'SABSA Chartered Security Architect',
    provider: 'SABSA Institute',
    level: 'L6',
    branchCodes: ['L', 'B', 'F'],
    officialUrl: 'https://sabsa.org/',
    prerequisites: 'Enterprise security architecture experience',
    costNote: 'Paid accredited training & exam — check official site',
    validity: 'Check official site',
    lastVerified: '2026-12-13',
  },
];

export const COST_LABELS: Record<ResourceCostCategory, { label: string; color: string }> = {
  free: { label: 'Completely Free', color: '#10B981' },
  free_registration: { label: 'Free (Registration)', color: '#34D399' },
  free_paid_certificate: { label: 'Free (Paid Certificate)', color: '#38BDF8' },
  freemium: { label: 'Freemium', color: '#F59E0B' },
  paid: { label: 'Paid', color: '#F43F5E' },
  institutional: { label: 'Academic / Institutional', color: '#A78BFA' },
};

export const CATEGORY_LABELS: Record<ResourceCategory, string> = {
  video: 'Video Lessons',
  course: 'Structured Courses',
  docs: 'Official Documentation',
  book: 'Books & Reading',
  lab: 'Hands-on Labs',
  paper: 'Research Papers',
  tool: 'Tools & Software',
  assessment: 'Practice & Assessments',
  project: 'Projects',
  certification: 'Certifications',
};

export function getResourcesForTopic(topicId: string): LearningResource[] {
  return LEARNING_RESOURCES.filter((r) => r.topicIds.includes(topicId)).sort(
    (a, b) => a.studyOrder - b.studyOrder
  );
}

export function getCertificationsForTopic(topicBranchCode: string, topicCertNames: string[]): CertificationInfo[] {
  return CERTIFICATIONS_CATALOG.filter(
    (c) =>
      c.branchCodes.includes(topicBranchCode) ||
      topicCertNames.some((n) => c.name.toLowerCase().includes(n.toLowerCase()) || c.code.toLowerCase().includes(n.toLowerCase()))
  );
}

export function getCoverageStats(): ResourceCoverageStats {
  const uniqueUrls = new Set(LEARNING_RESOURCES.map((r) => r.url));
  let topicsWithAnyResource = 0;
  let topicsWithVideo = 0;
  let topicsWithCourse = 0;
  let topicsWithDocs = 0;
  let topicsWithBook = 0;
  let topicsWithLab = 0;
  let topicsWithPaper = 0;
  let topicsWithTool = 0;
  let topicsWithAssessment = 0;
  let topicsWithProject = 0;
  let topicsWithCertification = 0;
  let topicsFullyCovered = 0;

  for (const t of TOPICS) {
    const res = getResourcesForTopic(t.id);
    const cats = new Set(res.map((r) => r.category));
    const hasAny = res.length > 0 || t.tools.length > 0;
    const hasVideo = cats.has('video');
    const hasCourse = cats.has('course');
    const hasDocs = cats.has('docs') || t.freeResources.length > 0;
    const hasBook = cats.has('book');
    const hasLab = cats.has('lab') || t.guidedExercises.length > 0;
    const hasPaper = cats.has('paper');
    const hasTool = cats.has('tool') || t.tools.length > 0;
    const hasAssessment = t.assessmentQuestions.length > 0;
    const hasProject = t.practicalProjects.length > 0;
    const hasCert = t.certifications.length > 0;

    if (hasAny) topicsWithAnyResource++;
    if (hasVideo) topicsWithVideo++;
    if (hasCourse) topicsWithCourse++;
    if (hasDocs) topicsWithDocs++;
    if (hasBook) topicsWithBook++;
    if (hasLab) topicsWithLab++;
    if (hasPaper) topicsWithPaper++;
    if (hasTool) topicsWithTool++;
    if (hasAssessment) topicsWithAssessment++;
    if (hasProject) topicsWithProject++;
    if (hasCert) topicsWithCertification++;

    if (hasDocs && hasLab && hasTool && hasAssessment && hasProject && (hasVideo || hasCourse || hasPaper || hasBook)) {
      topicsFullyCovered++;
    }
  }

  return {
    totalTopics: TOPICS.length,
    topicsWithAnyResource,
    topicsWithVideo,
    topicsWithCourse,
    topicsWithDocs,
    topicsWithBook,
    topicsWithLab,
    topicsWithPaper,
    topicsWithTool,
    topicsWithAssessment,
    topicsWithProject,
    topicsWithCertification,
    topicsFullyCovered,
    topicsNeedingResearch: TOPICS.length - topicsFullyCovered,
    totalResources: LEARNING_RESOURCES.length,
    uniqueUrls: uniqueUrls.size,
  };
}
