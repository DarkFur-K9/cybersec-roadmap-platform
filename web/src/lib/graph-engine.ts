import { BRANCHES, TOPICS } from './knowledge-data';
import { GraphEdgeData, GraphNodeData, TopicStatus } from './types';

export function buildKnowledgeGraph(
  userProgress: Record<string, TopicStatus>,
  view: string = 'complete'
): { nodes: GraphNodeData[]; edges: GraphEdgeData[] } {
  const nodes: GraphNodeData[] = [
    {
      id: 'ROOT',
      label: 'CYBERSECURITY',
      nodeType: 'root',
      status: 'learning',
      viewTags: ['complete', 'foundations', 'offensive', 'defensive', 'ai', 'cloud', 'defence', 'career', 'cert'],
    },
  ];

  const edges: GraphEdgeData[] = [];

  for (const branch of BRANCHES) {
    nodes.push({
      id: `BRANCH-${branch.code}`,
      label: `${branch.code}. ${branch.title}`,
      nodeType: 'branch',
      branchCode: branch.code,
      status: 'not_started',
      viewTags: ['complete'],
    });
    edges.push({
      id: `e-root-${branch.code}`,
      source: 'ROOT',
      target: `BRANCH-${branch.code}`,
      edgeType: 'parent_child',
    });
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
      level: topic.level,
      status: effectiveStatus,
      viewTags,
    });

    edges.push({
      id: `e-b-${topic.id}`,
      source: `BRANCH-${topic.branchCode}`,
      target: topic.id,
      edgeType: 'parent_child',
    });

    for (const prereqId of topic.prerequisites) {
      edges.push({
        id: `e-pre-${prereqId}-${topic.id}`,
        source: prereqId,
        target: topic.id,
        edgeType: 'prerequisite',
      });
    }
  }

  if (view === 'complete') {
    return { nodes, edges };
  }

  const filteredNodes = nodes.filter(
    (n) => n.nodeType === 'root' || n.viewTags.includes(view)
  );
  const nodeIds = new Set(filteredNodes.map((n) => n.id));
  const filteredEdges = edges.filter(
    (e) => nodeIds.has(e.source) && nodeIds.has(e.target)
  );

  return { nodes: filteredNodes, edges: filteredEdges };
}
