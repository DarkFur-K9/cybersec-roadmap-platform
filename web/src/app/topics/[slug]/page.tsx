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

  return (
    <div className="max-w-4xl mx-auto space-y-6">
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
      </header>

      <section className="rounded-lg border border-[#263248] bg-[#131A26] p-5 space-y-2">
        <h3 className="text-sm font-semibold text-[#38BDF8] uppercase tracking-wider">
          Architecture & Internal Logic
        </h3>
        <p className="text-sm text-[#F1F5F9] leading-relaxed">{topic.architectureSummary}</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2">
          <h3 className="text-sm font-semibold">Tools</h3>
          <ul className="list-disc list-inside text-sm text-[#94A3B8]">
            {topic.tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2">
          <h3 className="text-sm font-semibold">Exercises & Projects</h3>
          <ul className="list-disc list-inside text-sm text-[#94A3B8]">
            {topic.exercises.map((e) => (
              <li key={e}>{e}</li>
            ))}
            {topic.projects.map((p) => (
              <li key={p} className="text-[#38BDF8]">Project: {p}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-lg border border-[#263248] bg-[#131A26] p-5 space-y-3">
        <h3 className="text-sm font-semibold text-[#F59E0B] uppercase tracking-wider">
          AI Integration & Limitations
        </h3>
        <p className="text-sm text-[#F1F5F9]">
          <strong>AI Capabilities:</strong> {topic.aiCapabilities}
        </p>
        <p className="text-sm text-[#94A3B8]">
          <strong>AI Limitations:</strong> {topic.aiLimitations}
        </p>
      </section>
    </div>
  );
}
