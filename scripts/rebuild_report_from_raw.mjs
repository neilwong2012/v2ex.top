import fs from 'node:fs/promises';

import { isAnalysisCandidate, rescoreReport, valueThreshold } from '../lib/value-score.mjs';
import { renderValueReport } from '../lib/report-renderer.mjs';
import { scrubSecrets } from '../lib/secret-redaction.mjs';

const timezone = 'Asia/Shanghai';
const targetDate = process.env.V2EX_DATE;
if (!/^\d{4}-\d{2}-\d{2}$/.test(targetDate || '')) {
  throw new Error('V2EX_DATE must be provided as YYYY-MM-DD');
}

const threshold = valueThreshold();
const rawUrl = new URL(`../v2ex_${targetDate}_raw.json`, import.meta.url);
const reportUrl = new URL(`../v2ex_${targetDate}_report.md`, import.meta.url);
const raw = rescoreReport(scrubSecrets(JSON.parse(await fs.readFile(rawUrl, 'utf8'))), threshold);
const topics = Array.isArray(raw.includedTopics) ? raw.includedTopics.filter(isAnalysisCandidate) : [];
const topicById = new Map(topics.map((topic) => [Number(topic.id), topic]));
const analysis = raw.openai ?? raw.deepseek;
const valuableAnalyses = (analysis?.analyses || [])
  .filter((item) => item.status === 'success' && item.keep)
  .filter((item) => topicById.has(Number(item.topic_id)))
  .map(item => ({ ...item, topic: topicById.get(Number(item.topic_id)) }));

const report = renderValueReport({
  generatedAt: raw.generatedAt,
  targetDate,
  scannedIds: raw.scannedIds,
  scannedTopicCount: raw.scannedTopicCount,
  scanGaps: raw.scanGaps,
  scanErrors: raw.scanErrors,
  allCreatedTopics: raw.allCreatedTopics,
  excludedTopics: raw.excludedTopics,
  includedTopics: topics,
  valuableAnalyses,
  analysisStats: analysis?.stats,
  downloadedReplyCount: raw.counts?.replies || 0,
  replyFetchErrors: Number(raw.replyFetchErrors ?? raw.replyBag?.filter((item) => item.error).length ?? 0),
  timezone,
});

await fs.writeFile(reportUrl, report);
console.log(JSON.stringify({
  targetDate,
  threshold,
  valuable: valuableAnalyses.length,
  reportFile: reportUrl.pathname,
}, null, 2));
