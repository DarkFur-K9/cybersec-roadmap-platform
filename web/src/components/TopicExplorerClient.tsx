'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ResourceCard } from './ResourceCard';
import { useResourceProgress } from '@/lib/use-resource-progress';
import { CertificationInfo, LearningResource, ResourceCategory, Topic } from '@/lib/types';

interface Props {
  topic: Topic;
  prereqTopics: { id: string; title: string; slug: string; level: string }[];
  nextTopics: { id: string; title: string; slug: string; level: string }[];
  resources: LearningResource[];
  certifications: CertificationInfo[];
}

const TABS = [
  { id: 'concepts', label: '1. Learn the Concepts' },
  { id: 'video', label: '2. Video Lessons' },
  { id: 'course', label: '3. Courses' },
  { id: 'docs', label: '4. Documentation' },
  { id: 'book', label: '5. Books & Reading' },
  { id: 'lab', label: '6. Hands-on Labs' },
  { id: 'tool', label: '7. Tools & Software' },
  { id: 'paper', label: '8. Research Papers' },
  { id: 'project', label: '9. Projects' },
  { id: 'certification', label: '10. Certifications' },
  { id: 'assessment', label: '11. Practice & Assessments' },
  { id: 'ai', label: '12. AI Integration' },
] as const;

type TabId = (typeof TABS)[number]['id'];

const RESOURCE_TABS = new Set<TabId>(['video', 'course', 'docs', 'book', 'lab', 'tool', 'paper']);

