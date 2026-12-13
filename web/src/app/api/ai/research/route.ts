import { NextRequest, NextResponse } from 'next/server';
import { BRANCHES, TOPICS } from '@/lib/knowledge-data';

export async function POST(req: NextRequest) {
  const { query } = (await req.json()) as { query: string };
  if (!query?.trim()) {
    return NextResponse.json({ error: 'Query is required' }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  const hasRealKey = apiKey && !apiKey.includes('your-openai-api-key');

  if (hasRealKey) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: process.env.AI_MODEL || 'gpt-4o-mini',
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content:
                'You are a cybersecurity research engine. Return JSON with: topic, summary, prerequisites (array), tools (array), certifications (array), citations (array of {title, url}), status ("verified"|"emerging").',
            },
            { role: 'user', content: `Research cybersecurity topic: ${query}` },
          ],
        }),
      });
      const data = await res.json();
      const parsed = JSON.parse(data.choices?.[0]?.message?.content || '{}');
      return NextResponse.json({ mode: 'live_llm', result: parsed });
    } catch {
      // Fallback to knowledge-graph gap analysis below
    }
  }

  // Knowledge-Graph Gap Analysis & Structured Research-Import mode
  const q = query.toLowerCase();
  const matchedTopics = TOPICS.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.subbranchTitle.toLowerCase().includes(q) ||
      t.definition.toLowerCase().includes(q)
  );
  const matchedBranches = BRANCHES.filter((b) => b.title.toLowerCase().includes(q));

  return NextResponse.json({
    mode: 'knowledge_graph_analysis',
    note: 'External LLM key not active; showing live Knowledge Graph cross-reference & gap analysis.',
    result: {
      topic: query,
      matchedBranches: matchedBranches.map((b) => `${b.code}. ${b.title}`),
      existingRelatedTopics: matchedTopics.map((t) => ({ title: t.title, slug: t.slug, level: t.level })),
      recommendedTools: Array.from(new Set(matchedTopics.flatMap((t) => t.tools.map((x) => x.name)))),
      citations: [
        { title: 'NIST CSRC Publications', url: 'https://csrc.nist.gov/publications' },
        { title: 'MITRE ATT&CK', url: 'https://attack.mitre.org/' },
      ],
      status: matchedTopics.length > 0 ? 'verified_in_graph' : 'missing_gap_detected',
    },
  });
}
