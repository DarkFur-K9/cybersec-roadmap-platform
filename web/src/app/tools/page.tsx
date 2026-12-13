import { TOPICS } from '@/lib/knowledge-data';

export default function ToolsPage() {
  const toolMap = new Map<string, { name: string; category: string; installHint: string; usageUrl: string }>();
  for (const t of TOPICS) {
    for (const tool of t.tools) {
      if (!toolMap.has(tool.name)) toolMap.set(tool.name, tool);
    }
  }
  const tools = Array.from(toolMap.values());

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">Tools Laboratory</h2>
      <p className="text-sm text-[#94A3B8]">Core cybersecurity tools mapped to learning levels, installation commands, and documentation.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {tools.map((tool) => (
          <div key={tool.name} className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-1 text-xs">
            <div className="text-sm font-semibold text-[#F1F5F9]">{tool.name}</div>
            <div className="text-[#94A3B8]">{tool.category}</div>
            <div className="font-mono text-[#38BDF8] pt-1">{tool.installHint}</div>
            <a href={tool.usageUrl} target="_blank" rel="noreferrer" className="text-[#94A3B8] underline block pt-1">
              {tool.usageUrl}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
