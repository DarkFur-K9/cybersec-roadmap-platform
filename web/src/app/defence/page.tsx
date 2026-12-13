import { TOPICS } from '@/lib/knowledge-data';

export default function DefencePage() {
  const defenceTopics = TOPICS.filter((t) => t.isDefenceRelated);
  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold text-[#F59E0B]">Defence & National Security Centre</h2>
      <p className="text-sm text-[#94A3B8]">Indian national security, DRDO-aligned R&D, cyber defence architecture, and critical infrastructure resilience.</p>
      <div className="space-y-3">
        {defenceTopics.map((t) => (
          <div key={t.id} className="rounded-lg border border-[#263248] bg-[#131A26] p-4">
            <div className="text-xs text-[#F59E0B]">{t.level} · Branch {t.branchCode}</div>
            <div className="text-sm font-semibold mt-1">{t.title}</div>
            <p className="text-xs text-[#94A3B8] mt-1">{t.architectureSummary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
