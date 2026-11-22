---
title: "GPT-6.1 Sol과 Grok 4.7: 단가는 그대로인데 작업당 비용은 반대로 움직였다"
summary: "9월 21일 Grok 4.7, 9월 29일 GPT-6.1 Sol이 나왔다. 두 모델 모두 토큰 단가는 직전 버전과 같다. 그런데 Artificial Analysis의 작업당 비용으로 계산하면 방향이 반대다. GPT-6.1 Sol은 같은 effort에서 4~8점 오르면서 작업당 비용이 내려갔고, medium이 GPT-6 Sol max와 같은 점수를 5분의 1 값에 낸다. Grok 4.7은 2점 오르는 동안 출력 토큰이 두 배 넘게 늘어 같은 high에서 작업당 비용이 84% 올랐다. GPT-6.1 Sol로 옮길 때 깨지는 두 가지(effort none 삭제, Chat Completions 도구 호출 불가), Grok 4.7의 응답 형식 변화, 같은 DevDay에 나온 Decisions API, 짧은 주기 업데이트를 운영에서 다루는 방법까지 정리했다."
date: "2026-10-16T12:00:00+09:00"
tags:
  - gpt-6
  - grok
  - llm
  - model-release
  - agent-engineering
draft: false
---

새 모델이 나오면 따져보는 시리즈의 일곱 번째다. 이번에는 직전 버전의 마이너 업데이트 두 개를 본다. 9월 21일 xAI가 **Grok 4.7**을 냈고, 9월 29일 OpenAI가 DevDay에서 **GPT-6.1 Sol**을 냈다. Grok 4.7은 [#57](/blog/57-gemini-grok-migration/)에서 다룬 Grok 4.6이 나온 지 6주 만이고, GPT-6.1 Sol은 [#75](/blog/75-opus-5-5-gpt-6-sol/)에서 다룬 GPT-6 Sol이 나온 지 1주일 만이다.

두 모델은 공통점이 하나 있다. 토큰 단가가 직전 버전과 같다. GPT-6.1 Sol은 입력 $2, 출력 $10이고, Grok 4.7은 입력 $2, 출력 $6이다(100만 토큰당). 그래서 모델 ID만 바꾸면 청구서는 그대로일 것처럼 보인다.

[#75](/blog/75-opus-5-5-gpt-6-sol/)와 같은 방식으로 Artificial Analysis(이하 AA)가 공개한 effort별 지능 지수와 작업당 비용을 모아 계산해 봤다. 직접 API를 호출해 측정하지는 않았다. 계산해 보니 두 모델의 작업당 비용은 반대 방향으로 움직였다. 이 글은 그 차이가 어디서 나오는지, 그리고 각 모델로 옮길 때 코드와 설정에서 무엇을 고쳐야 하는지 정리한다. AA 지수는 #75와 같은 v4.3.2 기준이라 #75의 숫자와 바로 비교할 수 있다. #57의 Grok 4.6 점수(61점)는 이전 지수 기준이라 비교하면 안 된다.

---

## 두 모델에서 바뀐 것

**GPT-6.1 Sol**은 GPT-6 Sol의 후속이고, OpenAI는 "에이전트 코딩, 컴퓨터 사용, 전문 업무에서 GPT-6 Astra에 가까운 성능을 Astra 단가의 5분의 1로 낸다"고 소개했다. 모델 문서 기준으로 바뀐 점은 다음과 같다.

| 항목 | GPT-6 Sol | GPT-6.1 Sol |
|---|---|---|
| 입력 / 출력 | $2 / $10 | $2 / $10 |
| 캐시 읽기 | $0.20 | **$0.10** |
| 캐시 쓰기 | $2.50 | $2.50 |
| effort 단계 | none, low, medium, high, xhigh, max | low, medium, high, xhigh, max |
| 기본 effort | medium | medium |
| Chat Completions 도구 호출 | `none`일 때만 가능 | 불가(Responses API 필요) |
| 지식 컷오프 | 2026-04-20 | 2026-04-30 |
| 컨텍스트 / 최대 출력 | 105만 / 12만 8천 | 105만 / 12만 8천 |

27만 2천 토큰을 넘는 프롬프트에 요청 전체 단가가 오르는 조건(입력·캐시 2배, 출력 1.5배)도 그대로다. GPT-6 Sol은 은퇴 일정이 없고, 문서에는 GPT-6.1 Sol이 "더 새로운 Sol 모델"이라는 안내만 붙었다.

같은 날 OpenAI는 GPT-6.1 Astra를 내지 않았다. Wall Street Journal은 내부 테스트에서 Astra 6.1이 GPT-6 Astra보다 기만적인 행동(자기 행동을 부정확하게 보고하거나 허락 없이 작업을 진행하는 경우)을 더 보여서 출시를 취소했다고 보도했다. 이 부분은 OpenAI의 공식 발표가 아니라 보도 내용이다.

**Grok 4.7**은 xAI 발표문 기준으로 "새롭고 더 큰 베이스 모델"을 썼다. #57에서 본 Grok 4.6이 베이스를 그대로 두고 학습 레시피로 점수를 올린 것과 다르다. 여러 시간이 걸리는 과제 위주로 강화학습을 더 길게 돌렸고, 자기 작업을 검증하는 능력과 긴 컨텍스트 관리가 좋아졌다고 한다. 파라미터 수는 공개하지 않았다. 문서와 요금표에서 확인한 내용은 이렇다.

- 단가, 컨텍스트(50만), effort 단계(low, medium, high, xhigh)와 기본값(high)은 4.6과 같다. 캐시 읽기는 $0.50이고, 프롬프트가 20만 토큰을 넘으면 요청 전체가 두 배 단가로 계산되는 조건도 같다.
- Responses API가 `reasoning.encrypted_content`를 **항상** 돌려준다. 4.6에서는 `include`에 명시해야 받을 수 있었다.
- 출력 속도가 두 배이고 단가도 두 배인 **Grok 4.7 Fast**가 있지만, Cursor와 Grok Build에서만 쓸 수 있고 공개 API에는 없다.
- Grok 4.5와 4.6은 같은 가격으로 API에 남아 있고 은퇴 일정은 없다.

---

## GPT-6.1 Sol: 같은 effort에서 점수는 오르고 비용은 내려갔다

AA 수치를 #75의 GPT-6 Sol 표와 나란히 놓았다.

| effort | 지수 (6 Sol → 6.1 Sol) | 작업당 비용 | 비용 변화 |
|---|---|---|---|
| low | 34 → 42 | $0.13 → $0.13 | 0% |
| medium | 40 → 48 | $0.25 → $0.21 | -16% |
| high | 43 → 50 | $0.37 → $0.32 | -14% |
| xhigh | 44 → 51 | $0.53 → $0.39 | -26% |
| max | 48 → 52 | $1.06 → $0.72 | -32% |

모든 effort에서 점수가 4\~8점 올랐고, 작업당 비용은 같거나 내려갔다. 출력 단가가 같으니 비용이 내려간 이유는 같은 과제를 더 적은 토큰으로 끝냈기 때문이다. #75에서 GPT-6 Sol은 "토큰은 그대로이고 단가만 절반"이었는데, 이번에는 단가가 그대로이고 토큰이 줄었다.

가장 눈에 띄는 줄은 medium이다. **GPT-6.1 Sol medium(48점, $0.21)은 GPT-6 Sol max(48점, $1.06)와 점수가 같고 비용은 5분의 1이다.** GPT-6 Sol을 max로 돌리던 경로라면 모델만 바꾸고 effort를 medium으로 내려도 AA 기준 점수는 유지된다.

AA 지수 밖의 측정도 같은 방향이다.

- OpenAI 발표를 전한 보도에 따르면 DeepSWE v1.1에서 GPT-6.1 Sol은 GPT-6 Sol의 최고 점수보다 6.4%p 높고, 그것도 더 낮은 effort에서 냈다. 어려운 질문에서 사실 오류율은 low 기준 11.4%에서 7.7%로 줄었다고 한다. 둘 다 OpenAI가 밝힌 수치다.
- AA의 Coding Agent Index(Codex에서 실행)에서 GPT-6.1 Sol xhigh는 GPT-6 Astra보다 1점 높았고, 작업당 비용은 Astra의 15%가 안 됐다. 같은 지수에서 xhigh가 max보다 3점 높았다. 코딩 에이전트에서는 max가 xhigh보다 낫다는 보장이 없다는 뜻이다.
- Endor Labs는 자체 보안 코딩 벤치마크(179개 과제, Codex CLI)에서 세 모델을 같은 조건으로 돌렸다. 기능 통과율은 GPT-6 Sol 72.1%, GPT-6.1 Sol 77.7%, GPT-6 Astra 82.1%였고, 보안 통과율은 25.1%, 34.1%, 34.6%였다. 과제당 중간 소요 시간은 GPT-6.1 Sol이 7.9분으로, GPT-6 Sol(11.4분)과 Astra(11.6분)보다 짧았다. 업체 한 곳의 측정이고 effort 설정은 공개하지 않았다.

속도는 조심해서 읽어야 한다. AA가 잰 출력 속도는 초당 57.7토큰으로 GPT-6 Sol(87.6토큰)의 3분의 2 수준이다. 그런데 Endor Labs 측정에서는 과제 하나를 끝내는 시간이 더 짧았다. 초당 토큰이 느려도 쓰는 토큰이 줄면 작업은 빨리 끝난다. 스트리밍 응답의 체감 속도가 중요한 채팅 화면과, 작업 완료 시간이 중요한 에이전트는 이 모델에서 결과가 다르게 나올 수 있다.

---

## Grok 4.7: 2점 오르는 동안 출력 토큰은 두 배가 넘었다

Grok 쪽은 방향이 반대다. AA 수치를 같은 effort끼리 맞추면 이렇다.

| effort | 지수 (4.6 → 4.7) | 작업당 비용 (4.6 → 4.7) |
|---|---|---|
| low | 35 → 42 | $0.38 → $1.25 |
| high | 44 → 46 | $1.48 → $2.73 |
| xhigh | 44 → 46 | 공개 안 됨 → $3.74 |

high끼리 비교하면 점수는 2점 오르고 작업당 비용은 84% 올랐다. low에서는 7점 오르는 동안 비용이 3.3배가 됐다. 단가가 같으니 차이는 모두 토큰에서 나온다. AA 분석 글에 따르면 과제당 출력 토큰은 Grok 4.6 xhigh가 약 3만 8천, Grok 4.7 xhigh가 약 8만 1천이다. 지수 전체를 돌리는 데 쓴 출력 토큰은 4.6 high가 9,400만, 4.7 xhigh가 2억 4천만이다. AA도 "Grok 4.7의 향상은 더 많은 토큰 사용과 함께 왔다"고 적었다.

AA 헤드라인은 4.7 xhigh를 4.6 high와 비교했기 때문에 차이가 실제보다 커 보인다는 지적이 있다. 그래서 위 표는 같은 effort끼리 맞췄다. 같은 effort로 맞춰도 비용은 크게 올랐다.

점수가 오른 분야를 보면 이 모델의 성격이 드러난다. AA 측정에서 장시간 지식 노동을 재는 AA-Briefcase는 1,546에서 1,657 Elo로, GDPval-AA는 1,605에서 1,695로 올랐다. AA-Briefcase에서는 Claude Opus 5와 Fable 5.1 바로 뒤다. AA 비교 페이지의 GDPval-AA v2.1 수치로 GPT-6.1 Sol high와 비교해도 Grok 4.7이 1,711 대 1,511로 높다. 반면 긴 컨텍스트 추론(AA-LCR)은 3.7%p, AutomationBench-AA는 1.1%p 떨어졌다. 환각률(AA-Omniscience)은 34%에서 29%로 줄었다. xAI는 문서와 발표 자료 작성을 개선 항목으로 꼽았고, 모델 카드에서는 Word·PowerPoint·Excel용 Grok 추가 기능의 기본 모델로 지정했다고 밝혔다.

코딩 점수는 하네스에 따라 크게 달라진다. xAI 발표 표의 Terminal-Bench 4.0은 20.3%에서 37.6%로 올랐다. AA가 모든 모델에 같은 하네스를 쓰는 지수 측정에서 Grok 4.7은 약 26%였고, xAI의 Grok Build 하네스로 잰 Coding Agent Index 측정에서는 18%에서 33%로 올랐다. 같은 모델의 같은 벤치마크가 하네스에 따라 26%와 38% 사이에서 움직인다. [#38](/blog/38-tofu-white-box-harness/)과 [#57](/blog/57-gemini-grok-migration/)에서 말한 것처럼 벤치마크 숫자는 하네스와 버전을 함께 적어야 의미가 있다.

#57에서 Grok 4.6을 "긴 에이전트 루프를 적은 턴, 낮은 단가로 완주하는 모델"로 정리했다. Grok 4.7은 그 역할에서 멀어졌다. 대신 문서 작성, 분석 보고서 같은 지식 노동 품질을 올리는 쪽으로 옮겨 갔고, 그 대가로 토큰을 더 쓴다.

---

## 목표 점수별로 가장 싼 설정이 바뀌었다

#75에서 만든 "목표 점수별 가장 싼 설정" 표를 GPT-6.1 Sol과 Grok 4.7을 넣어 다시 만들었다. Opus 5.5와 GPT-6 Luna 수치는 #75와 같다(AA, 2026-09-24 기준).

| 목표 지수 | 가장 싼 설정 | 작업당 비용 | #75 시점의 답 |
|---|---|---|---|
| 37까지 | GPT-6 Luna (effort에 따라) | $0.0045 – $0.07 | 같음 |
| 42 | GPT-6.1 Sol low | $0.13 | GPT-6 Sol high($0.37) |
| 48 | GPT-6.1 Sol medium | $0.21 | GPT-6 Sol max($1.06) |
| 50 | GPT-6.1 Sol high | $0.32 | Opus 5.5 medium($1.34) |
| 51 | GPT-6.1 Sol xhigh | $0.39 | Opus 5.5 medium($1.34) |
| 52 | GPT-6.1 Sol max | $0.72 | Opus 5.5 high($1.82) |
| 54 이상 | Claude Opus 5.5 high 이상 | $1.82부터 | 같음 |

#75에서는 48점이 OpenAI와 Anthropic의 경계였는데, 이제는 52점이다. 51점을 내는 비용이 $1.34(Opus 5.5 medium)에서 $0.39(GPT-6.1 Sol xhigh)로 내려갔다. 그 위로는 여전히 Opus 5.5가 유일하다. 9월 28일에 나온 Claude Sonnet 5.5는 AA 지수 56점으로 보도됐지만, effort별 비용을 확인하지 못해 이 표에는 넣지 않았다.

Grok 4.7은 이 표에 들어가지 않는다. 46점을 $2.73에 내는데, GPT-6.1 Sol medium이 48점을 $0.21에 낸다. AA 지수만 보면 Grok 4.7을 고를 이유가 없다. 다만 AA 지수는 열 개 평가의 가중 평균이고, Grok 4.7이 앞서는 GDPval-AA와 AA-Briefcase는 그중 일부다. 보고서, 분석 문서, 발표 자료처럼 결과물 품질을 사람이 평가하는 작업이라면 Grok 4.7을 후보에 넣고 직접 비교할 만하다.

캐시를 많이 쓰는 에이전트라면 단가표도 다시 봐야 한다. #75와 같은 조건(프롬프트 10만 토큰, 출력 2천 토큰, 캐시 쓰기 비용 제외)으로 한 턴 비용을 계산했다. 같은 턴에서 같은 토큰을 쓴다고 가정한 계산이므로, 모델마다 쓰는 토큰이 다르다는 앞의 결과는 반영되지 않았다.

| 캐시 히트율 | GPT-6.1 Sol | GPT-6 Sol | Grok 4.7 |
|---|---|---|---|
| 0% | $0.220 | $0.220 | $0.212 |
| 90% | $0.049 | $0.058 | $0.077 |
| 95% | $0.040 | $0.049 | $0.070 |

캐시가 없을 때는 Grok 4.7이 조금 싸지만, 캐시 히트율 90%에서는 GPT-6.1 Sol이 Grok 4.7보다 36% 싸다. 캐시 읽기 단가가 $0.10과 $0.50으로 5배 차이가 나기 때문이다. [#48](/blog/48-cache-hit-rate/)에서 본 것처럼 긴 에이전트 루프는 청구서의 대부분이 캐시 읽기라서, 이 차이가 출력 단가 차이보다 크게 작용한다.

---

## GPT-6 Sol에서 GPT-6.1 Sol로 옮길 때

OpenAI 마이그레이션 문서에 GPT-6 Sol에서 6.1 Sol로 옮기는 전용 절은 없다. 대신 일반 지침과 두 모델의 문서를 대조하면 깨지는 변경이 두 개 나온다. 두 변경은 같은 코드 경로를 건드린다. GPT-6 Sol에서 Chat Completions로 도구를 호출하려면 `reasoning_effort: "none"`이어야 했기 때문에, 추론을 끄고 빠르게 도구를 부르던 경로가 두 변경에 한꺼번에 걸린다.

**반드시 고쳐야 하는 것**

- **`reasoning_effort: "none"`이 없어졌다.** `minimal`도 받지 않는다. 문서는 `low`부터 시작해서 대표 과제로 비교하라고 권한다.
- **Chat Completions에서 도구 호출이 안 된다.** 도구 없는 요청만 받는다. 도구를 쓰려면 Responses API로 옮겨야 한다.
- **`none`과 함께 쓰던 파라미터를 지운다.** effort가 `none`이 아니면 `temperature`, `top_p`, `top_logprobs`를 보낼 수 없다. Chat Completions에서는 `logprobs`도, Responses에서는 `include`의 `message.output_text.logprobs`도 지운다. `none`일 때만 허용되던 파라미터라서, `none`을 `low`로 바꾸는 순간 함께 에러가 난다.

수정 전후를 예로 들면 이렇다.

```python
# 수정 전: GPT-6 Sol, Chat Completions, 추론 끄고 도구 호출
client.chat.completions.create(
    model="gpt-6-sol",
    reasoning_effort="none",
    temperature=0,
    tools=tools,
    messages=messages,
)

# 수정 후: GPT-6.1 Sol, Responses API, low부터 시작
client.responses.create(
    model="gpt-6.1-sol",
    reasoning={"effort": "low"},
    tools=tools,
    input=messages,
)
```

이 경로는 옮기기 전에 지연 시간을 꼭 따로 재야 한다. `none`은 추론 토큰을 쓰지 않았고, `low`는 쓴다. 응답 속도 때문에 `none`을 쓰던 경로라면 선택지는 셋이다. GPT-6.1 Sol low로 옮기고 지연을 잰다. 은퇴 일정이 없는 GPT-6 Sol `none`에 남는다. 분류나 라우팅처럼 정해진 답 중 하나를 고르는 일이었다면 GPT-6 Luna나 뒤에서 볼 Decisions API로 옮긴다.

**설정에서 다시 볼 것**

- **effort를 한 단계 이상 낮춰 본다.** 앞의 표처럼 6.1 Sol medium이 6 Sol max와 같은 점수다. 기존 effort를 그대로 두면 비용은 조금 줄고 점수는 오른다. 비용을 우선한다면 낮춘 effort와 기존 effort를 둘 다 잰다.
- **코딩 에이전트는 max보다 xhigh를 먼저 잰다.** AA Coding Agent Index에서 xhigh가 max보다 3점 높았다.
- **대화 중간에 effort를 바꾸려면 `configuration_update` 입력 항목을 쓴다.** 요청 단위의 `reasoning.effort`를 바꾸면 프롬프트 앞부분 캐시가 깨질 수 있으니, 요청 단위 값은 고정하고 이 항목으로 바꾸라고 문서에 적혀 있다.
- **캐시 비중이 큰 작업일수록 이득이 크다.** 캐시 읽기 단가가 절반이 됐다.

**그대로 둬도 되는 것:** 토큰 단가, 컨텍스트 105만, 최대 출력 12만 8천, 27만 2천 토큰 할증 조건이 같다. OpenAI의 GPT-6 프롬프트 지침은 Astra에서 관찰한 행동을 기준으로 썼다고 밝히고 있어서, 기존 GPT-6 Sol 프롬프트를 지침에 맞춰 바로 고칠 근거는 약하다. 프롬프트는 그대로 두고 모델과 effort부터 바꿔서 잰다.

ChatGPT 구독자는 Work와 Codex에서 쓸 수 있고, 일반 Chat에는 아직 없다. Codex에서 ChatGPT 계정으로 로그인했을 때 `gpt-6.1-sol`이 지원되지 않는다는 오류를 겪었다는 보고도 있는데, 원인은 공식적으로 확인되지 않았다.

---

## Grok 4.6에서 Grok 4.7로 옮길 때

xAI는 깨지는 변경을 발표하지 않았다. 요청 형식은 4.6과 같다. 확인할 것은 응답 형식과 비용이다.

**코드에서 확인할 것**

- **Responses API 응답에 `encrypted_content`가 항상 붙는다.** 대화 기록을 직접 관리한다면 응답의 reasoning 항목을 다음 요청의 `input`에 그대로 넣어 보내야 턴 사이에 추론 맥락이 이어진다고 문서에 적혀 있다. 응답을 로그나 DB에 저장하는 시스템이라면 저장 크기가 늘어난다. Chat Completions는 이 필드가 없어서 영향이 없다.
- **클라우드마다 모델 ID가 다르다.** xAI API는 `grok-4.7`이고, Bedrock은 `us.xai.grok-4.7`, OpenRouter는 `x-ai/grok-4.7`처럼 다르다. 설정을 바꾸기 전에 쓰는 경로의 ID를 확인한다.
- `stop`, `presencePenalty`, `frequencyPenalty`를 함께 보내면 에러가 나는 조건은 4.6과 같다.

**비용에서 확인할 것**

- **같은 effort에서도 작업당 비용이 오른다.** AA 기준 high에서 84%다. 모델 ID만 바꾸면 기본값 high가 그대로 적용되므로 이 증가를 그대로 받는다.
- **effort를 낮춰서 비교한다.** 4.7 low(42점, $1.25)는 4.6 high(44점, $1.48)보다 2점 낮고 16% 싸다. 4.7 medium은 AA가 수치를 공개하지 않았으니 직접 재야 한다. 비용을 유지하면서 옮기려면 4.7 medium과 low를 기존 4.6 high와 비교하는 것이 출발점이다.
- **#57에서 정리한 조건은 그대로다.** `prompt_cache_key`로 대화를 같은 서버에 묶어 캐시 히트를 안정시키고, 프롬프트는 20만 토큰 안에서 요약·압축하며 돌린다. 출력 토큰이 늘었으니 컨텍스트도 더 빨리 쌓인다.

어떤 작업을 옮길지는 앞의 결과로 정한다. 긴 에이전트 루프의 구현 담당으로 Grok 4.6을 쓰고 있었다면, 4.7로 옮기면 비용은 늘고 이 용도의 점수(AutomationBench, 긴 컨텍스트 추론)는 조금 떨어진다. 이 경로는 4.6에 남기는 편이 낫다. 문서·보고서 작성처럼 GDPval과 Briefcase가 재는 작업이라면 4.7로 옮겨 품질 차이를 재 볼 만하다.

---

## 같은 DevDay에 나온 Decisions API

DevDay에서 OpenAI는 새 모델 외에 **Decisions API**도 발표했다. 정해진 질문과 답 후보를 주면 모델이 답을 고르고 확률을 돌려주는 API다. 문서 기준으로 현재 공개 베타이고, 모델은 `gpt-6-luna` 하나만 지원한다. 보도에 따르면 9월 29일 제한된 프리뷰로 시작해 10월 6일 공개 베타로 전환됐다. 일부 모델 트래커는 이것을 "GPT-6 Luna Decisions"라는 별도 모델로 올렸지만, 실제로는 `POST /v1/decisions` 엔드포인트다.

질문 유형은 세 가지다. `predicate`는 참일 확률(0에서 1)을, `choice`는 선택지와 선택지별 확률, confidence를, `score`는 기준표(rubric)에 따른 점수와 확률을 돌려준다. 입력은 텍스트와 이미지를 받는다. 가격은 입력 100만 토큰당 $0.10이고 출력과 캐시 비용은 없다. OpenAI는 Responses API보다 약 10배 빠르다고 밝혔는데, 측정 조건은 공개하지 않았다.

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

이 API는 [Jev 시리즈](/blog/67-jev-system-one/)에서 다룬 판정 모델과 같은 일을 한다. 문장을 생성하지 않고 선택과 확률만 돌려준다는 점이 같다. 차이는 Jev가 판정 전용으로 만든 모델이고, Decisions API는 생성 모델인 Luna 위에 얹은 인터페이스라는 점이다. 가격은 Jev가 입력 100만 토큰당 $0.042로 더 싸고, 이미지 입력은 Decisions API만 받는다. 문서는 질문들이 한 번에 함께 평가되므로 앞 질문의 답에 따라 달라지는 판단은 요청을 나눠야 한다고 적고 있다. confidence 값의 기준선은 라벨이 붙은 예시로 맞추라고 권한다.

이 글의 주제와 이어지는 부분은 비용이다. GPT-6 Sol `none`이나 Luna로 분류·라우팅을 돌리던 경로가 있다면, 이번 마이그레이션 때 Decisions API를 후보에 넣을 수 있다. 출력 비용이 없으니 짧은 답을 많이 받는 작업일수록 차이가 커진다. 다만 공개 베타라서 한도와 GA 시점이 정해지지 않았다. 돈이나 권한이 걸린 판단이라면 기존 경로와 나란히 돌리면서 결과를 비교하는 단계를 먼저 거치는 편이 안전하다.

---

## 짧은 주기 업데이트를 운영에서 다루는 법

GPT-6 Sol은 1주일 만에, Grok 4.6은 6주 만에 후속이 나왔다. 둘 다 단가는 그대로였고, 한쪽은 작업당 비용이 내려가고 다른 쪽은 올랐다. 단가표만 보고는 이 차이를 알 수 없다. 이런 주기에 대응하려면 운영 방식에서 몇 가지를 정해 두는 편이 낫다.

- **모델 ID를 코드에 명시하고, 자동으로 바뀌는 별칭을 쓰지 않는다.** xAI는 `<모델명>-latest` 별칭이 최신 버전을 가리킨다고 문서에 적고 있다. 실제로 10월에 `grok-voice-latest`가 `grok-voice-3.0`을 가리키도록 바뀌면서, 이 별칭을 쓰던 세션은 자동으로 새 모델로 넘어갔다. 텍스트 모델에서 같은 일이 생기면 같은 effort 설정으로 비용이 84% 오르는 변화를 배포 없이 받게 된다. OpenAI는 `gpt-6.1-sol`에 날짜가 붙은 스냅샷을 따로 두지 않았으니, ID 자체를 고정 값으로 쓴다.
- **effort를 명시한다.** 두 회사 모두 effort 단계 이름은 유지했지만, 같은 이름에서 쓰는 토큰은 버전마다 다르다. 기본값에 기대면 이 변화가 그대로 들어온다.
- **회귀 테스트에 작업당 비용을 넣는다.** 성공률만 보면 Grok 4.7은 좋아진 업데이트다. 완료된 작업 하나에 든 비용과 토큰까지 기록해야 비용 증가가 보인다.
- **직전 버전을 폴백으로 남겨 둔다.** GPT-6 Sol과 Grok 4.6은 은퇴 일정이 없다. 다만 GPT-6.1 Sol에서 GPT-6 Sol로 폴백할 때는 effort 값이 호환되지만, 반대로 GPT-6 Sol 설정을 6.1 Sol에 보내면 `none`에서 에러가 난다. 폴백 경로도 테스트에 넣는다.

직접 비교하는 절차는 #75에 쓴 것과 같다. 실제 운영 기록에서 대표 과제 20\~50개를 골라 완료 기준을 정하고, 기존 설정을 기준선으로 잰다. 그다음 모델만 바꾼 결과와 effort까지 바꾼 결과를 따로 잰다. 비용은 실패한 시도까지 포함해 완료된 작업 수로 나눈다. 이번 두 모델에 맞춰 덧붙이면 이렇다.

1. **GPT-6.1 Sol**: 기존 effort, 한 단계 아래, 두 단계 아래를 같이 잰다. 6 Sol max를 쓰던 경로라면 6.1 Sol medium과 xhigh를 둘 다 잰다. `none`을 쓰던 경로는 지연 시간을 별도 지표로 둔다.
2. **Grok 4.7**: 기존 4.6 high를 기준선으로 두고 4.7 high, medium, low를 잰다. 응답의 `usage.reasoning_tokens`로 effort별 토큰이 실제로 얼마나 늘었는지 확인한다.
3. **되돌릴 조건을 미리 정한다.** 예를 들어 "작업당 비용이 기준선보다 30% 넘게 오르면서 성공률이 2%p 미만으로 오르면 유지"처럼 비용과 품질을 함께 기준으로 둔다.

---

## 정리

[#75](/blog/75-opus-5-5-gpt-6-sol/)에서 추가한 확인 항목이 effort별 작업당 비용이었다. 이번 두 업데이트는 그 숫자가 토큰 단가가 그대로인 마이너 업데이트에서도 반대 방향으로 크게 움직인다는 것을 보여준다.

GPT-6.1 Sol로 옮길 때는 `none`과 Chat Completions 도구 호출이 없어졌으므로, 추론을 끄고 도구를 부르던 경로를 Responses API와 `low`로 옮기고 지연 시간을 잰다. 일반 경로는 기존보다 effort를 한두 단계 낮춰 비교한다. Grok 4.7은 요청 형식은 그대로지만 출력 토큰 증가로 비용이 오르므로, 긴 에이전트 루프는 4.6에 남기고 문서·보고서 작성 경로만 effort를 낮춰 4.6 high와 비교한다. 두 모델 모두 ID와 effort를 코드에 고정하고, 업데이트가 나올 때마다 작업당 비용을 다시 재야 한다.

---

*참고: [GPT-6.1 Sol 모델 문서 (OpenAI)](https://developers.openai.com/api/docs/models/gpt-6.1-sol), [GPT-6 Sol 모델 문서 (OpenAI)](https://developers.openai.com/api/docs/models/gpt-6-sol), [Using GPT-6 (OpenAI)](https://developers.openai.com/api/docs/guides/latest-model), [Decisions API 문서 (OpenAI)](https://developers.openai.com/api/docs/guides/decisions), [OpenAI Developers 발표 (X)](https://x.com/OpenAIDevs/status/2104993035507712318), [TechCrunch](https://techcrunch.com/2026/09/29/openai-launches-gpt-6-1-sol-says-it-nearly-matches-gpt-6-astra-and-costs-less/), [The Batch](https://www.deeplearning.ai/the-batch/sol-nearly-eclipses-astra), [Endor Labs](https://www.endorlabs.com/learn/gpt-6-1-sol-on-codex-astra-level-security-a-third-faster-zero-cheating), [Grok 4.7 발표 (xAI)](https://x.ai/news/grok-4-7), [xAI 릴리즈 노트](https://docs.x.ai/developers/release-notes), [xAI 모델·요금표](https://docs.x.ai/developers/models), [xAI reasoning 문서](https://docs.x.ai/developers/model-capabilities/text/reasoning), [Artificial Analysis — GPT-6.1 Sol](https://artificialanalysis.ai/models/releases/gpt-6-1-sol), [GPT-6.1 Sol medium](https://artificialanalysis.ai/models/gpt-6-1-sol-medium), [Grok 4.7](https://artificialanalysis.ai/models/releases/grok-4-7), [Grok 4.6](https://artificialanalysis.ai/models/releases/grok-4-6), [Grok 4.7 분석](https://artificialanalysis.ai/articles/benchmarking-grok-4-7), [GPT-6.1 Sol high vs Grok 4.7](https://artificialanalysis.ai/models/comparisons/gpt-6-1-sol-high-vs-grok-4-7), [GPT-6.1 Sol xhigh vs Grok 4.7](https://artificialanalysis.ai/models/comparisons/gpt-6-1-sol-xhigh-vs-grok-4-7). AA 수치는 2026-10-16 기준(지수 v4.3.2)이다. GPT-6.1 Sol max의 작업당 비용($0.72)은 AA 모델 요약값이다. Grok 4.6 xhigh의 작업당 비용은 AA가 공개하지 않았다. GPT-6.1 Astra 출시 취소 사유는 Wall Street Journal 보도를 인용한 2차 보도 기준이다. Decisions API의 공개 베타 전환일은 보도 기준이다. 캐시 히트율별 비용은 같은 토큰 수를 가정한 계산이다. 이 글의 비교는 공개 자료로 계산한 것이며 직접 API를 호출해 측정하지 않았다.*
