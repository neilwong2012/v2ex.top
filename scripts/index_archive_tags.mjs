import fs from 'node:fs/promises';
import { topicTags } from '../lib/openai-analysis.mjs';

// Keep historical reports immutable. Only index cards published before inline tags.
const docs = new URL('../docs/', import.meta.url);
const dates = {};
let count = 0;
for (const file of (await fs.readdir(new URL('_posts/', docs))).sort()) {
  if (!/^\d{4}-\d{2}-\d{2}-.+\.md$/.test(file)) continue;
  const post = await fs.readFile(new URL(`_posts/${file}`, docs), 'utf8');
  const ids = [...post.matchAll(/<details class="topic-card" data-topic-id="(\d+)"(?! data-tags=)/g)].map(m => m[1]);
  if (!ids.length) continue;
  const date = file.slice(0, 10);
  const data = JSON.parse(await fs.readFile(new URL(`data/${date}.json`, docs), 'utf8'));
  const topics = new Map(data.includedTopics.map(t => [String(t.id), t]));
  const analyses = new Map((data.deepseek?.analyses || []).map(a => [String(a.topic_id), a]));
  const records = {};
  for (const id of ids) {
    const tags = topicTags([], analyses.get(id)?.category, topics.get(id)?.node?.title);
    if (!tags.length) continue;
    records[id] = tags;
    count += 1;
  }
  if (Object.keys(records).length) dates[date] = records;
}
await fs.mkdir(new URL('_data/', docs), { recursive: true });
const rows = Object.entries(dates).map(([date, cards]) => `  "${date}": ${JSON.stringify(cards)}`);
await fs.writeFile(new URL('_data/archive_tags.json', docs), '{\n' + rows.join(',\n') + '\n}\n');
console.log({ dates: rows.length, count });
