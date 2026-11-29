---
title: "Inkling 2 Mini Analysis: What to Check Before Running a 3-Pass Looped 26B Model Locally"
summary: "On November 20, Thinking Machines Lab, led by Mira Murati, released Inkling 2 Mini, an open-weights multimodal model under Apache 2.0. It packs 26.4B total parameters into a ~20 GB checkpoint using native NVFP4 and MXFP8 mixed precision, and runs the middle 12 of its 24 physical layers three times per token to reach 48 logical layer visits. Reusing weights keeps the resident model size small, but each loop pass keeps its own KV cache, so on a 32 GB local machine usable context is governed by KV cache growth and the 5:1 sliding-window layout rather than weight size alone. This post covers what the companion variable-loop checkpoint (TML-d24-varloop-research) reveals about what looping improves and what it leaves flat, why Artificial Analysis measured 152K output tokens per task alongside a 4x speedup, and which settings to change in Ollama, vLLM, and Unsloth."
date: "2026-11-22T17:30:00+09:00"
tags:
  - inkling-2-mini
  - thinking-machines
  - open-weights
  - slm
  - local-llm
  - agent-engineering
  - model-release
draft: false
---

On November 20, Thinking Machines Lab, the startup founded by former OpenAI CTO Mira Murati, released **Inkling 2 Mini** under an Apache 2.0 license. Following July's 975B flagship Inkling (41B active) and the 594B Inkling 2 Small (17B active), this release targets a size that runs offline on a 32 GB Apple Silicon MacBook or a single desktop GPU.

The main architectural change is how it stacks depth. Inkling 2 Mini has 26.4B physical parameters and activates roughly 3.4B unique parameters in a single pass, but it runs the middle 12 of its 24 decoder layers three times per token (a Looped MoE Transformer). Instead of adding more weights to make the network deeper, it cycles through the same middle weights three times, bringing effective active compute to roughly 5.4B parameters per token.

