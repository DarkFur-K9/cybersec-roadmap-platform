import { NextRequest, NextResponse } from 'next/server';
import { TOPICS } from '@/lib/knowledge-data';

export async function POST(req: NextRequest) {
  const { message } = (await req.json()) as { message: string };
  if (!message?.trim()) {
    return NextResponse.json({ error: 'Message is required' }, { status: 400 });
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
          messages: [
            {
              role: 'system',
              content: `You are a graph-aware Cybersecurity Tutor. Teach architecture first, then AI-assisted implementation. Indexed topics: ${TOPICS.map((t) => t.title).join(', ')}.`,
            },
            { role: 'user', content: message },
          ],
        }),
      });
      const data = await res.json();
      return NextResponse.json({
        mode: 'live_llm',
        reply: data.choices?.[0]?.message?.content || 'No response.',
      });
    } catch {
      // Fallback to graph-aware tutor
    }
  }

  const q = message.toLowerCase();
  const match = TOPICS.find(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      q.includes(t.branchCode.toLowerCase()) ||
      t.tools.some((tool) => q.includes(tool.name.toLowerCase()))
  ) || TOPICS[0];

  const reply = [
    `[Graph-Aware Tutor] Topic: ${match.title} (${match.level})`,
    `Architecture: ${match.architectureSummary}`,
    `Internal Logic: ${match.internalWorkingPrinciples}`,
    `Prerequisites: ${match.prerequisites.length ? match.prerequisites.join(', ') : 'None (Entry-level)'}`,
    `Recommended Tools: ${match.tools.map((t) => t.name).join(', ')}`,
    `Next Step: Open /topics/${match.slug} to complete the exercises.`,
  ].join('\n\n');

  return NextResponse.json({ mode: 'graph_tutor', reply });
}
