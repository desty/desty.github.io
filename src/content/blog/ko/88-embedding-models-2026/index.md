---
title: "9~10월 임베딩 모델 정리: Gemini Embedding 2, EmbeddingGemma 2, pplx-embed-v2로 옮길 때 바꿀 것"
summary: "7월에 한국어 임베딩 순위를 정리한 뒤 석 달 사이 주요 공급자가 모두 새 임베딩 모델을 냈다. Google은 Gemini Embedding 2를 GA로 올리고 오픈 모델 EmbeddingGemma 2를 냈고, Perplexity는 pplx-embed-v2 두 갈래를, Cohere는 Embed 5를 냈다. 버전 번호는 하나 올랐지만 바뀐 건 그 이상이다. 텍스트 전용이던 모델이 이미지·영상·음성을 같은 공간에 넣기 시작했고, 벡터 하나 대신 토큰마다 벡터를 내는 모델과 문서 전체를 보고 청크를 임베딩하는 모델이 나왔다. 그래서 모델 이름만 바꾸면 안 되고 재색인과 함께 호출 코드와 저장 구조를 고쳐야 한다. 각 모델이 직전 버전에서 무엇이 바뀌었는지, 옮길 때 고칠 항목, 한국어 검색 데이터셋으로 오픈 모델을 직접 잰 결과, 듀얼 인덱스로 전환하는 절차를 정리했다."
date: "2026-10-16T15:00:00+09:00"
tags:
  - embedding
  - retrieval
  - rag
  - korean-nlp
  - model-release
draft: false
---

