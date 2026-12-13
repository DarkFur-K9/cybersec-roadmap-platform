'use client';

import { useEffect, useState } from 'react';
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
  { id: 'complete', label: 'Complete Map' },
  { id: 'foundations', label: 'Foundations' },
  { id: 'offensive', label: 'Offensive' },
  { id: 'defensive', label: 'Defensive' },
  { id: 'ai', label: 'AI & Cyber' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'defence', label: 'Defence & DRDO' },
];

export default function MindMapPage() {
  const [view, setView] = useState('complete');
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  useEffect(() => {
    fetch(`/api/graph?view=${view}`)
      .then((r) => r.json())
      .then((data: { nodes: GraphNodeData[]; edges: GraphEdgeData[] }) => {
        const rfNodes: Node[] = data.nodes.map((n, idx) => ({
          id: n.id,
          position: {
            x: n.nodeType === 'root' ? 400 : (idx % 4) * 260,
            y: n.nodeType === 'root' ? 20 : Math.floor(idx / 4) * 140 + 120,
          },
          data: { label: `${n.label} [${n.status}]` },
          style: {
            background: '#131A26',
            color: '#F1F5F9',
            border: n.status === 'locked' ? '1px dashed #475569' : '1px solid #38BDF8',
            borderRadius: '8px',
            padding: '8px 12px',
            fontSize: '12px',
          },
        }));

        const rfEdges: Edge[] = data.edges.map((e) => ({
          id: e.id,
          source: e.source,
          target: e.target,
          animated: e.edgeType === 'prerequisite',
          style: {
            stroke: e.edgeType === 'prerequisite' ? '#F59E0B' : '#475569',
          },
        }));

        setNodes(rfNodes);
        setEdges(rfEdges);
      });
  }, [view]);

  return (
    <div className="h-[calc(100vh-3rem)] flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">Cybersecurity Mind Map</h2>
        <div className="flex flex-wrap gap-1.5">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              onClick={() => setView(v.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                view === v.id
                  ? 'bg-[#38BDF8] text-[#0B0F17]'
                  : 'bg-[#131A26] text-[#94A3B8] border border-[#263248] hover:text-[#F1F5F9]'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 rounded-lg border border-[#263248] bg-[#0B0F17] overflow-hidden">
        <ReactFlow nodes={nodes} edges={edges} fitView>
          <Background color="#1B2434" gap={20} />
          <Controls />
          <MiniMap nodeColor="#38BDF8" maskColor="rgba(11, 15, 23, 0.8)" />
        </ReactFlow>
      </div>
    </div>
  );
}
