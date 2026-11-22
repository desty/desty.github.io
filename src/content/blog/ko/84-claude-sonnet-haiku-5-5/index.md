---
title: "Claude Sonnet 5.5와 Haiku 5.5: 세 등급 중 무엇을 어디에 쓸까"
summary: "9월 28일 Claude Sonnet 5.5, 10월 7일 Claude Haiku 5.5가 나왔다. Haiku 5.5는 Haiku 4.5보다 토큰 단가가 90% 낮은데 Artificial Analysis 지수는 17점에서 43점으로 올랐다. Sonnet 5.5는 가격이 그대로이고, medium 설정이 Sonnet 5 max보다 점수가 높으면서 작업당 비용은 10분의 1 이하다. 그런데 Opus 5.5까지 세 모델의 effort별 수치를 한 목록에 놓으면 Sonnet 5.5가 가장 싼 선택이 되는 경우는 high 하나뿐이다. 그 아래는 Haiku 5.5가, 그 위는 Opus 5.5가 같은 점수를 더 싸게 낸다. Haiku 5.5의 10만 토큰 요금 기준선이 서브에이전트 설계에 주는 제약, Haiku 4.5와 Sonnet 5에서 옮길 때 고쳐야 하는 항목, 직접 비교하는 절차까지 정리했다."
date: "2026-10-16T11:00:00+09:00"
tags:
  - claude-sonnet-5-5
  - claude-haiku-5-5
  - llm
  - model-release
  - agent-engineering
draft: false
---