This post cross-checks the launch documentation, the two Hugging Face repositories ([`thinkingmachines/Inkling-2-Mini`](https://huggingface.co/thinkingmachines/Inkling-2-Mini) and the variable-loop research checkpoint [`TML-d24-varloop-research`](https://huggingface.co/thinkingmachines/TML-d24-varloop-research)), vLLM's day-0 implementation notes, Unsloth's GGUF memory figures, and Artificial Analysis (AA) independent measurements. It focuses on four questions: what extra loop passes improve and what they leave unchanged, how "1M context on a 32 GB machine" actually adds up in memory, why token volume and completion speed move in opposite directions, and what to change when moving from local models like Qwen3.8-27B or Gemma 4 31B. I did not download or run the model myself; all figures come from public configs and measurements.

<!-- Author check: if you have run `ollama run inkling-2-mini` on your own Mac or GPU, add a sentence or two on real-world latency or coding agent feel here -->

---

## Making 48 Logical Visits Out of 24 Physical Layers

In a standard transformer, each token visits layer 0 through the final layer once. Doubling depth to improve multi-step reasoning doubles the weight footprint and pushes the model out of local memory. Inkling 2 Mini's `inkling2_loop` architecture in [`config.json`](https://huggingface.co/thinkingmachines/Inkling-2-Mini) splits its 24 physical decoder layers into three blocks:

| Block | Physical Layers | Passes per Token | Logical Layer Visits | Role |
|---|---|---|---|---|
| **Prelude** | 0 – 5 (6 layers) | 1 | 6 | Initial text and image feature extraction |
| **Loop Core** | 6 – 17 (12 layers) | **3 passes** (shared weights) | 36 ($12 \times 3$) | Iterative reasoning and context integration |
| **Coda** | 18 – 23 (6 layers) | 1 | 6 | Final representation and output projection |
| **Total** | **24 physical layers** | — | **48 visits** | 26.4B physical weights, ~5.4B effective active |

Each layer is a sparse Mixture-of-Experts block routing tokens to 8 of 128 experts (hidden size 2,304), with short convolutions around the attention and MLP blocks.

To keep repeated passes across the same weights stable, starting on the second pass every core sublayer input (attention QKV and MLP inputs) reads a message from the previous pass. According to vLLM's implementation notes, these messages are merged through a gated rank-64 controller. Each pass refines the representation using gated residuals from the pass before it.

To fit the checkpoint into local memory without post-training quantization loss, the weights are trained and distributed in mixed precision: most expert weights are **NVFP4**, the final four layers use **MXFP8**, and shared non-expert weights stay in **BF16**. That keeps the native 26.4B checkpoint to roughly **20 GB** on disk and in memory.

---

## What Extra Loops Improve and What Stays Flat

What does running the same middle layers three times actually buy? The clearest evidence sits in the companion research checkpoint, [`TML-d24-varloop-research`](https://huggingface.co/thinkingmachines/TML-d24-varloop-research). During the latter part of mid-training, Thinking Machines sampled 1 to 5 loop passes in a `1:2:6:2:1` ratio (before post-training at 3 passes), allowing callers to set `loop_num_passes` at inference time and measure the effect of serial depth on the exact same weights.

Comparing the model card's scores across 1 to 5 passes shows a sharp divide:

| Benchmark | Task Type | 1 Pass (~3.4B) | 2 Passes (~4.4B) | 3 Passes (~5.4B) | 4 Passes (~6.4B) | 5 Passes (~7.4B) | Inkling 2 Mini (Fixed 3) |
|---|---|---|---|---|---|---|---|
| **GraphWalks BFS 256K** | Multi-hop graph traversal in long context | 23.5% | 56.0% | **64.3%** | 64.3% | 63.8% | **69.7%** |
| **MRCR v2 (8-needle, 256K–512K)** | Multi-round co-reference tracking | 27.2% | 65.2% | 89.2% | **93.4%** | 92.1% | 46.4%* |
| **SimpleQA Verified** | Closed-book factual recall | 6.3% | 6.5% | **7.3%** | 6.8% | 6.7% | **8.4%** |

*(\*The gap on MRCR v2 between the fixed 3-pass production model and the variable-loop research checkpoint reflects post-training data differences reported on the model card.)*

Two conclusions follow from this table.

First, **when the facts are already in the context and the model has to trace relationships across multiple steps, extra loop passes produce large gains.** On GraphWalks BFS at 256K tokens, a single pass scores 23.5%; two passes jump to 56.0%, and three passes reach 64.3%. On MRCR v2 at 256K–512K tokens, one pass scores 27.2% while three passes reach 89.2% and four passes 93.4%. Cycling tokens through the middle layers three times gives a 3.4B-per-pass model the serial composition depth needed to link distant pieces of context.

Second, **looping does not add memorized world knowledge.** On SimpleQA Verified, which asks closed-book factual questions with no reference text in the prompt, one pass (6.3%) and five passes (6.7%) score almost the same. On AA's independent AA-Omniscience v1.1 evaluation, Inkling 2 Mini scores 31.4% accuracy (63.4% non-hallucination rate), right in line with other models of its physical parameter count.

This matches what we saw with small decision models in [#87](/blog/87-small-decision-models/). Looping does not turn a 26B model into a 70B encyclopedia; it buys **serial reasoning compute over whatever code, documents, or images are already in the context window**, without paying the memory cost of 48 unique layers. In practice, that means Inkling 2 Mini should always be paired with file context, search tools, or document images rather than asked to rely on parametric memory.

The table also shows why production Inkling 2 Mini locks the loop count at 3. Beyond 3 passes, gains plateau or dip slightly, partly because 3 passes dominated mid-training (`1:2:6:2:1`) and post-training, and partly because each extra pass adds ~1.0B active parameters of compute per token for diminishing returns.

---

## Vendor Benchmarks vs. Artificial Analysis Measurements

In its launch table, Thinking Machines compares Inkling 2 Mini against dense models in the ~30B tier (Qwen3.8-27B at 27B active and Gemma 4 31B at 31B active) plus the larger MoE Nemotron 3.5 Super VL (125B total / 12B active).

| Area | Benchmark | Inkling 2 Mini (26.4B / 5.4B eff.) | Qwen3.8-27B (27B dense) | Gemma 4 31B (31B dense) | Nemotron 3.5 Super VL (125B / 12B) |
|---|---|---|---|---|---|
| Agentic coding | **DeepSWE v1.1** (`mini-swe-agent`) | **48.2%** | 42.2% | 4.4% | 24.7% |
| Agentic coding | **SWE-bench Verified** | **79.2%** | - | - | - |
| Tool routing | **MCP Atlas** (Public) | **82.7%** | 77.3% | 75.5% | 67.7% |
| Document reading | **OmniDocBench v1.6** | **92.8%** | 91.5% | 90.4% | 77.9% |
| GUI navigation | **ScreenSpot Pro** (raw / with Python) | **76.5% / 87.7%** | - | 75.4% / - | 43.5% / - |

*(All figures above are vendor-reported from the Thinking Machines model card.)*

With roughly one-fifth the active compute of a 27B–31B dense model, Inkling 2 Mini leads its size class on repository-level coding (DeepSWE 48.2%), MCP tool use (MCP Atlas 82.7%), document parsing (OmniDocBench 92.8%), and GUI element localization (ScreenSpot Pro 76.5%, rising to 87.7% when allowed to crop and inspect via Python).

Putting [Artificial Analysis's independent run](https://artificialanalysis.ai/models/inkling-2-mini) next to the vendor table adds an important operational detail:

| Metric (AA Intelligence Index) | Inkling 2 Mini | Qwen3.8-27B | Nanbeige4.3-33B | Takeaway |
|---|---|---|---|---|
| **AA Intelligence Index** | **20** (20.1) | **20** | **20** | Ties dense models with 5–6x more active parameters |
| **Average output tokens per task** | **~152K** | ~110K | ~158K | Uses 38% more output tokens than Qwen3.8-27B |
| **Total compute per task** | Baseline | ~2.8x | ~5x | Lower total compute despite more tokens |
| **Output speed (hosted API)** | **280 tok/s** | - | - | Time to first token: 9.72 s |
| **Average time per task** | **9.0 min** | 38.2 min | - | ~4.2x faster task completion |
| **Cost per task (1st-party API)** | **$0.59** | $3.53 | - | $0.15 input / $0.50 output / $0.015 cache read per 1M |

Some launch summaries describe the looped architecture as "thinking deeper inside each token instead of generating long reasoning chains." **In AA's actual evaluation, however, Inkling 2 Mini generated 161M output tokens across the suite (~152K output tokens per task)**, nearly double the comparable model median (85.7M) and 38% more than Qwen3.8-27B (~110K).

Internal layer looping did not replace external chain-of-thought tokens; **the model at its default setting uses both.** The reason it still finishes tasks four times faster (9.0 minutes vs. 38.2 minutes) and uses 2.8x less total compute than Qwen3.8-27B is that each token touches only ~5.4B effective parameters and benefits from the bundled DSpark speculative drafter.

On a local machine, that distinction matters. A hosted endpoint running at 280 tokens per second can chew through 152K output tokens in 9 minutes. A local MacBook running at a fraction of that throughput will feel slow if the model generates 100K+ thinking tokens on routine requests. Tuning `reasoning_effort` down from the default is mandatory for interactive local use.

---

## How "1M Context on a 32 GB Machine" Adds Up in Memory

Inkling 2 Mini supports a **1,048,576-token context window** and fits its weights in ~20 GB. Taken together, those two facts can sound like a 32 GB laptop can run 1M-token prompts offline. Checking the KV cache layout shows where the real ceiling sits.

### Per-Pass KV Caches and the 5:1 Sliding-Window Ratio

According to the vLLM and model architecture documentation, **each of the three passes through the 12-layer loop core keeps its own KV cache and short-convolution state.** Because the hidden representations shift from pass 1 to pass 3, the passes cannot share a single KV cache. From a memory standpoint, the model has **48 cache layers**, not 24.

To keep 48 layer visits from blowing up long-context memory, the architecture combines two reductions:

1. **Grouped-Query Attention (GQA)**: 24 attention heads share 8 KV heads (head dimension 128).
2. **A 5:1 hybrid attention schedule**: out of the 48 logical layer visits per token, **40 visits use local sliding-window attention capped at 1,024 tokens**, and only **8 visits use full global attention**.

The 40 sliding-window visits stop growing once the prompt passes 1,024 tokens. Only the 8 global attention visits scale linearly with context length (accumulating roughly 32 KiB of KV cache per token in BF16). That makes its long-context KV cache about 2.6x smaller than a full-attention 26B model, but the memory curve still looks like this:

| Context Length | KV Cache (BF16) | With Native/Q8 Weights (~20–24 GB) | With Unsloth `UD-Q4_K_XL` (~17.6 GB) | Fits on a 32 GB Machine? |
|---|---|---|---|---|
| **32K tokens** | ~1.2 – 1.3 GiB | ~22 – 26 GB | ~19 GB | Yes, comfortably |
| **128K tokens** | ~4.2 – 4.5 GiB | ~25 – 29 GB | ~22 GB | Yes (near the ceiling once OS/app RAM is counted) |
| **1M tokens** | **~32 – 35 GiB** | ~53 – 60 GB | ~50 GB | **No** (requires 64 GB+ unified memory or server GPUs with FP8 KV cache) |

*(Using vision input adds ~639 MB for the `mmproj-F16.gguf` projector plus image activation buffers.)*

In short, **on a 32 GB MacBook or a 24–32 GB desktop GPU, the practical offline context window is 32K to 128K tokens.** Pushing past 128K on 32 GB hardware requires pairing a 4-bit weight quant (`UD-Q4_K_XL` at 17.6 GB) with quantized KV caching (FP8 or Q4 KV), or moving to a 64 GB+ machine.

---

## Bundled DSpark Speculative Decoding and Runtime Differences

Because the 12 core layers must execute three passes serially for every token, a naive forward pass has higher per-token latency than a single-pass 3.4B MoE. To offset that serial depth, the checkpoint bundles a native speculative drafter called **DSpark** (`mtp.safetensors`).

Rather than running a separate draft model, DSpark uses a block-parallel draft backbone with a low-rank Markov head and a confidence head to propose multiple tokens (7 by default in vLLM) and verify them in parallel through the looped trunk.

How much of that speedup you actually get depends on your runtime:

- **vLLM on NVIDIA GPUs (Hopper, Blackwell, DGX Spark, RTX 4090/5090)**: vLLM's day-0 integration supports per-pass KV caches, fused gated-message controllers, native NVFP4/MXFP8 kernels on supported architectures, and the built-in DSpark drafter via `--speculative-config`.
- **Local Mac and GGUF runtimes (`Ollama`, `llama.cpp`, `Unsloth`)**: You can run `ollama run inkling-2-mini` immediately, and Unsloth and `llama.cpp` shipped loop-aware GGUF builds (`UD-Q4_K_XL` at 17.6 GB up to lossless `UD-Q8_K_XL` at 24 GB) on release day. However, hardware-specific NVFP4 execution and the full DSpark speculative pipeline are primarily tuned for NVIDIA tensor cores first, so local Apple Silicon throughput relies more heavily on keeping `reasoning_effort` low.

---

## What to Change When Switching from Existing Local Models

If you currently run **Qwen3.8-27B** or **Gemma 4 31B** locally, or use cloud lightweight models (**Claude Haiku 5.5**, **Gemini 3.8 Flash**) for coding and document agents, three settings need attention when testing Inkling 2 Mini.

### 1. Lower `reasoning_effort` from the `high` (`0.9`) Default

In [`chat_template.jinja`](https://huggingface.co/thinkingmachines/Inkling-2-Mini), `reasoning_effort` defaults to **`high` (`0.9`)**. Unlike APIs that accept only discrete strings, Inkling 2 Mini accepts both named levels and any float from `0.0` to `0.99`:

| Named Level | Float Value | Behavior and Recommended Use |
|---|---|---|
| `none` | `0.0` | Minimizes reasoning (does not disable it completely). Fast classification and extraction |
| `minimal` | `0.1` | Latency-sensitive autocomplete and simple tool selection |
| `low` | `0.2` | Everyday local coding assistance and summarization on laptops |
| `medium` | `0.7` | Multi-step MCP tool use and GUI grounding (ScreenSpot) |
| `high` (**default**) | `0.9` | Repository-level bug fixing (DeepSWE) and hard reasoning |
| `xhigh` / `max` | `0.99` | Maximum reasoning; too verbose for interactive local hardware |

Leaving the default at `0.9` is what produced ~152K output tokens per task in AA's benchmark run. For interactive local coding agents, drop `reasoning_effort` to **`low` (`0.2`), `medium` (`0.7`), or a custom float like `0.4`**. Also note that the official generation config sets default **`temperature` to `1.0`**; if your harness hardcodes `temperature=0`, test that it does not induce repetition in multi-turn tool loops.

```python
# Passing a custom float reasoning_effort in Transformers
inputs = processor.apply_chat_template(
    messages,
    reasoning_effort=0.4,  # accepts floats 0.0–0.99 or "low", "medium", etc.
    tokenize=True,
    add_generation_prompt=True,
    return_dict=True,
    return_tensors="pt",
)
```

### 2. Enable the `inkling` Parsers, DSpark, and `fp8` KV Cache in vLLM

When serving Inkling 2 Mini as an OpenAI-compatible endpoint with vLLM, enable the dedicated `inkling` reasoning and tool-call parsers (tool responses use `<|message_tool|>`) along with DSpark and FP8 KV caching:

```bash
docker run --gpus all --ipc=host -p 8000:8000 \
  -v ~/.cache/huggingface:/root/.cache/huggingface \
  vllm/vllm-openai:inkling-2-mini thinkingmachines/Inkling-2-Mini \
  --reasoning-parser inkling \
  --tool-call-parser inkling \
  --enable-auto-tool-choice \
  --kv-cache-dtype fp8 \
  --speculative-config '{"method":"dspark","num_speculative_tokens":7,"draft_sample_method":"probabilistic"}'
```

On a single 32 GB GPU, adding `--kv-cache-dtype fp8` halves the 48-visit KV cache footprint and prevents out-of-memory errors when context grows past 64K tokens.

### 3. Wiring It Into Coding and Visual Agents

- **Aider and OpenCode**: Point Aider to Ollama with `aider --model ollama/inkling-2-mini`, or register the local endpoint in OpenCode. Because Ollama's default context window is small, explicitly set `num_ctx` to `32768` or `65536` in your Modelfile or request options for repository tasks (staying at or below `65536` on 32 GB machines).
- **Document and computer-use agents**: OmniDocBench (92.8%) and ScreenSpot Pro (87.7% with Python) are standout numbers for a 20 GB local checkpoint. For internal workflows where screenshots, PDFs, or financial tables cannot leave the machine, Inkling 2 Mini is a strong candidate to replace two separate OCR and text models with one local multimodal loop.
- **Always attach retrieval for factual Q&A**: Because extra loop passes do not increase factual recall (SimpleQA 8.4%), pair the model with MCP search or local RAG whenever answers depend on specific facts.

---

## Where It Fits and How to Verify on Your Workload

Putting the architecture and independent measurements together clarifies where Inkling 2 Mini belongs:

- **Where it fits**: Local or on-prem setups constrained to **a 32 GB laptop or a single 24–32 GB GPU** that need repository-level coding, MCP tool routing, or screenshot/document understanding offline. Within a ~20 GB memory budget, it beats dense 27B–31B peers on agentic coding and tool use while using far less compute per token.
- **Where it does not fit**: Workloads that can freely call cloud frontier APIs. On the AA Intelligence Index, Inkling 2 Mini scores 20, matching Qwen3.8-27B, but well below cloud lightweight models such as Claude Haiku 5.5 (29–43 across effort levels, $0.02–$0.21 per task in [#84](/en/blog/84-claude-sonnet-haiku-5-5/)) or Gemini 3.8 Flash (41 in [#83](/en/blog/83-gemini-4-argon/)). It raises the ceiling for what fits inside 20 GB of local memory rather than replacing hosted frontier models.

To test whether to switch from your current local model (such as Qwen3.8-27B):

1. **Lock memory and context limits first.** Load the native checkpoint or Unsloth `UD-Q4_K_XL` (17.6 GB) on your 32 GB machine, set context (`num_ctx`) to 32K and 64K, and verify that multi-turn agent loops run without swapping to disk.
2. **Measure three `reasoning_effort` settings (`0.2`, `0.5`, `0.9`).** On 20–30 representative coding and tool-use tasks, record output token volume and wall-clock completion time at the `0.9` default, then check how far you can lower effort before task success drops.
3. **Include MCP tool chains and document/screenshot tasks.** Those are the areas where the looped architecture showed clear gains over dense 27B–31B models.
4. **Set a rollback rule upfront.** For example: keep your existing local model if wall-clock completion time at `reasoning_effort=0.5` is slower or if tool-call formatting errors exceed your baseline at 32K context.

---

## Summary

By cycling through its middle 12 layers three times and shipping in native NVFP4/MXFP8 mixed precision, Inkling 2 Mini fits 48 logical layer visits of multimodal reasoning into a 20 GB checkpoint. The companion variable-loop checkpoint shows the exact boundary of that design: looping weights does not add memorized facts, but it sharply improves multi-hop tracking and composition over code and documents already in the context window.

Three practical rules govern deployment. First, while weights stay at ~20 GB, KV caches accumulate separately across loop passes, so keep context between 32K and 128K on 32 GB machines. Second, lower `reasoning_effort` from the verbose `0.9` default to `0.2`–`0.7` for interactive local latency. Third, on vLLM servers, enable the `inkling` parsers, the bundled DSpark drafter, and `--kv-cache-dtype fp8` together to get the throughput and memory footprint the architecture was built for.

---

*References: [Inkling 2 Mini Model Card (Thinking Machines Lab, 2026-11-20)](https://thinkingmachines.ai/model-card/inkling-2-mini/), [thinkingmachines/Inkling-2-Mini (Hugging Face)](https://huggingface.co/thinkingmachines/Inkling-2-Mini), [thinkingmachines/TML-d24-varloop-research (Hugging Face)](https://huggingface.co/thinkingmachines/TML-d24-varloop-research), [Inkling 2 Mini on vLLM: Day-0 Support for a Looped Model (vLLM Blog, 2026-11-20)](https://vllm.ai/blog/inkling-2-mini-on-vllm-day-0-support-for-a-looped-model), [unsloth/Inkling-2-Mini-GGUF documentation](https://huggingface.co/unsloth/Inkling-2-Mini-GGUF), [Ollama — inkling-2-mini](https://ollama.com/library/inkling-2-mini), [Artificial Analysis — Inkling 2 Mini](https://artificialanalysis.ai/models/inkling-2-mini). Benchmark comparisons and per-pass scores come from Thinking Machines Lab's model cards; Intelligence Index (20), output tokens per task (~152K), task completion time (9.0 min), and cost per task ($0.59) are from Artificial Analysis. KV cache and GGUF memory figures are derived from the architecture's 32 KiB/token global attention cache specification and Unsloth documentation. This analysis is calculated from public documentation and measurements, without running the model directly.*
