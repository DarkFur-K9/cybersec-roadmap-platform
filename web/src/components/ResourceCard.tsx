'use client';

import { useState } from 'react';
import { CATEGORY_LABELS, COST_LABELS } from '@/lib/resources';
import { LearningResource, UserResourceProgress } from '@/lib/types';

interface Props {
  resource: LearningResource;
  state: UserResourceProgress;
  onUpdate: (patch: Partial<UserResourceProgress>) => void;
  onAccess: () => void;
}

const VERIFICATION_BADGES: Record<string, { label: string; color: string }> = {
  verified_live: { label: 'Verified Live', color: '#10B981' },
  verified_reference: { label: 'Authoritative Ref', color: '#38BDF8' },
  needs_check: { label: 'Needs Check', color: '#F59E0B' },
  unavailable: { label: 'Unavailable', color: '#F43F5E' },
};

export function ResourceCard({ resource, state, onUpdate, onAccess }: Props) {
  const [notesOpen, setNotesOpen] = useState(false);
  const cost = COST_LABELS[resource.costCategory];
  const ver = VERIFICATION_BADGES[resource.verificationStatus] ?? VERIFICATION_BADGES.needs_check;

  return (
    <article className="rounded-lg border border-[#263248] bg-[#131A26] p-4 space-y-3 hover:border-[#38BDF8]/60 transition-colors">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="rounded bg-[#1B2434] px-2 py-0.5 text-[#38BDF8] font-medium">
              {CATEGORY_LABELS[resource.category]}
            </span>
            <span
              className="rounded px-2 py-0.5 font-medium"
              style={{ color: cost.color, backgroundColor: `${cost.color}1A` }}
            >
              {cost.label}
            </span>
            <span className="rounded bg-[#1B2434] px-2 py-0.5 text-[#F1F5F9]">
              {resource.difficulty}
            </span>
            <span className="rounded bg-[#1B2434] px-2 py-0.5 text-[#94A3B8]">
              {resource.language}
            </span>
            {resource.hasPracticalExercises && (
              <span className="rounded bg-[#10B981]/15 px-2 py-0.5 text-[#10B981]">
                Practical Exercises
              </span>
            )}
            <span
              className="rounded px-2 py-0.5"
              style={{ color: ver.color, backgroundColor: `${ver.color}1A` }}
            >
              {ver.label} · {resource.lastVerified}
            </span>
          </div>

          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onAccess}
            className="block text-sm font-semibold text-[#F1F5F9] hover:text-[#38BDF8] underline-offset-2 hover:underline"
          >
            #{resource.studyOrder} · {resource.title} ↗
          </a>
          <p className="text-[11px] text-[#94A3B8] truncate">
            Provider: <span className="text-[#CBD5E1]">{resource.provider}</span> · {resource.url}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <select
            aria-label="Resource progress status"
            value={state.status}
            onChange={(e) =>
              onUpdate({ status: e.target.value as UserResourceProgress['status'] })
            }
            className="rounded border border-[#263248] bg-[#0B0F17] px-2 py-1 text-[11px] text-[#F1F5F9]"
          >
            <option value="not_started">Not Started</option>
            <option value="learning">Learning</option>
            <option value="completed">Completed</option>
          </select>
          <button
            type="button"
            onClick={() => onUpdate({ bookmarked: !state.bookmarked })}
            className={`rounded border px-2 py-1 text-[11px] font-medium transition-colors ${
              state.bookmarked
                ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]'
                : 'border-[#263248] bg-[#0B0F17] text-[#94A3B8] hover:text-[#F1F5F9]'
            }`}
          >
            {state.bookmarked ? '★ Saved' : '☆ Save'}
          </button>
          <button
            type="button"
            onClick={() => setNotesOpen(!notesOpen)}
            className="rounded border border-[#263248] bg-[#0B0F17] px-2 py-1 text-[11px] text-[#94A3B8] hover:text-[#F1F5F9]"
          >
            {notesOpen ? 'Hide Note' : state.notes ? 'Note •' : 'Note'}
          </button>
        </div>
      </div>

      <p className="text-xs text-[#CBD5E1] leading-relaxed">{resource.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] text-[#94A3B8]">
        <div>
          <strong className="text-[#CBD5E1]">Prerequisites:</strong> {resource.prerequisites}
          {resource.accountRequired && (
            <span className="ml-2 text-[#F59E0B]">(Account required)</span>
          )}
          {resource.approxCost && (
            <div className="mt-0.5">
              <strong className="text-[#CBD5E1]">Cost Note:</strong> {resource.approxCost}
            </div>
          )}
        </div>
        <div>
          <strong className="text-[#CBD5E1]">Why Relevant:</strong> {resource.relevance}
        </div>
      </div>

      {resource.learningOutcomes.length > 0 && (
        <div className="text-[11px] text-[#94A3B8]">
          <strong className="text-[#CBD5E1]">What You Will Learn:</strong>{' '}
          {resource.learningOutcomes.join(' · ')}
        </div>
      )}

      {notesOpen && (
        <div className="pt-2 border-t border-[#263248]">
          <textarea
            value={state.notes}
            onChange={(e) => onUpdate({ notes: e.target.value })}
            placeholder="Write your personal notes, key takeaways, or timestamps for this resource..."
            rows={3}
            className="w-full rounded border border-[#263248] bg-[#0B0F17] p-2 text-xs text-[#F1F5F9] placeholder-[#64748B]"
          />
        </div>
      )}
    </article>
  );
}
