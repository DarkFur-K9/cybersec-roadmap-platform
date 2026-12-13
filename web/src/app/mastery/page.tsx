import { TOPICS } from '@/lib/knowledge-data';

export default function MasteryPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h2 className="text-2xl font-semibold">Progress & Mastery Tracker</h2>
      <p className="text-sm text-[#94A3B8]">Track concept mastery across {TOPICS.length} indexed topics.</p>
      <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4 text-sm text-[#94A3B8]">
        Connected to <code className="text-[#38BDF8]">/api/progress</code>. Connect PostgreSQL (<code className="text-[#38BDF8]">DATABASE_URL</code>) for persistent multi-session tracking.
      </div>
    </div>
  );
}
