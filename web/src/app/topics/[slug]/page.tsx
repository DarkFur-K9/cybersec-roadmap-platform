import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TOPICS } from '@/lib/knowledge-data';

export default async function TopicExplorerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = TOPICS.find((t) => t.slug === slug);

  if (!topic) {
    notFound();
  }

  const prereqTopics = TOPICS.filter((t) => topic.prerequisites.includes(t.id));
  const nextTopics = TOPICS.filter((t) => t.prerequisites.includes(topic.id));

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <header className="space-y-2 border-b border-[#263248] pb-4">
        <div className="flex items-center gap-2 text-xs text-[#38BDF8]">
          <span>Branch {topic.branchCode}</span>
          <span>/</span>
          <span>{topic.subbranchTitle}</span>
          <span className="ml-auto rounded bg-[#1B2434] px-2 py-0.5 font-mono text-[#F1F5F9]">
            {topic.level}
          </span>
        </div>
        <h2 className="text-2xl font-semibold">{topic.title}</h2>
        <p className="text-sm text-[#94A3B8]">{topic.definition}</p>
      </header>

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
                <Link key={p.id} href={`/topics/${p.slug}`} className="rounded bg-[#1B2434] px-2.5 py-1 text-xs text-[#38BDF8] hover:underline">
                  ← {p.title}
                </Link>
              ))
            )}
          </div>
          <div className="text-xs text-[#94A3B8] pt-1">
            <strong>Math:</strong> {topic.mathPrerequisites.join(', ')} · <strong>Code:</strong> {topic.programmingPrerequisites.join(', ')}
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-[#263248] bg-[#131A26] p-5 space-y-3">
        <h3 className="text-xs font-semibold text-[#38BDF8] uppercase">Architecture & Internal Working Principles</h3>
        <p className="text-sm text-[#F1F5F9] leading-relaxed"><strong>Architecture:</strong> {topic.architectureSummary}</p>
        <p className="text-sm text-[#94A3B8] leading-relaxed"><strong>Internal Logic:</strong> {topic.internalWorkingPrinciples}</p>
        <p className="text-sm text-[#94A3B8] leading-relaxed">{topic.detailedExplanation}</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2">
          <h3 className="text-xs font-semibold text-[#38BDF8] uppercase">Tools & Installation</h3>
          {topic.tools.map((tool) => (
            <div key={tool.name} className="rounded bg-[#1B2434] p-2.5 text-xs space-y-1">
              <div className="font-semibold text-[#F1F5F9]">{tool.name} <span className="text-[#94A3B8]">({tool.category})</span></div>
              <div className="font-mono text-[#38BDF8]">{tool.installHint}</div>
              <a href={tool.usageUrl} target="_blank" rel="noreferrer" className="text-[#94A3B8] underline">{tool.usageUrl}</a>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2">
          <h3 className="text-xs font-semibold text-[#38BDF8] uppercase">Free & Paid Learning Resources</h3>
          <div className="text-xs font-semibold text-[#10B981]">Free</div>
          <ul className="list-disc list-inside text-xs text-[#94A3B8]">
            {topic.freeResources.map((r) => (
              <li key={r.title}><a href={r.url} target="_blank" rel="noreferrer" className="hover:text-[#38BDF8] underline">{r.title}</a> ({r.type})</li>
            ))}
          </ul>
          <div className="text-xs font-semibold text-[#F59E0B] pt-1">Paid</div>
          <ul className="list-disc list-inside text-xs text-[#94A3B8]">
            {topic.paidResources.map((r) => (
              <li key={r.title}><a href={r.url} target="_blank" rel="noreferrer" className="hover:text-[#38BDF8] underline">{r.title}</a> ({r.type})</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-lg border border-[#263248] bg-[#131A26] p-5 space-y-3">
        <h3 className="text-xs font-semibold text-[#38BDF8] uppercase">Exercises, Challenges & Practical Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="rounded bg-[#1B2434] p-3"><strong className="text-[#10B981]">Guided:</strong><ul className="list-disc list-inside mt-1 text-[#94A3B8]">{topic.guidedExercises.map((e) => <li key={e}>{e}</li>)}</ul></div>
          <div className="rounded bg-[#1B2434] p-3"><strong className="text-[#38BDF8]">Independent:</strong><ul className="list-disc list-inside mt-1 text-[#94A3B8]">{topic.independentExercises.map((e) => <li key={e}>{e}</li>)}</ul></div>
          <div className="rounded bg-[#1B2434] p-3"><strong className="text-[#F59E0B]">Advanced:</strong><ul className="list-disc list-inside mt-1 text-[#94A3B8]">{topic.advancedChallenges.map((e) => <li key={e}>{e}</li>)}</ul></div>
        </div>
        <div className="text-xs text-[#F1F5F9]"><strong>Practical Projects:</strong> {topic.practicalProjects.join(' · ')}</div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2 text-xs">
          <h3 className="font-semibold text-[#F59E0B] uppercase">AI Assistance & Limitations</h3>
          <p className="text-[#F1F5F9]"><strong>AI Can Assist:</strong> {topic.aiCapabilities}</p>
          <p className="text-[#94A3B8]"><strong>AI Limitations:</strong> {topic.aiLimitations}</p>
        </div>
        <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2 text-xs">
          <h3 className="font-semibold text-[#38BDF8] uppercase">Certifications, Mastery & Research</h3>
          <p><strong>Certifications:</strong> {topic.certifications.join(', ')}</p>
          <p className="text-[#94A3B8]"><strong>Mastery Criteria:</strong> {topic.masteryCriteria}</p>
          <p className="text-[#94A3B8]"><strong>Research:</strong> {topic.researchOpportunities.join(' · ')}</p>
        </div>
      </section>

      {nextTopics.length > 0 && (
        <section className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2">
          <h3 className="text-xs font-semibold text-[#10B981] uppercase">Unlocks Next Topics</h3>
          <div className="flex flex-wrap gap-2">
            {nextTopics.map((n) => (
              <Link key={n.id} href={`/topics/${n.slug}`} className="rounded bg-[#1B2434] px-3 py-1.5 text-xs text-[#F1F5F9] hover:border-[#38BDF8] border border-[#263248]">
                {n.title} →
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
