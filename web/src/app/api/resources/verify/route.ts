import { NextRequest, NextResponse } from 'next/server';
import { LEARNING_RESOURCES } from '@/lib/resources';

export async function POST(req: NextRequest) {
  const { url } = (await req.json()) as { url?: string };
  if (!url) {
    return NextResponse.json({ error: 'url is required' }, { status: 400 });
  }

  const matched = LEARNING_RESOURCES.find((r) => r.url === url);
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(url, { method: 'HEAD', signal: controller.signal, redirect: 'follow' });
    clearTimeout(timer);
    return NextResponse.json({
      url,
      knownInCatalog: Boolean(matched),
      reachable: res.ok,
      httpStatus: res.status,
      checkedAt: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json({
      url,
      knownInCatalog: Boolean(matched),
      reachable: false,
      error: err instanceof Error ? err.message : 'Request failed',
      checkedAt: new Date().toISOString(),
    });
  }
}