[#75](/blog/75-opus-5-5-gpt-6-sol/)에서 Claude Opus 5.5를 다뤘고, 이번에는 그 아래 두 등급을 본다. Anthropic은 9월 28일 **Claude Sonnet 5.5**를, 10월 7일 **Claude Haiku 5.5**를 냈다. 이로써 Claude 5.5 세대는 Opus, Sonnet, Haiku 세 등급이 모두 나왔다.

두 발표는 성격이 다르다. Sonnet 5.5는 가격을 그대로 두고 "같은 일을 더 적은 토큰으로 끝낸다"는 쪽을 앞세웠다. Haiku 5.5는 토큰 단가를 Haiku 4.5의 10분의 1로 내리면서 성능도 크게 올렸다. 이렇게 되면 기존 사용자가 물어야 할 질문이 달라진다. 이전에는 "Sonnet을 쓸까, Opus를 쓸까"였다면, 이제는 "Sonnet이 필요한 작업이 어디에 남아 있나"를 따져야 한다.

이 글은 Anthropic의 발표문, 가격 문서, 마이그레이션 문서와 Artificial Analysis(이하 AA)가 공개한 effort별 지수와 작업당 비용으로 계산했다. #75와 마찬가지로 직접 API를 돌려 측정하지는 않았다. AA 지수(Intelligence Index v4.3.2)는 에이전트 작업, 코딩, 지식, 과학 추론 평가 10개를 가중 평균한 값이고, 작업당 비용은 그 평가에서 실제로 쓴 토큰에 공개 단가를 곱한 값이다. 그러니 숫자는 AA가 고른 과제 기준이고, 마지막 절에 각자의 작업으로 다시 확인하는 절차를 붙였다.

---

## 가격표에서 바뀐 것

100만 토큰당 달러 기준이다.

| 모델 | 입력 | 캐시 읽기 | 출력 | 비고 |
|---|---|---|---|---|
| Claude Opus 5.5 | $4 | $0.20 | $20 | #75에서 다룸 |
| Claude Sonnet 5.5 | $2 | $0.10 | $10 | 캐시 읽기는 10월 7일 $0.20에서 인하 |
| Claude Sonnet 5 | $2 | $0.20 | $10 | |
| Claude Haiku 5.5 (프롬프트 10만 토큰 이하) | $0.10 | $0.01 | $0.50 | |
| Claude Haiku 5.5 (프롬프트 10만 토큰 초과) | $0.50 | $0.05 | $2.50 | 요청 전체에 적용 |
| Claude Haiku 4.5 | $1 | $0.10 | $5 | |

세 가지가 눈에 띈다.

- **Haiku 5.5는 요금표가 두 개다.** 프롬프트가 10만 토큰을 넘으면 그 요청 전체가 다섯 배 비싼 요금으로 계산된다. 가격 문서에 따르면 프롬프트 길이에는 캐시에서 읽은 토큰도 포함된다. 이 기준선은 뒤에서 따로 다룬다.
- **Sonnet 5.5의 캐시 읽기 단가가 Haiku 5.5 발표일에 절반으로 내려갔다.** Anthropic은 Haiku 5.5 발표문에서 "대부분의 에이전트 작업에서 비용이 약 20% 줄어든다"고 밝혔다. 그래서 Sonnet 5.5 출시 직후에 나온 비용 비교 글들은 지금 기준과 숫자가 다르다.
- **Haiku 5.5의 "90% 인하"와 "평균 75% 절감"은 다른 숫자다.** 발표문 각주를 보면 90%는 10만 토큰 이하 요청의 토큰 단가이고, 75%는 Haiku 4.5 실사용 요청 분포(약 90%가 10만 토큰 이하)에 새 토크나이저와 늘어난 토큰 사용량까지 반영한 평균이다.

토크나이저도 짚어야 한다. Haiku 5.5는 Claude 4.7 이후 모델과 같은 토크나이저를 쓰고, 마이그레이션 문서에 따르면 같은 텍스트가 Haiku 4.5보다 **약 30% 많은 토큰**으로 계산된다. 같은 입력 텍스트를 기준으로 하면 단가 인하 효과는 90%가 아니라 87% 정도가 된다. 여기에 thinking이 기본으로 켜지면서 출력 토큰이 늘어나니, 실제 청구액은 작업마다 따로 재야 한다.

---

## Haiku 5.5: 1년 만에 26점

AA 지수로 보면 Haiku 4.5(추론 모드)는 17점에 작업당 $0.28였다. Haiku 5.5는 effort 단계를 처음으로 지원하는데, 단계별 수치는 다음과 같다.

| effort | 지수 | 작업당 비용 |
|---|---|---|
| low | 29 | $0.02 |
| medium (기본값) | 34 | $0.05 |
| high | 38 | $0.08 |
| xhigh | 41 | $0.12 |
| max | 43 | $0.21 |

가장 높은 max에서도 Haiku 4.5보다 작업당 25% 싸고 점수는 26점 높다. AA는 이 숫자에 단서를 두 개 달았다. 하나는 10만 토큰 기준선을 아직 비용 계산에 넣지 않았다는 것이고, 다른 하나는 max에서 작업당 출력 토큰이 약 16만 2천 개로 GPT-6 Luna max(약 5만 개)의 세 배라는 것이다. xhigh에서 max로 올리면 점수는 2점 오르고 토큰은 약 1.8배 늘어난다.

같은 가격대의 경쟁 모델과 비교하면 이렇다. AA 기사 기준으로 GPT-6 Luna max는 38점, Gemini 3.8 Flash는 41점, GLM-5.3 Flash는 42점이다. Terminal-Bench 4.0에서는 Haiku 5.5가 33%로 GLM-5.3 Flash와 같고 Gemini 3.8 Flash(20%)와 Luna(13%)보다 높다. 반면 AutomationBench-AA에서는 35%로 셋(53%에서 60%)보다 낮다. AA는 출시 전 안전 분류기 버그로 거절이 많았던 탓이라며 수정 후 점수가 오를 것으로 본다고 밝혔다. 사실 회상(AA-Omniscience) 정확도도 36%로 Gemini(55%)나 Luna(44%)보다 낮은데, 환각률은 40%로 둘(55%, 77%)보다 낮다. 모르면 모른다고 답하는 경향이 강하다는 뜻이다.

Anthropic 발표문의 벤치마크는 Haiku 4.5와 차이가 더 극적이다.

| 평가 | Haiku 5.5 | Haiku 4.5 | GPT-6 Luna | Sonnet 5.5 |
|---|---|---|---|---|
| Terminal-Bench 4.0 | 39.2% | 0.0% | 16.4% | 70.6% |
| OSWorld 2.1 (오프라인 부분집합) | 72.4% | 15.7% | 48.9% | 83.9% |
| GDPval-AA v2.1 (Elo) | 1620 | 735 | 1437 | 1840 |
| Chartography (도구 없음) | 46.4% | 6.4% | 29.1% | 61.6% |

Haiku 4.5가 사실상 못 하던 터미널 작업과 컴퓨터 사용이 이제 쓸 수 있는 수준이 됐다. Anthropic이 권하는 용도도 이 표와 맞는다. 요약, 컨텍스트 압축, 데이터베이스 조회, 분류 같은 대량 작업, Opus 5.5나 Sonnet 5.5 아래에서 돌리는 코딩 서브에이전트, 실시간 상담과 브라우저 사용이다. 복잡한 에이전트 코딩은 Sonnet 5.5나 Opus 5.5가 낫다고 발표문에 명시돼 있다. 표에서도 Terminal-Bench 점수는 Sonnet 5.5의 절반을 조금 넘는다.

---

## Sonnet 5.5: 같은 가격에 토큰을 덜 쓴다

Sonnet 5.5는 Sonnet 5와 토큰 단가가 같다. Anthropic은 "출력 속도가 30% 이상 빠르고, 작업당 비용은 최대 30% 낮다"고 밝혔다. AA 수치로 보면 효과는 effort를 어떻게 잡느냐에 따라 크게 달라진다.

| effort | 지수 | 작업당 비용 (현재) | 9월 29일 기준 |
|---|---|---|---|
| low | 36 | $0.35 | $0.41 |
| medium | 41 | $0.48 | $0.59 |
| high (API 기본값) | 47 | $0.88 | $1.08 |
| xhigh | 52 | $2.01 | $2.74 |
| max | 56 | $5.46 | $7.60 |

AA에는 Sonnet 5의 max 수치만 남아 있는데, 38점에 작업당 $5.09다. **Sonnet 5.5 medium이 Sonnet 5 max보다 3점 높고 비용은 10분의 1 이하다.** Anthropic 발표문에도 비슷한 주장이 있다. Terminal-Bench 4.0에서 medium이 Sonnet 5의 최고 점수를 작업당 비용 10분의 1 이하로 넘었고, CursorBench 4.0에서는 low만으로 Sonnet 5 최고 점수를 넘었다고 한다.

반대로 max에서는 절감이 없다. 현재 수치로도 Sonnet 5 max보다 7% 비싸고, 출시 직후인 9월 29일 기준으로는 49% 비쌌다. AA는 Sonnet 5.5 max가 작업당 출력 토큰을 약 19만 3천 개 써서, 지금까지 측정한 모델 중 가장 많다고 기록했다. Anthropic 발표문 각주에도 FrontierCode에서 max 점수(46.2%)가 xhigh(52.1%)보다 낮은데, max에서 서브에이전트 코드 리뷰를 추가로 돌리다가 시간 초과나 범위를 벗어난 수정이 생겼기 때문이라고 적혀 있다. **effort를 끝까지 올려도 결과가 좋아진다는 보장이 없다.**

표의 오른쪽 열은 출시 직후 제3자 분석 기사에 인용된 AA 수치다. 모든 단계에서 15%에서 28% 내려갔다. 시점상 10월 7일 캐시 읽기 인하와 겹치지만, AA가 수치를 갱신한 이유를 따로 밝히지는 않았다. 출시 직후 나온 "Sonnet 5.5가 Opus 5.5보다 작업당 비싸다"는 분석들이 이 이전 수치를 쓰고 있다는 점은 알아 둘 만하다.

---

## 세 모델을 한 목록에 놓으면

#75에서 한 것처럼 Opus 5.5까지 세 모델의 effort별 설정을 한 목록에 올리고, 목표 점수마다 그 점수 이상을 내는 가장 싼 설정을 골랐다. Opus 5.5 수치는 medium, high, max가 현재 값이고 low와 xhigh는 #75 작성 시점(9월 24일) 값이다. 비교를 위해 OpenAI 모델도 넣었다.

| 목표 지수 | 가장 싼 설정 | 작업당 비용 | 같은 점수의 다른 선택 |
|---|---|---|---|
| 29까지 | Haiku 5.5 low | $0.02 | |
| 34 | Haiku 5.5 medium | $0.05 | |
| 38 | GPT-6 Luna max | $0.07 | Haiku 5.5 high $0.08 |
| 41 | Haiku 5.5 xhigh | $0.12 | Sonnet 5.5 medium $0.48 |
| 43 | Haiku 5.5 max | $0.21 | GPT-6 Sol high $0.37 |
| 44 | GPT-6 Sol xhigh | $0.53 | |
| 47 | **Sonnet 5.5 high** | $0.88 | |
| 48 | GPT-6 Sol max | $1.06 | |
| 51 | Opus 5.5 medium | $1.34 | |
| 54 | Opus 5.5 high | $1.82 | Sonnet 5.5 xhigh(52점) $2.01 |
| 56 | Opus 5.5 xhigh | $3.46 | Sonnet 5.5 max $5.46 |
| 58 | Opus 5.5 max | $5.98 | |

Anthropic 모델만 놓고 보면 Sonnet 5.5가 가장 싼 선택이 되는 자리는 high(47점) 하나뿐이다.

- **Sonnet 5.5 low와 medium은 Haiku 5.5가 더 싸게 낸다.** Haiku 5.5 high는 38점에 $0.08로 Sonnet 5.5 low(36점, $0.35)보다 점수가 높다. Haiku 5.5 xhigh는 Sonnet 5.5 medium과 같은 41점을 4분의 1 비용에 낸다.
- **Sonnet 5.5 xhigh와 max는 Opus 5.5가 더 싸게 낸다.** Opus 5.5 high는 54점에 $1.82로, 52점에 $2.01인 Sonnet 5.5 xhigh보다 싸고 점수도 높다. 56점은 Opus 5.5 xhigh가 $3.46, Sonnet 5.5 max가 $5.46이다.
- **Haiku 5.5 max에서 Opus 5.5 medium 사이가 Sonnet 5.5의 자리다.** 43점에서 51점 사이에서 Anthropic 모델 중 가장 싼 선택은 Sonnet 5.5 high다.

Hacker News 출시 토론에도 "Opus 5.5 low가 Sonnet medium보다 똑똑하고 싸고 빠른데 Sonnet은 왜 쓰나"라는 댓글이 올라왔다. 현재 AA 수치로는 Opus 5.5 low(42점, $0.55)와 Sonnet 5.5 medium(41점, $0.48)이 비슷하니 이 경험담과 크게 어긋나지 않는다.

다만 이 목록만으로 Sonnet 5.5를 빼라고 결론 내리기는 이르다. 이유가 셋 있다.

1. **AA 지수는 에이전트 코딩의 비중이 작다.** Anthropic 발표문에서 Sonnet 5.5는 Terminal-Bench 4.0에서 70.6%로 Opus 5.5(66.4%)보다 높고, 출시 당일 분석 기사(beri.net)가 인용한 AA 측정에서도 Terminal-Bench 4.0은 64% 대 60%로 Sonnet 5.5가 앞섰다. 터미널 중심의 코딩 에이전트라면 지수 순위와 다른 결과가 나올 수 있다.
2. **AA 비용에는 Haiku 5.5의 10만 토큰 기준선이 빠져 있다.** 긴 컨텍스트를 쌓는 에이전트 루프라면 Haiku 5.5의 실제 비용이 표보다 높다.
3. **속도와 지연이 다르다.** AA 측정에서 출력 속도는 Haiku 5.5가 초당 180에서 240토큰, Sonnet 5.5가 110에서 140토큰이다. 출시 당시 비교 기사에서 Opus 5.5 max는 초당 약 95토큰이었다. 사람이 기다리는 대화형 작업이면 이 차이가 비용보다 클 수 있다.

---

## Haiku 5.5의 10만 토큰 기준선

Haiku 5.5를 서브에이전트로 쓸 때 가장 먼저 설계에 넣어야 할 조건이다. 프롬프트가 10만 토큰을 넘으면 입력, 캐시 읽기, 캐시 쓰기, 출력 단가가 모두 다섯 배가 되고, 요청 하나 단위로 계산된다. 캐시 히트율 90%, 출력 2천 토큰인 한 턴을 프롬프트 길이만 바꿔 계산했다(캐시 쓰기 비용 제외).

| 프롬프트 길이 | Haiku 5.5 | Sonnet 5.5 | 비율 |
|---|---|---|---|
| 9만 9천 토큰 | $0.0029 | $0.0487 | 16.9배 |
| 10만 1천 토큰 | $0.0146 | $0.0493 | 3.4배 |

프롬프트가 2천 토큰 늘었을 뿐인데 Haiku 5.5의 한 턴 비용은 다섯 배가 된다. 그래도 기준선을 넘은 Haiku 5.5가 Sonnet 5.5보다 3.4배 싸다. 기준선을 넘었다고 바로 모델을 바꿀 이유는 없지만, 대화를 길게 쌓는 서브에이전트라면 청구액이 예상보다 크게 나온다.

설계에서는 이렇게 대응할 수 있다. 이 부분은 가격 문서와 마이그레이션 문서에서 끌어낸 필자의 제안이다.

- **서브에이전트의 컨텍스트를 10만 토큰 아래로 관리한다.** Haiku 5.5는 서버 측 컨텍스트 압축(compaction)과 도구 결과 정리(context editing)를 지원한다. 압축이 시작되는 기준 토큰 수를 10만 토큰보다 낮게 잡으면 된다. 압축 기본 기준값은 15만 토큰이라 그대로 두면 기준선을 넘는다.
- **이전 턴의 thinking 블록이 입력 토큰을 늘린다.** 마이그레이션 문서에 따르면 Haiku 4.5는 마지막 턴의 thinking만 컨텍스트에 남겼지만, Haiku 5.5는 이전 턴 것도 모두 남긴다. 긴 도구 호출 루프에서는 이 몫이 기준선에 빨리 닿게 만든다. thinking 블록 정리(context editing의 `clear_thinking` 전략)를 같이 검토한다.
- **큰 이미지는 토큰이 더 든다.** Haiku 5.5는 고해상도 이미지 처리 단계를 쓴다. 문서 예시로 2000×1500 픽셀 이미지는 Haiku 4.5보다 약 2.5배 많은 토큰으로 계산된다. 스크린샷을 많이 넣는 브라우저 작업이라면 기준선에 더 빨리 닿는다.

---

## 서브에이전트와 단계적 라우팅 설계

세 등급이 같은 세대로 갖춰지면서, 작업을 등급별로 나누는 설계를 다시 볼 때가 됐다. Anthropic이 Haiku 5.5 발표에서 내세운 구도는 "Opus 5.5나 Sonnet 5.5가 계획하고, Haiku 5.5가 대량 작업을 맡는다"이다. Cognition(Devin)은 Haiku 5.5가 FrontierCode 1.1에서 58.4%로 Sonnet 5를 작업당 약 8분의 1 비용으로 앞섰다며 Opus 아래 보조 모델로 권했다. 이는 공급사 쪽 평가다.

이 구도를 실제로 짤 때 확인할 것이 있다.

**모델을 올려 보낼 때만 추론이 이어진다.** 5.5 세대부터 thinking 블록이 모델과 대화에 묶인다. 공식 문서에 정리된 읽기 관계는 다음과 같다.

| 이전 모델 | 다음 모델 | 이전 thinking 블록 |
|---|---|---|
| Haiku 5.5 | Sonnet 5.5, Opus 5.5 | 읽음 (Claude API, Google Cloud) |
| Sonnet 5.5 | Opus 5.5 | 읽음 (Claude API, Google Cloud) |
| Sonnet 5.5, Opus 5.5 | Haiku 5.5 | 버려짐 |
| Sonnet 5.5 | Sonnet 5 (거절 폴백 포함) | 버려짐 |
| Haiku 4.5, Sonnet 5 | Haiku 5.5, Sonnet 5.5 | 읽음 |

Haiku 5.5로 먼저 처리하다가 어려우면 Sonnet 5.5나 Opus 5.5로 넘기는 단계적 라우팅에서는 앞서 한 추론이 이어진다. 반대로 내려 보내거나 다른 세대로 넘기면 요청은 성공하지만 앞의 추론 없이 진행된다. 에러가 나지 않으니 품질 저하로만 드러난다. Amazon Bedrock에서는 위로 올려도 읽지 못한다.

**캐시는 모델마다 따로 쌓인다.** 한 대화를 여러 모델로 옮기면 모델을 바꿀 때마다 캐시를 새로 만든다. Anthropic 비용 최적화 문서는 여러 모델을 잇는 라우팅을 만들기 전에 "가장 좋은 모델의 effort를 낮춰 보는 방법을 먼저 재라"고 권한다. 대화가 길고 캐시 비중이 큰 작업이라면 Opus 5.5 low 하나로 도는 쪽이 싸게 나올 수 있다. 짧고 독립적인 작업을 대량으로 나눠 주는 구조라면 Haiku 5.5 서브에이전트가 유리하다.

**effort 기본값이 모델마다 다르다.** Opus 5.5와 Haiku 5.5는 `medium`, Sonnet 5.5는 API에서 `high`가 기본값이다. Claude Code와 Claude 앱은 Sonnet 5.5를 `medium`으로 돌린다. effort를 생략한 채 세 모델을 비교하면 서로 다른 effort를 비교하게 된다. 라우터나 A/B 테스트 코드에서는 effort를 항상 명시한다.

**Haiku 5.5에는 서버 측 거절 폴백이 없다.** Sonnet 5.5는 `fallbacks: "default"`를 켜면 사이버 보안(`cyber`)과 AI 모델 개발 지원(`frontier_llm`) 분류로 거절된 요청을 Sonnet 5에서 다시 돌린다. Haiku 5.5는 `fallbacks`를 보내면 거절이 그대로 유지되거나 400이 난다. 서브에이전트가 거절하면 상위 에이전트가 직접 처리하거나 프롬프트를 바꿔 다시 보내는 경로를 코드에 둬야 한다. Haiku 4.5에는 이런 분류기가 없었으니 기존 코드에는 거절 처리가 아예 없을 가능성이 높다.

---

## Haiku 4.5에서 Haiku 5.5로 옮길 때

마이그레이션 문서는 "기존 Haiku 4.5 프롬프트는 대부분 그대로 잘 동작한다"고 하지만, 요청 형식은 Sonnet이나 Opus를 옮길 때보다 많이 바뀐다. Haiku 4.5를 쓰던 코드는 대개 thinking 없이 짧은 출력을 받는 대량 처리 경로다. 그래서 이번 변경에 더 많이 걸린다.

흔한 예로 분류 경로를 보자. 아래는 필자가 만든 예시다.

```python
# Haiku 4.5에서 쓰던 분류 요청
response = client.messages.create(
    model="claude-haiku-4-5",
    max_tokens=10,
    temperature=0,
    messages=[
        {"role": "user", "content": f"긍정/부정/중립 중 하나로 분류: {text}"},
        {"role": "assistant", "content": "답:"},  # prefill
    ],
)
label = response.content[0].text.strip()
```

이 코드는 Haiku 5.5에서 네 군데가 걸린다. `temperature=0`은 400이다. 마지막 assistant 턴(prefill)도 400이다. 이 둘을 고쳐도 thinking이 기본으로 켜져 있어서 `max_tokens=10`을 thinking이 다 쓰고 텍스트 없이 끝날 수 있다. 그리고 응답이 `thinking` 블록으로 시작할 수 있으니 `content[0]`을 답으로 읽으면 안 된다.

```python
# Haiku 5.5용으로 고친 요청
response = client.messages.create(
    model="claude-haiku-5-5",
    max_tokens=1024,                      # thinking 몫까지 여유를 둔다
    output_config={
        "effort": "low",                  # 단순 분류는 low부터
        "format": {                       # prefill 대신 structured outputs
            "type": "json_schema",
            "schema": {
                "type": "object",
                "properties": {"label": {"type": "string", "enum": ["긍정", "부정", "중립"]}},
                "required": ["label"],
                "additionalProperties": False,
            },
        },
    },
    messages=[{"role": "user", "content": f"다음 문장을 분류해 줘: {text}"}],
)
label = next(b.text for b in response.content if b.type == "text")
```

**반드시 고쳐야 하는 것** (모두 400이나 응답 형식 변화로 드러난다)

- `thinking: {type: "enabled", budget_tokens: N}`은 400이다. `{type: "adaptive"}`로 바꾸거나 필드를 지우고 `output_config.effort`로 조절한다.
- `temperature`, `top_p`, `top_k`를 지운다. 기본값이 아닌 값은 모두 400이다. Python SDK 1.0 이상에서는 이 인자 자체가 `TypeError`를 낸다.
- assistant prefill을 지운다. 형식을 강제하려던 것이면 structured outputs나 enum 필드가 있는 도구로 바꾼다. **Amazon Bedrock에서는 Haiku 5.5에 structured outputs가 없다.** Bedrock이라면 프롬프트로 형식을 지정하고 코드에서 검증한다.
- 응답 블록을 위치가 아니라 `type`으로 읽는다. thinking 블록은 내용이 비어 있어도 지우지 말고 그대로 돌려보낸다.
- `stop_reason: "refusal"`을 처리한다. Haiku 4.5에는 없던 거절이다.
- 컴퓨터 사용은 Claude API와 Google Cloud에서 `computer_toolset_20260801`로 옮긴다. Bedrock에서는 `computer_20251124`와 해당 베타 헤더를 쓴다.
- 대화 기록을 중간에 수정하는 하네스라면 추가만 하는 구조로 바꾼다. 2026년 8월 31일 이후 만든 계정은 수정된 기록에 thinking 블록을 다시 보내면 400이다.

**설정에서 다시 볼 것**

- **effort를 정한다.** Haiku 4.5에는 effort가 없었으니 옮겨 올 값이 없다. 문서는 대화와 단순 대량 작업은 `low`, 대부분의 작업은 `medium`, 지식 작업과 엄격한 지시 준수는 `high`를 권한다. 앞의 AA 표처럼 단계마다 비용이 두 배 가까이 뛰니 두세 단계를 재 보고 고른다.
- **토큰 수를 다시 센다.** 같은 텍스트가 약 30% 많은 토큰이 된다. Haiku 4.5 기준으로 잡은 `max_tokens`, 컨텍스트 예산, 비용 대시보드를 모두 다시 맞춘다.
- **짧은 `max_tokens`를 늘리거나 effort를 낮춘다.** thinking도 `max_tokens`에 포함된다.
- **검색 도구를 쓰면 오늘 날짜를 준다.** 문서에 따르면 시스템 프롬프트나 검색 도구 설명에 날짜를 넣어야 최근 검색 결과를 근거로 답한다. `low` effort나 긴 시스템 프롬프트에서는 어떤 사실을 검색해야 하는지 적은 문단을 추가하라고 권한다.
- **긴 에이전트 프롬프트에서 low로 돌리면 일찍 멈출 수 있다.** 문서는 이때 "요청한 일이 다 끝날 때까지 계속하라"는 지시문을 권하고, low에서 medium으로 올리면 조기 중단이 절반으로 줄었지만 출력 토큰은 두 배 넘게 늘었다고 적었다.
- **Priority Tier는 지원하지 않는다.** Haiku 4.5에 Priority Tier를 약정해 둔 조직은 용량 계획을 따로 세운다.

**그대로 둬도 되는 것:** 기존 `max_tokens` 값은 유효하고 최대치가 6만 4천에서 12만 8천으로 늘었다. 컨텍스트는 20만에서 100만 토큰이 됐다. 다만 10만 토큰을 넘는 순간 요금이 바뀐다는 점은 앞에서 본 대로다. 캐시 최소 길이는 4,096토큰에서 512토큰으로 크게 내려갔다. Haiku 4.5에서는 짧아서 캐시되지 않던 시스템 프롬프트도 이제 캐시되니, 대량 분류처럼 같은 지시문을 반복하는 경로라면 캐시 지점(`cache_control`)을 다시 걸어 볼 만하다.

참고로 Haiku 4.5의 은퇴 예정일은 "2026년 10월 15일 이후"로 공지돼 있었고, 10월 16일 현재 아직 지원 중단(deprecated) 공지는 없다. Anthropic은 은퇴 최소 60일 전에 알린다고 밝히고 있으니 당장 막히지는 않지만, 옮길 계획은 세워 둘 시점이다.

---

## Sonnet 5에서 Sonnet 5.5로 옮길 때

Sonnet 5.5 마이그레이션 문서에는 깨지는 변경이 다섯 가지 있다. 셋은 #75에서 본 Opus 5.5와 같다(도구 강제 호출 금지, thinking 블록의 모델·대화 묶임, 컴퓨터 사용 도구 버전). 다른 둘은 Sonnet 5.5에만 있다.

**반드시 고쳐야 하는 것**

- **`thinking: {type: "disabled"}`가 400이다.** 대신 새로 생긴 `{type: "between_tools"}`를 쓴다. 미리 생각하지 않고, 도구 호출 사이에 쓰는 짧은 진행 메모만 thinking 블록으로 돌려준다. 다만 문서는 먼저 adaptive thinking을 `low` effort로 시험해 보라고 권한다. `low`에서는 단순한 요청에 대부분 생각을 건너뛴다.

```python
# Sonnet 5: thinking을 끄고 쓰던 경로
client.messages.create(model="claude-sonnet-5", thinking={"type": "disabled"}, ...)

# Sonnet 5.5: 1순위, adaptive + low. 지연과 품질을 재 본다
client.messages.create(model="claude-sonnet-5-5", output_config={"effort": "low"}, ...)

# Sonnet 5.5: thinking을 꼭 꺼야 하는 경로
client.messages.create(
    model="claude-sonnet-5-5",
    thinking={"type": "between_tools"},   # 다른 필드를 같이 넣으면 400
    output_config={"effort": "high"},     # xhigh, max와 함께 쓰면 400
    ...,
)
```

  `between_tools`는 Sonnet 5.5만 받는다. 거절 시 다른 모델로 같은 요청을 다시 보내는 라우터나 재시도 코드가 있다면, 다시 보내기 전에 이 값을 빼야 한다. 그대로 보내면 400이다.
- **advisor 도구의 조언 모델 조합이 줄었다.** Sonnet 5.5가 실행 모델이면 Opus 4.8, Opus 4.7, Sonnet 5는 조언 모델로 쓸 수 없다. Opus 5 이상이나 Sonnet 5.5로 바꾸고, 조언 내용이 암호화돼서 응답에서 읽을 수 없다는 점도 감안한다.
- **도구 강제 호출(`tool_choice`의 `any`, `tool`)이 400이다.** `auto`와 `strict: true`로 바꾸고 프롬프트로 유도한 뒤, 호출이 실제로 있었는지 확인한다.
- **대화 기록을 고치면 thinking 블록이 무효가 된다.** Opus 5.5와 같은 조건이다.
- **거절 분류가 다섯 개로 늘었다.** `cyber`, `bio`, `frontier_llm`, `reasoning_extraction`, `general_harms`. 서버 측 폴백은 앞의 두 개(`cyber`, `frontier_llm`)만 Sonnet 5로 다시 돌린다. "생각을 응답에 적어라"처럼 추론 과정을 본문에 쓰게 하는 지시문은 `reasoning_extraction` 거절을 부르니 지운다.

**설정에서 다시 볼 것**

- **effort를 다시 정한다.** 기본값은 `high` 그대로지만 단계가 재조정돼서, 같은 이름의 effort가 Sonnet 5와 같은 양을 생각하지 않는다. 문서는 에이전트 코딩과 여러 단계의 도구 사용은 `medium`, 대화·분류·추출·검색은 `low`에서 시작하라고 권한다. 앞의 AA 표에서 Sonnet 5.5가 가장 싼 선택이 된 자리는 high였다. 지금 API 기본값으로 돌리고 있다면 medium과 high를 둘 다 재 본다.
- **"생각을 줄이라"는 프롬프트 대신 effort를 낮춘다.** 문서에 따르면 medium 이상에서는 인사말에도 짧게 생각하며, 시스템 프롬프트로 줄이라고 해도 거의 효과가 없다.
- **도구 호출 사이의 설명이 thinking 블록으로 온다.** `text` 블록만 보여주는 UI는 긴 작업 동안 조용해진다. `display: "updates"`(베타)를 켜거나 `between_tools`를 쓴다.
- **Sonnet 5에서 쓰던 우회 지시문을 지운다.** 문서는 거절을 피하려는 문구, 도구 호출 재시도 장치, "게으르게 굴지 마라" 같은 지시를 지우고 평가부터 다시 돌리라고 권한다. 반대로 "도구는 꼭 필요할 때만 써라" 같은 문장은 글자 그대로 따르니 지운다.
- **low effort 코딩 에이전트에는 검증 지시를 추가한다.** low에서는 테스트나 빌드를 돌리지 않고 완료라고 보고하는 경우가 있다고 문서에 적혀 있다.
- **대화형 세션에서는 task budget을 쓰지 않는다.** 예산 카운트다운이 도구 결과마다 시스템 메시지로 붙어서, 사용자가 중간에 보낸 말을 프롬프트 인젝션으로 오해할 수 있다고 한다.
- **레이트 리밋을 따로 확인한다.** Sonnet 5.5는 Sonnet 5와 별도의 한도를 쓴다.

**그대로 둬도 되는 것:** 토큰 단가, 토크나이저, 1M 컨텍스트, 12만 8천 출력이 Sonnet 5와 같다. 토큰 수를 다시 셀 필요는 없다. 캐시 최소 길이는 1,024토큰에서 512토큰으로 내려가서, 전에는 캐시되지 않던 짧은 프롬프트도 캐시된다.

---

## 내 작업으로 확인하는 방법

이 글의 비교는 모두 AA 과제와 공식 문서 기준이다. 아래는 제안하는 절차이고, 직접 돌려 보지는 않았다.

1. **경로별로 나눈다.** 대량 분류·추출, 서브에이전트, 사람이 기다리는 대화, 코딩 에이전트처럼 작업 성격별로 대표 과제를 20개에서 50개씩 고르고 완료 기준을 정한다.
2. **지금 설정을 기준선으로 잰다.** 성공률, 완료된 작업당 비용, 응답 시간(첫 토큰까지 시간 포함), 사람이 개입한 횟수를 기록한다.
3. **모델만 바꿔서 잰다.** effort를 반드시 명시한다. Haiku 4.5 경로라면 Haiku 5.5 low와 medium을, Sonnet 5 경로라면 Sonnet 5.5 medium과 high를 잰다.
4. **한 등급 아래와 위를 같이 잰다.** Sonnet 경로라면 Haiku 5.5 high·xhigh와 Opus 5.5 low·medium을 같이 돌린다. 앞의 목록대로라면 Sonnet 5.5 low·medium 경로는 Haiku 5.5로, xhigh·max 경로는 Opus 5.5로 옮길 후보다.
5. **Haiku 경로는 프롬프트 길이 분포를 같이 본다.** 요청 중 몇 %가 10만 토큰을 넘는지 세고, 넘는 요청은 높은 요금으로 계산한다.
6. **되돌릴 조건을 정한다.** 예를 들어 "성공률이 기준선보다 2%p 넘게 떨어지면 유지" 같은 기준을 미리 정해 둔다.

예를 들어 Sonnet 5를 API 기본값(high)으로 돌리는 고객 상담 에이전트라면, 3단계에서 Sonnet 5.5 medium을, 4단계에서 Haiku 5.5 high를 같이 잰다. Haiku 5.5 high에서 품질이 유지되면 AA 기준 작업당 비용은 Sonnet 5.5 medium의 6분의 1 수준이다. 상담 대화는 대개 10만 토큰 아래이고, Anthropic도 실시간 상담을 Haiku 5.5의 용도로 꼽았다. 품질이 모자라면 Sonnet 5.5 medium으로 옮기고, 이때도 effort를 명시한다.

---

## 정리

Claude 5.5 세대의 세 등급을 AA 수치로 한 목록에 놓으면 Sonnet 5.5가 가장 싼 선택이 되는 자리는 high 하나뿐이고, 그 아래 점수는 Haiku 5.5가, 그 위 점수는 Opus 5.5가 더 싸게 낸다. 반면 Terminal-Bench처럼 에이전트 코딩을 재는 평가에서는 Sonnet 5.5가 Opus 5.5보다 높았으니, 코딩 에이전트는 지수 순위만 보지 말고 직접 재 봐야 한다.

실무에서 먼저 할 일은 셋이다. 모든 요청에 effort를 명시한다. Haiku 4.5 경로는 샘플링 파라미터 제거, prefill 제거, 블록 `type` 기반 응답 읽기, 짧은 `max_tokens` 상향부터 고친다. Haiku 5.5를 서브에이전트로 쓴다면 프롬프트가 10만 토큰을 넘지 않도록 압축 기준을 낮춘다. [#75](/blog/75-opus-5-5-gpt-6-sol/)에서 본 effort별 작업당 비용에 이번에는 등급별 자리가 더해졌다.

---

*참고: [Introducing Claude Sonnet 5.5 (Anthropic, 2026-09-28)](https://www.anthropic.com/news/claude-sonnet-5-5), [Introducing Claude Haiku 5.5 (Anthropic, 2026-10-07)](https://www.anthropic.com/news/claude-haiku-5-5), [Pricing (Claude 문서)](https://platform.claude.com/docs/en/about-claude/pricing), [Claude Haiku 5.5 migration guide](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide), [Migration guide (Claude 문서)](https://platform.claude.com/docs/en/about-claude/models/migration-guide), [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [Artificial Analysis: Anthropic has released Claude Haiku 5.5](https://artificialanalysis.ai/articles/claude-haiku-5-5), [AA: Claude Sonnet 5.5](https://artificialanalysis.ai/models/releases/claude-sonnet-5-5), [AA: Claude Haiku 5.5](https://artificialanalysis.ai/models/releases/claude-haiku-5-5), [AA: Claude Sonnet 5](https://artificialanalysis.ai/models/claude-sonnet-5), [AA: Claude 4.5 Haiku (Reasoning)](https://artificialanalysis.ai/models/claude-4-5-haiku-reasoning), [AA: Claude Opus 5.5](https://artificialanalysis.ai/models/claude-opus-5-5), [AA: GPT-6 Luna](https://artificialanalysis.ai/models/gpt-6-luna), [Latent Space AINews: Claude Haiku 5.5](https://www.latent.space/p/ainews-claude-haiku-55-better-than), [Claude Sonnet 5.5 vs Opus 5.5 cost per task (beri.net, 2026-09-28)](https://www.beri.net/article/claude-sonnet-5-5-vs-opus-5-5-cost-per-task-matched-score-effort-between-tools-migration), [Hacker News 토론](https://news.ycombinator.com/item?id=49881850). AA 수치는 2026-10-16 기준(지수 v4.3.2)이고, "9월 29일 기준" 열은 beri.net 기사가 인용한 AA 수치다. Opus 5.5 low와 xhigh, GPT-6 Sol 수치는 #75 작성 시점(2026-09-24) 값이다. AA의 Haiku 5.5 비용에는 10만 토큰 초과 요금이 반영되지 않았다. 10만 토큰 기준선 계산은 공개 단가로 한 필자의 계산이며 캐시 쓰기 비용을 뺐다. 마이그레이션 항목은 Anthropic 공식 마이그레이션 문서를 따랐다. 이 글의 비교는 공개 자료로 계산한 것이며 직접 API를 호출해 측정하지 않았다.*
