---
title: "Three Weeks After Jev, Decision Models Shrank to 3B"
summary: "In mid-September TypeSafe introduced the decision-model format with Jev: send a state plus choice, noul, and score questions, get back probabilities instead of text. Within three weeks Ollama, Cloudflare, H2O.ai, OpenAI, Liquid AI, and Microsoft shipped their own. Liquid AI's d1-3B is a 3B model that reads images, reported at 8 ms per question on an RTX 4090 and 50 ms on a Jetson Orin Nano; d1-omni-600M is a 587M model that takes an image or up to 30 seconds of speech. Microsoft-Decision-1 is Qwen3.5-9B retrained for decisions and priced like Jev at $0.042 per million input tokens. This post covers each model's characteristics and license, what to change when moving from Jev or from LLM-as-judge (request schema, what confidence means, precision, version pinning), how to choose between on-device and API, and a procedure for comparing them on your own data."
date: "2026-10-16T14:00:00+09:00"
tags:
  - decision-model
  - slm
  - vlm
  - on-device
  - model-release
  - jev
draft: false
---

In September I wrote a [four-part series on Jev](/en/blog/67-jev-system-one/). Jev is a decision model: it does not write sentences, it assigns probabilities to the options you define. At the time Jev was a hosted API with closed weights, and attempts to reproduce the format with open models were a handful of personal projects. The engine I built in [part 2](/en/blog/68-jev-style-engine/) lost a lot of quality on Qwen3 0.6B.

Three weeks later the picture is different. Ollama added a dedicated decision endpoint on September 28, followed by Cloudflare on October 1, OpenAI on October 6, Liquid AI on October 7, and Microsoft on October 9. Most use the same question format as Jev, and many published weights. The notable part is size. Liquid AI's d1-3B is a 3B model that reads images, and d1-omni-600M is a 587M model that takes images or speech. Both fit on a laptop or a Jetson board.

This post covers decision models released between late September and mid-October that I could confirm from official sources, focusing on small models (SLMs) and models that read images (VLMs), with hosted models included for comparison. I did not run the models myself. Numbers come from model cards, announcements, and a community-run leaderboard, and each is attributed. The last section describes how to compare them using the Korean and English questions from [part 3](/en/blog/69-jev-measured/).

---

## Decision models released in three weeks

Only releases whose dates and terms I confirmed from an official announcement or model card are listed.

| Date | Maker | Model | Size and base | Weights | Input |
|---|---|---|---|---|---|
| 09-28 | Ollama | v0.35 `/v1/systemone` endpoint, Nimble (Bespoke Labs), Tev1 (Together AI) | Nimble 9B, Tev1 4B and 0.8B | Open | Text |
| 10-01 | Cloudflare | Clef, Clef-flash | Trained on frozen Qwen3.8-27B and Qwen3.5-9B bases | Apache 2.0 | Text, images |
| 10-06 | OpenAI | Decisions API (public beta) | `gpt-6-luna` | Closed | Text, images |
| 10-07 | Liquid AI | d1-3B, d1-omni-600M | LFM2.5-VL-3B, LFM2.5-Encoder-350M | LFM 1.0 license | Text+image, text+audio |
| 10-09 | Microsoft | Microsoft-Decision-1 | Qwen3.5-9B | Closed | Text |

H2O.ai's H2O-Lightning-4B (Qwen3.5-4B base, Apache 2.0) also appeared on Hugging Face around this time, but its date and ranking are confirmed only by a company press release and model directories, so it is left out of the table.

The question format has mostly converged. Ollama's release notes say `/v1/systemone` is "based on TypeSafe's Jev API," and Cloudflare says Clef is "fully Jev-API compatible." Liquid AI even named the model method `system_one` and uses Jev's question types: `noul`, `choice`, and `score`. OpenAI is the exception; the migration section covers the differences.

Microsoft-Decision-1's price stands out too: $0.042 per million input tokens, nothing for output. That is the same number as the Jev price noted in [part 3](/en/blog/69-jev-measured/). OpenAI's Decisions API charges $0.10 per million input tokens, also with no output or cache charges.

