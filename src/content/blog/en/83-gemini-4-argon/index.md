---
title: "Gemini 4 Argon and Gemini 3.8 Flash: Where They Fit and What to Change When Migrating"
summary: "Google made Gemini 4 Argon generally available on October 13. It is the first Gemini 4 model and Google's first new top-tier model in eight months, since Gemini 3.1 Pro Preview. On the Artificial Analysis index (high thinking) it scores 53, level with GPT-6 Astra, and its 15% hallucination rate is the lowest among leading models. Measured as cost per task, though, it is more expensive than Opus 5.5 high (54 points, $1.82) even at the introductory price ($1.99), and rises to $3.98 when standard pricing starts on December 1. Meanwhile, since October 8, requests to gemini-3.7-flash are automatically routed to 3.8 Flash. The per-token price is the same, but AA's measurements show cost per task up 33% and output speed roughly halved. This post covers where Argon is worth using, what to change when moving from 3.1 Pro (explicit caching, output limits, timeouts, long-output continuation), and what teams silently moved off 3.7 Flash should check."
date: "2026-10-16T10:00:00+09:00"
tags:
  - gemini
  - gemini-4-argon
  - llm
  - model-release
  - agent-engineering
draft: false
---

This is the seventh post in the series where I look at new model releases. This time it is two Google models: **Gemini 4 Argon**, generally available since October 13, and **Gemini 3.8 Flash**, released on September 2.

Argon is the first model in the Gemini 4 family. Google announced it on September 30 but initially opened it only to members of Fairwind, its program for cybersecurity defenders. On October 13 it became available through the API and the Gemini app. Google's previous Pro-tier model was Gemini 3.1 Pro Preview, released in February. In [#57](/en/blog/57-gemini-grok-migration/) I noted that 3.5 Pro, due in June, kept slipping. The Gemini API model list today has no 3.5 Pro; the Pro tier skipped straight to the next generation after eight months.

