import { NextRequest, NextResponse } from 'next/server';
import { getCoverageStats, LEARNING_RESOURCES } from '@/lib/resources';

export async function GET(req: NextRequest) {
  const branch = req.nextUrl.searchParams.get('branch') || 'all';
  const category = req.nextUrl.searchParams.get('category') || 'all';
  const difficulty = req.nextUrl.searchParams.get('difficulty') || 'all';
  const cost = req.nextUrl.searchParams.get('cost') || 'all';
  const topicId = req.nextUrl.searchParams.get('topicId') || '';
  const search = (req.nextUrl.searchParams.get('search') || '').trim().toLowerCase();

  const filtered = LEARNING_RESOURCES.filter((r) => {
    if (topicId && !r.topicIds.includes(topicId)) return false;
    if (branch !== 'all' && !r.branchCodes.includes(branch)) return false;
    if (category !== 'all' && r.category !== category) return false;
    if (difficulty !== 'all' && r.difficulty !== difficulty) return false;
    if (cost === 'free' && !r.costCategory.startsWith('free')) return false;
    if (cost === 'freemium' && r.costCategory !== 'freemium') return false;
    if (cost === 'paid' && r.costCategory !== 'paid') return false;
    if (search) {
      const hay = `${r.title} ${r.provider} ${r.description} ${r.url}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  return NextResponse.json({
    stats: getCoverageStats(),
    count: filtered.length,
    resources: filtered,
  });
}
