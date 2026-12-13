import { NextResponse } from 'next/server';
import { TOPICS } from '@/lib/knowledge-data';
import { getCoverageStats, getResourcesForTopic, LEARNING_RESOURCES } from '@/lib/resources';

export async function GET() {
  const urlCounts = new Map<string, number>();
  for (const r of LEARNING_RESOURCES) {
    urlCounts.set(r.url, (urlCounts.get(r.url) ?? 0) + 1);
  }
  const duplicateUrls = Array.from(urlCounts.entries())
    .filter(([, count]) => count > 1)
    .map(([url, count]) => ({ url, count }));

  const topicGaps = TOPICS.map((t) => {
    const res = getResourcesForTopic(t.id);
    const cats = new Set(res.map((r) => r.category));
    const missing: string[] = [];
    for (const req of ['video', 'course', 'docs', 'book', 'lab', 'paper', 'tool']) {
      if (!cats.has(req as never)) missing.push(req);
    }
    return {
      topicId: t.id,
      title: t.title,
      branchCode: t.branchCode,
      level: t.level,
      resourceCount: res.length,
      missingCategories: missing,
    };
  });

  return NextResponse.json({
    stats: getCoverageStats(),
    duplicateUrls,
    topicGaps,
  });
}
