import { TOPICS } from '@/lib/knowledge-data';

export default function CertificationsPage() {
  const certs = Array.from(new Set(TOPICS.flatMap((t) => t.certifications)));
  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">Certification Centre</h2>
      <p className="text-sm text-[#94A3B8]">Industry certifications mapped to prerequisite topics and mastery levels.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {certs.map((cert) => (
          <div key={cert} className="rounded-lg border border-[#263248] bg-[#131A26] p-4 text-sm font-semibold text-[#38BDF8]">
            {cert}
          </div>
        ))}
      </div>
    </div>
  );
}
