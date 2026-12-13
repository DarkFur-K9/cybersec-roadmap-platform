import { CERTIFICATIONS_CATALOG } from '@/lib/resources';

export default function CertificationsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-5 pb-12">
      <header className="space-y-1">
        <h2 className="text-2xl font-semibold">Certification Centre</h2>
        <p className="text-sm text-[#94A3B8]">
          Industry certifications with official pages, exam objectives, prerequisites, validity policies, and honest cost notes.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CERTIFICATIONS_CATALOG.map((cert) => (
          <div key={cert.code} className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-2 text-xs">
            <div className="flex items-start justify-between gap-2">
              <a
                href={cert.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#38BDF8] hover:underline"
              >
                {cert.name} ↗
              </a>
              <span className="shrink-0 rounded bg-[#1B2434] px-2 py-0.5 font-mono text-[#F1F5F9]">
                {cert.level}
              </span>
            </div>
            <div className="text-[#94A3B8]">
              <strong className="text-[#CBD5E1]">Provider:</strong> {cert.provider} ·{' '}
              <strong className="text-[#CBD5E1]">Branches:</strong> {cert.branchCodes.join(', ')}
            </div>
            <p className="text-[#CBD5E1]">
              <strong>Prerequisites:</strong> {cert.prerequisites}
            </p>
            <p className="text-[#94A3B8]">
              <strong>Cost Note:</strong> {cert.costNote}
            </p>
            <p className="text-[#94A3B8]">
              <strong>Validity:</strong> {cert.validity} · Verified: {cert.lastVerified}
            </p>
            {cert.objectivesUrl && (
              <a
                href={cert.objectivesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-[#38BDF8] underline"
              >
                Official Exam Objectives ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
