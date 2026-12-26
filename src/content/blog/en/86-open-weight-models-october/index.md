---
title: "September–October Open-Weight Models: What You Can Download Today and Which API Settings to Fix First"
summary: "From September to mid-October, five large models were announced as 'open-weight.' Of those, the ones whose weights you can download from Hugging Face as of October 16 are DeepSeek V4.1 Flash and Xiaomi MiMo V2.6 Pro and Flash, all MIT-licensed. Mistral Large 4 and Reflection AI's Beam promise weights by the end of October, and Mistral has not yet named a license. The 'GLM 5.3 Fast' that trackers list as an October 7 release is Baseten's hosted offering, not a new Z.ai checkpoint. Even teams that do not self-host have work to do: DeepSeek retired V4-Flash and renamed the API model to deepseek-flash, and Xiaomi shuts down the mimo-v2.5 API models on October 21. Both APIs turn thinking on by default and return a 400 if you do not send reasoning_content back during tool-calling loops. This post covers what changed from each predecessor, the hardware needed to self-host, the code to change when switching, a cost- and license-based selection guide, and a procedure for comparing them yourself."
date: "2026-10-16T13:00:00+09:00"
tags:
  - open-weights
  - deepseek
  - mimo
  - mistral
  - llm
  - model-release
draft: false
---

