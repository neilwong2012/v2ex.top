// Candidate selection happens before fetching replies. Never use this heuristic
// as evidence for the final content score.
export const MAX_ANALYSIS_TOPICS = 100;
export const DISCOVERY_SLOTS = 20;
export const MIN_CONTENT_SCORE = 60;
export const SCORING_VERSION = 'value-v2';

export function valueThreshold(value = process.env.OPENAI_VALUE_THRESHOLD) {
  if (value == null || value === '') return 60;
  const threshold = Number(value);
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 100) {
    throw new RangeError('OPENAI_VALUE_THRESHOLD must be between 0 and 100');
  }
  return threshold;
}

function count(value) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0;
}

export function isAnalysisCandidate(topic) {
  return count(topic?.replies) > 0 || count(topic?.stars) > 0;
}

function discoveryScore(topic) {
  const body = String(topic.content || topic.content_rendered || '').slice(0, 12000);
  const plain = body.replace(/<[^>]*>/g, ' ').replace(/https?:\/\/\S+/g, ' ').trim();
  if (plain.length < 80) return 0;
  const signals = [
    /https?:\/\/|<pre\b|<code\b|```/i.test(body),
    /\d+(?:\.\d+)?\s*(?:%|毫秒|秒|分钟|小时|天|元|次|倍|[kmgt]b|ms\b|qps)/i.test(plain),
    /(?:^|\n)\s*(?:1[.、)]|[-*] )|<li\b|步骤|复现|排查|解决方案|对照|实测|复盘/i.test(body),
  ].filter(Boolean).length;
  return signals ? signals + Math.min(plain.length, 600) / 600 : 0;
}

export function selectAnalysisTopics(topics) {
  const heat = t => 3 * count(t.stars) + count(t.replies);
  const ranked = topics.filter(isAnalysisCandidate)
    .sort((a, b) => heat(b) - heat(a) || Number(a.id) - Number(b.id));
  if (ranked.length <= MAX_ANALYSIS_TOPICS) return ranked;
  const cutoff = MAX_ANALYSIS_TOPICS - DISCOVERY_SLOTS;
  const remaining = ranked.slice(cutoff);
  const chosen = remaining.map(topic => ({ topic, score: discoveryScore(topic) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, DISCOVERY_SLOTS)
    .map(entry => entry.topic);
  return [...ranked.slice(0, cutoff), ...chosen];
}

const round = n => Math.round(n * 100) / 100;
const bonus = (n, cap, points) => round(points * Math.log1p(Math.min(count(n), cap)) / Math.log1p(cap));
export const favoriteWeightForCount = n => bonus(n, 20, 8);
export const replyWeightForCount = n => bonus(n, 80, 4);

// Live collection, offline rebuild and public JSON all use this function.
// Old archives only contain the final keep decision. Never promote a prior rejection.
export function scoreAnalysis(item, topic, threshold = valueThreshold()) {
  if (item?.status !== 'success') return item;
  const raw = Number(item.content_score ?? item.value_score);
  const content = Number.isFinite(raw) ? Math.min(100, Math.max(0, raw)) : 0;
  const reply = replyWeightForCount(topic?.replies);
  const favorite = favoriteWeightForCount(topic?.stars);
  const engagement = round(reply + favorite);
  const score = round(content * 0.88 + engagement);
  const rejected = item.title_content_consistent === false || item.has_reusable_information === false
    || item.risk_flags?.some(flag => ['疑似广告', '信息不足', '主题不一致'].includes(flag));
  const approved = (item.model_keep ?? item.keep) === true;
  return {
    ...item,
    scoring_version: SCORING_VERSION,
    content_score: content,
    reply_weight: reply,
    favorite_weight: favorite,
    engagement_weight: engagement,
    value_score: score,
    keep: approved && !rejected && content >= MIN_CONTENT_SCORE && score >= threshold,
  };
}

export function rescoreReport(payload, threshold = valueThreshold()) {
  const provider = payload.openai ? 'openai' : 'deepseek';
  const analysis = payload[provider];
  if (!Array.isArray(analysis?.analyses)) return payload;
  const topics = new Map((payload.includedTopics || []).filter(isAnalysisCandidate).map(t => [Number(t.id), t]));
  const analyses = analysis.analyses.map(item => {
    const topic = topics.get(Number(item.topic_id));
    if (!topic && item.status === 'success') return { ...item, keep: false };
    return scoreAnalysis(item, topic, threshold);
  });
  const valuable = analyses.filter(item => item.status === 'success' && item.keep).length;
  return {
    ...payload,
    counts: { ...payload.counts, valuable },
    [provider]: {
      ...analysis, analyses, scoring_version: SCORING_VERSION, value_threshold: threshold,
      stats: { ...analysis.stats, kept: valuable },
    },
  };
}
