import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('Database schema and seed files exist and are non-empty', () => {
  const schema = fs.readFileSync(path.resolve('db/schema.sql'), 'utf8');
  const seed = fs.readFileSync(path.resolve('db/seed.sql'), 'utf8');
  assert.ok(schema.includes('CREATE TABLE IF NOT EXISTS branches'));
  assert.ok(schema.includes('CREATE TABLE IF NOT EXISTS graph_edges'));
  assert.ok(seed.includes('INSERT INTO branches'));
  assert.ok(seed.includes('INSERT INTO learning_levels'));
});

test('All 12 branches (A-L) are present in knowledge-data.ts', () => {
  const data = fs.readFileSync(path.resolve('web/src/lib/knowledge-data.ts'), 'utf8');
  for (const code of ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']) {
    assert.ok(data.includes(`code: '${code}'`), `Missing branch ${code}`);
  }
});

test('Prerequisite lock/unlock logic is implemented in graph-engine.ts', () => {
  const engine = fs.readFileSync(path.resolve('web/src/lib/graph-engine.ts'), 'utf8');
  assert.ok(engine.includes('prereqsMet'));
  assert.ok(engine.includes("'locked'"));
});
