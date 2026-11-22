---
title: "Jev 이후 3주, 판정 모델이 3B까지 작아졌다"
summary: "9월 중순 TypeSafe가 Jev로 내놓은 판정 모델 형식(state와 choice·noul·score 질문을 받아 확률만 돌려주는 방식)을 3주 사이에 Ollama, Cloudflare, H2O.ai, OpenAI, Liquid AI, Microsoft가 따라 내놓았다. 그중 Liquid AI의 d1-3B는 이미지를 읽는 3B 모델로 RTX 4090에서 질문 하나에 8ms, Jetson Orin Nano에서 50ms가 걸린다고 밝혔고, d1-omni-600M은 이미지나 30초 이하 음성을 받는 587M 모델이다. Microsoft-Decision-1은 Qwen3.5-9B를 판정용으로 다시 학습한 API 모델로 Jev와 같은 100만 토큰당 $0.042를 받는다. 모델마다 특징과 라이선스를 정리하고, Jev나 LLM 판정에서 옮길 때 고쳐야 할 요청 형식·confidence 해석·정밀도·버전 고정을 짚은 뒤, 기기에서 돌릴지 API를 쓸지 고르는 기준과 직접 비교하는 절차를 붙였다."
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

9월에 [Jev 시리즈](/blog/67-jev-system-one/)를 네 편 썼다. Jev는 문장을 만들지 않고, 정해 둔 선택지에 확률만 매겨 돌려주는 판정 모델이다. 그때 Jev는 가중치가 공개되지 않은 호스팅 API였고, 오픈 모델로 같은 형식을 흉내 내는 시도는 개인 프로젝트 몇 개뿐이었다. [2편에서](/blog/68-jev-style-engine/) 직접 만든 엔진도 Qwen3 0.6B로는 품질이 많이 떨어졌다.

3주 만에 상황이 달라졌다. 9월 28일 Ollama가 판정 모델 전용 엔드포인트를 넣었고, 10월 1일 Cloudflare, 10월 6일 OpenAI, 10월 7일 Liquid AI, 10월 9일 Microsoft가 차례로 판정 모델을 내놓았다. 대부분 Jev와 같은 질문 형식을 쓰고, 상당수는 가중치까지 공개했다. 그중 눈에 띄는 건 크기다. Liquid AI의 d1-3B는 이미지를 읽는 3B 모델이고, d1-omni-600M은 이미지나 음성을 받는 587M 모델이다. 노트북이나 Jetson 보드에서 돌릴 수 있는 크기다.

이 글에서는 9월 말부터 10월 중순까지 나온 판정 모델 중 공식 자료로 확인한 것만 정리한다. 작은 모델(SLM)과 이미지를 읽는 모델(VLM)을 중심으로 보고, 호스팅 모델은 비교 대상으로 함께 다룬다. 모델을 직접 돌려 재지는 않았다. 숫자는 각 회사의 모델 카드와 발표문, 그리고 커뮤니티가 운영하는 평가표에서 가져왔고, 출처마다 따로 밝혔다. 마지막 절에는 [3편](/blog/69-jev-measured/)에서 쓴 한국어 문항으로 직접 비교하는 절차를 적었다.

---

## 3주 동안 나온 판정 모델

공식 발표나 모델 카드로 날짜와 조건을 확인한 것만 표에 넣었다.

| 날짜 | 만든 곳 | 모델 | 크기와 베이스 | 가중치 | 입력 |
|---|---|---|---|---|---|
| 09-28 | Ollama | v0.35 `/v1/systemone` 엔드포인트, Nimble(Bespoke Labs), Tev1(Together AI) | Nimble 9B, Tev1 4B·0.8B | 공개 | 텍스트 |
| 10-01 | Cloudflare | Clef, Clef-flash | Qwen3.8-27B, Qwen3.5-9B 베이스를 고정하고 학습 | Apache 2.0 | 텍스트, 이미지 |
| 10-06 | OpenAI | Decisions API(공개 베타) | `gpt-6-luna` | 비공개 | 텍스트, 이미지 |
| 10-07 | Liquid AI | d1-3B, d1-omni-600M | LFM2.5-VL-3B, LFM2.5-Encoder-350M | LFM 1.0 라이선스 | 텍스트+이미지, 텍스트+음성 |
| 10-09 | Microsoft | Microsoft-Decision-1 | Qwen3.5-9B | 비공개 | 텍스트 |

