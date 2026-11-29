---
title: "The Full Gemini 4 Elemental Lineup: What to Change After Carbon, Neon, and Hydrogen Arrive and December Pricing Kicks In"
summary: "In mid-October, Gemini 4 Argon was the only model in Google's fourth-generation lineup. In November, Google shipped three more elemental models in eight days: Carbon (November 10), Hydrogen (November 12), and Neon (November 18). At the same time, the 50% launch discount on Argon and Carbon ends on November 30, returning both to $4/$20 per million tokens. Putting Artificial Analysis's per-effort Intelligence Index scores and cost-per-task numbers in one table reveals two inversions. At standard December prices, Argon ($4/$20, index 53) costs more per token than Neon ($3/$15, medium 55 and high 60) while scoring lower, and scores in the same range as the entry-level Hydrogen ($1.50/$7.50, high 51 and xhigh 54) at 2.7x the token price. Top-tier Carbon ($6.59–$7.76 per task) also trails its leaner sibling Neon on standard coding and general benchmarks. This post covers where to migrate existing Argon and 3.8 Flash routes, what to change in code, and how individual developers on Google AI Pro ($19.99/mo) can combine the four models across Antigravity and the Gemini app without burning through their 5-hour and weekly quotas."
date: "2026-11-29T13:30:00+09:00"
tags:
  - gemini
  - gemini-4
  - google-ai-pro
  - antigravity
  - llm
  - model-release
  - agent-engineering
draft: false
---

