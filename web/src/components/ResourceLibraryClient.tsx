'use client';

import { useMemo, useState } from 'react';
import { ResourceCard } from './ResourceCard';
import { BRANCHES } from '@/lib/knowledge-data';
import { CATEGORY_LABELS } from '@/lib/resources';
import { useResourceProgress } from '@/lib/use-resource-progress';
import { LearningResource, ResourceCategory, ResourceCoverageStats } from '@/lib/types';

interface Props {
  resources: LearningResource[];
  stats: ResourceCoverageStats;
}

export function ResourceLibraryClient({ resources, stats }: Props) {
  const [search, setSearch] = useState('');
  const [branch, setBranch] = useState('all');
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [cost, setCost] = useState('all');
  const [listMode, setListMode] = useState<'all' | 'saved' | 'learning' | 'completed' | 'recent'>('all');
  const { map, getState, updateResource, markAccessed } = useResourceProgress();

  const savedCount = Object.values(map).filter((s) => s.bookmarked).length;
  const completedCount = Object.values(map).filter((s) => s.status === 'completed').length;
  const learningCount = Object.values(map).filter((s) => s.status === 'learning').length;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = resources.filter((r) => {
      if (branch !== 'all' && !r.branchCodes.includes(branch)) return false;
      if (category !== 'all' && r.category !== category) return false;
      if (difficulty !== 'all' && r.difficulty !== difficulty) return false;
      if (cost === 'free' && !r.costCategory.startsWith('free')) return false;
      if (cost === 'freemium' && r.costCategory !== 'freemium') return false;
      if (cost === 'paid' && r.costCategory !== 'paid') return false;

      const st = getState(r.id);
      if (listMode === 'saved' && !st.bookmarked) return false;
      if (listMode === 'learning' && st.status !== 'learning') return false;
      if (listMode === 'completed' && st.status !== 'completed') return false;
      if (listMode === 'recent' && !st.lastAccessedAt) return false;

      if (q) {
        const hay = `${r.title} ${r.provider} ${r.description} ${r.learningOutcomes.join(' ')} ${r.url}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (listMode === 'recent') {
      list = [...list].sort((a, b) =>
        (getState(b.id).lastAccessedAt ?? '').localeCompare(getState(a.id).lastAccessedAt ?? '')
      );
    }
    return list;
  }, [resources, search, branch, category, difficulty, cost, listMode, map]);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      <header className="space-y-1">
        <h2 className="text-2xl font-semibold">Central Learning Resource Library</h2>
        <p className="text-sm text-[#94A3B8]">
          Curated, authoritative study materials across all 12 cybersecurity branches with direct clickable URLs, honest cost labels, and personal tracking.
        </p>
      </header>

      {/* Honest Coverage Metrics */}
      <section className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-semibold text-[#38BDF8] uppercase tracking-wider">
            Live Library Coverage (Honest Topic-Level Audit)
          </h3>
          <span className="text-[11px] text-[#94A3B8]">
            {stats.totalResources} curated entries · {stats.uniqueUrls} unique URLs · Zero duplicates
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2 text-xs">
          <div className="rounded bg-[#0B0F17] p-2.5">
            <div className="text-[#94A3B8]">Total Topics</div>
            <div className="text-lg font-bold">{stats.totalTopics}</div>
          </div>
          <div className="rounded bg-[#0B0F17] p-2.5">
            <div className="text-[#94A3B8]">With Docs</div>
            <div className="text-lg font-bold text-[#38BDF8]">{stats.topicsWithDocs}</div>
          </div>
          <div className="rounded bg-[#0B0F17] p-2.5">
            <div className="text-[#94A3B8]">With Videos</div>
            <div className="text-lg font-bold text-[#38BDF8]">{stats.topicsWithVideo}</div>
          </div>
          <div className="rounded bg-[#0B0F17] p-2.5">
            <div className="text-[#94A3B8]">With Labs</div>
            <div className="text-lg font-bold text-[#10B981]">{stats.topicsWithLab}</div>
          </div>
          <div className="rounded bg-[#0B0F17] p-2.5">
            <div className="text-[#94A3B8]">With Papers</div>
            <div className="text-lg font-bold text-[#A78BFA]">{stats.topicsWithPaper}</div>
          </div>
          <div className="rounded bg-[#0B0F17] p-2.5">
            <div className="text-[#94A3B8]">Need More Research</div>
            <div className="text-lg font-bold text-[#F59E0B]">{stats.topicsNeedingResearch}</div>
          </div>
        </div>
      </section>

      {/* Personal Study List Switcher */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'all', label: `All Resources (${resources.length})` },
          { id: 'saved', label: `★ Saved (${savedCount})` },
          { id: 'learning', label: `◐ Learning (${learningCount})` },
          { id: 'completed', label: `✓ Completed (${completedCount})` },
          { id: 'recent', label: 'Recently Accessed' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setListMode(tab.id as typeof listMode)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              listMode === tab.id
                ? 'bg-[#38BDF8] text-[#0B0F17]'
                : 'bg-[#131A26] text-[#94A3B8] border border-[#263248] hover:text-[#F1F5F9]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 rounded-lg border border-[#263248] bg-[#131A26] p-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search keyword, provider, URL..."
          className="lg:col-span-2 rounded border border-[#263248] bg-[#0B0F17] px-3 py-1.5 text-xs text-[#F1F5F9]"
        />
        <select
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          className="rounded border border-[#263248] bg-[#0B0F17] px-2 py-1.5 text-xs text-[#F1F5F9]"
        >
          <option value="all">All Branches (A–L)</option>
          {BRANCHES.map((b) => (
            <option key={b.code} value={b.code}>
              {b.code}. {b.title}
            </option>
          ))}
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded border border-[#263248] bg-[#0B0F17] px-2 py-1.5 text-xs text-[#F1F5F9]"
        >
          <option value="all">All Categories</option>
          {(Object.keys(CATEGORY_LABELS) as ResourceCategory[]).map((c) => (
            <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>
          ))}
        </select>
        <div className="flex gap-2">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="flex-1 rounded border border-[#263248] bg-[#0B0F17] px-2 py-1.5 text-xs text-[#F1F5F9]"
          >
            <option value="all">Level</option>
            {['Beginner', 'Intermediate', 'Advanced', 'Expert', 'Research'].map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <select
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            className="flex-1 rounded border border-[#263248] bg-[#0B0F17] px-2 py-1.5 text-xs text-[#F1F5F9]"
          >
            <option value="all">Cost</option>
            <option value="free">Free</option>
            <option value="freemium">Freemium</option>
            <option value="paid">Paid</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="text-xs text-[#94A3B8]">
        Showing <strong className="text-[#F1F5F9]">{filtered.length}</strong> resources
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[#263248] bg-[#131A26] p-8 text-center text-xs text-[#94A3B8]">
          No resources match the selected filters. Try clearing your search or switching study list tabs.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => (
            <ResourceCard
              key={r.id}
              resource={r}
              state={getState(r.id)}
              onUpdate={(patch) => updateResource(r.id, patch)}
              onAccess={() => markAccessed(r.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
