---
title: "Embedding Models, September–October 2026: What to Change When Moving to Gemini Embedding 2, EmbeddingGemma 2, or pplx-embed-v2"
summary: "In the three months since I wrote up the Korean embedding leaderboard in July, every major embedding provider shipped something new. Google took Gemini Embedding 2 to GA and released the open EmbeddingGemma 2; Perplexity shipped two branches of pplx-embed-v2; Cohere shipped Embed 5. The version numbers went up by one, but the changes go further. Text-only models now put images, video, and audio in the same space, and there are new models that emit one vector per token or embed each chunk with the whole document in view. Swapping the model name isn't enough: you re-index, and you also change the calling code and the storage layout. This post covers what changed from each model's predecessor, what to fix when migrating, results from running the open models on a Korean retrieval dataset, and a dual-index cut-over procedure."
date: "2026-10-16T15:00:00+09:00"
tags:
  - embedding
  - retrieval
  - rag
  - korean-nlp
  - model-release
draft: false
---

In [#42](/en/blog/42-korean-embeddings/) I read through a Korean open-source embedding leaderboard. As of July, Perplexity's pplx-embed-v1-4b was first, with 568M Korean fine-tunes right behind it. The conclusion was: use the leaderboard to shortlist, and make the final call on your own data.

In the three months since, every major embedding provider has shipped a new version. Cohere released Embed 5 on September 30; Perplexity released the contextual pplx-embed-v2-context the same day and the multi-vector pplx-embed-v2-late on October 7. Google released the open EmbeddingGemma 2 on October 6. The API model Gemini Embedding 2 went GA back on April 22, but I never covered it here, and Google says EmbeddingGemma 2 is built from the same technology, so it is included.

This post is written for people already running an embedding model. It answers three questions: what changed from the previous version, what you have to fix to migrate, and how to check the result on Korean retrieval. The Korean leaderboard hasn't been updated since May, so there are no Korean scores for the new models yet. I ran several open models on one of the Korean retrieval datasets #42 relied on.

---

## The releases

| Model | Released | Shape | Inputs | Dimensions | License / price | Predecessor |
|---|---|---|---|---|---|---|
| Gemini Embedding 2 | preview 03-10, GA 04-22 | one vector | text, image, video, audio, PDF | 3072 (128–3072) | API, $0.20 per 1M text tokens | gemini-embedding-001 (text only) |
| Cohere Embed 5 Pro / Fast | 09-30 | one vector; the two models share a space | text, image, mixed | 2048 (256–2048) | API | Embed 4 |
| pplx-embed-v2-context-9b-preview | 09-30 | one vector per chunk, chunks encoded together per document | text | 2048 / 1024, INT8 | MIT, open weights, preview | pplx-embed-context-v1 |
| EmbeddingGemma 2 | 10-06 | one vector | text, code, image, video, audio | 768 (128–768) | Apache 2.0, open weights | EmbeddingGemma (text only) |
| pplx-embed-v2-late 0.6B / 9B | 10-07 | one 128-d vector per token (ColBERT-style) | text, image, document images | 128 × tokens | MIT, open weights | pplx-embed-v1-late-0.6b |

Several release trackers list pplx-embed-v2 as Apache 2.0, but the Hugging Face model cards say MIT. Every fact in this table was re-checked against official docs or model cards.

---

## More than a version bump

Put the five side by side and almost none keeps its predecessor's shape.

- **Wider inputs.** Gemini Embedding 2, EmbeddingGemma 2, and Embed 5 put text and images (and in some cases video and audio) in one vector space. A text query can find an image or a PDF page directly.
- **A different number of vectors.** pplx-embed-v2-late emits a 128-d vector per token instead of one per document. Storage and search change.
- **Chunks are no longer embedded alone.** pplx-embed-v2-context takes a document as a list of chunks and encodes them together, so each chunk vector carries its surrounding context.
- **Separate models for indexing and querying.** Cohere recommends indexing with Pro and querying with Fast; Perplexity says an index built with the 9B model can be searched with the 0.6B one. You index once and query constantly, so the expensive model goes on the index and the small one keeps query latency down.

All of these touch the code that calls the embedding model and the structure that stores the vectors. Almost none of these upgrades is a model-ID swap. And in every case the existing vectors have to be rebuilt. Google's docs say: "The embedding spaces between gemini-embedding-001 and gemini-embedding-2 are incompatible. If you are upgrading to gemini-embedding-2, you must re-embed all of your existing data." Perplexity's preview card says embeddings from the preview should not be mixed with a future release.

---

## Gemini Embedding 2: moving from 001

Gemini Embedding 2 is Google's first multimodal embedding API model. It maps text, images (6 per request), video (120 s), audio (180 s), and PDFs (6 pages) into one space. The input limit rose from 001's 2,048 tokens to 8,192. In the paper, Google reports 69.9 on MTEB (Multilingual), slightly above the 68.32 of the earlier text-only Gemini Embedding; MTEB Code jumped from 76.0 to 84.0. For text-only users that is a 1.6-point multilingual gain; the bigger change is for people searching images, documents, and code together.

Text costs $0.20 per million tokens, up from 001's launch price of $0.15. The Batch API halves it to $0.10. Images are $0.00012 each, audio $0.00016 per second, video $0.00079 per frame. Google says "for text-only use cases, gemini-embedding-001 remains available," and no shutdown date for 001 has been announced.

Four things to change:

**1. Replace task_type with a prefix.** 001 took a parameter such as `task_type="RETRIEVAL_QUERY"`. Version 2 does not support it; you prepend an instruction to the text.

```python
# gemini-embedding-001
client.models.embed_content(
    model="gemini-embedding-001",
    contents=query,
    config=types.EmbedContentConfig(task_type="RETRIEVAL_QUERY", output_dimensionality=768),
)

# gemini-embedding-2
client.models.embed_content(
    model="gemini-embedding-2",
    contents=f"task: search result | query: {query}",
    config=types.EmbedContentConfig(output_dimensionality=768),
)
# documents use f"title: {title} | text: {body}"
```

**2. Check the result count when sending several inputs.** This is the quietest failure. With 001, a list of strings returns one vector per string. Version 2 treats the list as one input and returns **one** vector. Google's docs say to wrap each input in its own `Content` object or use the Batch API. In late September, mem0's TypeScript SDK sent two texts, got one vector back, and failed to store every memory after the first ([mem0#7488](https://github.com/mem0ai/mem0/issues/7488)); zotero-mcp hit the same thing in early October ([zotero-mcp#697](https://github.com/54yyyu/zotero-mcp/issues/697)). The first document gets an averaged vector, so retrieval can degrade without any error. Put a `len(result) == len(inputs)` check in your batch embedding code.

```python
# wrap each input in its own Content
contents = [types.Content(parts=[types.Part(text=t)]) for t in texts]
res = client.models.embed_content(model="gemini-embedding-2", contents=contents)
assert len(res.embeddings) == len(texts)
```

**3. Review normalization.** With 001 you had to L2-normalize anything other than 3072 dimensions yourself. Version 2 normalizes truncated outputs automatically. Normalizing twice is harmless, so existing code can stay; but if your 001 code skipped normalization, now is a good time to notice.

**4. Plan a full re-index.** The API bill is small: a million chunks at 500 tokens each is 500M tokens, about $50 on the Batch API. The real cost is rerunning the indexing pipeline, storing two indexes for a while, and validating quality. That procedure is in [Migration order](#migration-order) below.

If you don't need multimodal input and 001 is working, there is little reason to rush: text gets more expensive and the multilingual gain is 1.6 points. Searching images or PDF pages without OCR, or being forced into tiny chunks by the 2,048-token limit, are reasons to move.

---

## EmbeddingGemma 2: now Apache 2.0

EmbeddingGemma 2 is an open embedding model designed to run on-device. Its 740M parameters split into a 270M text model, a 170M vision encoder, and a 300M audio encoder, and you load only the encoders you need; text-only is 270M. Output is 768-d, truncatable to 512, 256, or 128. Context grew from 2K to 8K tokens.

The biggest practical change is the license. The first EmbeddingGemma used the Gemma terms of use and was gated on Hugging Face. Version 2 is Apache 2.0. If legal review kept you off v1, the terms are different now.

Text quality is about the same. Per the model card, MTEB (Multilingual, v2) is 61.15 for v1 and 61.36 for v2; MTEB Code went from 68.76 to 78.68. On the Korean leaderboard #42 used, v1 (embeddinggemma-300m) scored 78.19, ninth place. Nothing in the model card suggests Korean text retrieval changed much, and my own run below roughly agrees.

Little changes when coming from v1:

- **Prefixes are the same.** Queries use `task: search result | query: {content}`, documents `title: {title or none} | text: {content}`.
- **Dimension is still 768,** so the vector DB schema stays. But it is a different model, so rebuild the vectors; Google hasn't said the two generations are compatible.
- **Don't run it in float16.** The card warns float16 produces NaNs or silently degraded embeddings. Use bfloat16 or float32.
- **Turn off unused encoders.** In sentence-transformers, `config_kwargs={"vision_config": None, "audio_config": None}` loads only the 270M text path.
- **Re-normalize after truncating.** A truncated vector isn't unit length. Use `truncate_dim` with `normalize_embeddings=True`. The card says loss is small down to 256-d and recommends 128-d only for text-only workloads.

---

## pplx-embed-v2: there is no direct successor to v1

If you are using pplx-embed-v1-4b, #42's Korean leader, note that v2 has no model of the same shape (one vector per text) yet. v2 came out in two branches.

**pplx-embed-v2-late** is a ColBERT-style multi-vector model. It emits a 128-d vector per token and scores by summing, for each query token, its best-matching document token (MaxSim). It searches text, images, and document page images in one space without OCR. The 0.6B and 9B sizes share a space, so a 9B index can be searched with the 0.6B query encoder; Perplexity reports that this mix raises ViDoRe v3 image retrieval from 62.3% (0.6B on both sides) to 63.5%.

Storage is different, though. Each document produces as many vectors as it has tokens, so storage and search cost scale with document length. Your vector DB must support multi-vectors (Qdrant multivectors, Vespa, and so on); you can't drop these into an existing single-vector index. I measured what that means for Korean documents below. It also isn't on the Perplexity API yet; the blog only says API support will "progressively roll out."

**pplx-embed-v2-context-9b-preview** is a contextual embedding model for RAG chunks. You pass a document as a list of chunks, and it encodes them together, returning one context-aware vector per chunk. That helps when a chunk like "Q3 revenue grew 12%" doesn't say which company or year it is about. Output is 2048-d (truncatable to 1024), INT8-quantized; 1024-d INT8 is 1 KB per vector.

Coming from v1, a lot changes:

- **Queries and documents use different methods.** v1 deliberately avoided instruction prefixes. v2-context needs `encode_queries` for queries and `encode` for documents, and the card warns that encoding queries with `encode` "silently degrades retrieval quality."
- **The input shape changes.** You pass per-document chunk lists instead of single chunks, so your chunking pipeline must know document boundaries.
- **It's a preview.** Weights and interface may change without backward compatibility, and there's no API. You serve the 9B model yourself, with `trust_remote_code=True`.
- **Outputs are unnormalized, as in v1.** Use cosine similarity or pass `normalize_embeddings=True`. To use 1024-d, slice the unnormalized vector and then normalize; other sizes weren't trained.

If pplx-embed-v1 is working for text retrieval, keeping it is the default for now. Evaluate v2-late if you need document-image search, and v2-context if lost chunk context is a measured problem and you can serve a 9B model.

---

## Cohere Embed 5: index with Pro, query with Fast

Cohere Embed 5 ships as `embed-v5.0-pro` and `embed-v5.0-fast`. Both accept text, images, and mixed input, with a 128K-token limit and dimensions from 256 to 2048, in float, int8, or binary. Cohere's docs say the two share a space and recommend indexing with Pro and querying with Fast. The docs don't say whether Embed 4 vectors are compatible, so plan for a re-index. The performance claims come from Cohere's own evaluations, and I found no published Korean numbers.

---

## Measuring on Korean retrieval

No one has published Korean scores for the new models, so I ran them myself. I limited it to open models that run locally: Gemini Embedding 2 and Cohere Embed 5 need API keys, and the 9B models don't fit in laptop memory. As baselines I ran bge-m3 and KURE-v1 from #42, plus the small (0.6B) version of #42's leader, pplx-embed-v1.

The dataset is AutoRAGRetrieval, one of the seven the Korean leaderboard uses (720 finance, public-sector, medical, legal, and commerce documents; 114 queries). I also started Ko-StrategyQA (9,251 documents) but the laptop went to sleep before it finished. The metric is NDCG@10; the leaderboard averages NDCG@5 and @10, so don't compare these numbers to it directly. Everything ran in float32 on an Apple M1 (16 GB) via MPS, with max input length set to 2,048 tokens. The script encodes queries and documents with sentence-transformers 6.1 and scores the top 10 by cosine similarity.

| Model | Size | Dimensions | Prefix | NDCG@10 |
|---|---|---|---|---|
| pplx-embed-v2-late-0.6b | 0.6B (~240M active for text) | 128 per token | separate query/document methods | 95.68 |
| nlpai-lab/KURE-v1 | 568M | 1024 | none | 87.08 |
| perplexity-ai/pplx-embed-v1-0.6b | 0.6B | 1024 | none | 84.06 |
| BAAI/bge-m3 | 568M | 1024 | none | 83.01 |
| google/embeddinggemma-2 (text only) | 270M | 768 | yes | 79.87 |
| google/embeddinggemma-2 (text only) | 270M | 768 | removed | 74.94 |

EmbeddingGemma 2 by dimension (with prefix / without): 768-d 79.87 / 74.94, 512-d 80.21 / 73.97, 256-d 77.83 / 71.71, 128-d 74.67 / 60.84.

Four things stand out.

**EmbeddingGemma 2 doesn't beat the existing Korean baselines on text retrieval.** It scores 79.87, below bge-m3 (83.01) and KURE-v1 (87.08). Given v1's ninth place on the leaderboard and the near-identical multilingual score in the model card, that's expected. You pick this model because it runs on-device at 270M and takes images and audio, not to raise Korean text retrieval quality.

**Dropping the prefix costs five points.** Without the query/document prefixes, the same model falls from 79.87 to 74.94, and at 128-d from 74.67 to 60.84, nearly 14 points. If you come from a prefix-free model (bge-m3, pplx-embed-v1) and forget to add prefixes, you lose that much with no error. Gemini Embedding 2 uses the same prefix scheme, so check it there too.

**Truncation is cheap down to 256-d.** With prefixes, 768→512→256→128 gives 79.87, 80.21, 77.83, 74.67. The 512-d score edging above 768-d is noise on a 114-query set. At 256-d you store a third as much and lose about two points, matching the model card.

**pplx-embed-v2-late-0.6b scored highest, at many times the storage.** It hit 95.68, 8.6 points above KURE-v1. Read that carefully: Perplexity says it trained on 594 datasets without publishing the list, and AutoRAGRetrieval is public, so contamination can't be ruled out. The storage figure is solid. 720 documents produced 310,094 vectors, 430.7 per document on average. At 128-d float16 that's about 108 KB per document, 27 times a single 1024-d float32 vector (4 KB). Multi-vector stores can compress this, but you need to redo your storage sizing even at the same document count. Scoring was slow too: computing MaxSim for 114 queries × 720 documents in a Python loop took far longer than encoding. In production you need a vector DB that does this natively.

Within this experiment's scope, the default for Korean text retrieval hasn't changed since #42. A Korean fine-tune (KURE-v1) is still the best single-vector model. With one dataset and 114 queries, 1–2 point differences mean little; measuring on your own data is still required.

---

## Migration order

Swapping embeddings is hard to undo. If you rebuild the index and only then find quality dropped, you start over unless the old index still exists. Below is a procedure that runs both indexes side by side for a while. I haven't run it in production; it's a proposal built from the experiment above and the warnings in the official docs.

1. **Build an evaluation set first.** Label correct documents for about 100 real user queries; add image or PDF queries if that's the goal. Record the current model's NDCG@10 as the baseline.
2. **Fix the calling code.** Check prefixes or `task_type`, query/document encoding methods, batch result counts, normalization, dimension, and dtype. On a small sample, verify that N inputs produce N vectors.
3. **Build the new index alongside.** Leave the old index alone and create a separate collection with the new model. During re-indexing, write new documents to both.
4. **Compare on the eval set and on real queries.** Compare eval scores, and send a slice of live queries to both indexes to see how much the top 10 overlaps. Read the queries that changed most.
5. **Move reads, keep the old index for a while.** If something breaks, roll back reads only. Decide the rollback conditions in advance (e.g., eval score below baseline, a specific domain getting worse).
6. **If nothing improves, don't move.** If the new model doesn't beat the baseline on your eval set, keep the old one. A new version alone is not a reason to switch embeddings.

---

## Which one fits which case

By situation (Korean numbers are from the single-dataset experiment above; the rest is from official docs):

- **Korean text retrieval, self-hosted:** keep the Korean fine-tunes from #42 (KURE-v1, snowflake-arctic-embed-l-v2.0-ko). KURE-v1 was again the best single-vector model here.
- **Search over mixed images, PDFs, and audio, API is fine:** evaluate Gemini Embedding 2. Text costs more than 001, but you may drop an OCR pipeline. Add the batch-count check and prefixes first.
- **On-device, or tight license constraints:** EmbeddingGemma 2. Text-only is 270M and Apache 2.0. Its Korean text retrieval came in below bge-m3, so if quality matters consider a Korean fine-tune (Google's announcement points to an Unsloth fine-tuning guide).
- **Document-page image search, quality first:** pplx-embed-v2-late. You can index with 9B and query with 0.6B, but you need a multi-vector store and much more storage.
- **Documents whose chunks lack context (financial reports, long contracts):** keep pplx-embed-v2-context on the experiment list. It's a preview with no API, so wait for the final release before production.
- **Managed API, wanting both index quality and query latency:** index with Cohere Embed 5 Pro and query with Fast. No public Korean numbers, so measure.

---

## Summary

Whichever of the September–October embedding models you move to, you have to rebuild your vectors and update the calling code. Gemini Embedding 2's batch result count and prefixes, and pplx-embed-v2's separate query and document encoding methods, degrade retrieval quality without raising errors if omitted, so verify those first.

For Korean text retrieval alone, this experiment didn't change the default: the Korean fine-tune KURE-v1 still led the single-vector models. The reason to evaluate a new model is that it lets you do something the old one couldn't, such as multimodal search, Apache 2.0 licensing, or on-device inference. When you have that reason, build an eval set first, stand the new index up beside the old one, compare on your own data, and then switch reads.

---

*Sources: [Gemini API embeddings docs](https://ai.google.dev/gemini-api/docs/embeddings), [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing), [Gemini API release notes](https://ai.google.dev/gemini-api/docs/changelog), [Gemini Embedding 2 paper (arXiv 2605.27295)](https://arxiv.org/abs/2605.27295), [EmbeddingGemma 2 announcement (Google, 2026-10-06)](https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/), [EmbeddingGemma 2 model card](https://huggingface.co/google/embeddinggemma-2), [EmbeddingGemma 1 model card](https://ai.google.dev/gemma/docs/embeddinggemma/model_card), [Multimodal embeddings beyond a single vector (Perplexity, 2026-10-07)](https://www.perplexity.ai/hub/blog/multimodal-embeddings-beyond-a-single-vector), [Contextual embedding beyond the gold passage (Perplexity, 2026-09-30)](https://www.perplexity.ai/hub/blog/contextual-embedding-beyond-the-gold-passage), [pplx-embed-v2-late model card](https://huggingface.co/perplexity-ai/pplx-embed-v2-late-9b), [pplx-embed-v2-context-9b-preview model card](https://huggingface.co/perplexity-ai/pplx-embed-v2-context-9b-preview), [pplx-embed-v1 model card](https://huggingface.co/perplexity-ai/pplx-embed-v1-0.6b), [Cohere Embed 5 announcement](https://cohere.com/blog/embed-5), [Cohere Embed 5 changelog](https://docs.cohere.com/changelog/embed-v5), [mem0 issue #7488](https://github.com/mem0ai/mem0/issues/7488), [zotero-mcp issue #697](https://github.com/54yyyu/zotero-mcp/issues/697), [ko-embedding-leaderboard](https://github.com/OnAnd0n/ko-embedding-leaderboard). The $0.15 for gemini-embedding-001 is Google's launch price. I couldn't confirm Cohere Embed 5 pricing in official docs, so it's omitted.*
