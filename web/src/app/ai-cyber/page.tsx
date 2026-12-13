import { TOPICS } from '@/lib/knowledge-data';

export default function AiCyberPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">AI + Cybersecurity Explorer</h2>
      <p className="text-sm text-[#94A3B8]">AI capabilities, human-in-the-loop verification, and limitations mapped across topics.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TOPICS.map((t) => (
          <div key={t.id} className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2">
            <h3 className="text-sm font-semibold text-[#38BDF8]">{t.title}</h3>
            <p className="text-xs text-[#F1F5F9]"><strong>Capabilities:</strong> {t.aiCapabilities}</p>
            <p className="text-xs text-[#94A3B8]"><strong>Limitations:</strong> {t.aiLimitations}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