When I wrote [#83](/en/blog/83-gemini-4-argon/) in mid-October, **Gemini 4 Argon** was the only Gemini 4 model out, and the tier below it was still third-generation **Gemini 3.8 Flash**. Over eight days in November, Google shipped three more models named after chemical elements: top-tier reasoning model **Gemini 4 Carbon** on November 10, fast execution model **Gemini 4 Hydrogen** on November 12, and the balanced workhorse **Gemini 4 Neon** (adapted from Carbon) on November 18. The old `Pro` / `Flash` / `Flash-Lite` naming is gone, replaced by four elements: Hydrogen, Argon, Neon, and Carbon.

Tomorrow, November 30, is also when the 50% introductory discount on Argon and Carbon expires. On December 1 both models double to their standard API prices, and on January 1 the promotional pricing on 3.8 Flash ends as well. Lining up the three November models against the post-promotion rate card changes several of the conclusions from [#83](/en/blog/83-gemini-4-argon/).

Using Google's launch announcements, DeepMind model cards, the API pricing page, and Artificial Analysis (AA) per-effort Intelligence Index and cost-per-task measurements, this post answers three questions: which of the four Gemini 4 models actually sit on the cost-performance frontier from December onward, what code and configuration changes are needed when moving off Argon or 3.8 Flash, and how developers using **Google AI Pro ($19.99/month)** inside **Antigravity** (`agy` CLI and IDE) can mix these models without hitting the 5-hour rolling and weekly quota walls. I did not run new API benchmark suites myself; all figures come from public model cards and AA data.

<!-- Author check: if you have compared Argon (Medium), Neon, and Hydrogen first-hand in Antigravity, add a sentence or two on latency and quota feel here -->

---

## Release Timeline and the December 1 Price Sheet

All four Gemini 4 models share a **1-million-token context window**, support long-decode outputs up to **1 million tokens**, drop the 200K-token surcharge tier that existed on Gemini 3.1 Pro, and bill internal `thinking` tokens at the output token rate.

| Model | GA Date | Through Nov 30 (Promo) | **From Dec 1 (Standard, per 1M: Input / Cache Read / Output)** | Default `thinking_level` | Free Tier & AI Pro Access |
|---|---|---|---|---|---|
| **Gemini 4 Hydrogen** (`gemini-4-hydrogen`) | Nov 12 | No promo (flat rate) | **$1.50 / $0.075 / $7.50** | `high` | Rate-limited free API tier; included in AI Pro |
| **Gemini 4 Neon** (`gemini-4-neon`) | Nov 18 | No promo (flat rate) | **$3.00 / $0.15 / $15.00** (Batch is half) | `high` | Paid API only; **primary model on AI Pro** |
| **Gemini 4 Argon** (`gemini-4-argon`) | Oct 13 | $2.00 / $0.10 / $10.00 | **$4.00 / $0.20 / $20.00** | `medium` | Paid API only; being replaced by Neon in app pickers |
| **Gemini 4 Carbon** (`gemini-4-carbon`) | Nov 10 | $2.00 / $0.10 / $10.00 | **$4.00 / $0.20 / $20.00** | `high` | Paid API only; AI Ultra in Gemini app, accessible on Pro in Antigravity |
| *(Ref.) Gemini 3.8 Flash* | Sep 2 | $0.75 / $0.075 / $3.75 (through Dec 31) | **From Jan 1: $1.50 / $0.15 / $7.50** | `medium` | Auto-routing target for 3.7 Flash |

Two things stand out on the price sheet alone.

First, **starting December 1, Argon ($4 / $20) costs 33% more per token than Neon ($3 / $15), which shipped five weeks later.** During November, Argon's promotional price ($2 / $10) made it cheaper than Neon. Once the promotion ends tomorrow, Argon sits in the highest price bracket alongside Carbon.

Second, **Hydrogen's standard price ($1.50 / $7.50) is identical to the post-promotion standard price of Gemini 3.8 Flash starting January 1 ($1.50 / $7.50)**, while Hydrogen's cached input price ($0.075) is half of 3.8 Flash's standard cached rate ($0.15).

---

## Two Inversions in the AA Index and Cost-per-Task Data

Putting AA's per-effort Intelligence Index scores and average cost per task next to the December rate card reveals two inversions across the lineup:

| Model & `thinking_level` | AA Intelligence Index | Average Cost per Task | Notes |
|---|---|---|---|
| **Hydrogen `low`** | ~27 | **$0.29** | ~1.3 min per task; fast routing and classification |
| *(Ref.) Gemini 3.8 Flash `high`* | 41 | $1.24 (**$2.48** at Jan 1 standard price) | From #83 |
| **Hydrogen `medium`** | ~41 | (est. $0.60–$0.90) | Matches 3.8 Flash `high` score |
| **Neon `low`** | 44 | **$0.75** | |
| **Hydrogen `high`** (default) | **51** | **$1.87** | ~165–170 output tok/s |
| **Argon `high`** | **53** | Nov promo $1.99 → **Dec standard $3.98** | From #83; 15% hallucination rate |
| **Hydrogen `xhigh`** | **54** | **$3.16** | Entry-tier model edges out Argon `high` by 1 point |
| **Neon `medium`** | **55** | **$1.90** | **2 points above Argon `high` at under half its standard cost** |
| **Neon `high`** (default) | **60** | **$3.74** | Ties Carbon `high` and still costs less than standard-price Argon |
| **Carbon `medium`** | (~58–59) | **$6.59** | Most cost-effective setting within the Carbon line |
| **Carbon `low`** | - | **$7.19** | |
| **Carbon `high`** | **60** | **$7.76** | High token volume from deep long-horizon reasoning |
| **Neon `xhigh`** | **61 – 62** | **$6.44 – $6.86** | **Highest AA score in the Gemini 4 family, cheaper and faster than Carbon** |

### 1. `Argon` Is Squeezed Out Between `Hydrogen` and `Neon`

In [#83](/en/blog/83-gemini-4-argon/), Argon `high` (53 points, $1.99 promotional cost per task) was already slightly more expensive than Claude Opus 5.5 `high` (54 points, $1.82). At its December 1 standard price ($3.98 per task), Argon is overtaken from both above and below by its own siblings:

- **From above (`Neon medium`)**: Neon at `medium` scores **55** (two points higher than Argon `high`) at **$1.90 per task**, less than half of Argon's $3.98 standard cost. Even Neon at `high` (60 points, $3.74) is slightly cheaper per task than standard-price Argon.
- **From below (`Hydrogen high` / `xhigh`)**: Hydrogen scores **51 at `high` ($1.87)** and **54 at `xhigh` ($3.16)**, matching or beating Argon's composite index score at a lower cost.

On the general intelligence-versus-cost curve, **Argon drops off the Pareto frontier on December 1.** That explains why Google began phasing Argon out of primary user-facing dropdowns in favor of Neon after November 18.

### 2. Mid-Tier `Neon` Beats Flagship `Carbon` on Standard Benchmarks at Half the Cost

At the top of the lineup sits **Carbon** ($4 / $20 standard), released November 10. Yet **Neon** ($3 / $15), released eight days later and adapted directly from Carbon to optimize speed and token efficiency, **ties Carbon `high` at 60 on the AA index for $3.74 per task versus Carbon's $7.76**, while running at roughly double Carbon's output speed. At `xhigh`, Neon reaches **61–62 ($6.44)**, outscoring Carbon `high` while still costing less.

The coding and agentic benchmarks in Google DeepMind's model cards show how the roles split:

| Benchmark | Area | **Hydrogen** | **Argon** | **Carbon** | **Neon** | Competitor Reference (from model cards) |
|---|---|---|---|---|---|---|
| **CursorBench 4.0 / 4.1** | IDE code editing | - | - | **#1 on 4.0** | **65.4%** (4.1) | Claude Opus 5.5: 58.1% (4.1) |
| **Terminal-Bench 4.0 / 4.1** | Terminal agent execution | **57.0%** (4.1) | 57.4% (4.0) | **65.2%** (4.0) | **65.2%** (4.1) | Opus 5.5: 65.8%, Sonnet 5.5: 63.9% |
| **AA Coding Agent Index** | Antigravity / CLI coding | - | - | - | **58.6 – 59** | Near the top of AA's coding agent leaderboard |
| **AutomationBench-AA** | Business workflow loops | **76.1%** | - | - | - | Sonnet 5.5: 71.8%, GPT-6.1 Terra: 60.2% |
| **OSWorld 2.1** (offline) | GUI computer use | **77.6%** | - | - | - | Sonnet 5.5: 83.9%, Haiku 5.5: 72.4% |

*(All figures above come from Google DeepMind model cards and AA. Because Terminal-Bench shifted from 4.0 to 4.1 between releases, compare each model against the contemporaneous competitors listed on its card.)*

In [#83](/en/blog/83-gemini-4-argon/), Argon's weak spot was terminal coding (57.4% on Terminal-Bench 4.0 versus 66.4% for Opus 5.5). **Carbon and Neon both closed that gap to 65.2%, essentially level with Opus 5.5 (65.8%)**, and Neon leads Opus 5.5 on CursorBench 4.1 (65.4% vs. 58.1%). Just as important, **Hydrogen** reaches 57.0% on Terminal-Bench 4.1 (matching last month's Argon flagship) and beats Claude Sonnet 5.5 on AutomationBench-AA (76.1% vs. 71.8%).

Why keep Carbon around if Neon scores higher on the index for less? The relationship mirrors **Claude Fable 5.2 versus Opus 5.5** in [#92](/en/blog/92-claude-fable-5-2/). On 1-to-2-hour standardized benchmarks and everyday multi-file coding, the faster, leaner **Neon** wins. **Carbon** is built for multi-hour architectural refactors, deep scientific reasoning, and defensive cybersecurity workloads (where it recorded 0.0% indirect prompt injection compromise on Gray Swan IPI and top marks on AutoBaxBench and SEC-bench Pro), jobs you escalate to only when Neon falls short.

---

## Where to Migrate Existing Routes and What to Fix in Code

### 1. From Gemini 3.8 Flash → Move to `gemini-4-hydrogen`

In [#83](/en/blog/83-gemini-4-argon/), we saw that Google's October 8 auto-routing from `3.7-flash` to `3.8-flash` raised cost per task by 33% ($0.93 → $1.24) and cut output speed in half (to 146.7 tok/s). Before 3.8 Flash's promotional price doubles to $1.50 / $7.50 on January 1, **moving 3.8 Flash workloads to `gemini-4-hydrogen` is a clear win**:

- **Token prices match 3.8 Flash's standard rate ($1.50 / $7.50)**, while cached reads are half price ($0.075 vs. $0.15).
- **Both score and speed improve**: AA index jumps 10 points at `high` (41 → 51), and throughput recovers to ~165–170 tokens per second.
- **Two code changes to make during the switch**:
  1. **Remove any remaining explicit caching (`caches.create`, `cached_content`).** Like the rest of the Gemini 4 family, Hydrogen uses automatic implicit prefix caching (95% discount on shared prefixes of at least 4,096 tokens on the Gemini API or 6,144 on Google Cloud). Put static instructions and reference documents at the start of the prompt and check cached token counts in response metadata.
  2. **Set `thinking_level` explicitly, as the default rose from `medium` to `high`.** On 3.8 Flash the default was `medium`; on Hydrogen and Neon the API default is **`high`**. If you swap the model ID to `gemini-4-hydrogen` without setting `thinking_level`, every request steps up to `high` ($1.87 per AA task). For routes that only needed 3.8 Flash's intelligence (~41 index), set `thinking_level="medium"` (~41 index) or `"low"` ($0.29) explicitly.

```python
from google import genai

client = genai.Client()

# Moving from 3.8 Flash to Hydrogen: set thinking_level explicitly to avoid the 'high' default
interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Classify the root cause of these failed request logs...",
    generation_config={
        "thinking_level": "medium",  # low | medium | high (default) | xhigh
    },
)
```

### 2. From Gemini 4 Argon → Split Between `Neon (medium)` and `Hydrogen`

If you already migrated from 3.1 Pro to Argon last month (removing explicit caching and sampling parameters, raising timeouts, and handling empty-text `continuation_token` responses), **moving between Argon, Neon, Carbon, and Hydrogen requires no schema changes.** All four models share the exact same `interactions` and `generateContent` request format.

- **General coding, reasoning, and agent routes**: Switch `gemini-4-argon` to **`gemini-4-neon`** and set `thinking_level="medium"` explicitly. Because Argon defaulted to `medium` and Neon defaults to `high`, leaving `thinking_level` unset on Neon doubles your cost per task ($3.74 vs. $1.90). At `medium` ($1.90, 55 points), Neon beats Argon `high` (53 points) for roughly the same cost you paid during Argon's November promotion ($1.99).
- **The one exception where Argon still warrants a check**: If you chose Argon specifically for its **15% AA-Omniscience hallucination rate** (its tendency to abstain rather than fabricate in legal, financial, or compliance Q&A), run your abstention evaluation set on Neon before cutting over, to verify that Neon does not guess more aggressively on your domain prompts.

---

## Getting the Most Out of Gemini 4 on a Google AI Pro ($19.99/mo) Subscription

For individual developers using **Google AI Pro** inside **Antigravity** (the IDE and `agy` CLI) or the Gemini web app, the constraint is not per-token API billing, but the **dual-clock compute quota** (a **5-hour rolling refill window** paired with an underlying **weekly cap**).

A common mistake is seeing **Gemini 4 Neon** (or **Carbon**) unlocked in the model picker, setting it as the permanent default at `High` or `xHigh`, and running every turn through it.

In AA's evaluation suite, **Neon generated 283 million output tokens across the run**, and its output token weight ($15/1M) is 1.5x Argon's promotional rate and 2x Hydrogen's. Because heavy thinking tokens count as output and draw from your shared 5-hour and weekly Pro buckets in Antigravity, leaving Neon at `High`/`xHigh` or running Carbon continuously through multi-file agent loops drains a Pro subscription quickly.

Five operating habits keep you inside the Google AI Pro limits without sacrificing output quality:

### 1. Keep `Medium` as Your Default Thinking Level

Published benchmark tables show `high` or `xhigh` numbers, but on AA's data moving Neon from `medium` to `high` buys 5 index points (55 → 60) while **doubling compute cost per task ($1.90 → $3.74)**; `xhigh` ($6.44) multiplies it by **3.4x**.

For everyday coding, technical writing, research, and refactoring, keeping the selector at **`Medium`** lets you run two to three times as many tasks inside the same 5-hour window. Step up to `High` only for the single turn where `Medium` misses a bug or architectural constraint, then drop back down.

### 2. Split Planning (`Neon` / `Argon`) from Execution (`Hydrogen`) in Antigravity

In a typical coding or content session, only 20% of turns require frontier judgment; the other 80% are file searches, test runs, lint fixes, build checks, and git operations.

- **Planning, fact-checking, and drafting**: Use **`Neon (Medium)`** or **`Argon (Medium)`**. When cross-checking multiple papers or repository files where low hallucination matters and you want to conserve Neon's higher quota weight, **`Argon (Medium)`** remains a very steady workhorse.
- **Iterative edits, builds, and subagent workers**: Drop to **`Hydrogen (Medium/High)`**, or configure Antigravity's Orchestrator so that Neon/Carbon plans and Hydrogen executes. Because Hydrogen scores 51 at `high` and 57.0% on Terminal-Bench 4.1, it handles routine code edits, test loops, and shell commands cleanly at less than half the quota burn.
- **Treat `Carbon` as an escalation-only tool**: At $6.59–$7.76 of compute per AA task, Carbon will eat a Pro weekly cap if used as a daily driver. Reserve it for 1-to-2-turn architectural reviews or security audits where Neon gets stuck.

### 3. Use `Antigravity (agy)` in the Terminal Instead of Legacy `gemini-cli`

Developers who previously used the open-source `@google/gemini-cli` (`gemini` binary) with a personal Google login should note the tooling split. For individual Google AI Pro and Ultra subscribers, terminal agent workflows have transitioned to **Antigravity CLI (`agy`)**, which natively supports the Gemini 4 elemental lineup and multi-model orchestration. The legacy `gemini-cli` package is now maintained primarily for enterprise Gemini Code Assist licenses on Google Cloud and direct pay-as-you-go API/Vertex keys.

### 4. Use Both Quota Pools: Gemini Web App for Research, Antigravity for Code

Your Google AI Pro subscription tracks usage in the **Gemini web/mobile app** separately from **Antigravity (IDE / `agy`)**.

Offload work that does not touch local files (such as summarizing long PDFs, running Deep Research over web sources, or comparing design options) to **Neon in the Gemini web app**, then paste the resulting summary or spec into **Antigravity** for the actual repository edits. Splitting research and execution across the two surfaces stretches your Antigravity coding quota nearly twice as far.

### 5. Compact or Reset Sessions Instead of Letting 1M Context Accumulate

As we saw in [#90 Token-Saving Tools](/en/blog/90-token-saving-tools/), most of an agent session's bill comes from resending the growing conversation transcript on every tool call. Having a 1-million-token context window does not mean you should keep one session open all day; once a thread passes 20–30 turns or finishes a feature, run `/compact` or start a fresh conversation so every small tool call isn't paying to re-read hundreds of thousands of old tokens.

---

## Summary

With Carbon, Hydrogen, and Neon joining Argon in November (and Argon and Carbon's 50% launch discount ending on November 30), the Gemini 4 lineup has settled into a clear division of labor:

- **For API teams**, there is little reason to leave general workloads on **Argon** (at its $4/$20 December standard price) or **3.8 Flash** (which hits $1.50/$7.50 on January 1). Move 3.8 Flash routes to **`gemini-4-hydrogen`** (same $1.50/$7.50 price, +10 AA index points, faster throughput) and general Argon routes to **`gemini-4-neon` (`medium` or `high`)**. On both models, set `thinking_level` explicitly in code so the `high` API default does not surprise your bill, and remove any legacy explicit-cache calls.
- **For Google AI Pro subscribers**, avoiding a permanent `High`/`xHigh` setting on the heaviest model is what keeps you inside the 5-hour and weekly limits. Keep **`Medium`** as your default thinking level, pair **`Neon (Medium)`** or **`Argon (Medium)`** for planning and fact-heavy writing with **`Hydrogen`** for execution and build loops, and offload pure web/document research to the separate quota pool in the Gemini web app.

---

*References: [Gemini 4 Carbon announcement and model card (Google / DeepMind, 2026-11-10)](https://deepmind.google/discover/model-cards/), [Gemini 4 Hydrogen announcement (Google, 2026-11-12)](https://blog.google/), [Gemini 4 Neon announcement and model card (Google / DeepMind, 2026-11-18)](https://deepmind.google/discover/model-cards/), [Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing), [Google Antigravity Documentation](https://antigravity.google/), [Artificial Analysis — Gemini 4 Neon / Carbon / Hydrogen / Argon](https://artificialanalysis.ai/). AA Intelligence Index and cost-per-task figures (Hydrogen low $0.29 / high $1.87 / xhigh $3.16; Neon low $0.75 / medium $1.90 / high $3.74 / xhigh $6.44; Carbon medium $6.59 / low $7.19 / high $7.76) are from late-November 2026 public measurements; Argon and 3.8 Flash figures are from [#83](/en/blog/83-gemini-4-argon/) as of October 16, 2026. This post is compiled from public documentation and measurements, without running new API benchmark suites directly.*
