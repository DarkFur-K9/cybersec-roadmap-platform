'use client';

import { useState } from 'react';

export default function AiResearchPage() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<Record<string, unknown> | null>(null);

  async function runResearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const res = await fetch('/api/ai/research', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    const data = await res.json();
    setOutput(data);
    setLoading(false);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <header>
        <h2 className="text-2xl font-semibold">AI Research Centre</h2>
        <p className="text-sm text-[#94A3B8]">
          Research any branch, subbranch, or topic. Cross-references the Knowledge Graph and runs live LLM research when configured.
        </p>
      </header>

      <form onSubmit={runResearch} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., Post-Quantum Cryptography, Zero Trust, Kernel eBPF..."
          className="flex-1 rounded-md border border-[#263248] bg-[#131A26] px-4 py-2 text-sm text-[#F1F5F9]"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-[#38BDF8] px-4 py-2 text-sm font-semibold text-[#0B0F17] disabled:opacity-50"
        >
          {loading ? 'Researching...' : 'Run Research'}
        </button>
      </form>

      {output && (
        <pre className="rounded-lg border border-[#263248] bg-[#131A26] p-4 text-xs text-[#F1F5F9] overflow-x-auto whitespace-pre-wrap">
          {JSON.stringify(output, null, 2)}
        </pre>
      )}
    </div>
  );
}
