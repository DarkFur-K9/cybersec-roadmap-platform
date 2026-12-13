import { Topic } from './types';

type TopicSeed = Pick<
  Topic,
  | 'id'
  | 'branchCode'
  | 'subbranchTitle'
  | 'slug'
  | 'title'
  | 'level'
  | 'definition'
  | 'prerequisites'
  | 'prerequisiteRationale'
  | 'architectureSummary'
  | 'internalWorkingPrinciples'
  | 'tools'
  | 'certifications'
  | 'isAiRelated'
  | 'isDefenceRelated'
> &
  Partial<Topic>;

export function defineTopic(seed: TopicSeed): Topic {
  return {
    learningObjectives: seed.learningObjectives ?? [
      `Explain the core architecture and threat model of ${seed.title}.`,
      `Analyse internal mechanisms and identify security failure modes.`,
      `Apply ${seed.tools[0]?.name ?? 'standard tooling'} in a controlled lab environment.`,
    ],
    relatedTopics: seed.relatedTopics ?? [],
    mathPrerequisites: seed.mathPrerequisites ?? ['Boolean logic', 'Basic probability & sets'],
    programmingPrerequisites: seed.programmingPrerequisites ?? ['Python scripting', 'Bash / PowerShell CLI'],
    detailedExplanation:
      seed.detailedExplanation ??
      `${seed.definition} ${seed.architectureSummary} Internally, ${seed.internalWorkingPrinciples}`,
    freeResources: seed.freeResources ?? [
      { title: 'NIST CSRC Glossary & Publications', url: 'https://csrc.nist.gov/publications', type: 'docs' },
      { title: 'MITRE ATT&CK Knowledge Base', url: 'https://attack.mitre.org/', type: 'docs' },
    ],
    paidResources: seed.paidResources ?? [
      { title: 'SANS / OffSec / PortSwigger Specialist Training', url: 'https://www.sans.org/', type: 'course' },
    ],
    guidedExercises: seed.guidedExercises ?? [
      `Follow a structured lab walkthrough using ${seed.tools[0]?.name ?? 'the primary tool'} to observe ${seed.title} behaviour.`,
    ],
    independentExercises: seed.independentExercises ?? [
      `Reproduce a misconfiguration or vulnerability in ${seed.title} and document the root cause.`,
    ],
    advancedChallenges: seed.advancedChallenges ?? [
      `Design a hardened architecture or custom detection/exploit script for ${seed.title}.`,
    ],
    practicalProjects: seed.practicalProjects ?? [
      `Build and document a reproducible lab or automation tool demonstrating ${seed.title}.`,
    ],
    aiCapabilities:
      seed.aiCapabilities ??
      `AI can assist with log triage, configuration review, and drafting test scripts for ${seed.title}.`,
    aiLimitations:
      seed.aiLimitations ??
      `AI cannot replace human verification of live system state, business context, or subtle logic flaws.`,
    assessmentQuestions: seed.assessmentQuestions ?? [
      {
        question: `What is the primary architectural focus of ${seed.title}?`,
        options: [
          seed.architectureSummary.slice(0, 90) + '...',
          'Memorising vendor marketing terminology',
          'Disabling all logging to improve performance',
          'Skipping prerequisite fundamentals',
        ],
        correctIndex: 0,
        explanation: `${seed.title} centres on: ${seed.architectureSummary}`,
      },
    ],
    masteryCriteria:
      seed.masteryCriteria ??
      `Pass the concept assessment, complete the guided & independent exercises, and review AI-generated scripts for security flaws.`,
    advancedTopics: seed.advancedTopics ?? [`Specialist research in ${seed.subbranchTitle}`],
    researchOpportunities: seed.researchOpportunities ?? [
      `Explore emerging standards, CVEs, and defence applications in ${seed.title}.`,
    ],
    ...seed,
  };
}
