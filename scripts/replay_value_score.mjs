// Read-only comparison on already scored posts. No inference for unseen candidates.
import fs from 'node:fs/promises';
import { rescoreReport, selectAnalysisTopics } from '../lib/value-score.mjs';

const end = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(end || '')) throw new Error('Expected last date YYYY-MM-DD');
const root = new URL('../', import.meta.url);
const files = (await fs.readdir(root))
  .filter(file => /^v2ex_\d{4}-\d{2}-\d{2}_raw\.json$/.test(file) && file.slice(5, 15) <= end)
  .sort().slice(-30);
if (!files.length) throw new Error('No archived reports found');
const summary = { first: files[0].slice(5, 15), last: files.at(-1).slice(5, 15), reports: files.length,
  successfulAnalyses: 0, previouslyUnscoredCandidates: 0 };
const oldTop = [], newTop = [];
let before = 0, after = 0;
function kept(report) {
  return (report.openai ?? report.deepseek).analyses
    .filter(a => a.status === 'success' && a.keep)
    .sort((a, b) => b.value_score - a.value_score || (b.evidence_reply_ids?.length || 0) - (a.evidence_reply_ids?.length || 0));
}
for (const file of files) {
  const raw = JSON.parse(await fs.readFile(new URL(file, root), 'utf8'));
  const old = kept(raw);
  const current = kept(rescoreReport(raw));
  before += old.length;
  after += current.length;
  const limit = Math.min(5, old.length, current.length);
  oldTop.push(...old.slice(0, limit));
  newTop.push(...current.slice(0, limit));
  summary.successfulAnalyses += (raw.openai ?? raw.deepseek).analyses.filter(a => a.status === 'success').length;
  const originalIds = new Set(raw.includedTopics.map(t => t.id));
  const excluded = new Set(raw.excludedTopics.map(t => t.id));
  const pool = raw.allCreatedTopics.filter(t => !excluded.has(t.id));
  summary.previouslyUnscoredCandidates += selectAnalysisTopics(pool).filter(t => !originalIds.has(t.id)).length;
}
function stats(items) {
  return {
    slots: items.length,
    avgContent: items.length ? Number((items.reduce((n, a) => n + a.content_score, 0) / items.length).toFixed(2)) : null,
    below70: items.filter(a => a.content_score < 70).length,
  };
}
console.log(JSON.stringify({ ...summary, before, after, oldTop: stats(oldTop), newTop: stats(newTop) }, null, 2));
