import { NextRequest, NextResponse } from 'next/server';
import { buildKnowledgeGraph } from '@/lib/graph-engine';
import { TopicStatus } from '@/lib/types';

// In-memory store for local dev; backed by PostgreSQL in production (db/schema.sql)
const defaultProgress: Record<string, TopicStatus> = {
  'A-os-internals': 'completed',
  'A-tcp-ip': 'learning',
};

export async function GET(req: NextRequest) {
  const view = req.nextUrl.searchParams.get('view') || 'complete';
  const graph = buildKnowledgeGraph(defaultProgress, view);
  return NextResponse.json(graph);
}
