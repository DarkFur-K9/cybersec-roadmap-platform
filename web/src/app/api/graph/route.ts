import { NextRequest, NextResponse } from 'next/server';
import { buildKnowledgeGraph } from '@/lib/graph-engine';
import { TopicStatus } from '@/lib/types';

const defaultProgress: Record<string, TopicStatus> = {
  'A-comp-arch': 'completed',
  'A-tcp-ip': 'completed',
  'A-os-internals': 'learning',
};

export async function GET(req: NextRequest) {
  const view = req.nextUrl.searchParams.get('view') || 'complete';
  const search = req.nextUrl.searchParams.get('search') || '';
  const level = req.nextUrl.searchParams.get('level') || 'all';
  const graph = buildKnowledgeGraph(defaultProgress, view, search, level);
  return NextResponse.json(graph);
}