## Why decisions suit small models

A decision model does not write its answer. It reads the input once, computes a probability for each option of each question, and stops. Liquid AI describes d1 as producing "an answer in a single forward pass" without generating tokens. With no long output, cost depends only on input tokens, and latency depends mostly on input length and model size.

Liquid AI's published latency for d1-3B, one request at a time:

| Device | 1 question | 3 questions | 3.4K-token state | One 384px image |
|---|---|---|---|---|
| RTX 4090 | 8 ms | 21 ms | 102 ms | 17 ms |
| Apple M5 Pro | 30 ms | 41 ms | 640 ms | 62 ms |
| Jetson AGX Orin 64GB | 26 ms | 35 ms | 560 ms | 83 ms |
| Jetson Orin Nano | 50 ms | 73 ms | 1,640 ms | 202 ms |

The model card says the 8 ms figure uses `model.compile(mode="reduce-overhead")`; without it the RTX 4090 takes 16 ms. The first call with a new input shape pays a compilation cost, so warm up the shapes you will serve.

Put these next to the Jev latency I measured from Korea in [part 3](/en/blog/69-jev-measured/). With a kept-alive connection Jev took a median of 246 ms for one question, of which roughly 80 ms was server processing; the rest was the round trip to the US West Coast. No server-side speedup removes that round trip for users in Korea. Running the same decision on an office laptop or an on-site board removes it entirely. Where latency is directly felt, such as reacting to a camera feed or inserting a decision before every agent tool call, keeping a small decision model nearby has the edge. This is an interpretation combining published measurements, not a head-to-head test on the same questions.

Small models do give something up. The d1-3B model card reports a knowledge score of 23.8, below the 31.8 of Decider 35B-A3B, a 35B MoE. It handles questions whose answers are in the document well, but is weaker than larger models on questions that require the model to already know something. To hand decisions to a small model, put the facts the decision needs into the state first.

## Liquid AI d1-3B: a 3B decision model that reads images

d1-3B is Liquid AI's vision-language model LFM2.5-VL-3B retrained for decisions. According to the announcement, the base was built by averaging the weights of LFM2.5-2.6B and the text backbone of LFM2.5-VL-3B, and checkpoints trained with different seeds and data mixtures were then merged. It has 3.12B parameters, a 32,768-token context, and a SigLIP2 NaFlex 400M vision encoder.

The question format matches Jev: one state, plus named questions in a dictionary.

```python
import torch
from transformers import AutoModel

model = AutoModel.from_pretrained("LiquidAI/d1-3B", trust_remote_code=True,
                                  dtype=torch.float16).to("cuda")

questions = {
    "refund": {"type": "noul", "instructions": "Is the customer asking for a refund?"},
    "team": {
        "type": "choice",
        "instructions": "Which team should handle this?",
        "criteria": {"billing": "Charges, refunds, invoices",
                     "technical": "App or site faults"},
    },
}
print(model.system_one("I was charged twice this month, please refund one.", questions))
```

`noul` returns the probability that a statement is true, `choice` returns the selected option with confidence and the full distribution, and `score` returns the expected level on a 2-to-10-level scale. `system_one_batch` packs many requests without padding. It needs transformers 5.14 or later and `trust_remote_code=True`. The model card also shows vLLM, SGLang, and Docker Model Runner examples, and 20 community quantizations for llama.cpp are listed. The announcement says llama.cpp is supported from day one.

Vision performance stays close to the base model: an 11-benchmark vision mean of 74.1 for d1-3B versus 73.9 for LFM2.5-VL-3B. VL-RewardBench, which picks the better answer for an image, rose from 50.9 to 65.0, while CV-Bench, VisualWebBench, and POPE favor the base model. The card also reports that removing the images drops the score on the same questions to 45.1, so the model is actually using them.

