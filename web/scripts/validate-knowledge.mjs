// Phase 6: Knowledge Graph Integrity & DAG Cycle Validator
import fs from 'node:fs';
import path from 'node:path';

const dataPath = path.resolve(process.cwd(), 'web/src/lib/knowledge-data.ts');
const content = fs.readFileSync(dataPath, 'utf8');

// Extract topic IDs and prerequisites from knowledge-data.ts
const idMatches = [...content.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1]);
const topicIds = new Set(idMatches.filter((id) => id.includes('-')));

const prereqBlocks = [...content.matchAll(/id:\s*'([^']+)'[\s\S]*?prerequisites:\s*\[([^\]]*)\]/g)];
const adj = new Map();

for (const [, id, rawPrereqs] of prereqBlocks) {
  if (!id.includes('-')) continue;
  const prereqs = rawPrereqs
    .split(',')
    .map((s) => s.trim().replace(/'/g, ''))
    .filter(Boolean);

  for (const p of prereqs) {
    if (!topicIds.has(p)) {
      console.error(`ERROR: Topic "${id}" references missing prerequisite "${p}"`);
      process.exit(1);
    }
  }
  adj.set(id, prereqs);
}

// Cycle detection (DFS)
const state = new Map(); // 0 = unvisited, 1 = visiting, 2 = visited
function hasCycle(node) {
  state.set(node, 1);
  for (const dep of adj.get(node) || []) {
    if (state.get(dep) === 1) return true;
    if (!state.get(dep) && hasCycle(dep)) return true;
  }
  state.set(node, 2);
  return false;
}

for (const id of topicIds) {
  if (!state.get(id) && hasCycle(id)) {
    console.error(`ERROR: Prerequisite cycle detected involving "${id}"`);
    process.exit(1);
  }
}

console.log(`OK: Validated ${topicIds.size} topics. Zero missing prerequisites, zero cycles.`);
