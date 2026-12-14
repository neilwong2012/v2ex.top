# Daily V2EX Yesterday Report

This repository downloads yesterday's V2EX topics and replies, uses OpenAI GPT-6.1 Terra to select high-value content, and publishes the generated Markdown report to GitHub Pages.

The report uses the Asia/Shanghai date boundary and always excludes `二手交易` and `推广` from analysis and recommendations. Topics with neither replies nor favorites are also excluded. At most 100 topics enter reply collection and analysis. When more qualify, the first 80 are selected by `3 × favorites + replies` (lower topic ID wins ties). The remaining 20 slots prioritize substantial posts with source links or code, measurements, and explanations of steps or comparisons. The heuristic requires at least 80 characters after removing links and markup. It caps the length bonus at 600 characters and breaks ties by the original popularity order. If there are no evidence signals, the most popular remaining topics fill the slots. Candidate priority never adds points to the final score. `counts.excludedByLimit` records the omitted count.

Each selected topic is analyzed using its title, body, and replies, then filtered and ranked by value score without duplicated keyword-based sections. Topic data from the initial scan remains available for auditing; reply archives contain only the selected topics.

## Setup

1. Create a V2EX Personal Access Token.
2. Add it as a repository secret named `V2EX_TOKEN`.
3. Create an OpenAI API key and add it as a repository secret named `OPENAI_API_KEY`. For the [Pro API credit benefit](https://help.openai.com/en/articles/20001626), use a project in the organization receiving the grant. Verify the grant and billing settings before use. Usage beyond the grant may incur charges. Never use a ChatGPT login token.
4. Enable GitHub Pages for this repository with **Build and deployment: GitHub Actions**.
5. Keep the `Daily V2EX Yesterday Report` workflow enabled.

To verify the repository secret, manually run `Daily V2EX Yesterday Report` with `check_openai_only` selected. This makes one real API request using synthetic content and skips V2EX collection, commits and Pages deployment.

## Run Locally

```bash
V2EX_TOKEN=your-token OPENAI_API_KEY=your-key npm run report
npm run publish:blog
```

Optional variables:

- `V2EX_DATE=YYYY-MM-DD`: generate a specific target date instead of yesterday.
- `V2EX_SCAN_LIMIT=1400`: fallback scan limit.
- `V2EX_SEARCH_WINDOW=6000`: date-bound binary-search window around the latest topic id.
- `V2EX_API_MAX_RETRIES=3`: retries for network errors and transient HTTP responses (408, 425, 429, and 5xx).
- `V2EX_API_RETRY_BASE_MS=500`: initial retry delay; subsequent retries use exponential backoff.
- `V2EX_API_RETRY_MAX_MS=5000`: maximum delay between retries.
- `OPENAI_MODEL=gpt-6.1-terra`: model used for per-topic analysis. In Actions, set the optional repository variable `OPENAI_MODEL` to override it.
- `OPENAI_REASONING_EFFORT=low` sets reasoning for each topic. The same optional Actions variable overrides this default.
- `OPENAI_CONCURRENCY=4`: number of concurrent topic analyses.
- `OPENAI_VALUE_THRESHOLD=60`: minimum validated score required to keep a topic.
- `OPENAI_MIN_SUCCESS_RATIO=0.8`: block publication when too many analyses fail.
- `OPENAI_MAX_INPUT_CHARS=200000`: per-topic input limit; all fetched replies for the selected topics are still archived locally.

After retries are exhausted, an isolated transient topic error is recorded in `scanErrors` and skipped so the rest of the daily report can finish. Authentication and rate-limit failures still block the run.

All topic and reply text is treated as untrusted data. OpenAI receives one topic at a time without tools, and its JSON response is validated, length-limited, stripped of HTML, and checked against real topic and reply IDs before it can enter the report.

Collection, analysis, report rebuilding and Pages publication share `lib/secret-redaction.mjs`. Recognizable credential strings (including VolcEngine access key IDs) and explicit credential assignments are replaced with `[REDACTED_SECRET]` before analysis or persistence, including reply archives and failure diagnostics. Other content, counts and links are retained. This filtering complements GitHub push protection; it does not disable it or guarantee detection of every possible credential format.

## Ranking and evaluation

The model receives the text and available replies without engagement counters. The local scorer recomputes a content score out of 100 from information density (25), actionability (25), evidence quality (20), novelty (15), topic consistency (10), and credibility (5). The prompt asks the model to distinguish reproducible evidence from claims and to consider different types of practical value for tutorials, tools and experience reports.

The `value-v2` formula in `lib/value-score.mjs` applies the same rules during collection, rebuilding and publication. Scores and bonuses are rounded to two decimals.

```text
favorite bonus = 8 × ln(1 + min(favorites, 20)) / ln(21)
reply bonus    = 4 × ln(1 + min(replies, 80)) / ln(81)
value score    = 0.88 × content score + favorite bonus + reply bonus
```

Publication requires model approval, at least 60 raw content points and a value score at or above the configured threshold (default 60 on the new scale). Advertising, insufficient information, title/content mismatch and lack of reusable information remain hard exclusions. New records preserve the original model decision in `model_keep`. Rebuilding older reports conservatively treats previously rejected topics as rejected.

Run `node scripts/replay_value_score.mjs 2026-11-12` to compare the last 30 archived reports ending on that date. It compares up to five matched ranking positions per day, uses stored content judgments, and counts newly eligible candidates separately. It makes no network requests and cannot estimate the quality of previously unscored posts.

To rebuild a report from an existing raw analysis without calling OpenAI again (both current `openai` and legacy `deepseek` archives are supported):

```bash
V2EX_DATE=YYYY-MM-DD npm run rebuild:report
V2EX_DATE=YYYY-MM-DD npm run publish:blog
```

## Outputs

For target date `YYYY-MM-DD`, the scripts generate:

- `v2ex_YYYY-MM-DD_raw.json`
- `v2ex_YYYY-MM-DD_report.md`
- `v2ex_yesterday_data/replies_YYYY-MM-DD.json`
- `docs/_posts/YYYY-MM-DD-v2ex-yesterday-report.md`
- `docs/data/YYYY-MM-DD.json`

If the API is blocked, the report script writes:

- `v2ex_YYYY-MM-DD_failure.json`
- `v2ex_YYYY-MM-DD_report_blocked.md`

The publishing script can also publish the blocked report so the Pages site reflects the failed run.

## Topic filters

Each new report stores the category and up to three short topic tags in the analysis. The V2EX node fills a spare slot. Select a tag on a card or in the filter bar to narrow the current date's list. The URL parameter `tag` preserves the selection for sharing and browser history. “全部” clears it.

For older cards without inline tags, `node scripts/index_archive_tags.mjs` builds `docs/_data/archive_tags.json` from published categories and node names without making API requests. Each page embeds only its own date's entries. If the latest collection is blocked, the homepage shows the most recent successful issue with its original date and a link to the failed run's report. Dated reports keep their original status.
