---
title: "Gemini 4 Argon과 Gemini 3.8 Flash: 어디에 쓰고 옮길 때 무엇을 고칠까"
summary: "Google이 10월 13일 Gemini 4 Argon을 정식 출시했다. Gemini 4 계열의 첫 모델이고, 직전 Pro 모델인 3.1 Pro Preview 이후 8개월 만에 나온 상위 등급이다. Artificial Analysis 지수(high 기준)는 53점으로 GPT-6 Astra와 같고, 환각률은 15%로 주요 모델 중 가장 낮다. 다만 작업당 비용으로 계산하면 할인가($1.99)에서도 Opus 5.5 high(54점, $1.82)보다 비싸고, 12월 1일 정가로 돌아가면 $3.98이 된다. 같은 시기 Flash 쪽에서는 10월 8일부터 gemini-3.7-flash 요청이 3.8 Flash로 자동 전환됐다. 단가는 같지만 AA 측정으로는 작업당 비용이 33% 늘고 출력 속도는 절반이 됐다. Argon을 어디에 쓸지, 3.1 Pro에서 옮길 때 고칠 것(명시적 캐시 제거, 출력 한도, 타임아웃, 긴 출력 이어받기), 자동 전환된 3.7 Flash 사용자가 확인할 것을 정리했다."
date: "2026-10-16T10:00:00+09:00"
tags:
  - gemini
  - gemini-4-argon
  - llm
  - model-release
  - agent-engineering
draft: false
---

새 모델이 나오면 따져보는 시리즈의 일곱 번째다. 이번에는 Google 모델 두 개를 본다. 10월 13일 정식 출시된 **Gemini 4 Argon**, 그리고 9월 2일에 나온 **Gemini 3.8 Flash**다.