3.8 Flash is here because the 3.7 Flash covered in [#57](/en/blog/57-gemini-grok-migration/) was replaced after two months. Since October 8, requests sent to `gemini-3.7-flash` are served by `gemini-3.8-flash`. Teams that changed nothing in their code are already running 3.8 Flash.

As before, I did not call the API to measure anything. The numbers come from Google's documentation, model cards and pricing page, plus Artificial Analysis (AA) measurements (Intelligence Index v4.3.2). To keep the comparison consistent, I reuse the AA cost-per-task figures from [#75](/en/blog/75-opus-5-5-gpt-6-sol/).

---

## Timeline and pricing

| Date | Event |
|---|---|
| Feb 19 | Gemini 3.1 Pro Preview released (previous Pro tier) |
| Aug 13 | Gemini 3.7 Flash released |
| Sep 2 | Gemini 3.8 Flash GA |
| Sep 30 | Gemini 4 Argon announced, first offered to Fairwind members |
| Oct 8 | 3.7 Flash deprecated, requests routed to 3.8 Flash. 3.5 Flash routed to 3.6 Flash |
| Oct 13 | Gemini 4 Argon GA (API, Gemini app, Antigravity) |

Prices from the Gemini API pricing page (USD per million tokens, standard tier):

| Model | Input | Cached read | Output | After promotion |
|---|---|---|---|---|
| Gemini 4 Argon | $2 | $0.10 | $10 | From Dec 1: $4 / $0.20 / $20 |
| Gemini 3.1 Pro Preview | $2 ($4 above 200K) | $0.20 | $12 ($18 above 200K) | No promotion |
| Gemini 3.8 Flash | $0.75 | $0.075 | $3.75 | From Jan 1: $1.50 / $0.15 / $7.50 |
| Gemini 3.5 Flash-Lite | $0.30 | $0.03 | $2.50 | No promotion |

Argon also launched at a promotional price, ending November 30, a month earlier than Flash's. At standard pricing both input and output cost more than 3.1 Pro. On the other hand, Argon's pricing has no 200K-token surcharge tier, so for prompts above 200K its standard input price equals 3.1 Pro's. Argon is not available on the free tier or the Google AI Pro plan.

---

## Gemini 4 Argon: what Google reports

Google's model card compares Argon with GPT-6 Astra, Claude Fable 5.1 and Claude Opus 5.5. A selection:

| Area | Benchmark | Argon | GPT-6 Astra | Fable 5.1 | Opus 5.5 |
|---|---|---|---|---|---|
| Knowledge work | Vals Index | **68.9%** | 63.1% | 65.8% | 67.0% |
| Knowledge work | Vals Finance Agent v2 | **65.4%** | 53.5% | 58.9% | 58.6% |
| Knowledge work | Harvey Legal Agent | **19.6%** | 5.4% | 6.7% | 3.8% |
| Coding | DeepSWE v1.1 | **77.9%** | 74.1% | 67.4% | 74.2% |
| Coding | FrontierSWE v2 | 55.0% | **65.5%** | 56.3% | 62.3% |
| Coding | Terminal-bench 4.0 | 57.4% | 58.2% | 57.9% | **66.4%** |
| Long context | GraphWalks 256K–1M (F1) | **84.2%** | 71.8% | 65.0% | 66.8% |
| Multimodal | LVBench (long video) | **91.7%** | 87.5% | 79.7% | 83.7% |

Strengths and weaknesses are fairly clear. Argon leads by wide margins on finance and legal agent tasks, on long context near 1M tokens, and on long-video understanding. It trails Opus 5.5 or Astra on Terminal-bench 4.0, which measures long terminal sessions, and on FrontierSWE. It ranks first on DeepSWE, but the coding benchmarks point in different directions.

All of these are Google's own runs. TechTimes pointed out that the published scores use the `high` thinking level, while the default in the API and the app is `medium`. Results at default settings may differ from this table.

AA's independent measurements (high):

- **Intelligence Index 53.** Level with GPT-6 Astra (max, 53) and one point above GPT-6.1 Sol (max, 52). Below Opus 5.5 (max, 58) and Sonnet 5.5 (56). On the same index, Gemini 3.1 Pro Preview scores 30 and 3.8 Flash (high) 41.
- **Hallucination rate 15%.** This is the share of questions in AA-Omniscience where the model made up an answer. GPT-6 Astra is at 51%, GPT-6.1 Sol at 54%. Accuracy, however, is 50%, below Astra's 63%. With lower accuracy and a lower hallucination rate, the likely reason is that Argon says "I don't know" more often, rather than that it knows more.
- **High output volume.** About 62,000 output tokens per AA task, 2.3 times GPT-6 Astra's roughly 27,000.

Reports of slowness follow from that. The Hacker News launch thread has both "slow" and "very fast" comments, and two reports of reasoning that looped without finishing. One user wrote that it was "the first near-frontier model we've caught in infinite reasoning loops in a long time." These are anecdotes, but Google's model card also lists "occasional slowness or timeout issues" as a known limitation.

---

## Where Argon sits on cost per task

In [#75](/en/blog/75-opus-5-5-gpt-6-sol/) I picked the cheapest configuration for each AA index target. The index version is the same (v4.3.2), so Argon can be added to that list.

| Configuration | AA index | Cost per task |
|---|---|---|
| Gemini 3.8 Flash high | 41 | $1.24 |
| GPT-6 Sol high | 43 | $0.37 |
| GPT-6 Sol max | 48 | $1.06 |
| Claude Opus 5.5 medium | 51 | $1.34 |
| GPT-6.1 Sol max | 52 | ~$5.37 |
| Gemini 4 Argon high (promo) | 53 | $1.99 |
| GPT-6 Astra max | 53 | $3.26 |
| Claude Opus 5.5 high | 54 | $1.82 |
| Gemini 4 Argon high (standard, Dec) | 53 | $3.98 |

The GPT-6.1 Sol figure is derived from AA's statement that it costs 2.7 times Argon. The Opus 5.5 and GPT-6 Sol figures are as of September 24, when I wrote #75.

On the AA index alone, the case for Argon is weak. Even at the promotional price, Opus 5.5 high scores one point higher for less. At standard pricing in December, Argon costs 22% more than Astra. The same holds for 3.8 Flash: GPT-6 Sol high scores two points higher at under a third of the cost.

So the reasons to choose Argon lie outside the composite index. The ones with evidence in this round:

- **Work where wrong answers are expensive.** Financial and legal document analysis, internal knowledge Q&A: tasks where a plausible wrong answer turns into human review time. The 15% hallucination rate is an independent measurement and the gap to other frontier models is large. Google's own Vals Finance Agent and Harvey Legal Agent scores point the same way.
- **Feeding hundreds of thousands of tokens at once.** On GraphWalks 256K–1M, Argon scores 84.2% versus Opus 5.5's 66.8% (Google's runs), and there is no 200K pricing tier.
- **Long video together with documents.** LVBench 91.7% (Google's runs) and support for agentic video processing (`media_processing="agentic"`).
- **Very long outputs.** A single request can continue output up to about one million tokens, which suits large code migrations or long report generation. Work that other models split across many requests can be handled in one, but you have to handle continuation yourself, as described below.

For terminal-heavy coding agents, Opus 5.5 leads on Terminal-bench 4.0 and Opus 5.5 high is also cheaper on AA cost. If your coding agent already runs well on Claude or GPT, there is not yet a strong case to move it to Argon.

---

## Code that called 3.7 Flash has run on 3.8 Flash since October 8

The Gemini API changelog entry for October 8 is short: "`gemini-3.7-flash` is deprecated and has been replaced by `gemini-3.8-flash`. API requests to `gemini-3.7-flash` are automatically routed to `gemini-3.8-flash`." The endpoint was not shut down, so nothing errors. 3.5 Flash requests were routed to 3.6 Flash the same day.

Both models cost $0.75 / $3.75 per million tokens, so it is easy to assume the bill is unaffected. AA's measurements side by side (both high) say otherwise:

| Metric | 3.7 Flash | 3.8 Flash | Change |
|---|---|---|---|
| AA index | 39 | 41 | +2 |
| Cost per task | $0.93 | $1.24 | +33% |
| Output tokens for the index run | 100M | 170M | +70% |
| Output speed | 284.8 tok/s | 146.7 tok/s | about half |
| Time to first token | 8.8 s | 23.6 s | 2.7x |

The same work uses more tokens, and the tokens arrive more slowly. Google did not hide this. The Google Cloud developer guide for 3.8 Flash says that 3.8 Flash "delivers better accuracy and more reliable performance at the cost of higher token consumption," and "if you want to optimize for compute efficiency, consider using 3.7 Flash." A month later, 3.7 Flash became a routing target.

The routing matters in three cases:

- **Latency-sensitive paths.** For real-time chat or requests where a user waits, a 2.7x longer time to first token is immediately noticeable. AA measured at high, so the actual gap depends on the thinking level.
- **Budgets built on 3.7 Flash.** Same price per token, more tokens, bigger bill. When the price doubles on January 1, the two effects stack.
- **Post-processing that depends on output shape.** A different model is answering, so length and format can shift. 3.8 Flash is built on 3.7 Flash, so large differences are less likely, but check any parsers.

The fix is sequential. First, name `gemini-3.8-flash` explicitly so the code matches what actually runs. Then set `thinking_level` explicitly. The 3.8 Flash default is `medium`; for latency-sensitive paths, drop to `low` and check quality. If token usage is still a problem, compare on the same tasks against 3.6 Flash (same price, no shutdown date announced) or 3.5 Flash-Lite ($0.30 / $2.50). I could not find AA v4.3.2 figures for 3.6 Flash, so that one needs your own measurement.

---

## Moving from Gemini 3.1 Pro Preview to Argon

The Google Cloud developer guide for Argon includes a migration path from 3.1 Pro Preview. Combined with the Gemini API documentation:

**Required changes**

- **Explicit caching is gone.** Caches created with `caches.create` and `cached_content` references return errors. Argon supports only implicit caching: identical prefixes of at least 4,096 tokens on the Gemini API (6,144 on Google Cloud) are cached automatically, with a 95% discount on cached reads. If you kept long documents in an explicit cache on 3.1 Pro, put the static content at the very start of the prompt instead. Explicit caches guarantee hits; implicit caching does not, so check cached-token counts in responses after the change.
- **Remove parameters that error.** `frequency_penalty`, `presence_penalty` and `candidate_count` return 400. Prefilled model turns at the end of the history are not supported. `temperature`, `top_p` and `top_k` are silently ignored.
- **Replace `thinking_budget` and `minimal` with `thinking_level`.** On Google Cloud both return 400. On the Gemini API (GenerateContent), `thinking_budget` is mapped to the nearest level with a warning. Since the platforms differ, change it explicitly either way.
- **Revisit output limits.** Thinking tokens count toward `max_output_tokens`, and Argon spends more of it thinking on hard tasks. The docs advise raising any limit below 32,768 to at least 32,768. The per-request cap for non-streaming REST calls dropped from 65,536 on 3.x to 32,768.
- **Raise timeouts.** Hard requests take minutes. The Gemini API docs recommend client timeouts of at least 15 minutes, and other guidance says 20. A 1–2 minute timeout tuned for 3.1 Pro just retries and adds cost.
- **Match tool responses exactly.** Each `FunctionResponse` must match the `id`, `name` and order of the preceding `FunctionCall`. The guide also says not to put free text before tool calls.

Before and after with the Python SDK:

```python
# 3.1 Pro Preview
config = types.GenerateContentConfig(
    cached_content=cache.name,
    temperature=0.2,
    thinking_config=types.ThinkingConfig(thinking_budget=8192),
    max_output_tokens=8192,
)

# Gemini 4 Argon
config = types.GenerateContentConfig(
    # explicit cache removed: put static documents at the start of contents
    thinking_config=types.ThinkingConfig(thinking_level="MEDIUM"),
    max_output_tokens=32768,
)
```

**Extra handling for long outputs**

Outputs longer than 64K tokens come back in several continuation steps. Recent official SDKs (for example Python `google-genai` 2.30.1 or later) handle this automatically. In a custom loop, while `finish_reason` is `CONTINUATION`, resend the original `contents`, `system_instruction` and `tools` with the latest `continuation_token`. Do not append partial output to `contents`.

One trap: according to the Gemini API docs, on hard tasks the model can spend an entire request on thinking and **return no text, only a `continuation_token`.** Code that treats empty text as a failure and retries will start over instead of continuing, and pay twice. Check for a `continuation_token` first in the empty-response branch.

**Settings to revisit**

- **Set `thinking_level` explicitly.** The default is `medium`; published benchmarks use `high`. If you are switching for the published performance, measure at `high`. Google recommends evaluating all three levels and picking the lowest one that meets your quality bar.
- **Budget for the end of the promotion.** Prices double after November 30. Compare against 3.1 Pro at standard pricing ($4 / $20).
- **Decide on the new API.** The Gemini API quickstart now uses `client.interactions.create` (the Interactions API), and GenerateContent is labeled legacy. Long-output continuation, however, is supported on GenerateContent first and listed as "coming soon" for Interactions. If you need long outputs, stay on GenerateContent for now.

**Unchanged:** input modalities (text, image, video, audio, PDF), function calling, code execution, search grounding, structured output and the Batch API all carry over. Argon does not support the Live API, so keep real-time voice paths on the 3.8 Live models.

---

## Moving from 3.7 Flash to 3.8 Flash

The 3.7 Flash migration is covered in [#57](/en/blog/57-gemini-grok-migration/): removing sampling parameters, switching `thinking_budget` to `thinking_level`, and dropping `minimal` all still apply. New items in the 3.8 Flash guide:

- `frequency_penalty`, `presence_penalty` and `candidate_count` are errors, not ignored.
- Free text before a tool call can cause `Malformed_Function_Call` errors. To record progress before a tool call, the guide suggests defining a separate function such as `update()` and passing the notes as its arguments.
- History cannot end with a model turn, and empty turns are dropped or fail validation.

If your code already went through the 3.7 Flash migration, check only the model name and `thinking_level`. If it still passed `frequency_penalty` to 3.7 Flash, it may have started erroring after the routing, so check error logs from October 8 onward.

---

## Which model for which job

From AA costs and the characteristics confirmed here:

- **Bulk classification, tagging, extraction:** 3.5 Flash-Lite is still the cheapest and still supports `minimal`. The Argon guide suggests `low` for these tasks, but there is no reason to use Argon for them.
- **Main model for general agents and coding:** within Google, 3.8 Flash. It uses more tokens than 3.7 Flash, so measure while lowering `thinking_level`. Across vendors, GPT-6 Sol reaches the same AA score far more cheaply.
- **Knowledge work where errors are costly, long documents and video:** the strongest case for trying Argon. Hallucination rate, long context and finance/legal scores all point here, and the promotional price runs until November 30.
- **Terminal-heavy, long-running coding agents:** on current data Opus 5.5 leads on both performance and AA cost.
- **Latency-sensitive conversational paths:** not Argon. 3.8 Flash's time to first token also grew, so measure at `low` and compare with 3.6 Flash if needed.

---

## How to check on your own workload

I did not run these, so this is a proposed procedure.

1. **Find out which model actually answered.** If code still calls `gemini-3.7-flash`, 3.8 Flash is already answering. Log the model version from response metadata and look for paths where the requested and responding models differ.
2. **Compare before and after October 8.** For 3.7 Flash paths, compare output tokens, time to first token and cost per request with the week before the routing. Check whether tokens rose by anything like AA's 70%.
3. **Set a baseline on 20 to 50 representative tasks.** Record success rate, cost per task, time and human corrections for 3.1 Pro or whatever you use now.
4. **Measure Argon at all three thinking levels.** Published scores use `high`; the default is `medium`. Run `low`, `medium` and `high`, and pick the lowest that meets your bar.
5. **Compute cost at standard pricing and per completed task.** The promotion ends November 30. Include the cost of requests that failed through timeouts or reasoning loops, divided by successful tasks.
6. **Count hallucinations separately.** If hallucination rate is your main reason for Argon, count "confident answers without grounds" separately from accuracy. More "I don't know" responses are expected with this model, so decide how people will handle them.
7. **Set a rollback condition.** For example: "stay put if cost per task at standard pricing is higher than today and hallucinations do not drop."

---

## Summary

Composite score and cost per task alone do not justify moving to Gemini 4 Argon: it costs more than Opus 5.5 high even at the promotional price, and more than GPT-6 Astra at standard pricing from December. Where it has clear evidence is a 15% hallucination rate, long context near 1M tokens, finance and legal tasks, and long video. For that kind of work, measure it before the promotion ends on November 30.

If you are moving from 3.1 Pro, start with removing explicit caching, raising output limits and timeouts, and handling continuation responses that return no text. None of these show up from changing the model name alone, or if they do, the cause is hard to trace.

Teams on 3.7 Flash were already moved to 3.8 Flash on October 8. In [#57](/en/blog/57-gemini-grok-migration/) the lesson was to check what quietly changed on the price sheet. This time the price sheet stayed the same while the answering model changed, raising cost per task and latency. Start by checking in your logs that the model you requested is the model that answered.

---

*References: [Gemini 4 Argon announcement (Google, 2026-10-13)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/), [Gemini 4 Argon for developers (Google)](https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-4-argon/), [Gemini 4 Argon model card](https://deepmind.google/models/model-cards/gemini-4-argon/), [What's new in Gemini 4 Argon (Gemini API)](https://ai.google.dev/gemini-api/docs/latest-model), [GenerateContent guide (Gemini API)](https://ai.google.dev/gemini-api/docs/generate-content/latest-model), [Developer's guide to Gemini 4 Argon (Google Cloud)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/guides/gemini-4-argon), [Gemini 4 Argon model page](https://ai.google.dev/gemini-api/docs/models/gemini-4-argon), [Gemini 3.8 Flash model card](https://deepmind.google/models/model-cards/gemini-3-8-flash/), [Developer's guide to Gemini 3.8 Flash (Google Cloud)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/guides/gemini-3-8-flash), [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing), [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog), [Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations), [Artificial Analysis — Gemini 4 Argon](https://artificialanalysis.ai/articles/gemini-4-argon-google-top-three-labs), [AA — Gemini 4 Argon](https://artificialanalysis.ai/models/gemini-4-argon), [AA — Gemini 3.8 Flash](https://artificialanalysis.ai/models/gemini-3-8-flash), [AA — Gemini 3.7 Flash](https://artificialanalysis.ai/models/gemini-3-7-flash), [TechTimes](https://www.techtimes.com/articles/329026/20261015/gemini-4-argon-rolls-out-benchmark-scores-reflect-high-mode-not-subscriber-default.htm), [Hacker News thread](https://news.ycombinator.com/item?id=50073879). AA figures are as of 2026-10-16 (index v4.3.2); all Gemini models were measured at high thinking. Opus 5.5 and GPT-6 Sol figures are as of 2026-09-24, from [#75](/en/blog/75-opus-5-5-gpt-6-sol/). The GPT-6.1 Sol cost per task is derived from a sentence in the AA article. Benchmark tables are Google's self-reported model-card results. 3.8 Flash's Terminal-bench 2.1 score differs between the model card (89.4%) and the Google Cloud guide (90.8%), so it is left out. User reports are individual Hacker News comments. All comparisons are calculated from public data, not measured by calling the API.*