H2O.ai의 H2O-Lightning-4B(Qwen3.5-4B 베이스, Apache 2.0)도 이 무렵 Hugging Face에 올라왔다. 다만 공개 날짜와 순위는 회사 보도자료와 모델 목록 사이트에서만 확인돼서 표에서는 뺐다.

질문 형식은 거의 하나로 모였다. Ollama 릴리스 노트는 `/v1/systemone`이 "TypeSafe의 Jev API를 바탕으로 한다"고 적었고, Cloudflare는 Clef가 "Jev API와 완전히 호환된다"고 밝혔다. Liquid AI는 모델 클래스의 메서드 이름까지 `system_one`으로 붙였고, 질문 타입도 Jev와 같은 `noul`, `choice`, `score`를 쓴다. 형식이 다른 곳은 OpenAI 하나다. 이 차이는 마이그레이션 절에서 다시 다룬다.

Microsoft-Decision-1의 가격도 눈에 띈다. 입력 100만 토큰당 $0.042이고 출력은 받지 않는다. [3편에서](/blog/69-jev-measured/) 적은 Jev 가격과 같은 숫자다. OpenAI Decisions API는 입력 100만 토큰당 $0.10이고 역시 출력과 캐시에는 요금을 매기지 않는다.

## 판정은 작은 모델로 해 볼 만한 일이다

판정 모델은 답을 문장으로 쓰지 않는다. 입력을 한 번 읽고, 질문마다 선택지별 확률을 계산해 끝낸다. Liquid AI는 d1이 "토큰을 만들지 않고 한 번의 forward pass로 답을 낸다"고 설명한다. 생성 모델에서 지연과 비용을 키우는 긴 출력이 없으니, 비용은 입력 토큰으로만 정해지고 지연은 입력 길이와 모델 크기에 거의 달려 있다.

Liquid AI가 공개한 d1-3B의 지연 측정값이다. 한 번에 요청 하나를 처리한 값이다.

| 기기 | 질문 1개 | 질문 3개 | 3.4K 토큰 state | 384px 이미지 1장 |
|---|---|---|---|---|
| RTX 4090 | 8ms | 21ms | 102ms | 17ms |
| Apple M5 Pro | 30ms | 41ms | 640ms | 62ms |
| Jetson AGX Orin 64GB | 26ms | 35ms | 560ms | 83ms |
| Jetson Orin Nano | 50ms | 73ms | 1,640ms | 202ms |

모델 카드에 따르면 RTX 4090의 8ms는 `model.compile(mode="reduce-overhead")`를 켠 값이고, 끄면 16ms다. 처음 보는 입력 모양으로 호출하면 컴파일 시간이 붙으니 실제로 쓸 입력 모양으로 미리 한 번씩 호출해 두라고 적혀 있다.

이 숫자를 [3편에서](/blog/69-jev-measured/) 한국에서 잰 Jev 지연과 나란히 놓으면 차이가 분명하다. Jev는 연결을 유지한 상태에서 질문 하나에 중앙값 246ms였는데, 그중 서버 처리는 80ms 안팎이고 나머지는 미국 서부까지 왕복하는 시간이었다. 서버가 아무리 빨라져도 한국에서 쓰는 한 이 왕복 시간은 줄지 않는다. 같은 판정을 사무실 노트북이나 현장 보드에서 돌리면 이 부분이 통째로 빠진다. 지연이 사용자 경험에 바로 드러나는 곳, 예를 들어 카메라 영상을 보고 바로 반응해야 하거나 에이전트가 도구를 부를 때마다 판정을 끼워 넣는 구조라면 작은 판정 모델을 가까이 두는 쪽이 유리하다. 이건 공개된 측정값을 조합한 해석이고, 같은 질문으로 직접 비교한 결과는 아니다.