Argon은 Gemini 4 계열의 첫 모델이다. 9월 30일에 발표했지만 그때는 보안 방어 조직을 위한 Fairwind 프로그램 참가자에게만 열었고, 10월 13일에 API와 Gemini 앱으로 넓혔다. Google의 직전 Pro 모델은 2월에 나온 Gemini 3.1 Pro Preview였다. [#57](/blog/57-gemini-grok-migration/)에서 6월 출시 예정이던 3.5 Pro가 계속 늦어진다고 적었는데, 지금 Gemini API 모델 목록에 3.5 Pro는 없다. Pro 등급은 8개월 만에 다음 세대로 건너뛰었다.

3.8 Flash를 같이 보는 이유는 [#57](/blog/57-gemini-grok-migration/)에서 다룬 3.7 Flash가 두 달 만에 교체됐기 때문이다. 10월 8일부터 `gemini-3.7-flash`로 보낸 요청은 자동으로 `gemini-3.8-flash`가 처리한다. 코드를 한 줄도 바꾸지 않은 팀도 이미 3.8 Flash를 쓰고 있다.

이번에도 직접 API를 호출해 측정하지는 않았다. Google 공식 문서·모델 카드·요금표와 Artificial Analysis(이하 AA)의 측정값(Intelligence Index v4.3.2)으로 계산했다. 비교 기준이 같도록 [#75](/blog/75-opus-5-5-gpt-6-sol/)에서 쓴 AA 작업당 비용을 그대로 이어 쓴다.

---

## 일정과 가격

먼저 두 모델과 관련 모델의 일정을 정리한다.

| 날짜 | 내용 |
|---|---|
| 2월 19일 | Gemini 3.1 Pro Preview 출시(직전 Pro 등급) |
| 8월 13일 | Gemini 3.7 Flash 출시 |
| 9월 2일 | Gemini 3.8 Flash 정식 출시 |
| 9월 30일 | Gemini 4 Argon 발표, Fairwind 참가자에게 먼저 제공 |
| 10월 8일 | 3.7 Flash 지원 중단, 요청은 3.8 Flash로 자동 전환. 3.5 Flash도 3.6 Flash로 전환 |
| 10월 13일 | Gemini 4 Argon 정식 출시(API, Gemini 앱, Antigravity) |

가격은 Gemini API 요금표 기준이다(100만 토큰당 달러, 표준 등급).

| 모델 | 입력 | 캐시 읽기 | 출력 | 할인 종료 후 |
|---|---|---|---|---|
| Gemini 4 Argon | $2 | $0.10 | $10 | 12월 1일부터 $4 / $0.20 / $20 |
| Gemini 3.1 Pro Preview | $2 (200K 초과 $4) | $0.20 | $12 (200K 초과 $18) | 할인 없음 |
| Gemini 3.8 Flash | $0.75 | $0.075 | $3.75 | 1월 1일부터 $1.50 / $0.15 / $7.50 |
| Gemini 3.5 Flash-Lite | $0.30 | $0.03 | $2.50 | 할인 없음 |

Argon도 할인 가격으로 시작했다. 할인은 11월 30일까지로 Flash보다 한 달 짧다. 정가로 돌아가면 입력과 출력 모두 3.1 Pro보다 비싸다. 대신 3.1 Pro에 있던 200K 토큰 경계 할증이 Argon 요금표에는 없다. 프롬프트가 200K를 넘는 작업이라면 정가 기준으로도 입력 단가가 3.1 Pro와 같다. Argon은 무료 등급과 Google AI Pro 요금제에서는 쓸 수 없다.

---

## Gemini 4 Argon: Google이 발표한 성능

Google 모델 카드의 비교 대상은 GPT-6 Astra, Claude Fable 5.1, Claude Opus 5.5다. 그중 일부를 옮긴다.

| 분야 | 벤치마크 | Argon | GPT-6 Astra | Fable 5.1 | Opus 5.5 |
|---|---|---|---|---|---|
| 지식 작업 | Vals Index | **68.9%** | 63.1% | 65.8% | 67.0% |
| 지식 작업 | Vals Finance Agent v2 | **65.4%** | 53.5% | 58.9% | 58.6% |
| 지식 작업 | Harvey Legal Agent | **19.6%** | 5.4% | 6.7% | 3.8% |
| 코딩 | DeepSWE v1.1 | **77.9%** | 74.1% | 67.4% | 74.2% |
| 코딩 | FrontierSWE v2 | 55.0% | **65.5%** | 56.3% | 62.3% |
| 코딩 | Terminal-bench 4.0 | 57.4% | 58.2% | 57.9% | **66.4%** |
| 긴 컨텍스트 | GraphWalks 256K–1M (F1) | **84.2%** | 71.8% | 65.0% | 66.8% |
| 멀티모달 | LVBench(긴 영상) | **91.7%** | 87.5% | 79.7% | 83.7% |

강한 분야와 약한 분야가 비교적 뚜렷하다. 금융·법률 에이전트 과제, 1M 토큰 근처의 긴 컨텍스트, 긴 영상 이해에서는 큰 차이로 앞선다. 반면 터미널에서 오래 작업하는 Terminal-bench 4.0과 FrontierSWE에서는 Opus 5.5나 Astra에 뒤진다. DeepSWE에서는 1위지만 다른 코딩 지표와 방향이 엇갈린다.

이 표는 모두 Google이 직접 잰 값이다. 기술 매체 TechTimes는 공개된 점수가 모두 `high` 사고 단계 기준인데, API와 앱의 기본값은 `medium`이라는 점을 지적했다. 기본 설정으로 쓰면 이 표와 다른 결과가 나올 수 있다.

AA의 독립 측정(high 기준)은 이렇다.

- **Intelligence Index 53점.** GPT-6 Astra(max) 53점과 같고 GPT-6.1 Sol(max) 52점보다 1점 높다. Opus 5.5(max) 58점, Sonnet 5.5 56점보다는 낮다. 같은 지수에서 Gemini 3.1 Pro Preview는 30점, 3.8 Flash(high)는 41점이다.
- **환각률 15%.** AA-Omniscience에서 모르는 질문에 지어내서 답한 비율이다. GPT-6 Astra는 51%, GPT-6.1 Sol은 54%다. 다만 정답률은 50%로 Astra(63%)보다 낮다. 정답률이 더 낮은데 환각률도 낮으니, 아는 것이 많아서라기보다 모를 때 "모른다"고 답하는 비율이 높은 쪽으로 보인다.
- **출력 토큰이 많다.** AA 과제당 출력은 약 6만 2천 토큰으로 GPT-6 Astra(약 2만 7천)의 2.3배다.

출력 토큰이 많은 만큼 느리다는 사용 후기도 나온다. Hacker News 출시 토론에는 "느리다"는 글과 "매우 빠르다"는 글이 함께 올라왔고, 추론이 반복되면서 끝나지 않았다는 보고가 두 건 있었다. 한 사용자는 "최근 프런티어급 모델 중 무한 추론 루프에 빠지는 것을 오랜만에 봤다"고 적었다. 모두 개인 경험담이지만, Google 모델 카드도 알려진 한계로 "가끔 느리거나 시간 초과가 난다"고 적었다.

---

## 작업당 비용으로 보면 Argon은 어디에 있나

[#75](/blog/75-opus-5-5-gpt-6-sol/)에서 AA 지수 목표 점수별로 가장 싼 설정을 골랐다. 같은 지수 버전(v4.3.2)이므로 Argon을 그 목록에 넣어 볼 수 있다.

| 설정 | AA 지수 | 작업당 비용 |
|---|---|---|
| Gemini 3.8 Flash high | 41 | $1.24 |
| GPT-6 Sol high | 43 | $0.37 |
| GPT-6 Sol max | 48 | $1.06 |
| Claude Opus 5.5 medium | 51 | $1.34 |
| GPT-6.1 Sol max | 52 | 약 $5.37 |
| Gemini 4 Argon high (할인가) | 53 | $1.99 |
| GPT-6 Astra max | 53 | $3.26 |
| Claude Opus 5.5 high | 54 | $1.82 |
| Gemini 4 Argon high (12월 정가) | 53 | $3.98 |

GPT-6.1 Sol 비용은 AA 기사의 "Argon보다 2.7배"라는 문장으로 역산한 값이다. Opus 5.5와 GPT-6 Sol 수치는 #75를 쓴 9월 24일 기준이다.

AA 지수만 보면 Argon을 고를 이유가 약하다. 할인가에서도 Opus 5.5 high가 1점 높은 점수를 더 싸게 낸다. 12월에 정가로 돌아가면 Astra보다도 22% 비싸진다. 3.8 Flash도 마찬가지다. GPT-6 Sol high가 2점 높은 점수를 3분의 1 이하 비용으로 낸다.

그래서 Argon을 고르는 기준은 종합 지수 밖에 있다. 이번 자료에서 근거가 있는 경우는 다음과 같다.

- **틀린 답이 비싼 작업.** 금융·법률 문서 분석, 사내 지식 질의응답처럼 그럴듯한 오답이 사람의 재검토 비용으로 돌아오는 작업이다. AA 환각률 15%는 독립 측정값이고 다른 프런티어 모델과 차이가 크다. Google 자체 표에서도 Vals Finance Agent, Harvey Legal Agent 점수가 크게 앞선다.
- **수십만 토큰 이상을 한 번에 넣는 작업.** GraphWalks 256K–1M 구간에서 Argon은 84.2%, Opus 5.5는 66.8%다(Google 측정). 요금표에 200K 경계 할증도 없다.
- **긴 영상과 문서를 같이 다루는 작업.** LVBench 91.7%(Google 측정)와 에이전트형 영상 처리(`media_processing="agentic"`) 지원이 근거다.
- **출력이 아주 긴 작업.** 한 요청에서 최대 약 100만 토큰까지 출력을 이어 받을 수 있다. 대규모 코드 마이그레이션이나 긴 보고서 생성이 대상이다. 다른 모델에서 여러 요청으로 나눠 이어 붙이던 작업을 한 요청으로 처리할 수 있지만, 아래에서 설명하는 이어받기 처리를 직접 해야 한다.

터미널 작업 위주의 코딩 에이전트라면 Terminal-bench 4.0 기준으로 Opus 5.5가 앞서고, AA 비용으로도 Opus 5.5 high가 싸다. 지금 Claude나 GPT로 코딩 에이전트를 잘 돌리고 있다면 Argon으로 옮길 근거는 아직 부족하다.

---

## 3.7 Flash를 쓰던 코드는 10월 8일부터 3.8 Flash로 돈다

Gemini API 변경 로그의 10월 8일 항목은 짧다. "`gemini-3.7-flash`는 지원 중단되었고 `gemini-3.8-flash`로 대체되었다. `gemini-3.7-flash`로 보낸 API 요청은 자동으로 `gemini-3.8-flash`로 전환된다." 엔드포인트를 닫지 않았으니 에러도 나지 않는다. 3.5 Flash 요청도 같은 날부터 3.6 Flash로 전환됐다.

단가는 둘 다 $0.75 / $3.75로 같다. 그래서 청구서에 영향이 없다고 생각하기 쉬운데, AA 측정을 나란히 놓으면 다르다(둘 다 high 기준).

| 항목 | 3.7 Flash | 3.8 Flash | 변화 |
|---|---|---|---|
| AA 지수 | 39 | 41 | +2점 |
| 작업당 비용 | $0.93 | $1.24 | +33% |
| 지수 측정에 쓴 출력 토큰 | 1억 | 1억 7천만 | +70% |
| 출력 속도 | 초당 284.8토큰 | 초당 146.7토큰 | 약 절반 |
| 첫 토큰까지 시간 | 8.8초 | 23.6초 | 2.7배 |

같은 일을 하는 데 토큰을 더 많이 쓰고, 토큰도 더 느리게 나온다. Google도 이 점을 숨기지 않았다. Google Cloud의 3.8 Flash 개발자 가이드에는 "3.8 Flash는 3.7 Flash보다 정확도와 안정성이 높지만 토큰을 더 많이 쓴다. 계산 효율을 우선한다면 3.7 Flash를 고려하라"고 적혀 있다. 그런데 그 3.7 Flash가 한 달 뒤 자동 전환 대상이 됐다.

자동 전환이 문제가 되는 경우는 세 가지다.

- **지연 시간에 민감한 경로.** 실시간 챗이나 사용자가 기다리는 요청이라면 첫 토큰 시간이 2.7배 늘어난 것이 바로 체감된다. AA는 high 기준으로 쟀으므로 실제 차이는 사고 단계에 따라 다르다.
- **3.7 Flash 기준으로 잡은 예산.** 단가가 같아도 토큰 사용량이 늘면 청구액이 늘어난다. 내년 1월 1일 단가가 두 배가 되면 두 효과가 겹친다.
- **출력 형식에 기대는 후처리.** 다른 모델이 응답하므로 출력 길이나 형식이 바뀔 수 있다. 3.8 Flash는 3.7 Flash를 기반으로 만든 모델이라 큰 차이는 없을 가능성이 높지만, 파서가 있다면 확인해야 한다.

대응은 순서대로 하면 된다. 먼저 모델 이름을 `gemini-3.8-flash`로 명시해서 코드와 실제 동작을 맞춘다. 그다음 `thinking_level`을 명시한다. 3.8 Flash의 기본값은 `medium`이고, 지연이 중요한 경로는 `low`로 내려서 품질을 확인한다. 그래도 토큰 사용량이 부담이면 아직 종료 일정이 없는 3.6 Flash(같은 단가)나 3.5 Flash-Lite($0.30 / $2.50)로 옮겨서 같은 과제로 비교한다. 3.6 Flash에 대해서는 AA의 v4.3.2 측정값을 찾지 못했으므로 직접 재야 한다.

---

## Gemini 3.1 Pro Preview에서 Argon으로 옮길 때

Google Cloud의 Argon 개발자 가이드에 3.1 Pro Preview에서 옮기는 절차가 있다. Gemini API 문서와 함께 정리하면 다음과 같다.

**반드시 고쳐야 하는 것**

- **명시적 캐시를 쓸 수 없다.** `caches.create`로 만든 캐시와 `cached_content` 참조는 에러가 난다. Argon은 자동(암묵적) 캐시만 지원한다. 같은 앞부분이 Gemini API에서는 4,096토큰, Google Cloud에서는 6,144토큰 이상이면 자동으로 캐시되고, 캐시 읽기는 95% 할인된다. 3.1 Pro에서 긴 문서를 명시적 캐시에 올려 두고 쓰던 구조라면, 고정 내용을 프롬프트 맨 앞에 두는 방식으로 바꿔야 한다. 명시적 캐시는 히트가 보장되지만 자동 캐시는 보장되지 않으므로, 바꾼 뒤 응답의 캐시 토큰 수를 확인해야 한다.
- **에러가 나는 파라미터를 지운다.** `frequency_penalty`, `presence_penalty`, `candidate_count`는 400 에러다. 대화 기록 끝에 모델 턴을 미리 채워 넣는 방식(prefill)도 지원하지 않는다. `temperature`, `top_p`, `top_k`는 에러 없이 무시된다.
- **`thinking_budget`과 `minimal`을 `thinking_level`로 바꾼다.** Google Cloud에서는 두 값 모두 400 에러다. Gemini API(GenerateContent)에서는 `thinking_budget`을 가장 가까운 단계로 바꾸고 경고를 돌려준다. 두 플랫폼에서 동작이 다르므로 어느 쪽이든 명시적으로 바꾸는 것이 안전하다.
- **출력 한도를 다시 본다.** 사고 토큰도 `max_output_tokens`에 포함된다. Argon은 어려운 과제에서 이 한도를 사고에 더 많이 쓰므로, 32,768보다 낮게 잡은 앱은 32,768 이상으로 올리라고 문서가 권한다. 스트리밍이 아닌 REST 호출의 요청당 최대 출력은 3.x의 65,536에서 32,768로 줄었다.
- **타임아웃을 늘린다.** 어려운 요청은 몇 분이 걸린다. Gemini API 문서는 HTTP 클라이언트 타임아웃을 15분 이상, 다른 안내에서는 20분 이상으로 잡으라고 한다. 3.1 Pro 기준의 1\~2분 타임아웃은 재시도를 반복하며 비용만 늘린다.
- **도구 응답의 짝을 맞춘다.** `FunctionResponse`는 직전 `FunctionCall`의 `id`, `name`, 순서와 정확히 맞아야 한다. 도구 호출 앞에 설명 문장을 붙이지 말라는 지침도 있다.

수정 전후를 Python SDK로 보면 이렇다.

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
    # 명시적 캐시 제거: 고정 문서를 contents 맨 앞에 둔다
    thinking_config=types.ThinkingConfig(thinking_level="MEDIUM"),
    max_output_tokens=32768,
)
```

**긴 출력을 쓸 때 추가로 처리할 것**

64K 토큰보다 긴 출력은 여러 번에 나눠 이어 받는다. 공식 SDK의 최신 버전(Python `google-genai` 2.30.1 이상 등)은 이 과정을 자동으로 처리한다. 직접 반복문을 짠다면 `finish_reason`이 `CONTINUATION`인 동안 원래 `contents`, `system_instruction`, `tools`와 마지막 `continuation_token`을 다시 보낸다. 부분 출력을 `contents`에 덧붙이면 안 된다.

여기서 주의할 점이 하나 있다. Gemini API 문서에 따르면 어려운 과제에서는 한 번의 요청을 사고에 모두 쓰고 **텍스트 없이 `continuation_token`만 돌려줄 수 있다.** 응답 텍스트가 비면 실패로 보고 재시도하는 코드라면, 이어받기 대신 처음부터 다시 시작해 비용을 두 번 낸다. 빈 응답을 처리하는 분기에서 `continuation_token`부터 확인해야 한다.

**설정에서 다시 볼 것**

- **`thinking_level`을 명시한다.** 기본값은 `medium`이다. 공개 벤치마크는 `high` 기준이므로, 발표된 성능을 기대하고 옮긴다면 `high`로 재야 한다. Google은 세 단계를 모두 평가해서 품질 기준을 넘는 가장 낮은 단계를 고르라고 권한다.
- **할인 종료일을 예산에 넣는다.** 11월 30일 이후 단가는 두 배다. 3.1 Pro 대비 비용을 비교할 때는 정가($4 / $20)로 계산한다.
- **새 API를 쓸지 정한다.** Gemini API 문서의 시작 예제는 이제 `client.interactions.create`(Interactions API)를 쓰고, 기존 GenerateContent는 레거시로 분류됐다. 다만 긴 출력 이어받기는 GenerateContent에서 먼저 지원되고 Interactions API는 "곧 지원"으로 적혀 있다. 긴 출력이 필요하면 당분간 GenerateContent에 남는다.

**그대로 둬도 되는 것:** 입력 모달리티(텍스트·이미지·영상·오디오·PDF), 함수 호출, 코드 실행, 검색 그라운딩, 구조화 출력, Batch API는 그대로 지원된다. Live API는 Argon에서 지원하지 않으므로 실시간 음성 경로는 3.8 Live 모델에 남겨 둔다.

---

## 3.7 Flash에서 3.8 Flash로 옮길 때

3.7 Flash로 옮길 때 했던 작업은 [#57](/blog/57-gemini-grok-migration/)에 정리했다. 샘플링 파라미터 제거, `thinking_budget`을 `thinking_level`로 변경, `minimal` 제거가 그대로 적용된다. 3.8 Flash 가이드에서 새로 확인한 항목은 이 정도다.

- `frequency_penalty`, `presence_penalty`, `candidate_count`는 무시되지 않고 에러가 난다.
- 도구 호출 앞에 일반 텍스트를 쓰면 `Malformed_Function_Call` 에러가 날 수 있다. 도구 호출 전에 진행 상황을 남기고 싶다면 가이드가 제안하는 대로 `update()` 같은 별도 함수를 정의해서 그 인자로 남긴다.
- 대화 기록은 모델 턴으로 끝날 수 없고, 빈 턴은 버려지거나 검증 에러가 난다.

3.7 Flash 마이그레이션을 이미 끝낸 코드라면 모델 이름과 `thinking_level`만 확인하면 된다. 반대로 3.7 Flash에서 `frequency_penalty`를 넘기던 코드가 있다면, 자동 전환 이후 에러가 났을 수 있으니 10월 8일 이후 에러 로그부터 확인한다.

---

## 어떤 작업에 어느 모델을 쓰나

AA 비용과 이번에 확인한 특징으로 정리하면 다음과 같다.

- **대량 분류·태깅·추출:** 3.5 Flash-Lite가 여전히 가장 싸고 `minimal`도 지원한다. Argon 가이드도 분류·요약·추출에는 `low`를 권하지만, 이 작업에 Argon을 쓸 이유는 없다.
- **일반 에이전트·코딩의 주력 모델:** Google 안에서 고른다면 3.8 Flash다. 다만 3.7 Flash보다 토큰을 많이 쓰므로 `thinking_level`을 낮춰 가며 재야 한다. 다른 회사 모델까지 포함하면 AA 기준으로는 GPT-6 Sol이 같은 점수를 훨씬 싸게 낸다.
- **틀리면 비싼 지식 작업, 긴 문서·영상 분석:** Argon을 시험해 볼 근거가 가장 많은 경우다. 환각률, 긴 컨텍스트, 금융·법률 과제 점수가 모두 이쪽을 가리킨다. 11월 30일까지는 할인가로 시험할 수 있다.
- **터미널 중심의 장시간 코딩 에이전트:** 지금 자료로는 Opus 5.5가 성능과 AA 비용 모두 앞선다.
- **지연 시간이 중요한 대화형 경로:** Argon은 맞지 않는다. 3.8 Flash도 첫 토큰 시간이 늘었으므로 `low`에서 재고, 필요하면 3.6 Flash와 비교한다.

---

## 내 작업으로 확인하는 방법

직접 돌려 보지는 않았으므로 아래는 제안하는 절차다.

1. **실제로 어떤 모델이 응답했는지부터 확인한다.** `gemini-3.7-flash`를 호출하는 코드가 남아 있다면 이미 3.8 Flash가 응답하고 있다. 응답 메타데이터의 모델 버전을 로그에 남겨, 요청한 모델과 응답한 모델이 다른 경로를 찾는다.
2. **10월 8일 전후를 비교한다.** 3.7 Flash 경로라면 출력 토큰 수, 첫 토큰 시간, 요청당 비용을 전환 전 일주일과 비교한다. AA 측정처럼 토큰이 70% 가까이 늘었는지 내 작업에서 확인한다.
3. **대표 과제 20에서 50개로 기준선을 잡는다.** 3.1 Pro나 지금 쓰는 모델의 성공률, 작업당 비용, 소요 시간, 사람이 고친 횟수를 기록한다.
4. **Argon을 세 사고 단계로 모두 잰다.** 공개 점수는 `high` 기준이고 기본값은 `medium`이다. `low`, `medium`, `high`를 모두 돌려 품질 기준을 넘는 가장 낮은 단계를 고른다.
5. **비용은 정가와 완료 작업 기준으로 계산한다.** 할인가는 11월 30일에 끝난다. 시간 초과나 무한 추론으로 실패한 요청의 비용도 성공한 작업 수로 나눈다.
6. **환각을 따로 센다.** Argon을 고르는 주된 이유가 환각률이라면, 정답률과 별도로 "근거 없이 단정한 답"의 수를 센다. 모른다는 응답이 늘어나는 것은 이 모델에서 예상되는 변화이므로, 그 응답을 사람이 어떻게 처리할지도 정해 둔다.
7. **되돌릴 조건을 정한다.** 예를 들어 "정가 기준 작업당 비용이 기존보다 높고 환각 건수가 줄지 않으면 유지"처럼 미리 정해 둔다.

---

## 정리

종합 지수와 작업당 비용만으로는 Gemini 4 Argon으로 옮길 이유가 약하다. 할인가에서도 Opus 5.5 high보다 비싸고, 12월 정가로 돌아가면 GPT-6 Astra보다도 비싸진다. 대신 환각률 15%, 1M 토큰 근처의 긴 컨텍스트, 금융·법률 과제, 긴 영상처럼 근거가 있는 분야가 분명하니, 그런 작업이라면 할인 기간(11월 30일까지) 안에 직접 재 볼 만하다.

3.1 Pro에서 옮긴다면 명시적 캐시 제거, 출력 한도와 타임아웃, 긴 출력 이어받기에서 텍스트 없이 돌아오는 응답 처리가 먼저다. 모두 모델 이름만 바꿔서는 드러나지 않거나, 드러나도 원인을 찾기 어려운 변화다.

3.7 Flash를 쓰던 팀은 10월 8일에 이미 3.8 Flash로 옮겨졌다. [#57](/blog/57-gemini-grok-migration/)에서 요금표에서 조용히 바뀐 것을 보자고 했는데, 이번에는 요금표가 그대로인 채로 응답하는 모델이 바뀌어 작업당 비용과 지연이 늘었다. 요청한 모델과 응답한 모델이 같은지 로그로 확인하는 것부터 시작하면 된다.

---

*참고: [Gemini 4 Argon 발표 (Google, 2026-10-13)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/), [Gemini 4 Argon 개발자 안내 (Google)](https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-4-argon/), [Gemini 4 Argon 모델 카드](https://deepmind.google/models/model-cards/gemini-4-argon/), [What's new in Gemini 4 Argon (Gemini API)](https://ai.google.dev/gemini-api/docs/latest-model), [GenerateContent 기준 안내 (Gemini API)](https://ai.google.dev/gemini-api/docs/generate-content/latest-model), [Developer's guide to Gemini 4 Argon (Google Cloud)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/guides/gemini-4-argon), [Gemini 4 Argon 모델 페이지](https://ai.google.dev/gemini-api/docs/models/gemini-4-argon), [Gemini 3.8 Flash 모델 카드](https://deepmind.google/models/model-cards/gemini-3-8-flash/), [Developer's guide to Gemini 3.8 Flash (Google Cloud)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/guides/gemini-3-8-flash), [Gemini API 요금표](https://ai.google.dev/gemini-api/docs/pricing), [Gemini API 변경 로그](https://ai.google.dev/gemini-api/docs/changelog), [Gemini API 지원 중단 목록](https://ai.google.dev/gemini-api/docs/deprecations), [Artificial Analysis — Gemini 4 Argon 분석](https://artificialanalysis.ai/articles/gemini-4-argon-google-top-three-labs), [AA — Gemini 4 Argon](https://artificialanalysis.ai/models/gemini-4-argon), [AA — Gemini 3.8 Flash](https://artificialanalysis.ai/models/gemini-3-8-flash), [AA — Gemini 3.7 Flash](https://artificialanalysis.ai/models/gemini-3-7-flash), [TechTimes](https://www.techtimes.com/articles/329026/20261015/gemini-4-argon-rolls-out-benchmark-scores-reflect-high-mode-not-subscriber-default.htm), [Hacker News 토론](https://news.ycombinator.com/item?id=50073879). AA 수치는 2026-10-16 기준(지수 v4.3.2)이고 Gemini 모델은 모두 high 사고 단계 측정값이다. Opus 5.5와 GPT-6 Sol 수치는 [#75](/blog/75-opus-5-5-gpt-6-sol/)를 쓴 2026-09-24 기준이다. GPT-6.1 Sol 작업당 비용은 AA 기사 문장으로 역산한 추정치다. 벤치마크 표는 Google 모델 카드의 자체 측정값이다. 3.8 Flash의 Terminal-bench 2.1 점수는 모델 카드(89.4%)와 Google Cloud 가이드(90.8%)가 달라 표에 넣지 않았다. 사용 후기는 Hacker News 개인 경험담이다. 이 글의 비교는 공개 자료로 계산한 것이며 직접 API를 호출해 측정하지 않았다.*
