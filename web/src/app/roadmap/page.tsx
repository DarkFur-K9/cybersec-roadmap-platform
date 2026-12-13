import Link from 'next/link';
import { BRANCHES, TOPICS } from '@/lib/knowledge-data';

export default function RoadmapPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <header>
        <h2 className="text-2xl font-semibold">Complete Learning Roadmap</h2>
        <p className="text-sm text-[#94A3B8]">Sequential, prerequisite-ordered curriculum across all 12 branches (A–L).</p>
      </header>
      <div className="space-y-4">
        {BRANCHES.map((b) => {
          const branchTopics = TOPICS.filter((t) => t.branchCode === b.code);
          return (
            <div key={b.code} className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2">
              <h3 className="text-base font-semibold text-[#38BDF8]">{b.code}. {b.title}</h3>
              <p className="text-xs text-[#94A3B8]">{b.description}</p>
              {branchTopics.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {branchTopics.map((t) => (
                    <Link
                      key={t.id}
                      href={`/topics/${t.slug}`}
                      className="rounded border border-[#263248] bg-[#1B2434] px-3 py-1.5 text-xs hover:border-[#38BDF8]"
                    >
                      [{t.level}] {t.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