export function TopicExplorerClient({
  topic,
  prereqTopics,
  nextTopics,
  resources,
  certifications,
}: Props) {
  const [activeTab, setActiveTab] = useState<TabId>('concepts');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [costFilter, setCostFilter] = useState('all');
  const [providerFilter, setProviderFilter] = useState('all');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const { getState, updateResource, markAccessed } = useResourceProgress();

  const providers = useMemo(
    () => Array.from(new Set(resources.map((r) => r.provider))).sort(),
    [resources]
  );

  function filterList(list: LearningResource[]) {
    return list.filter((r) => {
      if (difficultyFilter !== 'all' && r.difficulty !== difficultyFilter) return false;
      if (costFilter === 'free' && !r.costCategory.startsWith('free')) return false;
      if (costFilter === 'freemium' && r.costCategory !== 'freemium') return false;
      if (costFilter === 'paid' && r.costCategory !== 'paid') return false;
      if (providerFilter !== 'all' && r.provider !== providerFilter) return false;
      return true;
    });
  }

  function renderCategoryTab(category: ResourceCategory) {
    const raw = resources.filter((r) => r.category === category);
    const filtered = filterList(raw);

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#263248] bg-[#131A26] p-3">
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="rounded border border-[#263248] bg-[#0B0F17] px-2 py-1 text-xs text-[#F1F5F9]"
          >
            <option value="all">All Levels</option>
            {['Beginner', 'Intermediate', 'Advanced', 'Expert', 'Research'].map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <select
            value={costFilter}
            onChange={(e) => setCostFilter(e.target.value)}
            className="rounded border border-[#263248] bg-[#0B0F17] px-2 py-1 text-xs text-[#F1F5F9]"
          >
            <option value="all">All Costs</option>
            <option value="free">Free (incl. Registration/Audit)</option>
            <option value="freemium">Freemium</option>
            <option value="paid">Paid</option>
          </select>
          <select
            value={providerFilter}
            onChange={(e) => setProviderFilter(e.target.value)}
            className="rounded border border-[#263248] bg-[#0B0F17] px-2 py-1 text-xs text-[#F1F5F9]"
          >
            <option value="all">All Providers</option>
            {providers.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <span className="ml-auto text-[11px] text-[#94A3B8]">
            Showing {filtered.length} of {raw.length} verified entries
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#263248] bg-[#131A26] p-5 text-xs text-[#94A3B8] space-y-2">
            <p className="font-semibold text-[#F59E0B]">
              Additional research needed for this category on {topic.title}.
            </p>
            <p>
              We do not fabricate links or placeholder citations. Use the{' '}
              <Link href="/ai-research" className="text-[#38BDF8] underline">
                AI Research Centre
              </Link>{' '}
              or check the{' '}
              <Link href="/resources" className="text-[#38BDF8] underline">
                Central Learning Library
              </Link>{' '}
              for cross-branch resources.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((r) => (
              <ResourceCard
                key={r.id}
                resource={r}
                state={getState(r.id)}
                onUpdate={(patch) => updateResource(r.id, patch)}
                onAccess={() => markAccessed(r.id)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-5 pb-12">
      <header className="space-y-2 border-b border-[#263248] pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#38BDF8]">
          <Link href="/roadmap" className="hover:underline">Branch {topic.branchCode}</Link>
          <span>/</span>
          <span>{topic.subbranchTitle}</span>
          <span className="ml-auto flex items-center gap-2">
            <span className="rounded bg-[#1B2434] px-2 py-0.5 text-[11px] text-[#94A3B8]">
              {resources.length} linked library resources
            </span>
            <span className="rounded bg-[#1B2434] px-2 py-0.5 font-mono text-[#F1F5F9]">
              {topic.level}
            </span>
          </span>
        </div>
        <h2 className="text-2xl font-semibold">{topic.title}</h2>
        <p className="text-sm text-[#94A3B8] max-w-4xl">{topic.definition}</p>
      </header>

      {/* 12-Tab Bar */}
      <nav className="flex flex-wrap gap-1.5 border-b border-[#263248] pb-3">
        {TABS.map((t) => {
          const count = RESOURCE_TABS.has(t.id)
            ? resources.filter((r) => r.category === t.id).length
            : null;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                activeTab === t.id
                  ? 'bg-[#38BDF8] text-[#0B0F17]'
                  : 'bg-[#131A26] text-[#94A3B8] border border-[#263248] hover:text-[#F1F5F9]'
              }`}
            >
              {t.label}
              {count !== null && (
                <span className={`ml-1.5 text-[10px] ${activeTab === t.id ? 'opacity-80' : 'text-[#64748B]'}`}>
                  ({count})
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Tab Content */}
      {activeTab === 'concepts' && (
        <div className="space-y-4">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2">
              <h3 className="text-xs font-semibold text-[#38BDF8] uppercase">Learning Objectives</h3>
              <ul className="list-disc list-inside text-xs text-[#F1F5F9] space-y-1">
                {topic.learningObjectives.map((o) => <li key={o}>{o}</li>)}
              </ul>
            </div>
            <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2">
              <h3 className="text-xs font-semibold text-[#F59E0B] uppercase">Prerequisites & Why First</h3>
              <p className="text-xs text-[#94A3B8]">{topic.prerequisiteRationale}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {prereqTopics.length === 0 ? (
                  <span className="text-xs text-[#10B981]">Entry-level (No prerequisites)</span>
                ) : (
                  prereqTopics.map((p) => (
                    <Link
                      key={p.id}
                      href={`/topics/${p.slug}`}
                      className="rounded bg-[#1B2434] px-2.5 py-1 text-xs text-[#38BDF8] hover:underline"
                    >
                      ← {p.title} ({p.level})
                    </Link>
                  ))
                )}
              </div>
              <div className="text-xs text-[#94A3B8] pt-1">
                <strong>Math:</strong> {topic.mathPrerequisites.join(', ')} ·{' '}
                <strong>Code:</strong> {topic.programmingPrerequisites.join(', ')}
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-[#263248] bg-[#131A26] p-5 space-y-3">
            <h3 className="text-xs font-semibold text-[#38BDF8] uppercase">
              Architecture & Internal Working Principles
            </h3>
            <p className="text-sm text-[#F1F5F9] leading-relaxed">
              <strong>Architecture:</strong> {topic.architectureSummary}
            </p>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              <strong>Internal Logic:</strong> {topic.internalWorkingPrinciples}
            </p>
            <p className="text-sm text-[#94A3B8] leading-relaxed">{topic.detailedExplanation}</p>
          </section>

          <section className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2 text-xs">
            <h3 className="font-semibold text-[#38BDF8] uppercase">Mastery Criteria & Research Directions</h3>
            <p className="text-[#F1F5F9]"><strong>Mastery Criteria:</strong> {topic.masteryCriteria}</p>
            <p className="text-[#94A3B8]"><strong>Advanced Topics:</strong> {topic.advancedTopics.join(' · ')}</p>
            <p className="text-[#94A3B8]"><strong>Research Opportunities:</strong> {topic.researchOpportunities.join(' · ')}</p>
          </section>

          {nextTopics.length > 0 && (
            <section className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2">
              <h3 className="text-xs font-semibold text-[#10B981] uppercase">Unlocks Next Topics</h3>
              <div className="flex flex-wrap gap-2">
                {nextTopics.map((n) => (
                  <Link
                    key={n.id}
                    href={`/topics/${n.slug}`}
                    className="rounded bg-[#1B2434] px-3 py-1.5 text-xs text-[#F1F5F9] border border-[#263248] hover:border-[#38BDF8]"
                  >
                    {n.title} ({n.level}) →
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {activeTab === 'video' && renderCategoryTab('video')}
      {activeTab === 'course' && renderCategoryTab('course')}
      {activeTab === 'docs' && renderCategoryTab('docs')}
      {activeTab === 'book' && renderCategoryTab('book')}
      {activeTab === 'lab' && (
        <div className="space-y-4">
          {renderCategoryTab('lab')}
          <section className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-3 text-xs">
            <h3 className="font-semibold text-[#38BDF8] uppercase">Topic Exercises</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="rounded bg-[#1B2434] p-3">
                <strong className="text-[#10B981]">Guided</strong>
                <ul className="list-disc list-inside mt-1 text-[#94A3B8] space-y-1">
                  {topic.guidedExercises.map((e) => <li key={e}>{e}</li>)}
                </ul>
              </div>
              <div className="rounded bg-[#1B2434] p-3">
                <strong className="text-[#38BDF8]">Independent</strong>
                <ul className="list-disc list-inside mt-1 text-[#94A3B8] space-y-1">
                  {topic.independentExercises.map((e) => <li key={e}>{e}</li>)}
                </ul>
              </div>
              <div className="rounded bg-[#1B2434] p-3">
                <strong className="text-[#F59E0B]">Advanced</strong>
                <ul className="list-disc list-inside mt-1 text-[#94A3B8] space-y-1">
                  {topic.advancedChallenges.map((e) => <li key={e}>{e}</li>)}
                </ul>
              </div>
            </div>
          </section>
        </div>
      )}
      {activeTab === 'tool' && (
        <div className="space-y-4">
          <section className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2">
            <h3 className="text-xs font-semibold text-[#38BDF8] uppercase">Primary Tools & Installation</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {topic.tools.map((tool) => (
                <div key={tool.name} className="rounded bg-[#1B2434] p-3 text-xs space-y-1">
                  <div className="font-semibold text-[#F1F5F9]">
                    {tool.name} <span className="text-[#94A3B8]">({tool.category})</span>
                  </div>
                  <div className="font-mono text-[#38BDF8]">{tool.installHint}</div>
                  <a
                    href={tool.usageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#94A3B8] underline hover:text-[#38BDF8]"
                  >
                    Official Docs: {tool.usageUrl} ↗
                  </a>
                </div>
              ))}
            </div>
          </section>
          {renderCategoryTab('tool')}
        </div>
      )}
      {activeTab === 'paper' && renderCategoryTab('paper')}

      {activeTab === 'project' && (
        <div className="space-y-3">
          {topic.practicalProjects.map((proj) => (
            <div key={proj} className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-1">
              <div className="text-[11px] text-[#38BDF8] uppercase font-semibold">Practical Project · {topic.level}</div>
              <div className="text-sm font-semibold text-[#F1F5F9]">{proj}</div>
              <p className="text-xs text-[#94A3B8]">
                Document your architecture diagram, test methodology, security review of any AI-generated code, and verification results.
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'certification' && (
        <div className="space-y-3">
          {certifications.length === 0 ? (
            <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4 text-xs text-[#94A3B8]">
              Referenced certifications for this topic: {topic.certifications.join(', ')}
            </div>
          ) : (
            certifications.map((cert) => (
              <div key={cert.code} className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={cert.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#38BDF8] hover:underline"
                  >
                    {cert.name} ({cert.code}) ↗
                  </a>
                  <span className="rounded bg-[#1B2434] px-2 py-0.5 text-[#F1F5F9]">
                    {cert.provider} · {cert.level}
                  </span>
                </div>
                <p className="text-[#CBD5E1]"><strong>Prerequisites:</strong> {cert.prerequisites}</p>
                <p className="text-[#94A3B8]">
                  <strong>Cost Note:</strong> {cert.costNote} · <strong>Validity:</strong> {cert.validity} ·{' '}
                  <span>Verified: {cert.lastVerified}</span>
                </p>
                {cert.objectivesUrl && (
                  <a
                    href={cert.objectivesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[#38BDF8] underline"
                  >
                    Official Exam Objectives ↗
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'assessment' && (
        <div className="space-y-4">
          {topic.assessmentQuestions.map((q, qi) => {
            const chosen = selectedAnswers[qi];
            const answered = chosen !== undefined;
            const correct = chosen === q.correctIndex;
            return (
              <div key={qi} className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-3">
                <p className="text-sm font-semibold text-[#F1F5F9]">
                  Q{qi + 1}. {q.question}
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt, oi) => (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => setSelectedAnswers((prev) => ({ ...prev, [qi]: oi }))}
                      className={`w-full text-left rounded border px-3 py-2 text-xs transition-colors ${
                        chosen === oi
                          ? oi === q.correctIndex
                            ? 'border-[#10B981] bg-[#10B981]/15 text-[#10B981]'
                            : 'border-[#F43F5E] bg-[#F43F5E]/15 text-[#F43F5E]'
                          : 'border-[#263248] bg-[#0B0F17] text-[#CBD5E1] hover:border-[#38BDF8]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {answered && (
                  <p className={`text-xs ${correct ? 'text-[#10B981]' : 'text-[#F59E0B]'}`}>
                    {correct ? 'Correct: ' : 'Explanation: '}
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'ai' && (
        <div className="rounded-lg border border-[#263248] bg-[#131A26] p-5 space-y-3 text-sm">
          <h3 className="text-xs font-semibold text-[#F59E0B] uppercase tracking-wider">
            AI Integration & Human-in-the-Loop Verification
          </h3>
          <p className="text-[#F1F5F9]">
            <strong>How AI Can Assist:</strong> {topic.aiCapabilities}
          </p>
          <p className="text-[#94A3B8]">
            <strong>AI Limitations & Risks:</strong> {topic.aiLimitations}
          </p>
          <p className="text-xs text-[#94A3B8] border-t border-[#263248] pt-3">
            Always review AI-generated scripts, detection rules, and architecture recommendations against official documentation and controlled lab testing before production use.
          </p>
          <Link
            href="/assistant"
            className="inline-block rounded bg-[#38BDF8] px-3 py-1.5 text-xs font-semibold text-[#0B0F17]"
          >
            Ask the Graph-Aware AI Tutor →
          </Link>
        </div>
      )}
    </div>
  );
}
