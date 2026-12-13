import Link from 'next/link';
import { BRANCHES, TOPICS } from '@/lib/knowledge-data';

export default function CommandCentrePage() {
  const totalTopics = TOPICS.length;
  const totalBranches = BRANCHES.length;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <header className="flex flex-col gap-1">
        <h2 className="text-2xl font-semibold tracking-tight">Command Centre</h2>
        <p className="text-sm text-[#94A3B8]">
          Live overview of your cybersecurity mastery, prerequisite readiness, and research activity.
        </p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4">
          <p className="text-xs text-[#94A3B8]">Knowledge Branches</p>
          <p className="text-2xl font-bold mt-1">{totalBranches}</p>
          <p className="text-xs text-[#38BDF8] mt-1">Branches A–L active</p>
        </div>
        <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4">
          <p className="text-xs text-[#94A3B8]">Indexed Topics</p>
          <p className="text-2xl font-bold mt-1">{totalTopics}</p>
          <p className="text-xs text-[#94A3B8] mt-1">Prerequisite-linked DAG</p>
        </div>
        <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4">
          <p className="text-xs text-[#94A3B8]">Current Focus</p>
          <p className="text-lg font-semibold mt-1">L1 · Foundations</p>
          <p className="text-xs text-[#38BDF8] mt-1">TCP/IP & Packet Architecture</p>
        </div>
        <div className="rounded-lg border border-[#263248] bg-[#131A26] p-4">
          <p className="text-xs text-[#94A3B8]">Primary Track</p>
          <p className="text-lg font-semibold mt-1 text-[#F59E0B]">Defence & DRDO</p>
          <p className="text-xs text-[#94A3B8] mt-1">National Security Alignment</p>
        </div>
      </section>

      <section className="rounded-lg border border-[#263248] bg-[#131A26] p-5 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold">Interactive Cybersecurity Mind Map</h3>
          <p className="text-sm text-[#94A3B8]">
            Explore all 12 branches, prerequisite dependencies, and locked/unlocked topics.
          </p>
        </div>
        <Link
          href="/mind-map"
          className="rounded-md bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#0B0F17] hover:opacity-90 transition-opacity"
        >
          Open Mind Map
        </Link>
      </section>
    </div>
  );
}
