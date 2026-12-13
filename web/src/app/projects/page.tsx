import { TOPICS } from '@/lib/knowledge-data';

export default function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">Project Studio</h2>
      <p className="text-sm text-[#94A3B8]">Hands-on architecture and engineering projects tied to completed concepts.</p>
      <div className="space-y-3">
        {TOPICS.flatMap((t) =>
          t.practicalProjects.map((p) => (
            <div key={`${t.id}-${p}`} className="rounded-lg border border-[#263248] bg-[#131A26] p-4">
              <div className="text-xs text-[#38BDF8]">{t.title} ({t.level})</div>
              <div className="text-sm font-semibold mt-1">{p}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