Liquid AI says d1-3B scores 48.57 on version 0.2.1 of the Jev Decision Index, "ahead of every model under 10B." The index is run by the community on Hugging Face and is not affiliated with TypeSafe. A [survey post](https://redreamality.com/blog/open-decision-models-2026-survey-benchmarks/) reports that on version 0.3.1, as of October 10, d1-3B scored 40.08 and ranked 53rd of 117. Version 0.3.1 cut public items to 20% of the weight and added 30% private items from new domains, so scores across versions should not be compared.

The license is not Apache 2.0. The model card lists `lfm1.0`, Liquid AI's LFM Open License 1.0. Check the terms before commercial use.

## d1-omni-600M: a 587M model that takes an image or speech

d1-omni-600M is what Liquid AI calls its "first experimental checkpoint." It is built on LFM2.5-Encoder-350M, a bidirectional encoder rather than a generative model, with a FastConformer audio encoder and a vision encoder taken from LFM2.5-VL-450M. Of its 587M parameters, 381M are the shared trunk and decision head, 94M the vision encoder, and 112M the audio encoder.

The model card lists the constraints to know before using it:

- Passing images and audio in the same request raises a `ValueError`. It accepts text+image or text+audio, not both.
- Audio is 16 kHz mono, up to 30 seconds, and training covered English requests to an assistant.
- With images, state and question text are truncated to 896 tokens.
- It was trained in float32. On GPUs float16 is recommended; bfloat16 changed the top answer on 0.8% of text and 1.7% of audio items.
- No inference speed figures yet.

Its scores are low: 15.95 on Decision Index 0.2.1, about a third of d1-3B. But its seven-benchmark text mean is 78.4, not far from d1-3B's 82.9, and on Civil Comments toxicity detection it scores 95.8, the highest in the table. It holds up well for its size on decisions about the nature of a text rather than on knowledge. A decision model small enough for a phone or a small board that also takes speech is notable, but Korean speech is outside its training data, so for now treat it as an English voice-command classifier.

## Small hosted decision models: Microsoft-Decision-1 and OpenAI Decisions

Microsoft did not publish Decision-1's weights, but it did disclose the size. It is Qwen3.5-9B post-trained for single-pass scoring, with a 32,768-token context, available on Microsoft Foundry and OpenRouter. Beyond yes/no, multiple-choice, and rating questions, Microsoft highlights rubric-based grading of AI responses and agent actions, and says not to use it for open-ended generation, conversation, translation, or summarization.

All of Microsoft's numbers are self-reported. It says the model was the most accurate and fastest across 36 benchmarks with nearly 150,000 questions kept out of training, about 2.5x faster than the speed runner-up H2O-Lightning-4B and about 35x faster than GPT-6 Sol in median latency. Internally, grouping more than 10,000 Xbox feedback items into predefined categories reportedly matched GPT-6 Sol's quality at over 14x the speed and 1/200 of the cost. A third-party survey notes that the 2.5x comparison depends on how self-hosted latency was adjusted.

OpenAI's Decisions API runs at `POST /v1/decisions` on `gpt-6-luna` only. The official docs say it is about 10x faster than the Responses API and give no accuracy or calibration data. Images must be inline base64 data URLs; hosted image URLs and `file_id` are not accepted. With a 272K-token standard context, it fits a different job from the small models: decisions over long documents passed whole as state.

## What to change when moving from your current setup

There are three common starting points: switching from Jev to another model, replacing LLM-as-judge prompts that return JSON, and deciding whether to replace a small classifier you trained yourself.

### From Jev: request format and confidence

Ollama, Cloudflare, and Liquid AI use Jev's format, so mostly you change the endpoint and model name. OpenAI is different.

| Item | Jev family (Ollama, Cloudflare, Liquid) | OpenAI Decisions |
|---|---|---|
| Input | `state` | `input` (string or message array) |
| Questions | `questions` dict keyed by name | `questions` array, each with `name` |
| True/false | `noul` | `predicate` |
| Options | `criteria`: `{key: description}` | `choices`: `[{value, description}]` |
| Levels | `score` + `criteria` | `score` + `levels`: `[{label, description}]`, lowest first |
| Response | `answers` dict | `answers` array, `refusal` type on refusal |

The same questions in OpenAI's format:

```json
{
  "model": "gpt-6-luna",
  "input": "I was charged twice this month, please refund one.",
  "questions": [
    {"type": "predicate", "name": "refund",
     "instructions": "Is the customer asking for a refund?"},
    {"type": "choice", "name": "team",
     "instructions": "Which team should handle this?",
     "choices": [{"value": "billing", "description": "Charges, refunds, invoices"},
                 {"value": "technical", "description": "App or site faults"}]}
  ]
}
```

If you plan to use both, define questions internally in one format and convert right before the call with a thin adapter. Handling `refusal` is a branch the Jev family does not have, so add it explicitly.

Easier to miss than the format is what confidence means. The same name does not guarantee the same meaning. The Jev confidence I reverse-engineered in [part 2](/en/blog/68-jev-style-engine/) rescales how concentrated the distribution is on one option into 0 to 1. LLM Configurator's guide says Ollama's `confidence` is also distribution concentration, not a calibrated probability of being correct. Carrying a threshold like 0.95, tuned on Jev, over to a new model changes your auto-handling rate. Re-set thresholds when you change models. In part 2, when I measured open models directly, the smaller the model, the more its probabilities exceeded its actual accuracy, so this check matters more the smaller the model you move to.

### Precision, quantization, versions

Moving from a hosted API to self-hosting adds things to watch. Liquid AI itself reports that running d1-omni-600M in bfloat16 changes some answers. Most GGUF quantizations are community conversions whose accuracy no one has measured; re-measure on the same questions whenever you change the quantization level.

If you stay on a hosted API, pin the version. The community leaderboard maintainer recorded that 20 of Jev's answers had changed since September 19. Aliases like `jev-latest` can move without notice, so specify an exact version and log it.

### From LLM-as-judge: what to remove and what to keep

If you currently ask an LLM to "pick one of the following, answer in JSON, and explain why," quite a bit changes.

- Remove: JSON format instructions, output parsing and retry code, and "explain why." A decision model never answers outside the options you define and does not write reasons.
- Move: option descriptions buried in the prompt go into the description fields of `criteria` or `choices`. Each option's criterion becomes one line, which makes them easier to revise.
- Keep: anything that needs computation, such as date arithmetic or amount comparisons, is computed in code and put into the state, as [part 3](/en/blog/69-jev-measured/) showed. This matters more the smaller the decision model.
- Add: when a reason is required (audit logs, user-facing explanations), use two stages: get the decision, then have an LLM write an explanation for that item only.

### If you already have a trained classifier

If your categories are stable and you have thousands of labels, there is little reason to replace a classifier you trained. In Red Hat's English guardrail tests cited by the survey post, a purpose-trained ~200M DeBERTa classifier scored 89.01% at 54 ms on prompt-injection detection, versus 86.35% at 348 ms for Jev. Decision models win when categories change often, when there are no labels yet, or when you need to ask many questions about one document at once. A middle path is to label data with a decision model and train a small classifier on those labels.

### Priorities

| Category | Items |
|---|---|
| Must change | Request/response conversion and `refusal` handling when moving to OpenAI; specifying precision (float16) when self-hosting; version pinning on hosted APIs |
| Worth changing | Per-model threshold reset and calibration; re-asking with shuffled option order |
| Keep as is | Code computes, model only decides; three-band routing that sends low-confidence items to people |

## Choosing where to run it

By size and location. Memory sizes are download sizes from LLM Configurator's guide; runtime overhead adds more.

| Location | Example models | Size | Fits when |
|---|---|---|---|
| Phone, small board | d1-omni-600M, Tev1 0.8B | 2.35 GB F32, 812 MB | Data can't leave the device or must work offline; English voice-command classification |
| Laptop, Jetson | d1-3B, Tev1 4B, Nimble 9B | 6.25 GB BF16, 4.5 GB, 9.5 GB | Latency is felt: camera-feed decisions, a decision before every agent tool call |
| Own GPU server | Clef 27B, Clef-flash | Qwen3.8-27B, Qwen3.5-9B bases | High decision volume with data that must stay in-house |
| Hosted API | Microsoft-Decision-1, OpenAI Decisions, Jev | Closed or 9B | Use right away without operations work; long-document decisions (OpenAI 272K) |

On cost alone, hosted APIs are cheap enough. Microsoft-Decision-1 and Jev charge $0.042 per million input tokens, about 2 cents for 1,000 decisions of 500 tokens each. So the reasons to self-host are usually latency, data location, and version control rather than cost. Unless decision volume is very high, running a dedicated GPU easily costs more than the API.

Korean needs its own check. None of these releases report Korean performance. The d1-3B model card says 16 languages without listing them. The survey post notes that CJK performance trails English across decision models, and in part 3 Jev matched its English accuracy in Korean but with lower confidence, sending 6 more items to people at a 0.95 threshold. The gap may widen with smaller models.

## Comparing on your own work

What follows is a proposal I have not run. Reusing the 45 Korean and English customer-inquiry items from part 3 gives you the Jev results as a baseline.

1. Fix what you compare. The baseline is your current setup (Jev or LLM-as-judge); candidates might be d1-3B in float16, a quantized d1-3B, and Microsoft-Decision-1. Record model versions and quantization levels.
2. Run every item three times per language, and once more with shuffled option order. The survey reports that reordering options on 16-option questions changed 7.0% of Jev's answers.
3. Measure accuracy, mean confidence per language, auto-handling rate at thresholds of 0.8, 0.9, and 0.95, p50 and p95 latency, and cost per 1,000 decisions. Measure latency where you will actually run it (office laptop, server, or calling the API from Korea).
4. Fit a calibration such as temperature scaling on a few hundred labeled items and re-check ECE. As in part 2, where open models' ECE dropped sharply after calibration, don't reject a model on pre-calibration numbers.
5. Set adoption criteria in advance. For example: move if accuracy matches the baseline, the auto-handling rate at 0.95 is no more than 5 points below the baseline, and p95 latency is at most half; otherwise keep the current setup.

## Summary

Most of what changes when switching decision models lives outside the model. Moving to OpenAI means converting the request format and handling `refusal`; self-hosting means checking precision (float16) and re-measuring quantization; staying on a hosted API means pinning versions. In every case confidence means different things across models, so thresholds must be re-set, and keeping computation in code while handing only the decision to the model matters more as models shrink.

Most published numbers are measured by the vendors themselves, and community leaderboard rankings shift substantially between versions. No one has reported Korean performance yet, so decide whether to switch by measuring on your own items using the procedure above.

### References

- Liquid AI, [Open d1: Edge decision models for text, vision, and audio](https://www.liquid.ai/blog/d1-open) (2026-10-07)
- Hugging Face model cards: [LiquidAI/d1-3B](https://huggingface.co/LiquidAI/d1-3B), [LiquidAI/d1-omni-600M](https://huggingface.co/LiquidAI/d1-omni-600M)
- Ollama, [Release v0.35.0](https://github.com/ollama/ollama/releases/tag/v0.35.0) (2026-09-28)
- Cloudflare, [Introducing Clef: our open-source decision models, and new RL fine-tuning platform](https://blog.cloudflare.com/clef-decision-models) (2026-10-01)
- OpenAI, [Decisions API docs](https://developers.openai.com/api/docs/guides/decisions), [public beta announcement](https://community.openai.com/t/decisions-api-is-now-available-in-public-beta/1403877) (2026-10-06)
- Help Net Security, [Microsoft's new model helps AI agents judge their next move](https://www.helpnetsecurity.com/2026/10/12/microsoft-decision-1-model/) (2026-10-12), [Microsoft Foundry announcement](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-microsoft-decision-1-in-microsoft-foundry-for-decision-and-classific/4562742)
- Remy.Blog, [One Month After Jev: Open Decision Models, the Counter-Evidence, and How to Choose](https://redreamality.com/blog/open-decision-models-2026-survey-benchmarks/) (2026-10-11)
- LLM Configurator, [Decision models](https://llmconfigurator.com/en/guides/decision-models) (updated 2026-10-14)