작은 모델이 판정에서 잃는 것도 있다. d1-3B 모델 카드는 지식 영역 점수가 23.8로, 35B MoE인 Decider 35B-A3B의 31.8보다 낮다고 밝힌다. 문서에 답이 있는 질문을 판정하는 건 잘하지만, 모델이 원래 알고 있어야 답할 수 있는 질문은 큰 모델보다 약하다. 판정을 작은 모델에 맡기려면 판정에 필요한 사실을 state에 넣어 주는 설계가 먼저다.

## Liquid AI d1-3B: 이미지를 읽는 3B 판정 모델

d1-3B는 Liquid AI의 비전 언어 모델 LFM2.5-VL-3B를 판정용으로 다시 학습한 모델이다. 발표문에 따르면 LFM2.5-2.6B와 LFM2.5-VL-3B의 텍스트 백본 가중치를 평균 내 베이스를 만들고, 시드와 데이터 구성을 바꿔 학습한 체크포인트들을 다시 합쳤다. 파라미터는 3.12B, 컨텍스트는 32,768토큰이고, 비전 인코더는 SigLIP2 NaFlex 400M이다.

질문 형식은 Jev와 같다. state 하나에 이름 붙인 질문 여러 개를 딕셔너리로 넘긴다.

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

`noul`은 참일 확률, `choice`는 고른 선택지와 confidence와 전체 확률, `score`는 2에서 10단계 사이 등급의 기댓값을 돌려준다. 여러 요청을 패딩 없이 묶는 `system_one_batch`도 있다. transformers 5.14 이상이 필요하고 `trust_remote_code=True`로 불러야 한다. 모델 카드는 vLLM, SGLang, Docker Model Runner 실행 예시도 싣고 있고, llama.cpp용 양자화 파일은 커뮤니티 변환본 20개가 올라와 있다. 발표문은 llama.cpp를 출시 당일부터 지원한다고 적었다.

이미지 판정 성능은 베이스 모델을 거의 그대로 유지했다. 비전 평가 11개 평균이 d1-3B 74.1, 베이스 LFM2.5-VL-3B 73.9다. 이미지 쌍 중 더 나은 답을 고르는 VL-RewardBench는 50.9에서 65.0으로 올랐지만, CV-Bench, VisualWebBench, POPE는 베이스 모델이 더 높다. 같은 질문에서 이미지를 빼면 점수가 45.1로 떨어진다는 수치도 모델 카드에 있다. 이미지를 실제로 보고 답한다는 뜻이다.

