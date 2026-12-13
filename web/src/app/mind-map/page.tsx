'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { GraphEdgeData, GraphNodeData } from '@/lib/types';

const VIEWS = [
  { id: 'complete', label: 'Complete Universe' },
  { id: 'foundations', label: 'Foundations' },
  { id: 'offensive', label: 'Offensive' },
  { id: 'defensive', label: 'Defensive' },
  { id: 'ai', label: 'AI & Cyber' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'defence', label: 'Defence & DRDO' },
];

export default function MindMapPage() {
  const router = useRouter();
  const [view, setView] = useState('complete');
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('all');
  const [showPrereqs, setShowPrereqs] = useState(true);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  useEffect(() => {
    const params = new URLSearchParams({ view, search, level });
    fetch(`/api/graph?${params.toString()}`)
      .then((r) => r.json())
      .then((data: { nodes: GraphNodeData[]; edges: GraphEdgeData[] }) => {
        const tierY: Record<string, number> = { root: 20, branch: 140, subbranch: 280, topic: 440 };
        const tierCounts: Record<string, number> = { root: 0, branch: 0, subbranch: 0, topic: 0 };

        const rfNodes: Node[] = data.nodes.map((n) => {
          const idx = tierCounts[n.nodeType] ?? 0;
          tierCounts[n.nodeType] = idx + 1;
          const x = n.nodeType === 'root' ? 600 : (idx % 8) * 240;
          const y = (tierY[n.nodeType] ?? 440) + Math.floor(idx / 8) * 90;

          return {
            id: n.id,
            position: { x, y },
            data: { label: n.nodeType === 'topic' ? `${n.label} (${n.level}) [${n.status}]` : n.label, slug: n.slug },
            style: {
              background: n.nodeType === 'root' ? '#1B2434' : '#131A26',
              color: '#F1F5F9',
              border: n.status === 'locked' ? '1px dashed #475569' : n.nodeType === 'branch' ? '1px solid #F59E0B' : '1px solid #38BDF8',
              borderRadius: '8px',
              padding: '8px 12px',
              fontSize: '11px',
              cursor: n.slug ? 'pointer' : 'default',
            },
          };
        });

        const rfEdges: Edge[] = data.edges
          .filter((e) => showPrereqs || e.edgeType !== 'requires')
          .map((e) => ({
            id: e.id,
            source: e.source,
            target: e.target,
            animated: e.edgeType === 'requires',
            style: {
              stroke: e.edgeType === 'requires' ? '#F59E0B' : '#334155',
              strokeDasharray: e.edgeType === 'requires' ? '5 5' : undefined,
            },
          }));

        setNodes(rfNodes);
        setEdges(rfEdges);
      });
  }, [view, search, level, showPrereqs]);

  return (
    <div className="h-[calc(100vh-3rem)] flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold">Cybersecurity Knowledge Mind Map</h2>
          <p className="text-xs text-[#94A3B8]">Solid lines: Hierarchy (belongs_to / subbranch_of) · Dashed amber: Learning Dependency (requires). Click any topic node to open.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            placeholder="Search topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-md border border-[#263248] bg-[#131A26] px-3 py-1.5 text-xs text-[#F1F5F9]"
          />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-md border border-[#263248] bg-[#131A26] px-2 py-1.5 text-xs text-[#F1F5F9]"
          >
            <option value="all">All Levels</option>
            {['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <button
            onClick={() => setShowPrereqs(!showPrereqs)}
            className="rounded-md border border-[#263248] bg-[#131A26] px-3 py-1.5 text-xs text-[#F59E0B]"
          >
            {showPrereqs ? 'Hide Prerequisites' : 'Show Prerequisites'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            onClick={() => setView(v.id)}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              view === v.id
                ? 'bg-[#38BDF8] text-[#0B0F17]'
                : 'bg-[#131A26] text-[#94A3B8] border border-[#263248] hover:text-[#F1F5F9]'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="flex-1 rounded-lg border border-[#263248] bg-[#0B0F17] overflow-hidden">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodeClick={(_, node) => {
            const slug = (node.data as { slug?: string })?.slug;
            if (slug) router.push(`/topics/${slug}`);
          }}
          fitView
        >
          <Background color="#1B2434" gap={20} />
          <Controls />
          <MiniMap nodeColor="#38BDF8" maskColor="rgba(11, 15, 23, 0.8)" />
        </ReactFlow>
      </div>
    </div>
  );
}
