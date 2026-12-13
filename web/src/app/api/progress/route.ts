import { NextRequest, NextResponse } from 'next/server';
import { TOPICS } from '@/lib/knowledge-data';
import { TopicStatus } from '@/lib/types';

const progressStore: Record<string, TopicStatus> = {
  'A-os-internals': 'completed',
  'A-tcp-ip': 'learning',
};

export async function GET() {
  const total = TOPICS.length;
  const completed = Object.values(progressStore).filter((s) => s === 'completed').length;
  const learning = Object.values(progressStore).filter((s) => s === 'learning').length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return NextResponse.json({
    totalTopics: total,
    completedCount: completed,
    learningCount: learning,
    percentage,
    progress: progressStore,
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { topicId, status } = body as { topicId: string; status: TopicStatus };
  if (!topicId || !status) {
    return NextResponse.json({ error: 'topicId and status are required' }, { status: 400 });
  }
  progressStore[topicId] = status;
  return NextResponse.json({ ok: true, topicId, status });
}