Liquid AI는 d1-3B가 커뮤니티 평가표인 Jev Decision Index 0.2.1에서 48.57점으로 "10B 미만 모델 중 가장 높다"고 밝혔다. 이 평가표는 Hugging Face의 커뮤니티 공간에서 운영되고 TypeSafe와는 관계가 없다. 10월 10일 기준 0.3.1 버전에서는 d1-3B가 40.08점으로 117개 중 53위였다는 [정리 글](https://redreamality.com/blog/open-decision-models-2026-survey-benchmarks/)도 있다. 0.3.1은 공개 문항 비중을 20%로 낮추고 새 분야의 비공개 문항을 30% 넣은 버전이라, 버전이 다른 점수끼리는 비교하면 안 된다.

라이선스는 Apache 2.0이 아니다. 모델 카드에는 `lfm1.0`으로만 표시돼 있고, Liquid AI의 LFM 오픈 라이선스 1.0을 따른다. 상업적으로 쓰려면 약관을 먼저 확인해야 한다.

## d1-omni-600M: 이미지나 음성을 받는 587M 모델

d1-omni-600M은 Liquid AI가 "첫 실험 체크포인트"라고 부르는 모델이다. 생성 모델이 아니라 양방향 인코더인 LFM2.5-Encoder-350M을 바탕으로 했고, FastConformer 음성 인코더와 LFM2.5-VL-450M에서 가져온 비전 인코더를 붙였다. 파라미터 587M 중 381M이 공용 본체와 판정 헤드, 94M이 비전 인코더, 112M이 음성 인코더다.

쓰기 전에 알아야 할 제약이 모델 카드에 모여 있다.

- 이미지와 음성을 한 요청에 같이 넣으면 `ValueError`가 난다. 텍스트+이미지나 텍스트+음성 중 하나만 된다.
- 음성은 16kHz 모노 30초까지이고, 학습 데이터는 영어로 비서에게 요청하는 발화였다.
- 이미지를 넣으면 state와 질문 텍스트가 896토큰으로 잘린다.
- float32로 학습했다. GPU에서는 float16을 권하고, bfloat16으로 돌리면 텍스트 문항의 0.8%, 음성 문항의 1.7%에서 최상위 답이 바뀌었다고 적혀 있다.
- 추론 속도 수치는 아직 없다.

평가 점수는 낮다. Decision Index 0.2.1에서 15.95점으로 d1-3B의 3분의 1 정도다. 다만 텍스트 평가 7개 평균은 78.4로 d1-3B의 82.9와 크게 차이 나지 않고, 유해 댓글 판별(Civil Comments)은 95.8로 표에서 가장 높다. 지식보다 문장의 성격을 가르는 판정에서는 크기에 비해 버틴다는 뜻이다. 휴대폰이나 작은 보드에서 돌릴 수 있는 판정 모델이 음성 입력까지 받는다는 점에서 의미가 있지만, 한국어 음성은 학습 범위 밖이니 지금 단계에서는 영어 음성 명령 분류 정도로 보는 게 맞다.

## 호스팅으로 나온 작은 판정 모델: Microsoft-Decision-1과 OpenAI Decisions

Microsoft-Decision-1은 가중치를 공개하지 않았지만 크기는 밝혔다. Qwen3.5-9B를 한 번에 점수를 매기도록 후속 학습한 모델이고, 컨텍스트는 32,768토큰이다. Microsoft Foundry와 OpenRouter에서 쓸 수 있다. 예/아니오, 객관식, 등급 질문 외에 AI 답변과 에이전트 행동을 기준표로 채점하는 용도를 따로 내세웠고, 자유 생성, 대화, 번역, 요약에는 쓰지 말라고 적었다.

Microsoft가 밝힌 수치는 모두 자체 측정이다. 학습에 쓰지 않은 평가 36개, 약 15만 문항에서 가장 정확하고 빨랐고, 속도 2위인 H2O-Lightning-4B보다 약 2.5배, GPT-6 Sol보다 지연 중앙값 기준 약 35배 빠르다고 했다. 사내 사례로는 Xbox 피드백 1만 건 이상을 정해 둔 분류로 나눈 작업에서 GPT-6 Sol과 비슷한 품질에 14배 이상 빠르고 비용은 200분의 1이었다고 밝혔다. 외부 정리 글은 셀프호스팅 모델의 지연을 어떻게 맞췄는지에 따라 2.5배라는 비교가 달라질 수 있다고 지적한다.

OpenAI Decisions API는 `POST /v1/decisions` 엔드포인트로 `gpt-6-luna`에서만 돈다. 공식 문서는 Responses API보다 약 10배 빠르다고만 적었고, 정확도나 보정 자료는 내놓지 않았다. 이미지는 base64 데이터 URL로만 넣을 수 있고, 호스팅 이미지 URL이나 `file_id`는 받지 않는다. 표준 컨텍스트가 272K 토큰이라 긴 문서를 통째로 state로 넣어야 하는 판정에서는 작은 모델들과 성격이 다르다.

## 기존 구성에서 옮길 때 고칠 것

판정 모델을 새로 붙이는 경우는 크게 세 가지다. Jev를 쓰다가 다른 모델로 바꾸는 경우, LLM에게 JSON으로 판정을 시키던 것을 바꾸는 경우, 그리고 직접 학습한 소형 분류기를 대체할지 고민하는 경우다.

### Jev에서 옮길 때: 요청 형식과 confidence

Ollama, Cloudflare, Liquid AI는 Jev와 같은 형식을 쓰니 대부분 엔드포인트와 모델 이름만 바꾸면 된다. OpenAI는 형식이 다르다.

| 항목 | Jev 계열(Ollama, Cloudflare, Liquid) | OpenAI Decisions |
|---|---|---|
| 입력 | `state` | `input`(문자열 또는 메시지 배열) |
| 질문 묶음 | `questions` 딕셔너리, 키가 질문 이름 | `questions` 배열, 각 항목에 `name` |
| 참/거짓 | `noul` | `predicate` |
| 선택지 | `criteria`: `{키: 설명}` | `choices`: `[{value, description}]` |
| 등급 | `score` + `criteria` | `score` + `levels`: `[{label, description}]`, 낮은 순 |
| 응답 | `answers` 딕셔너리 | `answers` 배열, 거절하면 `refusal` 타입 |

같은 질문을 OpenAI 형식으로 바꾸면 이렇다.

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

두 형식을 다 쓸 생각이면 내부에서는 한 형식으로 질문을 정의하고, 호출 직전에 변환하는 얇은 어댑터를 두는 편이 낫다. 응답의 `refusal` 처리는 Jev 계열에는 없는 분기라 따로 넣어야 한다.

형식보다 놓치기 쉬운 건 confidence의 의미다. 이름은 같아도 뜻이 같다는 보장이 없다. [2편에서](/blog/68-jev-style-engine/) 역산한 Jev의 confidence는 분포가 한 선택지에 얼마나 몰렸는지를 0에서 1로 바꾼 값이었다. LLM Configurator의 정리는 Ollama의 `confidence`도 분포의 집중도이지 정답일 확률로 보정된 값이 아니라고 설명한다. Jev 기준으로 잡아 둔 0.95 같은 임계값을 새 모델에 그대로 가져오면 자동 처리 비율이 달라진다. 모델을 바꾸면 임계값도 새로 잡아야 한다. 2편에서 오픈 모델을 직접 재 봤을 때도 작은 모델일수록 확률이 실제 정답률보다 높게 나왔다. 작은 판정 모델로 옮길수록 이 확인이 더 중요하다.

### 정밀도, 양자화, 버전

호스팅 API에서 셀프호스팅으로 옮기면 새로 신경 써야 할 것이 생긴다. Liquid AI는 d1-omni-600M을 bfloat16으로 돌리면 일부 문항의 답이 바뀐다고 직접 밝혔다. GGUF 양자화 파일은 대부분 커뮤니티 변환본이라 정확도를 잰 사람이 없다. 양자화 수준을 바꿀 때마다 같은 문항으로 다시 재야 한다.

반대로 호스팅 API를 계속 쓴다면 버전 고정이 필요하다. 커뮤니티 평가표 운영자는 9월 19일 이후 Jev의 답 20개가 바뀌었다고 기록했다. `jev-latest` 같은 별칭은 예고 없이 바뀔 수 있으니, 정확한 버전을 지정하고 로그에 남겨야 한다.

### LLM 판정에서 옮길 때: 지울 것과 남길 것

지금 LLM에게 "다음 중 하나를 골라 JSON으로 답하고 이유를 설명해라"고 시키고 있다면 바꿀 것이 꽤 있다.

- 지울 것: JSON 형식 지시, 출력 파싱과 재시도 코드, "이유를 설명해라" 지시. 판정 모델은 정해 둔 선택지 밖의 답을 내지 않고 이유도 쓰지 않는다.
- 옮길 것: 프롬프트 안에 섞여 있던 선택지 설명은 `criteria`나 `choices`의 설명 필드로 옮긴다. 판단 기준이 선택지마다 한 줄로 정리되니 기준을 고치기도 쉬워진다.
- 남길 것: 날짜 계산이나 금액 비교처럼 계산이 필요한 부분은 [3편에서](/blog/69-jev-measured/) 확인한 대로 코드가 계산해서 state에 넣는다. 판정 모델이 작아질수록 이 원칙은 더 중요해진다.
- 새로 넣을 것: 이유가 꼭 필요한 경우(감사 기록, 사용자 안내)에는 판정 결과를 받은 뒤 그 건만 LLM에게 설명을 쓰게 하는 2단계 구조를 둔다.

### 학습한 소형 분류기가 있다면

분류 항목이 안정적이고 라벨이 수천 개 쌓여 있다면 직접 학습한 분류기를 굳이 바꿀 이유가 약하다. 외부 정리 글에 인용된 Red Hat의 영어 가드레일 시험에서는 프롬프트 인젝션 판별에 약 200M 크기로 학습한 DeBERTa 분류기가 89.01%, 54ms였고 Jev는 86.35%, 348ms였다. 판정 모델이 유리한 건 분류 항목이 자주 바뀌거나, 라벨이 아직 없거나, 하나의 문서에 여러 질문을 한꺼번에 던져야 하는 경우다. 판정 모델로 라벨을 만들고 그 라벨로 작은 분류기를 학습하는 중간 경로도 있다.

### 우선순위

| 구분 | 항목 |
|---|---|
| 꼭 고칠 것 | OpenAI로 갈 때 요청·응답 형식 변환과 `refusal` 처리, 셀프호스팅 시 정밀도(float16) 지정, 호스팅 API의 버전 고정 |
| 고치면 좋은 것 | 모델별 임계값 재설정과 보정, 선택지 순서를 섞어 다시 묻는 검사 |
| 그대로 둘 것 | 계산은 코드가 하고 판정만 모델에 맡기는 구조, 낮은 confidence를 사람에게 넘기는 3단 분기 |

## 어디서 돌릴지 고르는 기준

크기와 실행 위치로 나눠 보면 이렇다. 메모리 크기는 LLM Configurator가 정리한 다운로드 크기 기준이고, 실제로는 실행 오버헤드가 더 붙는다.

| 실행 위치 | 모델 예 | 크기 | 맞는 경우 |
|---|---|---|---|
| 휴대폰, 작은 보드 | d1-omni-600M, Tev1 0.8B | F32 2.35GB, 812MB | 데이터를 밖으로 보낼 수 없거나 오프라인에서 돌아야 하는 경우, 영어 음성 명령 분류 |
| 노트북, Jetson | d1-3B, Tev1 4B, Nimble 9B | BF16 6.25GB, 4.5GB, 9.5GB | 카메라 영상 판정, 에이전트 도구 호출마다 끼우는 판정처럼 지연이 체감되는 경우 |
| 자체 GPU 서버 | Clef 27B, Clef-flash | Qwen3.8-27B, Qwen3.5-9B 베이스 | 판정 양이 많고 데이터를 사내에 둬야 하는 경우 |
| 호스팅 API | Microsoft-Decision-1, OpenAI Decisions, Jev | 비공개 또는 9B | 운영 부담 없이 바로 쓰고 싶은 경우, 긴 문서 판정(OpenAI 272K) |

비용만 보면 호스팅 API도 충분히 싸다. Microsoft-Decision-1과 Jev는 입력 100만 토큰당 $0.042라, 500토큰짜리 판정 1,000번에 약 2센트다. 그래서 셀프호스팅을 고르는 이유는 대개 비용보다 지연, 데이터 위치, 버전 통제다. 판정 양이 아주 많지 않다면 GPU를 따로 띄우는 비용이 API 요금보다 커지기 쉽다.

한국어는 따로 확인해야 한다. 이번에 나온 모델 중 한국어 성능을 밝힌 곳은 없다. d1-3B 모델 카드는 16개 언어를 지원한다고만 적고 목록은 싣지 않았다. 외부 정리 글은 판정 모델 전반에서 CJK 성능이 영어보다 뒤처진다고 적었고, 3편에서 잰 Jev도 한국어 정확도는 같았지만 confidence가 낮아 0.95 기준에서 사람에게 가는 건이 6건 늘었다. 작은 모델일수록 이 차이가 더 벌어질 가능성이 있다.

## 내 작업으로 비교하는 방법

여기서부터는 직접 돌리지 않은 제안이다. 3편에서 만든 한국어·영어 고객 문의 45건 문항을 그대로 쓰면 Jev 결과를 기준선으로 삼을 수 있다.

1. 비교 대상을 고정한다. 기준선은 지금 쓰는 구성(Jev나 LLM 판정)이고, 후보는 d1-3B(float16), 양자화한 d1-3B, Microsoft-Decision-1 정도로 잡는다. 모델 버전과 양자화 수준을 기록한다.
2. 같은 문항을 언어별로 세 번씩 돌리고, 선택지 순서를 섞은 버전도 한 번 더 돌린다. 외부 정리 글에 따르면 선택지 16개짜리 질문에서 순서만 바꿔도 Jev 답의 7.0%가 바뀌었다.
3. 정확도, 언어별 평균 confidence, 0.8·0.9·0.95 임계값별 자동 처리 비율, 지연 p50과 p95, 판정 1,000건당 비용을 잰다. 지연은 실제로 쓸 위치(사내 노트북, 서버, 한국에서 API 호출)에서 잰다.
4. 정답 라벨이 있는 문항 수백 개로 temperature scaling 같은 보정을 맞춘 뒤 ECE를 다시 본다. 2편에서 오픈 모델의 ECE가 보정 후 크게 줄었던 것처럼, 보정 전 숫자만 보고 탈락시키지 않는다.
5. 채택 기준을 미리 정한다. 예를 들어 "정확도가 기준선과 같고, 0.95 기준 자동 처리 비율이 기준선보다 5%p 이상 낮지 않으며, p95 지연이 절반 이하"면 옮기고, 하나라도 못 미치면 기존 구성을 유지한다.

## 정리

판정 모델을 옮길 때 고칠 것은 대부분 모델 바깥에 있다. OpenAI로 간다면 요청 형식을 바꾸고 `refusal`을 처리하며, 셀프호스팅으로 간다면 정밀도(float16)와 양자화를 다시 재고, 호스팅 API를 계속 쓴다면 버전을 고정한다. 어느 쪽이든 confidence의 의미가 모델마다 다르니 임계값은 새로 잡아야 하고, 계산은 코드가 하고 판정만 모델에 맡기는 구조는 모델이 작아질수록 더 중요해진다.

지금 공개된 수치는 대부분 만든 회사가 직접 잰 값이고, 커뮤니티 평가표도 버전에 따라 순위가 크게 바뀐다. 한국어 성능을 밝힌 곳도 아직 없으므로, 바꿀지는 위의 절차대로 각자의 한국어·영어 문항으로 재 보고 정하는 게 맞다.

### 참고 자료

- Liquid AI, [Open d1: Edge decision models for text, vision, and audio](https://www.liquid.ai/blog/d1-open) (2026-10-07)
- Hugging Face 모델 카드: [LiquidAI/d1-3B](https://huggingface.co/LiquidAI/d1-3B), [LiquidAI/d1-omni-600M](https://huggingface.co/LiquidAI/d1-omni-600M)
- Ollama, [Release v0.35.0](https://github.com/ollama/ollama/releases/tag/v0.35.0) (2026-09-28)
- Cloudflare, [Introducing Clef: our open-source decision models, and new RL fine-tuning platform](https://blog.cloudflare.com/clef-decision-models) (2026-10-01)
- OpenAI, [Decisions API 문서](https://developers.openai.com/api/docs/guides/decisions), [공개 베타 공지](https://community.openai.com/t/decisions-api-is-now-available-in-public-beta/1403877) (2026-10-06)
- Help Net Security, [Microsoft's new model helps AI agents judge their next move](https://www.helpnetsecurity.com/2026/10/12/microsoft-decision-1-model/) (2026-10-12), [Microsoft Foundry 발표](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-microsoft-decision-1-in-microsoft-foundry-for-decision-and-classific/4562742)
- Remy.Blog, [One Month After Jev: Open Decision Models, the Counter-Evidence, and How to Choose](https://redreamality.com/blog/open-decision-models-2026-survey-benchmarks/) (2026-10-11)
- LLM Configurator, [Decision models](https://llmconfigurator.com/en/guides/decision-models) (2026-10-14 갱신)
