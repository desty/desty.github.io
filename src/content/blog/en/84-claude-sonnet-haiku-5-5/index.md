---
title: "Claude Sonnet 5.5 and Haiku 5.5: Which Tier for Which Job"
summary: "Anthropic shipped Claude Sonnet 5.5 on September 28 and Claude Haiku 5.5 on October 7. Haiku 5.5 cuts per-token prices 90% from Haiku 4.5 while its Artificial Analysis Intelligence Index score rises from 17 to 43. Sonnet 5.5 keeps Sonnet 5's prices, and at medium effort it outscores Sonnet 5 at max for under a tenth of the cost per task. But put every effort level of all three 5.5 models on one list and Sonnet 5.5 is the cheapest way to hit a score at exactly one setting: high. Below that, Haiku 5.5 gets there for less; above it, Opus 5.5 does. Also covered: how Haiku 5.5's 100K-token pricing threshold constrains subagent design, what breaks when moving from Haiku 4.5 or Sonnet 5, and a procedure for comparing them on your own tasks."
date: "2026-10-16T11:00:00+09:00"
tags:
  - claude-sonnet-5-5
  - claude-haiku-5-5
  - llm
  - model-release
  - agent-engineering
draft: false
---

[#75](/en/blog/75-opus-5-5-gpt-6-sol/) covered Claude Opus 5.5; this post covers the two tiers below it. Anthropic released **Claude Sonnet 5.5** on September 28 and **Claude Haiku 5.5** on October 7, which completes the 5.5 generation across Opus, Sonnet, and Haiku.

The two launches made different pitches. Sonnet 5.5 kept its price and argued it finishes the same work with fewer tokens. Haiku 5.5 dropped the per-token price to a tenth of Haiku 4.5's and improved substantially. That changes the question existing users should ask. It used to be "Sonnet or Opus?" Now it is "where does Sonnet still earn its place?"

Everything here comes from Anthropic's announcements, pricing and migration docs, and the per-effort Intelligence Index scores and cost-per-task figures that Artificial Analysis (AA) publishes. As in #75, I didn't call the API myself. The AA index (v4.3.2) is a weighted average of ten evaluations across agentic work, coding, knowledge, and scientific reasoning; cost per task is the tokens each model actually used on them, multiplied by list prices. The numbers reflect AA's task mix, so the last section describes how to check them on your own workload.

---

## What changed on the price sheet

USD per million tokens.

| Model | Input | Cache read | Output | Note |
|---|---|---|---|---|
| Claude Opus 5.5 | $4 | $0.20 | $20 | covered in #75 |
| Claude Sonnet 5.5 | $2 | $0.10 | $10 | cache reads cut from $0.20 on Oct 7 |
| Claude Sonnet 5 | $2 | $0.20 | $10 | |
| Claude Haiku 5.5 (prompt ≤100K tokens) | $0.10 | $0.01 | $0.50 | |
| Claude Haiku 5.5 (prompt >100K tokens) | $0.50 | $0.05 | $2.50 | applies to the whole request |
| Claude Haiku 4.5 | $1 | $0.10 | $5 | |

Three things stand out.

- **Haiku 5.5 has two rate cards.** A prompt over 100K tokens bills the entire request at five times the rate. Per the pricing docs, prompt length includes cache reads. More on this below.
- **Sonnet 5.5's cache-read price was halved on Haiku 5.5's launch day.** Anthropic said this cuts cost "about 20% on most agentic work." Cost comparisons published right after Sonnet 5.5's launch therefore use different numbers from today's.
- **Haiku 5.5's "90% cheaper" and "75% less on average" are different numbers.** The announcement footnote says 90% is the per-token cut for requests up to 100K tokens; 75% is an average over Haiku 4.5's real request mix (about 90% under 100K), accounting for the new tokenizer and higher token use.

On the tokenizer: Haiku 5.5 uses the same tokenizer as Claude 4.7 and later, and the migration guide says the same text produces **about 30% more tokens** than on Haiku 4.5. For the same input text the price cut is closer to 87% than 90%. Thinking is also on by default now, which adds output tokens, so the real bill has to be measured per workload.

---

## Haiku 5.5: 26 points in a year

On the AA index, Haiku 4.5 (reasoning) scored 17 at $0.28 per task. Haiku 5.5 is the first Haiku with effort levels:

| Effort | Index | Cost per task |
|---|---|---|
| low | 29 | $0.02 |
| medium (default) | 34 | $0.05 |
| high | 38 | $0.08 |
| xhigh | 41 | $0.12 |
| max | 43 | $0.21 |

Even at max it is 25% cheaper per task than Haiku 4.5 and 26 points higher. AA attached two caveats: it hasn't yet modeled the 100K-token price step, and at max Haiku 5.5 uses about 162K output tokens per task, three times GPT-6 Luna at max (about 50K). Going from xhigh to max adds 2 points for roughly 1.8x the tokens.

Against same-price competitors, per AA's article: GPT-6 Luna (max) scores 38, Gemini 3.8 Flash 41, GLM-5.3 Flash 42. On Terminal-Bench 4.0 Haiku 5.5 scores 33%, level with GLM-5.3 Flash and ahead of Gemini 3.8 Flash (20%) and Luna (13%). On AutomationBench-AA it trails all three (35% versus 53–60%); AA attributes this to a pre-release safety-classifier bug that caused over-refusal and expects the score to rise after a fix. Factual recall (AA-Omniscience) accuracy is 36%, below Gemini (55%) and Luna (44%), but its hallucination rate is also lower (40% versus 55% and 77%): it says "I don't know" more readily.

Anthropic's own benchmark table shows a starker jump from Haiku 4.5:

| Evaluation | Haiku 5.5 | Haiku 4.5 | GPT-6 Luna | Sonnet 5.5 |
|---|---|---|---|---|
| Terminal-Bench 4.0 | 39.2% | 0.0% | 16.4% | 70.6% |
| OSWorld 2.1 (offline subset) | 72.4% | 15.7% | 48.9% | 83.9% |
| GDPval-AA v2.1 (Elo) | 1620 | 735 | 1437 | 1840 |
| Chartography (no tools) | 46.4% | 6.4% | 29.1% | 61.6% |

Terminal work and computer use, which Haiku 4.5 essentially couldn't do, are now usable. Anthropic's recommended uses match the table: high-volume work like summaries, compaction, database queries, and classification; coding subagents under Opus 5.5 or Sonnet 5.5; live customer support and browser use. The announcement says outright that Sonnet 5.5 and Opus 5.5 are better for complex agentic coding, and Haiku's Terminal-Bench score is a little over half of Sonnet 5.5's.

---

## Sonnet 5.5: same price, fewer tokens

Sonnet 5.5 costs the same per token as Sonnet 5. Anthropic claims output is "30%+ faster" and cost per task "up to 30% lower." The AA numbers show the effect depends heavily on effort:

| Effort | Index | Cost per task (now) | As of Sep 29 |
|---|---|---|---|
| low | 36 | $0.35 | $0.41 |
| medium | 41 | $0.48 | $0.59 |
| high (API default) | 47 | $0.88 | $1.08 |
| xhigh | 52 | $2.01 | $2.74 |
| max | 56 | $5.46 | $7.60 |

AA only lists Sonnet 5 at max: 38 points, $5.09 per task. **Sonnet 5.5 at medium scores 3 points higher at under a tenth of the cost.** Anthropic makes similar claims: on Terminal-Bench 4.0, medium beats Sonnet 5's best score at under a tenth of the cost per task; on CursorBench 4.0, low alone beats Sonnet 5's best.

At max, though, there are no savings. At current prices it's 7% more than Sonnet 5 at max; as of September 29 it was 49% more. AA recorded about 193K output tokens per task at max, the most of any model it has measured. Anthropic's own footnote says Sonnet 5.5 scores lower on FrontierCode at max (46.2%) than at xhigh (52.1%) because extra subagent code reviews caused timeouts or out-of-scope edits. **Turning effort all the way up doesn't guarantee better results.**

The right-hand column is AA data as quoted in a third-party analysis on launch day. Every level has dropped 15–28% since. The timing coincides with the October 7 cache-read cut, but AA hasn't said why its figures changed. Worth knowing because the early "Sonnet 5.5 costs more per task than Opus 5.5" analyses use the older numbers.

---

## All three models on one list

As in #75, I put every effort setting of all three models on one list and, for each target score, picked the cheapest setting that reaches it. Opus 5.5 medium, high, and max are current values; low and xhigh are from when #75 was written (September 24). OpenAI models are included for reference.

| Target index | Cheapest setting | Cost per task | Other options at that score |
|---|---|---|---|
| up to 29 | Haiku 5.5 low | $0.02 | |
| 34 | Haiku 5.5 medium | $0.05 | |
| 38 | GPT-6 Luna max | $0.07 | Haiku 5.5 high $0.08 |
| 41 | Haiku 5.5 xhigh | $0.12 | Sonnet 5.5 medium $0.48 |
| 43 | Haiku 5.5 max | $0.21 | GPT-6 Sol high $0.37 |
| 44 | GPT-6 Sol xhigh | $0.53 | |
| 47 | **Sonnet 5.5 high** | $0.88 | |
| 48 | GPT-6 Sol max | $1.06 | |
| 51 | Opus 5.5 medium | $1.34 | |
| 54 | Opus 5.5 high | $1.82 | Sonnet 5.5 xhigh (52) $2.01 |
| 56 | Opus 5.5 xhigh | $3.46 | Sonnet 5.5 max $5.46 |
| 58 | Opus 5.5 max | $5.98 | |

Among Anthropic models, Sonnet 5.5 is the cheapest option at exactly one setting: high (47 points).

- **Haiku 5.5 beats Sonnet 5.5 low and medium.** Haiku 5.5 high scores 38 for $0.08, above Sonnet 5.5 low (36, $0.35). Haiku 5.5 xhigh matches Sonnet 5.5 medium's 41 at a quarter of the cost.
- **Opus 5.5 beats Sonnet 5.5 xhigh and max.** Opus 5.5 high scores 54 for $1.82, cheaper and higher than Sonnet 5.5 xhigh (52, $2.01). At 56, Opus 5.5 xhigh costs $3.46 against Sonnet 5.5 max's $5.46.
- **Sonnet 5.5's slot is between Haiku 5.5 max and Opus 5.5 medium.** From 43 to 51 points, Sonnet 5.5 high is the cheapest Anthropic option.

A Hacker News launch-thread comment asked, "Opus 5.5 on Low seems smarter, cheaper, and faster than sonnet on medium, so what's the point of sonnet?" Current AA numbers put Opus 5.5 low (42, $0.55) and Sonnet 5.5 medium (41, $0.48) close together, so that anecdote isn't far off.

Still, this list alone isn't grounds to drop Sonnet 5.5, for three reasons.

1. **The AA index gives little weight to agentic coding.** In Anthropic's announcement Sonnet 5.5 scores 70.6% on Terminal-Bench 4.0, above Opus 5.5's 66.4%, and the AA measurement quoted in a launch-day analysis (beri.net) also has Sonnet 5.5 ahead, 64% to 60%. A terminal-heavy coding agent may rank them differently from the index.
2. **AA's costs leave out Haiku 5.5's 100K threshold.** For agent loops that accumulate long context, Haiku 5.5's real cost is higher than the table shows.
3. **Speed differs.** AA measures Haiku 5.5 at 180–240 output tokens per second and Sonnet 5.5 at 110–140; a launch comparison put Opus 5.5 max at about 95. For interactive work where a person is waiting, this can matter more than cost.

---

## Haiku 5.5's 100K-token threshold

This is the first constraint to design for when using Haiku 5.5 as a subagent. Over 100K prompt tokens, input, cache-read, cache-write, and output prices all jump 5x, and the rate applies per request. Here is one turn at a 90% cache-hit rate with 2K output tokens, varying only prompt length (cache writes excluded):

| Prompt length | Haiku 5.5 | Sonnet 5.5 | Ratio |
|---|---|---|---|
| 99K tokens | $0.0029 | $0.0487 | 16.9x |
| 101K tokens | $0.0146 | $0.0493 | 3.4x |

Two thousand more prompt tokens make Haiku 5.5's turn five times more expensive. Even over the threshold it's still 3.4x cheaper than Sonnet 5.5, so crossing it isn't by itself a reason to switch models, but a subagent that keeps growing its conversation will bill more than expected.

Some design responses, which are my suggestions drawn from the pricing and migration docs:

- **Keep subagent context under 100K tokens.** Haiku 5.5 supports server-side compaction and context editing. Set the compaction trigger below 100K; the default trigger is 150K, which is over the threshold.
- **Earlier turns' thinking blocks add input tokens.** Per the migration guide, Haiku 4.5 kept only the latest turn's thinking in context; Haiku 5.5 keeps all of it. In long tool loops that pushes you toward the threshold faster. Consider thinking-block clearing (context editing's `clear_thinking` strategy).
- **Large images cost more.** Haiku 5.5 uses the high-resolution image tier; the docs' example of a 2000×1500 image costs about 2.5x the visual tokens it did on Haiku 4.5. Screenshot-heavy browser tasks hit the threshold sooner.

---

## Designing subagents and tiered routing

With all three tiers in one generation, it's worth revisiting how work is split across them. Anthropic's framing at the Haiku 5.5 launch is "Opus 5.5 or Sonnet 5.5 plans, Haiku 5.5 does the high-volume work." Cognition (Devin) reported Haiku 5.5 at 58.4% on FrontierCode 1.1, ahead of Sonnet 5 at roughly an eighth of the cost per task, and recommends it as a sidekick under an Opus lead; that's a vendor's evaluation.

Things to check when building this:

**Reasoning carries over only when you route up.** From the 5.5 generation, thinking blocks are bound to the model and the conversation. The documented read relationships:

| From | To | Earlier thinking blocks |
|---|---|---|
| Haiku 5.5 | Sonnet 5.5, Opus 5.5 | read (Claude API, Google Cloud) |
| Sonnet 5.5 | Opus 5.5 | read (Claude API, Google Cloud) |
| Sonnet 5.5, Opus 5.5 | Haiku 5.5 | dropped |
| Sonnet 5.5 | Sonnet 5 (including refusal fallback) | dropped |
| Haiku 4.5, Sonnet 5 | Haiku 5.5, Sonnet 5.5 | read |

In a cascade that starts on Haiku 5.5 and escalates hard cases to Sonnet 5.5 or Opus 5.5, prior reasoning carries over. Routing down, or to another generation, succeeds but runs without it. No error is raised, so it only shows up as lower quality. On Amazon Bedrock, even routing up drops the blocks.

**Caches are per model.** Moving a conversation across models means building a new cache each time. Anthropic's cost-optimization guidance says to measure the most capable model at lower effort before building a multi-model cascade. For long, cache-heavy conversations, a single Opus 5.5 at low may come out cheaper; for many short, independent tasks fanned out, Haiku 5.5 subagents win.

**Effort defaults differ by model.** Opus 5.5 and Haiku 5.5 default to `medium`; Sonnet 5.5 defaults to `high` on the API, while Claude Code and the Claude apps run it at `medium`. Comparing the three without setting effort compares different effort levels. Always set it in routers and A/B tests.

**Haiku 5.5 has no server-side refusal fallback.** With `fallbacks: "default"`, Sonnet 5.5 retries `cyber` and `frontier_llm` declines on Sonnet 5. Sending `fallbacks` to Haiku 5.5 either leaves the decline in place or returns a 400. If a subagent declines, the code needs a path where the parent handles it or retries with a different prompt. Haiku 4.5 had no such classifiers, so existing code likely has no refusal handling at all.

---

## Moving from Haiku 4.5 to Haiku 5.5

The migration guide says existing Haiku 4.5 prompts mostly work as-is, but the request shape changes more than for Sonnet or Opus. Haiku 4.5 code is often a high-volume, short-output path with thinking off, which is exactly where these changes bite.

Take a typical classification route (an example I wrote):

```python
# Classification request on Haiku 4.5
response = client.messages.create(
    model="claude-haiku-4-5",
    max_tokens=10,
    temperature=0,
    messages=[
        {"role": "user", "content": f"Classify as positive/negative/neutral: {text}"},
        {"role": "assistant", "content": "Answer:"},  # prefill
    ],
)
label = response.content[0].text.strip()
```

This fails on Haiku 5.5 in four places. `temperature=0` is a 400. The trailing assistant turn (prefill) is a 400. Fix those, and thinking, now on by default, can consume all ten `max_tokens` and end with no text. And since a response can begin with a `thinking` block, `content[0]` is not the answer.

```python
# Revised for Haiku 5.5
response = client.messages.create(
    model="claude-haiku-5-5",
    max_tokens=1024,                      # leave room for thinking
    output_config={
        "effort": "low",                  # start simple classification at low
        "format": {                       # structured outputs instead of prefill
            "type": "json_schema",
            "schema": {
                "type": "object",
                "properties": {"label": {"type": "string", "enum": ["positive", "negative", "neutral"]}},
                "required": ["label"],
                "additionalProperties": False,
            },
        },
    },
    messages=[{"role": "user", "content": f"Classify this sentence: {text}"}],
)
label = next(b.text for b in response.content if b.type == "text")
```

**Must fix** (all show up as 400s or response-shape changes)

- `thinking: {type: "enabled", budget_tokens: N}` is a 400. Use `{type: "adaptive"}` or omit the field, and control depth with `output_config.effort`.
- Remove `temperature`, `top_p`, `top_k`. Non-default values are 400s; in the Python SDK 1.0+, passing them raises a `TypeError`.
- Remove assistant prefills. If they enforced format, switch to structured outputs or a tool with enum fields. **Structured outputs aren't available for Haiku 5.5 on Amazon Bedrock**; there, specify the format in the prompt and validate in code.
- Read response blocks by `type`, not position. Keep thinking blocks even when their text is empty, and send them back unchanged.
- Handle `stop_reason: "refusal"`, which Haiku 4.5 never returned.
- Move computer use to `computer_toolset_20260801` on the Claude API and Google Cloud; on Bedrock use `computer_20251124` with its beta header.
- If your harness edits conversation history, make it append-only. Accounts created on or after August 31, 2026 get a 400 when a thinking block is replayed after an edit.

**Revisit**

- **Pick an effort level.** Haiku 4.5 had no effort, so there's nothing to carry over. The docs suggest `low` for chat and simple high-volume work, `medium` for most work, `high` for knowledge work and strict instruction following. Cost nearly doubles per step in the AA table, so try two or three levels.
- **Recount tokens.** The same text is about 30% more tokens. Re-baseline `max_tokens`, context budgets, and cost dashboards set for Haiku 4.5.
- **Raise short `max_tokens` or lower effort.** Thinking counts toward `max_tokens`.
- **Give today's date with search tools.** The docs say putting the date in the system prompt or search tool description grounds answers in recent results, and recommend a paragraph on which facts to search for at `low` effort or with long system prompts.
- **Long agent prompts at low may stop early.** The docs suggest a keep-working instruction and note that moving from low to medium roughly halved early stopping while more than doubling output tokens.
- **No Priority Tier.** Organizations with a Priority Tier commitment on Haiku 4.5 need separate capacity planning.

**Keep:** existing `max_tokens` values stay valid, with the ceiling up from 64K to 128K; context goes from 200K to 1M, with the 100K pricing step noted above. The minimum cacheable prompt drops from 4,096 tokens to 512, so system prompts too short to cache on Haiku 4.5 now cache. For repetitive classification routes, it's worth placing `cache_control` again.

Haiku 4.5's tentative retirement date was listed as "not sooner than October 15, 2026." As of October 16 there is no deprecation notice yet, and Anthropic gives at least 60 days' notice, so nothing breaks tomorrow, but it is time to plan the move.

---

## Moving from Sonnet 5 to Sonnet 5.5

The Sonnet 5.5 migration guide lists five breaking changes. Three match Opus 5.5 from #75 (no forced tool use, thinking blocks bound to model and conversation, the computer-use tool version). Two are specific to Sonnet 5.5.

**Must fix**

- **`thinking: {type: "disabled"}` is a 400.** Use the new `{type: "between_tools"}` instead: no up-front thinking, with short progress notes between tool calls returned as thinking blocks. The docs recommend trying adaptive thinking at `low` effort first, where the model skips thinking on most simple requests.

```python
# Sonnet 5: route with thinking off
client.messages.create(model="claude-sonnet-5", thinking={"type": "disabled"}, ...)

# Sonnet 5.5, first choice: adaptive at low; measure latency and quality
client.messages.create(model="claude-sonnet-5-5", output_config={"effort": "low"}, ...)

# Sonnet 5.5, when the route must stay thinking-off
client.messages.create(
    model="claude-sonnet-5-5",
    thinking={"type": "between_tools"},   # any other field alongside it is a 400
    output_config={"effort": "high"},     # 400 with xhigh or max
    ...,
)
```

  Only Sonnet 5.5 accepts `between_tools`. If a router or retry re-sends the same request to another model on refusal, strip it first or the retry is a 400.
- **The advisor tool accepts fewer advisors.** With a Sonnet 5.5 executor, Opus 4.8, Opus 4.7, and Sonnet 5 advisors return a 400. Use Opus 5 or later, or Sonnet 5.5, and expect the advice to come back encrypted.
- **Forced `tool_choice` (`any`, `tool`) is a 400.** Use `auto` with `strict: true`, steer from the prompt, and check that the call happened.
- **Editing history invalidates thinking blocks**, as on Opus 5.5.
- **Refusals now come in five categories:** `cyber`, `bio`, `frontier_llm`, `reasoning_extraction`, `general_harms`. Server-side fallback retries only the first two on Sonnet 5. Remove instructions that ask the model to write out its reasoning in the response; they invite `reasoning_extraction` declines.

**Revisit**

- **Re-tune effort.** The default is still `high`, but the levels were recalibrated, so the same name doesn't mean the same amount of thinking as on Sonnet 5. The docs suggest starting at `medium` for agentic coding and multistep tool use, and `low` for chat, classification, extraction, and search. In the AA list above, Sonnet 5.5's only cheapest-at-score slot was high, so if you run the API default, measure both medium and high.
- **Lower effort instead of prompting for less thinking.** Per the docs, from medium up the model thinks briefly even before a greeting, and system-prompt requests to think less have almost no effect.
- **Text between tool calls now arrives as thinking blocks.** UIs that render only `text` go quiet during long runs. Enable `display: "updates"` (beta) or use `between_tools`.
- **Remove Sonnet 5 workarounds.** The docs suggest removing refusal steering, tool-call retry shims, and "don't be lazy" instructions, then re-running evals. Also remove "only use tools when strictly necessary"-style lines, which it follows literally.
- **Add a verification instruction for low-effort coding agents.** At low, the model sometimes reports changes done without running tests or a build.
- **Don't use task budgets on interactive sessions.** The budget countdown arrives as a system message after each tool result, which can make the model read a mid-task user message as prompt injection.
- **Check rate limits.** Sonnet 5.5 has its own pool, separate from Sonnet 5.

**Keep:** prices, tokenizer, 1M context, and 128K output match Sonnet 5; no need to recount tokens. The minimum cacheable prompt drops from 1,024 to 512 tokens, so shorter prompts now cache.

---

## How to check on your own tasks

All comparisons here rely on AA's task mix and the official docs. What follows is a proposed procedure, not one I ran.

1. **Split by route.** Pick 20–50 representative tasks per route (bulk classification and extraction, subagents, interactive chat, coding agents) and define completion criteria.
2. **Baseline the current setup.** Record success rate, cost per completed task, latency (including time to first token), and human interventions.
3. **Swap only the model.** Always set effort explicitly. For Haiku 4.5 routes, try Haiku 5.5 low and medium; for Sonnet 5 routes, Sonnet 5.5 medium and high.
4. **Also test one tier down and one up.** For a Sonnet route, run Haiku 5.5 high and xhigh and Opus 5.5 low and medium. By the list above, Sonnet 5.5 low/medium routes are candidates for Haiku 5.5, and xhigh/max routes for Opus 5.5.
5. **For Haiku routes, look at the prompt-length distribution.** Count what share of requests exceed 100K tokens and price those at the higher rate.
6. **Set a rollback condition in advance**, for example "keep the current model if success rate drops more than 2 points below baseline."

For example, a support agent running Sonnet 5 at the API default (high) would test Sonnet 5.5 medium in step 3 and Haiku 5.5 high in step 4. If Haiku 5.5 high holds quality, its AA cost per task is about a sixth of Sonnet 5.5 medium's. Support conversations usually stay under 100K tokens, and Anthropic lists live support as a Haiku 5.5 use case. If quality falls short, move to Sonnet 5.5 medium, again with effort set explicitly.

---

## Summary

Across all three Claude 5.5 tiers on AA's numbers, Sonnet 5.5 is the cheapest way to hit a score at only one setting, high; below that Haiku 5.5 is cheaper, and above it Opus 5.5 is. On evaluations that measure agentic coding, such as Terminal-Bench, Sonnet 5.5 beat Opus 5.5, so coding agents need their own measurement rather than an index ranking.

Three things to do first: set effort on every request; on Haiku 4.5 routes, fix sampling parameters, prefills, block-type response reads, and short `max_tokens`; and if Haiku 5.5 runs as a subagent, set the compaction trigger to keep context under 100K tokens. [#75](/en/blog/75-opus-5-5-gpt-6-sol/) added cost per task by effort to the checklist; this round adds which tier belongs where.

---

*Sources: [Introducing Claude Sonnet 5.5 (Anthropic, 2026-09-28)](https://www.anthropic.com/news/claude-sonnet-5-5), [Introducing Claude Haiku 5.5 (Anthropic, 2026-10-07)](https://www.anthropic.com/news/claude-haiku-5-5), [Pricing (Claude docs)](https://platform.claude.com/docs/en/about-claude/pricing), [Claude Haiku 5.5 migration guide](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide), [Migration guide (Claude docs)](https://platform.claude.com/docs/en/about-claude/models/migration-guide), [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [Artificial Analysis: Anthropic has released Claude Haiku 5.5](https://artificialanalysis.ai/articles/claude-haiku-5-5), [AA: Claude Sonnet 5.5](https://artificialanalysis.ai/models/releases/claude-sonnet-5-5), [AA: Claude Haiku 5.5](https://artificialanalysis.ai/models/releases/claude-haiku-5-5), [AA: Claude Sonnet 5](https://artificialanalysis.ai/models/claude-sonnet-5), [AA: Claude 4.5 Haiku (Reasoning)](https://artificialanalysis.ai/models/claude-4-5-haiku-reasoning), [AA: Claude Opus 5.5](https://artificialanalysis.ai/models/claude-opus-5-5), [AA: GPT-6 Luna](https://artificialanalysis.ai/models/gpt-6-luna), [Latent Space AINews: Claude Haiku 5.5](https://www.latent.space/p/ainews-claude-haiku-55-better-than), [Claude Sonnet 5.5 vs Opus 5.5 cost per task (beri.net, 2026-09-28)](https://www.beri.net/article/claude-sonnet-5-5-vs-opus-5-5-cost-per-task-matched-score-effort-between-tools-migration), [Hacker News discussion](https://news.ycombinator.com/item?id=49881850). AA figures are as of 2026-10-16 (index v4.3.2); the "As of Sep 29" column is AA data as quoted by beri.net. Opus 5.5 low and xhigh and GPT-6 Sol figures are from when #75 was written (2026-09-24). AA's Haiku 5.5 costs don't include the over-100K pricing. The 100K-threshold calculation is my own from list prices, excluding cache writes. Migration items follow Anthropic's official migration docs. These comparisons are calculated from public data, not measured by calling the API.*