[#42](/blog/42-korean-embeddings/)에서 한국어 오픈소스 임베딩 순위표를 읽었다. 7월 기준 1위는 Perplexity의 pplx-embed-v1-4b였고, 568M짜리 한국어 파인튜닝 모델들이 바로 뒤에 있었다. 결론은 "순위표로 후보를 좁히고, 최종 결정은 자기 데이터로 하라"였다.

그 뒤 석 달 동안 임베딩 모델을 내는 주요 회사들이 모두 새 버전을 냈다. Cohere는 9월 30일 Embed 5를, Perplexity는 같은 날 문맥 임베딩 모델 pplx-embed-v2-context를, 10월 7일 멀티벡터 모델 pplx-embed-v2-late를 냈다. Google은 10월 6일 오픈 모델 EmbeddingGemma 2를 냈다. API 모델인 Gemini Embedding 2는 4월 22일에 이미 GA가 됐지만 블로그에서 다룬 적이 없고, 이번에 나온 EmbeddingGemma 2와 같은 기술로 만들었다고 Google이 밝혀서 같이 본다.

이 글은 기존 임베딩을 쓰고 있는 사람 입장에서 세 가지를 정리한다. 직전 버전에서 무엇이 바뀌었는지, 옮기려면 무엇을 고쳐야 하는지, 한국어 검색에서는 어떻게 확인할지다. 한국어 리더보드는 5월 이후 갱신되지 않아서 새 모델의 한국어 점수가 아직 없다. 그래서 #42가 참고한 한국어 검색 데이터셋 하나로 오픈 모델 몇 개를 직접 돌려 봤다.

---

## 이번에 나온 모델

| 모델 | 공개일 | 형태 | 입력 | 차원 | 라이선스·가격 | 직전 버전 |
|---|---|---|---|---|---|---|
| Gemini Embedding 2 | 03-10 프리뷰, 04-22 GA | 벡터 1개 | 텍스트·이미지·영상·오디오·PDF | 3072 (128\~3072) | API, 텍스트 100만 토큰당 $0.20 | gemini-embedding-001 (텍스트 전용) |
| Cohere Embed 5 Pro / Fast | 09-30 | 벡터 1개, 두 모델이 공간 공유 | 텍스트·이미지·혼합 | 2048 (256\~2048) | API | Embed 4 |
| pplx-embed-v2-context-9b-preview | 09-30 | 청크마다 벡터 1개, 문서 단위로 함께 인코딩 | 텍스트 | 2048 / 1024, INT8 | MIT, 오픈 가중치, 프리뷰 | pplx-embed-context-v1 |
| EmbeddingGemma 2 | 10-06 | 벡터 1개 | 텍스트·코드·이미지·영상·오디오 | 768 (128\~768) | Apache 2.0, 오픈 가중치 | EmbeddingGemma (텍스트 전용) |
| pplx-embed-v2-late 0.6B / 9B | 10-07 | 토큰마다 128차원 벡터 (ColBERT 방식) | 텍스트·이미지·문서 이미지 | 128 × 토큰 수 | MIT, 오픈 가중치 | pplx-embed-v1-late-0.6b |

릴리즈 트래커 몇 곳은 pplx-embed-v2를 Apache 2.0으로 적었지만 Hugging Face 모델 카드의 라이선스는 MIT다. 이 표의 사실은 모두 공식 문서와 모델 카드에서 다시 확인했다.

---

## 버전 번호보다 큰 변화

다섯 모델을 나란히 놓으면 직전 버전과 같은 형태를 유지한 모델이 거의 없다.

- **입력이 넓어졌다.** Gemini Embedding 2, EmbeddingGemma 2, Embed 5는 텍스트와 이미지(일부는 영상·오디오까지)를 같은 벡터 공간에 넣는다. 텍스트 질의로 이미지나 PDF 페이지를 바로 찾을 수 있다.
- **벡터 개수가 바뀌었다.** pplx-embed-v2-late는 문서 하나에 벡터 하나가 아니라 토큰마다 128차원 벡터를 낸다. 저장소와 검색 방식이 달라진다.
- **청크를 혼자 임베딩하지 않는다.** pplx-embed-v2-context는 문서를 청크 목록으로 받아 함께 인코딩한다. 청크 벡터에 앞뒤 맥락이 들어간다.
- **색인용 모델과 질의용 모델을 나눈다.** Cohere는 "Pro로 색인하고 Fast로 질의하라"고 권하고, Perplexity는 9B로 만든 색인을 0.6B로 검색할 수 있다고 밝혔다. 색인은 한 번이고 질의는 매번이니, 비싼 모델은 색인에만 쓰고 질의 지연은 작은 모델로 줄이는 구성이다.

이 변화들은 공통적으로 임베딩을 호출하는 코드와 벡터를 저장하는 구조를 건드린다. 모델 ID만 바꾸면 끝나는 업그레이드는 이번에 거의 없다. 그리고 모든 경우에 기존 벡터는 다시 만들어야 한다. Google은 문서에 "gemini-embedding-001과 gemini-embedding-2의 임베딩 공간은 호환되지 않는다. 업그레이드하려면 기존 데이터를 전부 다시 임베딩해야 한다"고 적었다. Perplexity는 프리뷰 모델 카드에 "이 프리뷰로 만든 임베딩을 이후 정식 버전과 섞지 말라"고 적었다.

---

## Gemini Embedding 2: 001에서 옮길 때

Gemini Embedding 2는 Google의 첫 멀티모달 임베딩 API 모델이다. 텍스트, 이미지(요청당 6장), 영상(120초), 오디오(180초), PDF(6쪽)를 하나의 공간에 넣는다. 입력 한도는 001의 2,048토큰에서 8,192토큰으로 늘었다. 논문에서 Google이 밝힌 MTEB(Multilingual) 점수는 69.9로, 이전 텍스트 전용 Gemini Embedding의 68.32보다 조금 높다. 코드 검색(MTEB Code)은 76.0에서 84.0으로 크게 올랐다. 텍스트만 쓰는 사람에게는 다국어 점수 1.6점 상승이고, 이미지·문서·코드를 같이 검색하는 사람에게 더 큰 변화다.

가격은 텍스트 100만 토큰당 $0.20이다. 001은 출시 때 $0.15였으니 텍스트 단가는 올랐다. Batch API를 쓰면 절반인 $0.10이다. 이미지는 장당 $0.00012, 오디오는 초당 $0.00016, 영상은 프레임당 $0.00079다. Google은 001이 텍스트 전용 용도로 계속 제공된다고 밝혔고, 지금까지 001의 종료 일정은 발표되지 않았다.

옮길 때 고칠 것은 네 가지다.

**1. task_type을 접두어로 바꾼다.** 001은 `task_type="RETRIEVAL_QUERY"` 같은 파라미터로 작업을 지정했다. 2는 이 파라미터를 지원하지 않고, 텍스트 앞에 지시문을 붙인다.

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
# 문서는 f"title: {title} | text: {body}" 형식
```

**2. 여러 입력을 한 번에 보낼 때 결과 개수를 확인한다.** 에러 없이 결과만 틀어지기 때문에 가장 주의해야 한다. 001은 문자열 리스트를 보내면 문자열마다 벡터를 하나씩 돌려줬다. 2는 리스트를 하나의 입력으로 보고 벡터를 **하나만** 돌려준다. Google 문서에는 입력마다 `Content` 객체로 감싸거나 Batch API를 쓰라고 적혀 있다. 실제로 9월 말 mem0의 TypeScript SDK에서 텍스트 두 개를 보냈는데 벡터가 하나만 와서 두 번째 메모리부터 저장이 실패하는 문제가 보고됐다([mem0#7488](https://github.com/mem0ai/mem0/issues/7488)). 10월 초 zotero-mcp에서도 같은 문제가 보고됐다([zotero-mcp#697](https://github.com/54yyyu/zotero-mcp/issues/697)). 첫 번째 문서에는 여러 문서를 평균 낸 벡터가 들어가므로 에러 없이 검색 품질만 떨어질 수 있다. 배치 임베딩 코드에는 `len(결과) == len(입력)` 검사를 넣어 두는 게 좋다.

```python
# 입력마다 별도 Content로 감싼다
contents = [types.Content(parts=[types.Part(text=t)]) for t in texts]
res = client.models.embed_content(model="gemini-embedding-2", contents=contents)
assert len(res.embeddings) == len(texts)
```

**3. 정규화 코드를 확인한다.** 001은 3072차원이 아닌 출력을 쓸 때 직접 L2 정규화를 해야 했다. 2는 잘라낸 차원도 자동으로 정규화해서 돌려준다. 기존 코드에 정규화가 있다면 두 번 해도 결과는 같으니 지울 필요는 없다. 다만 001 시절 정규화를 빼먹은 코드라면 이번 기회에 확인해 둘 만하다.

**4. 전체 재색인을 계획한다.** API 비용 자체는 크지 않다. 청크 100만 개, 청크당 500토큰이면 5억 토큰이고, Batch API 기준 약 $50다. 비용이 큰 건 색인 파이프라인을 다시 돌리는 시간, 두 인덱스를 동시에 유지하는 저장 공간, 품질을 확인하는 작업이다. 이 절차는 아래 [옮기는 순서](#옮기는-순서)에 따로 정리했다.

멀티모달 입력이 필요 없고 001로 만족하고 있다면 서둘러 옮길 이유는 약하다. 텍스트 단가가 오르고, 다국어 점수 차이는 1.6점이다. 이미지나 PDF 페이지를 OCR 없이 검색하고 싶거나, 2,048토큰 한도 때문에 청크를 잘게 나눠야 했다면 옮길 이유가 생긴다.

---

## EmbeddingGemma 2: 라이선스가 Apache 2.0으로 바뀌었다

EmbeddingGemma 2는 기기 안에서 돌리는 것을 목표로 만든 오픈 임베딩 모델이다. 전체 740M 파라미터는 텍스트 모델 270M, 비전 인코더 170M, 오디오 인코더 300M으로 나뉘고, 필요한 인코더만 불러올 수 있다. 텍스트만 쓰면 270M이다. 출력은 768차원이고 512·256·128차원으로 자를 수 있다. 입력 한도는 1세대의 2K에서 8K 토큰으로 늘었다.

실무에서 가장 큰 변화는 라이선스다. 1세대 EmbeddingGemma는 Gemma 이용약관을 따랐고, Hugging Face에서 약관에 동의해야 받을 수 있었다. 2세대는 Apache 2.0이다. 사내 법무 검토 때문에 1세대를 쓰지 못했다면 이번에는 조건이 달라졌다.

텍스트 성능은 거의 그대로다. 모델 카드 기준 MTEB(Multilingual, v2) 평균은 1세대 61.15, 2세대 61.36이다. 코드 검색(MTEB Code)은 68.76에서 78.68로 올랐다. #42가 참고한 한국어 리더보드에서 1세대(embeddinggemma-300m)는 78.19점으로 9위였다. 2세대의 한국어 텍스트 검색이 크게 달라질 근거는 모델 카드에 없다. 아래에서 직접 잰 결과도 이 예상과 크게 다르지 않았다.

1세대에서 옮길 때 고칠 것은 적다.

- **접두어는 그대로다.** 질의 `task: search result | query: {내용}`, 문서 `title: {제목 또는 none} | text: {내용}` 형식이 1세대와 같다.
- **차원도 768로 같다.** 벡터 DB 스키마는 그대로 쓸 수 있다. 하지만 모델이 바뀌었으므로 기존 벡터는 다시 만들어야 한다. Google은 두 세대의 벡터가 호환된다고 밝히지 않았다.
- **float16으로 돌리지 않는다.** 모델 카드는 float16에서 NaN이 나오거나, 에러 없이 품질만 떨어진다고 경고한다. bfloat16이나 float32를 쓴다.
- **안 쓰는 인코더는 끈다.** sentence-transformers에서 `config_kwargs={"vision_config": None, "audio_config": None}`을 주면 텍스트 전용 270M만 올라간다.
- **차원을 자르면 다시 정규화한다.** 자른 벡터는 길이가 1이 아니다. `truncate_dim`과 `normalize_embeddings=True`를 함께 쓰면 된다. 모델 카드는 256차원까지는 손실이 작고, 128차원은 텍스트 전용 작업에만 권한다.

---

## pplx-embed-v2: v1을 바로 이어받는 모델이 없다

#42에서 한국어 1위였던 pplx-embed-v1-4b를 쓰고 있다면 주의할 점이 있다. pplx-embed-v2에는 v1과 같은 형태, 즉 텍스트 하나에 벡터 하나를 내는 모델이 아직 없다. v2는 두 갈래로 나왔다.

**pplx-embed-v2-late**는 ColBERT 방식의 멀티벡터 모델이다. 토큰마다 128차원 벡터를 내고, 질의의 토큰마다 가장 비슷한 문서 토큰을 찾아 점수를 더한다(MaxSim). 텍스트와 이미지, 문서 페이지 이미지를 OCR 없이 같은 공간에서 검색한다. 0.6B와 9B 두 크기가 공간을 공유해서, 9B로 만든 색인을 0.6B 질의 인코더로 검색할 수 있다. Perplexity 블로그에 따르면 이렇게 섞어 쓰면 ViDoRe v3 이미지 검색에서 0.6B끼리 쓸 때보다 점수가 62.3%에서 63.5%로 오른다.

대신 저장 구조가 다르다. 문서 하나에 벡터가 토큰 수만큼 생기므로 저장량과 검색 비용이 문서 길이에 비례해 늘어난다. 벡터 DB가 멀티벡터를 지원해야 하고(Qdrant의 multivector, Vespa 등), 기존 단일 벡터 인덱스에 그대로 넣을 수 없다. 이 저장량이 한국어 문서에서 얼마나 되는지는 아래 실험에서 쟀다. 또 하나, Perplexity API에서는 아직 쓸 수 없다. 블로그에는 API 지원을 "점진적으로 출시"한다고만 적혀 있다.

**pplx-embed-v2-context-9b-preview**는 RAG 청크용 문맥 임베딩 모델이다. 문서를 청크 리스트로 넘기면 청크들을 함께 인코딩해서, 청크마다 앞뒤 맥락이 반영된 벡터를 하나씩 돌려준다. "3분기 매출은 12% 늘었다" 같은 청크가 어느 회사, 어느 연도 이야기인지 청크 자체에는 없을 때 도움이 된다. 출력은 2048차원(1024로 자르기 가능)이고 INT8로 양자화돼 나온다. 1024차원 INT8이면 벡터당 1KB다.

v1에서 옮긴다면 고칠 것이 많다.

- **질의와 문서를 다른 함수로 인코딩한다.** v1은 지시문 없이 텍스트를 그대로 넣는 게 설계 원칙이었다. v2-context는 질의에 `encode_queries`, 문서에 `encode`를 써야 하고, 모델 카드는 질의를 `encode`로 넣으면 에러 없이 검색 품질만 떨어진다고 경고한다.
- **입력 형태가 바뀐다.** 청크를 하나씩 넣는 대신 문서별 청크 리스트를 넣는다. 청킹 파이프라인이 문서 경계를 알고 있어야 한다.
- **프리뷰다.** 가중치와 인터페이스가 하위 호환 없이 바뀔 수 있고, API도 없다. 9B 모델을 직접 서빙해야 하고 `trust_remote_code=True`가 필요하다.
- **v1처럼 출력이 정규화돼 있지 않다.** 코사인 유사도를 쓰거나 `normalize_embeddings=True`를 준다. 1024차원으로 자를 때는 정규화하지 않은 값을 자른 뒤 정규화한다. 다른 차원은 학습되지 않았다.

정리하면 텍스트 검색에 pplx-embed-v1을 잘 쓰고 있다면 지금은 유지하는 게 기본값이다. 문서 이미지 검색이 필요하면 v2-late를, 청크 맥락 손실이 실제 문제로 확인됐고 9B를 서빙할 수 있다면 v2-context를 따로 평가해 볼 수 있다.

---

## Cohere Embed 5: Pro로 색인하고 Fast로 질의한다

Cohere Embed 5는 `embed-v5.0-pro`와 `embed-v5.0-fast` 두 모델로 나왔다. 둘 다 텍스트·이미지·혼합 입력을 받고, 입력 한도는 128K 토큰, 차원은 256에서 2048까지 고를 수 있다. 출력 형식은 float, int8, binary다. Cohere 문서는 두 모델이 같은 공간을 쓰므로 Pro로 색인하고 Fast로 질의하라고 권한다. Embed 4와의 호환 여부는 문서에 없으므로 재색인을 전제로 계획하는 게 안전하다. 성능 주장은 Cohere 자체 평가뿐이고 공개된 한국어 수치는 찾지 못했다.

---

## 한국어 검색에서 직접 재 보기

새 모델의 한국어 점수가 공개된 곳이 없어서 직접 돌렸다. 대상은 로컬에서 돌릴 수 있는 오픈 모델로 한정했다. Gemini Embedding 2와 Cohere Embed 5는 API 키 없이 돌릴 수 없어 빼고, 9B 모델은 노트북 메모리 때문에 뺐다. 기준선으로 #42에 나온 bge-m3와 KURE-v1, 그리고 #42의 1위 pplx-embed-v1의 작은 버전(0.6B)을 같이 돌렸다.

데이터셋은 한국어 리더보드가 쓰는 7개 중 AutoRAGRetrieval(금융·공공·의료·법률·커머스 문서 720개, 질의 114개)이다. 문서 9,251개짜리 Ko-StrategyQA도 돌리기 시작했지만 노트북이 절전 상태에 들어가 끝내지 못했다. 지표는 NDCG@10이다. 리더보드는 NDCG@5와 @10의 평균을 쓰므로 숫자를 리더보드와 직접 비교하면 안 된다. Apple M1(16GB)의 MPS에서 float32로 돌렸고, 최대 입력 길이는 2,048토큰으로 맞췄다. 스크립트는 sentence-transformers 6.1로 문서와 질의를 인코딩하고 코사인 유사도 상위 10개로 점수를 낸다.

| 모델 | 크기 | 차원 | 접두어 | NDCG@10 |
|---|---|---|---|---|
| pplx-embed-v2-late-0.6b | 0.6B (텍스트 활성 약 240M) | 토큰당 128 | 질의·문서 함수 분리 | 95.68 |
| nlpai-lab/KURE-v1 | 568M | 1024 | 없음 | 87.08 |
| perplexity-ai/pplx-embed-v1-0.6b | 0.6B | 1024 | 없음 | 84.06 |
| BAAI/bge-m3 | 568M | 1024 | 없음 | 83.01 |
| google/embeddinggemma-2 (텍스트 전용) | 270M | 768 | 있음 | 79.87 |
| google/embeddinggemma-2 (텍스트 전용) | 270M | 768 | 뺌 | 74.94 |

EmbeddingGemma 2의 차원별 점수(접두어 있음 / 없음)는 768차원 79.87 / 74.94, 512차원 80.21 / 73.97, 256차원 77.83 / 71.71, 128차원 74.67 / 60.84다.

결과에서 읽을 수 있는 것은 네 가지다.

**EmbeddingGemma 2는 텍스트 검색에서 기존 한국어 기준선을 넘지 못했다.** AutoRAGRetrieval에서 79.87로 bge-m3(83.01)와 KURE-v1(87.08)보다 낮다. 1세대의 리더보드 순위(9위)와 모델 카드의 다국어 점수가 거의 같다는 점을 생각하면 예상한 결과다. 270M으로 기기 안에서 돌아가고 이미지·음성까지 받는다는 점이 이 모델을 고르는 이유이고, 한국어 텍스트 검색 품질을 올리려고 고를 모델은 아니다.

**접두어를 빼면 점수가 5점 떨어진다.** 같은 EmbeddingGemma 2에서 질의·문서 접두어를 빼고 돌리면 79.87이 74.94로 내려간다. 128차원에서는 74.67이 60.84로 14점 가까이 떨어진다. 접두어 없이 쓰는 모델(bge-m3, pplx-embed-v1)에서 옮겨 올 때 파이프라인에 접두어를 넣는 걸 잊으면 이 정도 손실이 에러 없이 생긴다. Gemini Embedding 2도 같은 접두어 방식을 쓰므로 같은 확인이 필요하다.

**차원 자르기는 256까지는 손실이 작다.** 접두어를 붙인 상태에서 768→512→256→128차원은 79.87, 80.21, 77.83, 74.67이다. 512가 768보다 조금 높은 건 질의 114개짜리 데이터셋의 오차로 보는 게 맞다. 256차원이면 저장량이 3분의 1이 되고 점수는 2점 정도 내려간다. 모델 카드의 설명과 같은 방향이다.

**pplx-embed-v2-late-0.6b는 점수가 가장 높았지만 저장량이 수십 배다.** AutoRAGRetrieval에서 95.68로 KURE-v1보다 8.6점 높다. 다만 이 숫자는 조심해서 읽어야 한다. Perplexity는 594개 데이터셋으로 학습했다고만 밝혔고 목록을 공개하지 않았다. AutoRAGRetrieval은 공개 데이터셋이라 학습에 들어갔을 가능성을 배제할 수 없다. 저장량은 확실하다. 문서 720개에서 벡터가 310,094개 나왔고, 문서당 평균 430.7개다. 128차원 float16으로 저장하면 문서당 약 108KB로, 1024차원 float32 벡터 하나(4KB)의 27배다. 멀티벡터 저장소의 압축 기능을 쓰면 줄어들지만, 같은 문서 수라도 저장소 규모를 다시 계산해야 한다. 점수 계산도 느렸다. 질의 114개 × 문서 720개의 MaxSim을 파이썬 반복문으로 계산했더니 인코딩보다 훨씬 오래 걸렸다. 실제 서비스에서는 이 계산을 지원하는 벡터 DB를 써야 한다.

정리하면 이 실험 범위에서는 한국어 텍스트 검색의 기본값이 #42 때와 달라지지 않았다. 한국어 파인튜닝 모델(KURE-v1)이 여전히 단일 벡터 모델 중 가장 높았다. 데이터셋 하나, 질의 114개 규모의 실험이므로 1\~2점 차이는 의미를 두기 어렵고, 자기 데이터로 다시 재는 절차가 여전히 필요하다.

---

## 옮기는 순서

임베딩 교체는 되돌리기 어렵다. 새 벡터로 색인을 다시 만들고 나서 품질이 떨어진 걸 알면, 예전 인덱스가 남아 있지 않은 한 다시 처음부터 만들어야 한다. 아래는 두 인덱스를 잠시 같이 운영하면서 옮기는 절차다. 직접 운영 환경에서 해 본 절차는 아니고, 위 실험과 공식 문서의 주의 사항을 바탕으로 정리한 제안이다.

1. **평가셋부터 만든다.** 실제 사용자 질의 100개 정도에 정답 문서를 매긴다. 이미지·PDF 검색이 목적이면 그런 질의를 따로 넣는다. 지금 모델의 NDCG@10을 기준선으로 기록한다.
2. **호출 코드를 고친다.** 접두어나 `task_type`, 질의·문서 인코딩 함수, 배치 응답 개수 검사, 정규화, 차원, dtype을 확인한다. 이 단계에서 작은 샘플로 "입력 N개에 벡터 N개"가 나오는지 반드시 확인한다.
3. **새 인덱스를 옆에 만든다.** 기존 인덱스는 그대로 두고, 새 모델로 별도 컬렉션을 만든다. 색인 중에 들어오는 문서는 두 인덱스에 모두 쓴다.
4. **평가셋과 실제 질의로 비교한다.** 평가셋 점수를 비교하고, 실제 질의 일부를 두 인덱스에 같이 보내 상위 10개가 얼마나 겹치는지 본다. 크게 달라진 질의는 사람이 직접 읽어 본다.
5. **읽기를 옮기고, 예전 인덱스는 당분간 남긴다.** 문제가 생기면 읽기만 되돌리면 된다. 되돌릴 조건(예: 평가셋 점수가 기준선보다 낮음, 특정 도메인 질의 품질 저하)을 미리 정해 둔다.
6. **개선이 없으면 옮기지 않는다.** 새 모델이 평가셋에서 기준선을 넘지 못하면 기존 모델을 유지한다. 임베딩은 새 버전이 나왔다는 이유만으로 바꿀 대상이 아니다.

---

## 어떤 경우에 무엇을 고르나

조건별로 정리하면 다음과 같다. 한국어 수치는 위 실험(데이터셋 하나) 기준이고, 나머지는 공식 문서 기준이다.

- **한국어 텍스트 검색, 직접 서빙**: #42에서 고른 한국어 파인튜닝 모델(KURE-v1, snowflake-arctic-embed-l-v2.0-ko)을 유지한다. 이번 실험에서도 단일 벡터 모델 중 KURE-v1이 가장 높았다.
- **이미지·PDF·음성이 섞인 검색, API 사용 가능**: Gemini Embedding 2를 평가한다. 텍스트 단가는 001보다 높지만 OCR 파이프라인을 줄일 수 있다. 배치 응답 개수 검사와 접두어를 먼저 넣는다.
- **기기 안에서 돌리거나 라이선스 제약이 큰 경우**: EmbeddingGemma 2. 텍스트만 쓰면 270M이고 Apache 2.0이다. 한국어 텍스트 검색 품질은 bge-m3보다 낮게 나왔으니, 품질이 중요하면 한국어 파인튜닝을 고려한다(Google 발표문에 Unsloth 파인튜닝 가이드가 함께 안내돼 있다).
- **문서 페이지 이미지 검색, 검색 품질이 최우선**: pplx-embed-v2-late. 9B로 색인하고 0.6B로 질의하는 구성이 가능하다. 대신 멀티벡터를 지원하는 저장소가 필요하고 저장량이 크게 늘어난다.
- **청크만 봐서는 맥락을 알 수 없는 문서(재무 보고서, 긴 계약서)**: pplx-embed-v2-context를 실험 대상으로 둔다. 프리뷰이고 API가 없으므로 운영 투입은 정식 버전을 기다리는 편이 안전하다.
- **관리형 API에서 색인 품질과 질의 지연을 함께 챙기려는 경우**: Cohere Embed 5 Pro로 색인하고 Fast로 질의한다. 한국어 성능은 공개 수치가 없으니 직접 잰다.

---

## 정리

이번에 나온 임베딩 모델 중 어느 쪽으로 옮기든 기존 벡터는 다시 만들어야 하고 호출 코드도 함께 고쳐야 한다. 특히 Gemini Embedding 2의 배치 응답 개수 검사와 접두어 지정, pplx-embed-v2의 질의·문서 인코딩 함수 분리는 빼먹어도 에러 없이 검색 품질만 떨어뜨리므로 먼저 챙겨야 한다.

한국어 텍스트 검색만 보면 이번 실험에서 기본값은 바뀌지 않았다. 단일 벡터 모델 중에서는 여전히 한국어 파인튜닝 모델(KURE-v1)이 가장 높았다. 새 모델을 검토할 이유는 멀티모달 검색, Apache 2.0 라이선스, 기기 내 실행처럼 기존 모델로 할 수 없던 일이 생겼을 때다. 그런 이유가 있다면 평가셋을 먼저 만들고, 새 인덱스를 옆에 세워 비교한 뒤 읽기를 옮기는 순서로 진행한다.

---

*참고: [Gemini API Embeddings 문서](https://ai.google.dev/gemini-api/docs/embeddings), [Gemini API 가격](https://ai.google.dev/gemini-api/docs/pricing), [Gemini API 릴리즈 노트](https://ai.google.dev/gemini-api/docs/changelog), [Gemini Embedding 2 논문 (arXiv 2605.27295)](https://arxiv.org/abs/2605.27295), [EmbeddingGemma 2 발표 (Google, 2026-10-06)](https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/), [EmbeddingGemma 2 모델 카드](https://huggingface.co/google/embeddinggemma-2), [EmbeddingGemma 1 모델 카드](https://ai.google.dev/gemma/docs/embeddinggemma/model_card), [Multimodal embeddings beyond a single vector (Perplexity, 2026-10-07)](https://www.perplexity.ai/hub/blog/multimodal-embeddings-beyond-a-single-vector), [Contextual embedding beyond the gold passage (Perplexity, 2026-09-30)](https://www.perplexity.ai/hub/blog/contextual-embedding-beyond-the-gold-passage), [pplx-embed-v2-late 모델 카드](https://huggingface.co/perplexity-ai/pplx-embed-v2-late-9b), [pplx-embed-v2-context-9b-preview 모델 카드](https://huggingface.co/perplexity-ai/pplx-embed-v2-context-9b-preview), [pplx-embed-v1 모델 카드](https://huggingface.co/perplexity-ai/pplx-embed-v1-0.6b), [Cohere Embed 5 발표](https://cohere.com/blog/embed-5), [Cohere Embed 5 변경 기록](https://docs.cohere.com/changelog/embed-v5), [mem0 이슈 #7488](https://github.com/mem0ai/mem0/issues/7488), [zotero-mcp 이슈 #697](https://github.com/54yyyu/zotero-mcp/issues/697), [ko-embedding-leaderboard](https://github.com/OnAnd0n/ko-embedding-leaderboard). gemini-embedding-001의 $0.15는 출시 당시 Google 발표 기준이다. Cohere Embed 5의 가격은 공식 문서에서 확인하지 못해 적지 않았다.*
