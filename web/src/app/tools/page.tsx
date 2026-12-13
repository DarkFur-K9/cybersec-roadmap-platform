import { TOPICS } from '@/lib/knowledge-data';

export default function ToolsPage() {
  const tools = Array.from(new Set(TOPICS.flatMap((t) => t.tools)));
  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">Tools Laboratory</h2>
      <p className="text-sm text-[#94A3B8]">Core cybersecurity tools mapped to learning levels and hands-on exercises.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {tools.map((tool) => (
          <div key={tool} className="rounded-lg border border-[#263248] bg-[#131A26] p-3 text-sm font-medium">
            {tool}
          </div>
        ))}
      </div>
    </div>
  );
}
