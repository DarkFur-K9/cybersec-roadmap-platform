import { BRANCHES, TOPICS } from './knowledge-data';
import { GraphEdgeData, GraphNodeData, TopicStatus } from './types';

export function buildKnowledgeGraph(
  userProgress: Record<string, TopicStatus>,
  view: string = 'complete',
  search: string = '',
  levelFilter: string = 'all'
): { nodes: GraphNodeData[]; edges: GraphEdgeData[] } {
  const nodes: GraphNodeData[] = [
    {
      id: 'ROOT',
      label: 'CYBERSECURITY UNIVERSE',
      nodeType: 'root',
      status: 'learning',
      viewTags: ['complete', 'foundations', 'offensive', 'defensive', 'ai', 'cloud', 'defence'],
    },
  ];
  const edges: GraphEdgeData[] = [];

  for (const branch of BRANCHES) {
    const branchId = `BRANCH-${branch.code}`;
    nodes.push({
      id: branchId,
      label: `${branch.code}. ${branch.title}`,
      nodeType: 'branch',
      branchCode: branch.code,
      status: 'not_started',
      viewTags: ['complete'],
    });
    edges.push({
      id: `e-belongs-${branch.code}`,
      source: 'ROOT',
      target: branchId,
      edgeType: 'belongs_to',
    });

    for (const sub of branch.subbranches) {
      const subId = `SUB-${branch.code}-${sub.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12)}`;
      nodes.push({
        id: subId,
        label: sub,
        nodeType: 'subbranch',
        branchCode: branch.code,
        subbranchTitle: sub,
        status: 'not_started',
        viewTags: ['complete'],
      });
      edges.push({
        id: `e-sub-${subId}`,
        source: branchId,
        target: subId,
        edgeType: 'subbranch_of',
      });
    }
  }

  for (const topic of TOPICS) {
    const explicitStatus = userProgress[topic.id];
    const prereqsMet = topic.prerequisites.every(
      (pid) => userProgress[pid] === 'completed'
    );
    const effectiveStatus: TopicStatus = explicitStatus
      ? explicitStatus
      : prereqsMet
      ? 'not_started'
      : 'locked';

    const viewTags = ['complete'];
    if (topic.branchCode === 'A') viewTags.push('foundations');
    if (topic.branchCode === 'D') viewTags.push('offensive');
    if (topic.branchCode === 'E') viewTags.push('defensive');
    if (topic.isAiRelated || topic.branchCode === 'K') viewTags.push('ai');
    if (topic.branchCode === 'G') viewTags.push('cloud');
    if (topic.isDefenceRelated || topic.branchCode === 'L') viewTags.push('defence');

    nodes.push({
      id: topic.id,
      label: topic.title,
      nodeType: 'topic',
      branchCode: topic.branchCode,
      subbranchTitle: topic.subbranchTitle,
      slug: topic.slug,
      level: topic.level,
      status: effectiveStatus,
      viewTags,
    });

    const subId = `SUB-${topic.branchCode}-${topic.subbranchTitle.replace(/[^a-zA-Z0-9]/g, '').slice(0, 12)}`;
    edges.push({
      id: `e-topic-${topic.id}`,
      source: subId,
      target: topic.id,
      edgeType: 'belongs_to',
    });

    for (const prereqId of topic.prerequisites) {
      edges.push({
        id: `e-req-${prereqId}-${topic.id}`,
        source: prereqId,
        target: topic.id,
        edgeType: 'requires',
      });
    }
  }

  const q = search.trim().toLowerCase();
  const filteredNodes = nodes.filter((n) => {
    if (n.nodeType === 'root') return true;
    if (view !== 'complete' && n.nodeType === 'topic' && !n.viewTags.includes(view)) return false;
    if (levelFilter !== 'all' && n.nodeType === 'topic' && n.level !== levelFilter) return false;
    if (q && n.nodeType === 'topic' && !n.label.toLowerCase().includes(q)) return false;
    return true;
  });

  const nodeIds = new Set(filteredNodes.map((n) => n.id));
  const filteredEdges = edges.filter(
    (e) => nodeIds.has(e.source) && nodeIds.has(e.target)
  );

  return { nodes: filteredNodes, edges: filteredEdges };
}