The model-release series has mostly covered API-only models such as Claude, GPT, Gemini, and Grok. The last open-weight model I looked at was [Kimi K3 in #33](/en/blog/33-kimi-k3/) in July. Between September and mid-October, five labs announced large "open-weight" models, and once I lined up the announcements, the same word described quite different states.

This post sorts the five into three groups: models whose weights are actually published, models whose weights are only promised, and one item that was counted as a new model but is not. Then it covers what teams already using a predecessor need to change. This time even teams that only use the APIs have something to fix, because DeepSeek and Xiaomi have retired or are about to retire the previous API models.

Scope first. I read each lab's announcement, the Hugging Face model cards and API metadata, the API docs, Artificial Analysis (AA) public index data, and integration docs from LiteLLM and SiliconFlow. I did not download or run the models, and I did not call the APIs to measure anything. Benchmark numbers are vendor-reported unless noted.

---

## The five announcements in one table

| Model | Announced | Size (total/active) | Weights | License |
|---|---|---|---|---|
| DeepSeek V4.1 Flash | Sep 10 | 552B / 8B (input), 16B (output) | Published | MIT |
| Xiaomi MiMo V2.6 Pro | Sep 21 | 1.02T / 42B | Published | MIT |
| Xiaomi MiMo V2.6 Flash | Sep 21 | 309B / 15B | Published | MIT |
| Reflection AI Beam | Oct 5 | 501B / 23B | End of October (promised) | Apache 2.0 (promised) |
| Mistral Large 4 | Oct 6 | 1.05T / 52B | End of October (promised) | Not named |

For DeepSeek and Xiaomi, the Hugging Face API shows an MIT license with gating turned off. Xiaomi uploaded RL checkpoints on September 21 and separate follow-up MOPD checkpoints on September 27 (explained below).

Mistral's official changelog says "Open weights are coming soon." The model card's license chip reads just "Open," with no license name. AA currently classifies the model as proprietary, not open-weight. Mistral Large 3 was Apache 2.0, but planning on the same terms for Large 4 is a risk until the license text is out.

Beam is Reflection AI's first public model. The announcement says the weights, technical report, and model card all arrive "later this month," and commits to Apache 2.0. For now, only waitlisted users can call it through the API, and no price has been published.

### The "GLM 5.3 Fast" on trackers is Baseten's hosted product

Several release trackers list Z.ai's "GLM 5.3 Fast" as an October 7 release. That name belongs to Baseten's speed-optimized hosting of GLM-5.3. There is no record of Z.ai publishing a checkpoint with that name.

Z.ai's actual releases came in August. GLM-5.3 launched on the API on August 14, and its weights followed on August 28. The Hugging Face metadata lists the license as `other` with the name `glm-5.3`, a custom license rather than MIT. The smaller GLM-5.3-Flash (320B/18B) shipped under MIT on August 26. What changed in September and October is distribution: Mistral made GLM 5.3 generally available on its platform on September 28 and announced that GLM 5.2 retires there on October 31. If you call GLM 5.2 through Mistral, note that date.

Trackers sometimes list a hosting provider's product launch on the same line as a model release. When you see a new name, check whether the model maker's Hugging Face organization or changelog has the same name.

---

## Where they land on performance

Each lab picked different benchmarks, so their published numbers are hard to compare directly. The only common yardstick is the AA Intelligence Index (v4.3.2). On AA's open-weight page:

| Model | AA index | Output speed (tokens/s) |
|---|---|---|
| MiMo V2.6 Pro | 46 | 48 |
| GLM-5.3 (max) | 45 | 67 |
| Kimi K3 (max) | 44 | 43 |
| GLM-5.3-Flash | 42 | 66 |
| DeepSeek V4.1 Flash (max) | 39 | 179 |

Mistral Large 4 is missing from that page because AA classifies it as proprietary; coverage reports a score of 38.4 on its model page. Beam and MiMo V2.6 Flash have no AA index yet.

In this table, MiMo V2.6 Pro now scores above Kimi K3, which I covered in July. DeepSeek V4.1 Flash is seven points lower but more than three times faster at output. If you choose by index alone, you miss that difference.

Among the vendor numbers, Beam's announcement stands out. Reflection AI's own comparison table includes DeepSeek V4.1 Flash, and Beam trails it on agentic coding: Terminal-Bench 2.1 is 80.1 for Beam versus 90.6 for DeepSeek V4.1 Flash, and DeepSWE v1.1 is 44.4 versus 74.2. Reflection's pitch is efficiency, matching GLM-5.2 on reasoning with three to four times less inference compute. Since an MIT model you can download today scores higher in Reflection's own table, Beam's case as a self-hosting candidate depends on measuring real serving cost once the weights ship.

Mistral reports 61.7% on DeepSWE v1.1 for Large 4, below MiMo V2.6 Pro (71.9) and DeepSeek V4.1 Flash (74.2) on the same benchmark. Mistral emphasizes something else: 59.9% on AutomationBench, a set of 657 business-workflow tasks, ahead of DeepSeek V4.1 Flash (54.8) and GLM-5.3 (48.2). It also highlights cybersecurity work, training on 160+ languages including all official EU languages, and serving from European data centers. It reads less like a pick for coding agents and more like a model aimed at organizations where EU data rules and business automation matter.

---

## DeepSeek V4.1 Flash: what changed

DeepSeek calls V4.1 Flash "the smallest model in our new architecture family." The version number is a point release, but the architecture changed a lot.

- **Size and structure.** V4 Flash was 284B/13B. V4.1 Flash has a 552B backbone split into a 20-layer encoder and a 20-layer decoder, with 8B active parameters for input processing and 16B for output generation. A separate conditional memory table called Engram adds 196B parameters.
- **KV cache.** Per the official announcement, the KV cache needs a quarter of the HBM and an eighth of the SSD storage of the previous generation. The global KV cache is 890 bytes per token.
- **Image input.** Vision, previously split between V4 Flash and a separate experimental model (V4-Flash-Vision-Exp), is now built into the base model.
- **Reported performance.** Compared with V4 Flash, Terminal-Bench 2.1 rose from 82.7 to 90.6 and DeepSWE v1.1 from 54.4 to 74.2. SiliconFlow's write-up notes that DeepSWE scores for the same model ranged from 65.5 to 74.2 depending on the harness, which is why you need to re-measure in your own.

### What changed in the API

The first thing API users need to know is that V4 Flash is retired. According to the pricing page, the names `deepseek-v4-flash` and `deepseek-v4-flash-vision-exp` are still accepted, but requests go to V4.1 Flash and are billed at V4.1 Flash rates. DeepSeek says to use `deepseek-flash` going forward.

The status of `deepseek-v4-pro` is unclear. The September 10 notice said V4-Pro requests would route to V4.1 Flash starting September 14, and third-party write-ups repeat that. But as of October 16, the pricing page still lists `deepseek-v4-pro` separately as the V4-Pro-0813 build. If you use V4-Pro, check what the `model` field in responses says. If you compared V4-Pro and V4.1 Flash by API name, you may have compared the model with itself.

Pricing depends on the time of day. Off-peak is half of peak.

| deepseek-flash (per 1M tokens) | Off-peak | Peak |
|---|---|---|
| Input (cache hit) | $0.003 | $0.006 |
| Input (cache miss) | $0.15 | $0.30 |
| Output | $0.60 | $1.20 |

Peak hours are 01:00–04:00 and 06:00–10:00 UTC on weekdays. In Korea that is 10 a.m. to 1 p.m. and 3 p.m. to 7 p.m., which overlaps almost all of the working day. Overnight batch jobs can run at half price, but a coding agent that developers use during the day should be budgeted at peak rates.

### Self-hosting DeepSeek

The Hugging Face repository is 510 GB. According to Maple's summary of the vLLM recipe (updated October 13), the default configuration needs at least 614 GB of GPU memory. Moving the 183 GiB Engram tables to host memory makes it possible to serve on a single node of eight 80 GB H100s. vLLM still requires a nightly build.

Teams that served V4 Flash themselves can easily miss the chat template change. The model card ships no Jinja chat template. Instead, it points to a Python reference implementation (`encoding.py`) and a Rust library, `deepseek-recipe`, for prompt encoding. Code that relied on `tokenizer.apply_chat_template()` will not work as-is.

---

## MiMo V2.6: same price, better model

Xiaomi MiMo V2.6 comes in Pro (1.02T/42B) and Flash (309B/15B). Both accept text, image, video, and audio input, with a 1M-token context. Pro is the same total size as V2.5 Pro (1.02T). The model card's comparison with V2.5 Pro shows the gains concentrated in agentic work.

| Benchmark | V2.5 Pro | V2.6 Pro | V2.6 Flash |
|---|---|---|---|
| DeepSWE v1.1 | 19.0 | 71.9 | 67.9 |
| Terminal-Bench 2.1 | 65.2 | 89.9 | 87.6 |
| Toolathlon-Verified | 49.1 | 76.9 | 73.6 |

Xiaomi attributes the gains to scaled reinforcement learning and a distillation stage called MOPD2, which transfers the abilities of several domain-specialized teacher models into the student. The `-MOPD` checkpoints uploaded on September 27 have been through this stage, and the model card says they reduce repeated tool calls that make no progress. If you downloaded the September 21 `-RL` checkpoints, compare against the MOPD versions.

Pricing did not change. Per LiteLLM's docs, Pro is $0.435 input and $0.87 output per million tokens, the same as V2.5 Pro. Flash is $0.14 input and $0.28 output. Pro's cached input is $0.0036, about 1/121 of the regular input rate, so for agents with good cache hit rates the actual bill is far below the list rate. The same doc says cache writes are free for now.

### The V2.5 API shuts down on October 21

The date API users need is October 21. `mimo-v2.5-pro` and `mimo-v2.5` shut down at 10:00 Beijing time (11:00 in Korea), five days from when this post is written (October 16). Since prices are the same, the default move is to switch the model name to `mimo-v2.6-pro` or `mimo-v2.6-flash`. Check the thinking settings described below at the same time.

### Self-hosting MiMo

The Hugging Face repositories are 573 GB for Pro MOPD and 178 GB for Flash MOPD. The model card's SGLang example runs Pro across two nodes with `--tp 16`, and the vLLM example for Flash uses `--tensor-parallel-size 4`. Both servers need `--reasoning-parser mimo`, `--tool-call-parser mimo`, and `--trust-remote-code`. Of the models in this post, MiMo V2.6 Flash is the lightest to run on a single node.

---

## From Mistral Large 3 to Large 4

Mistral Large 3, released in December 2025, was a 675B/41B model under Apache 2.0 with a 256K context. Large 4 grows to 1.05T/52B with a 1M context.

| Item | Large 3 | Large 4 |
|---|---|---|
| API name | `mistral-large-2512` | `mistral-large-4` (public preview) |
| Size | 675B / 41B | 1.05T / 52B |
| Context | 256K | 1M |
| Input / output list price | $0.5 / $1.5 | $1.36 / $4.18 |
| License | Apache 2.0 | Not named |
| Weights | Published | End of October (promised) |

At list price, input is 2.7x and output 2.8x more expensive. There is a 50% launch discount for two weeks, but even with it Large 4 costs about 1.4x Large 3, and the discount, which started October 6, ends soon.

If you run Large 3 today, there is little reason to move yet. Mistral's changelog has no retirement notice for Large 3. Large 4 is still a preview, with no confirmed license or weights. Teams planning to self-host should decide after the weights and the license text are out. One estimate puts 4-bit memory needs around 500 GB, so you cannot assume it fits on the hardware that ran Large 3.

Two kinds of teams have a reason to try Large 4 through the API now: organizations that need data processed in European regions, and teams whose main workloads are the ones Mistral emphasized, such as security work and business automation.

---

## The fix both APIs need: thinking and reasoning_content

Moving to DeepSeek or MiMo runs into the same problem first. Both APIs **turn thinking on by default**, and in conversations that use tools **you must send back `reasoning_content` from previous turns.** If you leave it out, you get a 400.

DeepSeek's docs spell out the rule. Without `tools`, previous `reasoning_content` is ignored even if you send it. Once you pass `tools`, you must send `reasoning_content` from every previous turn, including turns with no tool calls. Inside a tool loop, append the full assistant message with `content`, `reasoning_content`, and `tool_calls`, then add the tool results. LiteLLM's docs note the same requirement for MiMo V2.6.

Loops built on an OpenAI-compatible client often accumulate messages like this:

```python
# Before: copy only the standard fields
messages.append({
    "role": "assistant",
    "content": msg.content,
    "tool_calls": msg.tool_calls,
})
```

That worked with OpenAI and earlier non-reasoning models. But it drops `reasoning_content`, so with DeepSeek V4.1 Flash and MiMo V2.6 the next request fails with a 400.

```python
# After: keep the whole response message
assistant = msg.model_dump(exclude_none=True)  # includes reasoning_content
messages.append(assistant)
for call in msg.tool_calls or []:
    messages.append({"role": "tool", "tool_call_id": call.id,
                     "content": run_tool(call)})
```

Frameworks need more care than hand-written loops. Libraries that convert messages to their own format and back often drop fields they do not recognize. Before switching, build one conversation with at least two chained tool calls and confirm it does not return a 400. I wrote down the same rule for Kimi K3 in [#33](/en/blog/33-kimi-k3/). Among Chinese open-weight model APIs, this has effectively become a shared convention.

The two vendors expose thinking controls slightly differently.

| Item | DeepSeek (`deepseek-flash`) | MiMo V2.6 |
|---|---|---|
| Default | Thinking on | Thinking on |
| Turning it off | `thinking: {type: "disabled"}` | `thinking: {type: "disabled"}` |
| Reasoning level | `reasoning_effort`: low, high, max (default high) | Controlled via `thinking.type`, not `reasoning_effort` |
| OpenAI SDK | Pass in `extra_body` | LiteLLM needs `allowed_openai_params=["thinking"]` |

DeepSeek accepts other vendors' effort names but collapses them: minimal and low map to low; medium, high, and xhigh map to high; max maps to max. If you pass along `reasoning_effort: "medium"` from another model, it runs as high and may use more tokens. If you used non-thinking mode on V2.5 or V4 Flash for latency, you need to turn thinking off explicitly to get similar latency and cost. DeepSeek's FIM (fill-in-the-middle) completion works only in non-thinking mode.

---

## Which to choose under which conditions

By license, deployment, and cost:

- **To download and use commercially today**, pick between the MIT models, DeepSeek V4.1 Flash and MiMo V2.6. MiMo V2.6 Pro has the highest public index score. If speed and serving cost matter, look at DeepSeek V4.1 Flash. MiMo V2.6 Flash needs the least hardware.
- **For high-volume API work**, MiMo V2.6 Flash has the lowest rates ($0.14 input, $0.28 output). DeepSeek charges peak rates during Korean business hours, so overnight batch work is worth comparing against DeepSeek's off-peak rates.
- **If EU data rules apply**, test the Mistral Large 4 API. Plan any self-hosting after reading the license text.
- **If you need an Apache 2.0 model from a US lab**, wait for Beam. Until the weights and model card ship, there is nothing to evaluate.
- **To use GLM-5.3**, read its custom license. Its terms differ from the MIT-licensed GLM-5.3-Flash.

---

## How to compare them yourself

I did not run these models, so what follows is a proposed procedure. It extends the one in [#75](/en/blog/75-opus-5-5-gpt-6-sol/) with checks specific to open-weight models.

1. **Pick 20 to 50 representative tasks and define completion criteria.** Record success rate, cost per completed task, time, and human interventions with your current model and settings as a baseline.
2. **First check whether chained tool calls return a 400.** Catch the `reasoning_content` problem before comparing performance, or failures will look like model quality.
3. **Log the `model` field from responses.** When old names route to new models, as with DeepSeek, you need to know later what you actually compared.
4. **Measure with thinking on and off separately.** The default changed to on, so separate the effect of the model swap from the effect of thinking.
5. **Pin the provider if you use a router such as OpenRouter.** Providers differ in quantization and context limits, so results drift even for the same model.
6. **For self-hosting candidates, convert to throughput per GPU-hour.** To compare against API pricing, compute the GPU time and hardware cost spent on the same tasks. That number will weigh more in the decision than an index gap.
7. **Decide in advance when to roll back.** For example, keep the current setup if success rate drops more than 2 points below baseline. When the old API is being shut down, as with MiMo V2.5, there is nothing to roll back to, so measure an alternative in advance, such as the other tier from the same vendor (Pro or Flash) or another model.

---

## Summary

Although five large models were announced under the open-weight label in September and October, only the MIT-licensed DeepSeek V4.1 Flash and MiMo V2.6 families have weights ready to download for commercial use right now. Any self-hosting plan for Mistral Large 4 or Reflection AI's Beam should wait until their weights and license text are actually published.

API users have three things to do first: on DeepSeek, switch the model name to `deepseek-flash` and check the `model` field in responses; on MiMo, move to V2.6 before V2.5 shuts down on October 21; and on both, handle the thinking default and keep `reasoning_content` across tool-calling turns so 400 errors do not obscure your evaluation.

---

*References: [DeepSeek V4.1 Flash notice (DeepSeek API docs, 2026-09-10)](https://api-docs.deepseek.com/news/news260910), [DeepSeek models and pricing](https://api-docs.deepseek.com/quick_start/pricing), [DeepSeek Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode), [DeepSeek-V4.1-Flash model card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash), [MiMo-V2.6-Pro-RL model card](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-RL), [MiMo-V2.6-Flash-MOPD model card](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-MOPD), [Xiaomi MiMo announcement (X)](https://x.com/XiaomiMiMo/status/2102138559952290106), [LiteLLM: Day 0 Support Xiaomi MiMo V2.6](https://docs.litellm.ai/blog/mimo_v2_6), [Mistral Large 4 announcement](https://mistral.ai/news/mistral-large-4), [Mistral Large 4 model card](https://docs.mistral.ai/models/mistral-large-4), [Mistral Large 3 model card](https://docs.mistral.ai/models/mistral-large-3-25-12), [Mistral changelog](https://docs.mistral.ai/resources/changelogs), [Introducing Beam (Reflection AI, 2026-10-05)](https://reflection.ai/blog/introducing-beam), [GLM-5.3 model card](https://huggingface.co/zai-org/GLM-5.3), [Z.ai GLM-5.3 weights release (X)](https://x.com/Zai_org/status/2093354097122455713), [Baseten: GLM-5.3 Fast](https://www.baseten.co/library/glm-53-fast/), [Atoms: GLM 5.3 Fast provider route](https://atoms.dev/blog/glm-5-3-fast-provider-cost), [Artificial Analysis open-weight models](https://artificialanalysis.ai/models/open-source), [OrcaRouter: Mistral Large 4 preview](https://www.orcarouter.ai/blog/mistral-large-4-0-public-preview), [SiliconFlow: DeepSeek V4.1 Flash migration](https://www.siliconflow.com/blog/deepseek-v4-1-flash-api-migration), [Maple: DeepSeek V4.1 Flash guide](https://maple.ai/blog/deepseek-v4-1-flash-guide). AA index and speed figures are as of 2026-10-16 (v4.3.2). Mistral Large 4's AA score (38.4) and the 4-bit memory estimate (about 500 GB) come from third-party reporting. MiMo pricing and the V2.5 shutdown date come from LiteLLM's docs; I could not check Xiaomi's platform page directly. Hugging Face sizes are total repository size (usedStorage). Benchmarks are vendor-reported unless noted, and I did not run the models to measure anything.*
