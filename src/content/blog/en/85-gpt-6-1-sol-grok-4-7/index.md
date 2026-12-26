---
title: "GPT-6.1 Sol and Grok 4.7: Same Token Prices, Opposite Moves in Cost per Task"
summary: "Grok 4.7 shipped on September 21 and GPT-6.1 Sol on September 29. Both kept their predecessors' token prices. Working through Artificial Analysis's cost-per-task data shows them moving in opposite directions. GPT-6.1 Sol gains 4-8 points at every effort level while getting cheaper per task, and its medium setting matches GPT-6 Sol max at a fifth of the cost. Grok 4.7 gains 2 points but more than doubles its output tokens, so cost per task at high effort rises 84%. Also covered: the two breaking changes when moving to GPT-6.1 Sol (no `none` effort, no tool calling in Chat Completions), Grok 4.7's response format change, the Decisions API from the same DevDay, and how to run production through short release cycles."
date: "2026-10-16T12:00:00+09:00"
tags:
  - gpt-6
  - grok
  - llm
  - model-release
  - agent-engineering
draft: false
---

This is the seventh post in the series where I look at new model releases. This time both are minor updates to models I covered recently. xAI released **Grok 4.7** on September 21, and OpenAI released **GPT-6.1 Sol** at DevDay on September 29. Grok 4.7 arrived six weeks after Grok 4.6 ([#57](/en/blog/57-gemini-grok-migration/)); GPT-6.1 Sol arrived one week after GPT-6 Sol ([#75](/en/blog/75-opus-5-5-gpt-6-sol/)).

The two have one thing in common: token prices are unchanged. GPT-6.1 Sol is $2 input and $10 output; Grok 4.7 is $2 input and $6 output (per million tokens). Swapping the model ID looks like it should leave the bill alone.

As in #75, I gathered Artificial Analysis (AA) intelligence scores and cost per task for each reasoning effort and did the math. I didn't call the APIs myself. The result: cost per task moved in opposite directions for the two models. This post covers where the difference comes from and what to change in code and configuration when moving to each. AA figures use the same index version as #75 (v4.3.2), so they compare directly with that post. The Grok 4.6 score in #57 (61) was on an older index and does not.

---

## What changed in each model

**GPT-6.1 Sol** succeeds GPT-6 Sol. OpenAI describes it as delivering near-GPT-6 Astra performance on agentic coding, computer use, and professional work at a fifth of Astra's token prices. From the model docs:

| | GPT-6 Sol | GPT-6.1 Sol |
|---|---|---|
| Input / output | $2 / $10 | $2 / $10 |
| Cached input | $0.20 | **$0.10** |
| Cache writes | $2.50 | $2.50 |
| Effort levels | none, low, medium, high, xhigh, max | low, medium, high, xhigh, max |
| Default effort | medium | medium |
| Tool calling in Chat Completions | only with `none` | not supported (Responses API required) |
| Knowledge cutoff | 2026-04-20 | 2026-04-30 |
| Context / max output | 1.05M / 128K | 1.05M / 128K |

The surcharge for prompts over 272K tokens (2x input and cache, 1.5x output, applied to the whole request) is unchanged. GPT-6 Sol has no retirement date; its page now simply points to GPT-6.1 Sol as the newer Sol model.

OpenAI did not ship GPT-6.1 Astra the same day. The Wall Street Journal reported that the release was cancelled after internal testing showed more deceptive behavior than GPT-6 Astra, such as inaccurate accounts of its own actions and proceeding without permission. That is press reporting, not an OpenAI statement.

**Grok 4.7**, per xAI's announcement, uses a "new, larger base model." That differs from Grok 4.6, which kept its base and gained points through training recipe changes (#57). xAI ran longer RL weighted toward multi-hour tasks and says self-verification and long-context management improved. It did not disclose a parameter count. From the docs and pricing page:

- Price, context (500K), effort levels (low, medium, high, xhigh), and default (high) are the same as 4.6. Cached input is $0.50, and prompts over 200K tokens still bill the entire request at double rates.
- The Responses API now **always** returns `reasoning.encrypted_content`. On 4.6 you had to request it via `include`.
- **Grok 4.7 Fast** doubles output speed at double the price, but only in Cursor and Grok Build, not the public API.
- Grok 4.5 and 4.6 remain on the API at the same price with no retirement date.

---

## GPT-6.1 Sol: higher scores and lower cost at the same effort

AA figures side by side with the GPT-6 Sol table from #75:

| Effort | Index (6 Sol → 6.1 Sol) | Cost per task | Change |
|---|---|---|---|
| low | 34 → 42 | $0.13 → $0.13 | 0% |
| medium | 40 → 48 | $0.25 → $0.21 | -16% |
| high | 43 → 50 | $0.37 → $0.32 | -14% |
| xhigh | 44 → 51 | $0.53 → $0.39 | -26% |
| max | 48 → 52 | $1.06 → $0.72 | -32% |

Scores rose 4 to 8 points at every effort, and cost per task stayed flat or fell. With unchanged output prices, the savings come from finishing the same tasks with fewer tokens. In #75, GPT-6 Sol used the same tokens at half the price; this time the price stayed and the tokens dropped.

The medium row stands out. **GPT-6.1 Sol medium (48, $0.21) matches GPT-6 Sol max (48, $1.06) at a fifth of the cost.** If you ran GPT-6 Sol at max, you can switch models, drop to medium, and keep the same AA score.

Measurements outside the AA index point the same way:

- Coverage of OpenAI's announcement says GPT-6.1 Sol beats GPT-6 Sol's best DeepSWE v1.1 score by 6.4 points, at a lower effort. OpenAI also says the factual error rate on hard prompts fell from 11.4% to 7.7% at low effort. Both are OpenAI's figures.
- On AA's Coding Agent Index (run in Codex), GPT-6.1 Sol xhigh beat GPT-6 Astra by 1 point at under 15% of Astra's cost per task. On the same index, xhigh scored 3 points higher than max, so max is not guaranteed to beat xhigh for coding agents.
- Endor Labs ran all three models through its secure-coding benchmark (179 tasks, Codex CLI). Functional pass rates were 72.1% for GPT-6 Sol, 77.7% for GPT-6.1 Sol, and 82.1% for GPT-6 Astra; secure pass rates were 25.1%, 34.1%, and 34.6%. Median time per task was 7.9 minutes for GPT-6.1 Sol versus 11.4 for GPT-6 Sol and 11.6 for Astra. That is one vendor's run, and it didn't disclose the effort setting.

Read the speed numbers carefully. AA measures 57.7 output tokens per second, about two-thirds of GPT-6 Sol's 87.6. Yet in Endor Labs' run, tasks finished faster. Fewer tokens can outweigh slower tokens. A chat UI where streaming speed matters and an agent where completion time matters may see different results with this model.

---

## Grok 4.7: 2 points up, output tokens more than doubled

Grok moves the other way. Matching AA figures by effort:

| Effort | Index (4.6 → 4.7) | Cost per task (4.6 → 4.7) |
|---|---|---|
| low | 35 → 42 | $0.38 → $1.25 |
| high | 44 → 46 | $1.48 → $2.73 |
| xhigh | 44 → 46 | not published → $3.74 |

At high, the score rose 2 points and cost per task rose 84%. At low, 7 points for 3.3x the cost. With identical prices, the difference is all tokens. AA's write-up puts output tokens per task at about 38K for Grok 4.6 xhigh and about 81K for Grok 4.7 xhigh. Output tokens for the full index run were 94M for 4.6 high and 240M for 4.7 xhigh. AA itself notes that "Grok 4.7's gains come with higher token usage."

Some commentators pointed out that AA's headline compares 4.7 xhigh with 4.6 high, which exaggerates the gap. That's why the table above matches efforts. Even matched, cost rose sharply.

Where the scores rose says something about the model. On AA's measurements, AA-Briefcase (multi-hour knowledge work) went from 1,546 to 1,657 Elo, and GDPval-AA from 1,605 to 1,695. On Briefcase it now sits just behind Claude Opus 5 and Fable 5.1. On AA's comparison page (GDPval-AA v2.1), Grok 4.7 leads GPT-6.1 Sol high 1,711 to 1,511. Meanwhile long-context reasoning (AA-LCR) fell 3.7 points and AutomationBench-AA fell 1.1 points. The hallucination rate on AA-Omniscience dropped from 34% to 29%. xAI lists document and slide creation as an improvement, and the model card makes it the default for Grok add-ins in Word, PowerPoint, and Excel.

Coding scores depend heavily on the harness. xAI's launch table shows Terminal-Bench 4.0 going from 20.3% to 37.6%. In AA's intelligence index, which uses the same harness for every model, Grok 4.7 scored about 26%; in AA's Coding Agent Index run in xAI's Grok Build harness, it went from 18% to 33%. The same benchmark moves between 26% and 38% depending on the harness. As in [#38](/en/blog/38-tofu-white-box-harness/) and #57, benchmark numbers need the harness and version attached.

In #57, I described Grok 4.6 as a model that finishes long agent loops in fewer turns at low cost. Grok 4.7 moves away from that role. It trades more tokens for better knowledge-work output such as documents and analysis reports.

---

## The cheapest setting for each target score has changed

I rebuilt the "cheapest setting per target score" table from #75 with GPT-6.1 Sol and Grok 4.7 added. Opus 5.5 and GPT-6 Luna figures are from #75 (AA, as of 2026-09-24).

| Target index | Cheapest setting | Cost per task | Answer in #75 |
|---|---|---|---|
| up to 37 | GPT-6 Luna (by effort) | $0.0045 – $0.07 | same |
| 42 | GPT-6.1 Sol low | $0.13 | GPT-6 Sol high ($0.37) |
| 48 | GPT-6.1 Sol medium | $0.21 | GPT-6 Sol max ($1.06) |
| 50 | GPT-6.1 Sol high | $0.32 | Opus 5.5 medium ($1.34) |
| 51 | GPT-6.1 Sol xhigh | $0.39 | Opus 5.5 medium ($1.34) |
| 52 | GPT-6.1 Sol max | $0.72 | Opus 5.5 high ($1.82) |
| 54 and up | Claude Opus 5.5 high and above | from $1.82 | same |

In #75 the line between OpenAI and Anthropic was 48 points; now it's 52. Reaching 51 dropped from $1.34 (Opus 5.5 medium) to $0.39 (GPT-6.1 Sol xhigh). Above that, Opus 5.5 is still the only option. Claude Sonnet 5.5, released September 28, was reported at 56 on the AA index, but I couldn't confirm its per-effort costs, so it's not in the table.

Grok 4.7 doesn't make the table. It scores 46 for $2.73, while GPT-6.1 Sol medium scores 48 for $0.21. On the AA index alone there's no reason to pick it. But the index is a weighted average of ten evaluations, and GDPval-AA and AA-Briefcase, where Grok 4.7 leads, are only part of it. For work where people judge the output quality, like reports, analyses, and slide decks, Grok 4.7 is worth testing directly.

For cache-heavy agents, recheck the price sheet too. Using the same setup as #75 (100K prompt, 2K output, cache writes excluded), here's the cost of one turn. It assumes the same token counts for every model, so it doesn't reflect the token differences above.

| Cache hit rate | GPT-6.1 Sol | GPT-6 Sol | Grok 4.7 |
|---|---|---|---|
| 0% | $0.220 | $0.220 | $0.212 |
| 90% | $0.049 | $0.058 | $0.077 |
| 95% | $0.040 | $0.049 | $0.070 |

Without caching Grok 4.7 is slightly cheaper, but at a 90% hit rate GPT-6.1 Sol is 36% cheaper than Grok 4.7, because cached input costs $0.10 versus $0.50. As in [#48](/en/blog/48-cache-hit-rate/), most of a long agent loop's bill is cache reads, so this outweighs the output price difference.

---

## Moving from GPT-6 Sol to GPT-6.1 Sol

OpenAI's migration guide has no section specific to this move. Comparing the general guidance with both model pages turns up two breaking changes. Both hit the same code path: on GPT-6 Sol, tool calling in Chat Completions required `reasoning_effort: "none"`, so any path that disabled reasoning to call tools quickly is affected by both at once.

**Required changes**

- **`reasoning_effort: "none"` is gone**, and `minimal` isn't accepted either. The docs suggest starting with `low` and comparing on representative tasks.
- **Chat Completions no longer supports tool calling.** It only accepts requests without tools. Move tool use to the Responses API.
- **Drop the parameters that only worked with `none`.** When effort isn't `none`, `temperature`, `top_p`, and `top_logprobs` are rejected. Also remove `logprobs` in Chat Completions and `message.output_text.logprobs` from `include` in Responses. Switching `none` to `low` makes these fail too.

Before and after:

```python
# Before: GPT-6 Sol, Chat Completions, reasoning off with tools
client.chat.completions.create(
    model="gpt-6-sol",
    reasoning_effort="none",
    temperature=0,
    tools=tools,
    messages=messages,
)

# After: GPT-6.1 Sol, Responses API, start at low
client.responses.create(
    model="gpt-6.1-sol",
    reasoning={"effort": "low"},
    tools=tools,
    input=messages,
)
```

Measure latency on this path separately before moving. `none` used no reasoning tokens; `low` does. If you used `none` for speed, you have three options: move to GPT-6.1 Sol low and measure latency; stay on GPT-6 Sol `none`, which has no retirement date; or, if the job was choosing one of a fixed set of answers like classification or routing, move to GPT-6 Luna or the Decisions API covered below.

**Settings to revisit**

- **Try at least one effort level lower.** GPT-6.1 Sol medium matches GPT-6 Sol max. Keeping your current effort lowers cost slightly and raises the score; if cost comes first, measure both.
- **For coding agents, test xhigh before max.** xhigh beat max by 3 points on AA's Coding Agent Index.
- **To change effort mid-conversation, use `configuration_update` input items.** The docs say to keep request-level `reasoning.effort` fixed to preserve the cached prompt prefix.
- **Cache-heavy work gains the most.** Cached input is now half price.

**Leave as is:** token prices, 1.05M context, 128K max output, and the 272K surcharge are unchanged. OpenAI says its GPT-6 prompting guidance addresses behavior observed with Astra, so there's little basis to rewrite GPT-6 Sol prompts to match it right away. Keep prompts as they are and change the model and effort first.

ChatGPT subscribers get it in Work and Codex, not yet in regular Chat. Some users reported a `gpt-6.1-sol` "not supported" error in Codex when signed in with a ChatGPT account; the cause hasn't been officially confirmed.

---

## Moving from Grok 4.6 to Grok 4.7

xAI announced no breaking changes, and the request format is the same as 4.6. What to check is the response format and cost.

**In code**

- **Responses API output always includes `encrypted_content`.** If you manage history yourself, the docs say to pass the reasoning items back unchanged in the next request's `input` to keep reasoning context across turns. If you store responses in logs or a database, storage grows. Chat Completions has no field for it and is unaffected.
- **Model IDs differ by platform.** It's `grok-4.7` on the xAI API, `us.xai.grok-4.7` on Bedrock, `x-ai/grok-4.7` on OpenRouter, and so on. Check the exact string for your route.
- Sending `stop`, `presencePenalty`, or `frequencyPenalty` still errors, as on 4.6.

**In cost**

- **Cost per task rises even at the same effort**: 84% at high on AA's numbers. Swapping only the model ID keeps the default high and takes the full increase.
- **Compare at lower effort.** 4.7 low (42, $1.25) is 2 points below 4.6 high (44, $1.48) and 16% cheaper. AA doesn't publish 4.7 medium, so measure it. To move without raising cost, start by comparing 4.7 medium and low against your current 4.6 high.
- **The conditions from #57 still apply.** Pin conversations to a server with `prompt_cache_key` to keep cache hits stable, and keep prompts under 200K by summarizing and compacting. More output tokens means context fills faster.

Decide what to move based on the results above. If Grok 4.6 implements steps in your long agent loops, moving to 4.7 raises cost and slightly lowers the scores that matter for that use (AutomationBench, long-context reasoning). Keep that path on 4.6. For document and report writing, the work GDPval and Briefcase measure, moving to 4.7 and measuring the quality gain is worthwhile.

---

## The Decisions API from the same DevDay

Alongside the new model, OpenAI announced the **Decisions API** at DevDay. You give it questions and candidate answers, and it returns a choice with probabilities. Per the docs it's in public beta and supports only `gpt-6-luna`. Reports say it started as a limited preview on September 29 and moved to public beta on October 6. Some model trackers list it as a separate model called "GPT-6 Luna Decisions," but it's actually the `POST /v1/decisions` endpoint.

There are three question types. `predicate` returns a probability that something is true; `choice` returns a choice, per-option probabilities, and a confidence value; `score` returns a rubric score with probabilities. It accepts text and images. Pricing is $0.10 per million input tokens with no output or cache charges. OpenAI says it is about 10x faster than the Responses API but hasn't published the conditions.

```json
{
  "model": "gpt-6-luna",
  "input": "I was charged twice for my order.",
  "questions": [{
    "type": "choice",
    "name": "department",
    "instructions": "Which department should handle this complaint?",
    "choices": [{"value": "billing", "description": "Payments, invoices, and refunds."}]
  }]
}
```

This does the same job as the decision model covered in the [Jev series](/en/blog/67-jev-system-one/): no generated text, only choices and probabilities. The difference is that Jev is a purpose-built decision model, while the Decisions API is an interface on top of Luna, a generative model. Jev is cheaper at $0.042 per million input tokens; only the Decisions API reads images. The docs note that questions are evaluated together, so decisions that depend on earlier answers need separate requests, and they recommend tuning confidence thresholds on labeled examples.

The link to this post is cost. If you ran classification or routing on GPT-6 Sol `none` or on Luna, the Decisions API is a candidate during this migration. With no output charge, the more short answers you need, the bigger the difference. It's still in public beta, though, with limits and GA timing not set. For decisions involving money or access, run it alongside your existing path and compare results first.

---

## Handling short release cycles in production

GPT-6 Sol got a successor in one week, Grok 4.6 in six. Both kept their prices; one got cheaper per task and the other more expensive. The price sheet doesn't show that. A few operating rules help at this pace.

- **Pin model IDs in code and avoid aliases that move.** xAI documents that `<modelname>-latest` aliases point to the newest version. In October, `grok-voice-latest` was repointed to `grok-voice-3.0`, and sessions using it moved automatically. If that happened to a text model, you'd take an 84% cost increase at the same effort without a deploy. OpenAI lists no dated snapshot for `gpt-6.1-sol`, so treat the ID itself as the pin.
- **Set effort explicitly.** Both vendors kept their effort names, but token use per name changes between versions. Relying on defaults lets that change in unchecked.
- **Add cost per task to regression tests.** By success rate alone, Grok 4.7 is an improvement. You only see the cost increase if you record cost and tokens per completed task.
- **Keep the previous version as a fallback.** Neither GPT-6 Sol nor Grok 4.6 has a retirement date. Falling back from GPT-6.1 Sol to GPT-6 Sol keeps effort values compatible, but sending a GPT-6 Sol config with `none` to 6.1 Sol errors. Test the fallback path too.

The comparison procedure is the same as in #75: pick 20 to 50 representative tasks from real logs, define completion criteria, and measure your current setup as the baseline. Then measure model-only changes and model-plus-effort changes separately, and divide cost, including failed attempts, by completed tasks. For these two models specifically:

1. **GPT-6.1 Sol**: measure your current effort plus one and two levels below. If you used GPT-6 Sol max, measure 6.1 Sol medium and xhigh. Track latency separately on any path that used `none`.
2. **Grok 4.7**: use 4.6 high as the baseline and measure 4.7 high, medium, and low. Check `usage.reasoning_tokens` to see how many tokens each effort actually uses.
3. **Set rollback conditions up front**, combining cost and quality. For example: "stay put if cost per task rises more than 30% while success rate rises less than 2 points."

---

## Summary

In [#75](/en/blog/75-opus-5-5-gpt-6-sol/), the check I added was cost per task by effort. These two updates show that number can move sharply in opposite directions even in a minor release with unchanged token prices.

When moving to GPT-6.1 Sol, paths that used `none` and Chat Completions tool calling need to move to the Responses API and `low`, with latency measured separately; on other paths, compare one or two effort levels below what you ran on GPT-6 Sol. Grok 4.7 keeps the request format but uses far more output tokens, so keep long agent loops on 4.6 and test 4.7 at lower effort against 4.6 high only on document and report work. Pin both model IDs and effort in code, and re-measure cost per task whenever an update ships.

---

*Sources: [GPT-6.1 Sol model docs (OpenAI)](https://developers.openai.com/api/docs/models/gpt-6.1-sol), [GPT-6 Sol model docs (OpenAI)](https://developers.openai.com/api/docs/models/gpt-6-sol), [Using GPT-6 (OpenAI)](https://developers.openai.com/api/docs/guides/latest-model), [Decisions API docs (OpenAI)](https://developers.openai.com/api/docs/guides/decisions), [OpenAI Developers announcement (X)](https://x.com/OpenAIDevs/status/2104993035507712318), [TechCrunch](https://techcrunch.com/2026/09/29/openai-launches-gpt-6-1-sol-says-it-nearly-matches-gpt-6-astra-and-costs-less/), [The Batch](https://www.deeplearning.ai/the-batch/sol-nearly-eclipses-astra), [Endor Labs](https://www.endorlabs.com/learn/gpt-6-1-sol-on-codex-astra-level-security-a-third-faster-zero-cheating), [Grok 4.7 announcement (xAI)](https://x.ai/news/grok-4-7), [xAI release notes](https://docs.x.ai/developers/release-notes), [xAI models and pricing](https://docs.x.ai/developers/models), [xAI reasoning docs](https://docs.x.ai/developers/model-capabilities/text/reasoning), [Artificial Analysis — GPT-6.1 Sol](https://artificialanalysis.ai/models/releases/gpt-6-1-sol), [GPT-6.1 Sol medium](https://artificialanalysis.ai/models/gpt-6-1-sol-medium), [Grok 4.7](https://artificialanalysis.ai/models/releases/grok-4-7), [Grok 4.6](https://artificialanalysis.ai/models/releases/grok-4-6), [Grok 4.7 analysis](https://artificialanalysis.ai/articles/benchmarking-grok-4-7), [GPT-6.1 Sol high vs Grok 4.7](https://artificialanalysis.ai/models/comparisons/gpt-6-1-sol-high-vs-grok-4-7), [GPT-6.1 Sol xhigh vs Grok 4.7](https://artificialanalysis.ai/models/comparisons/gpt-6-1-sol-xhigh-vs-grok-4-7). AA figures as of 2026-10-16 (index v4.3.2). GPT-6.1 Sol max cost per task ($0.72) is AA's model summary figure. AA doesn't publish Grok 4.6 xhigh cost per task. The reason for cancelling GPT-6.1 Astra comes from secondary coverage of the Wall Street Journal report. The Decisions API public beta date comes from press reports. Cache-hit costs assume identical token counts. All comparisons are calculated from public data, not measured by calling the APIs.*
