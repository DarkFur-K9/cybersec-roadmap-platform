export default function CareerPage() {
  const stages = [
    { level: 'L3 · Intermediate', tracks: 'Bug Bounty (Web/API), Junior SOC Analyst, Pentest Internships' },
    { level: 'L4 · Advanced', tracks: 'Freelance Security Audits, Red/Blue Team Engineer, Cloud Security' },
    { level: 'L5–L6 · Specialist / Architect', tracks: 'Independent Consulting, Vulnerability Research, Defence & DRDO R&D' },
  ];
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">Career & Earning Centre</h2>
      <div className="space-y-3">
        {stages.map((s) => (
          <div key={s.level} className="rounded-lg border border-[#263248] bg-[#131A26] p-4">
            <div className="text-sm font-semibold text-[#38BDF8]">{s.level}</div>
            <div className="text-sm text-[#94A3B8] mt-1">{s.tracks}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
