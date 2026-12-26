---
title: "Gemini 4 원소 라인업 정리: Carbon·Neon·Hydrogen 합류와 12월 정가 전환 뒤에 바꿀 것"
summary: "12월 1일이면 Gemini 4 Argon의 출시 할인이 끝나 API 단가가 두 배가 된다. 11월에 나온 Neon은 medium으로만 돌려도 Artificial Analysis 지수가 Argon보다 2점 높고 작업당 비용은 절반이 안 된다. 더 가벼운 Hydrogen도 xhigh로 올리면 Argon을 앞선다. 그래서 평소 작업은 Neon, 반복 작업은 Hydrogen으로 나누고 Carbon은 Neon으로 풀리지 않는 문제에만 써 보는 편이 낫다. 옮길 때는 기본 thinking_level이 high로 바뀌는 점을 조심해야 한다. 모델 이름만 바꾸면 생각이 길어져 비용이 오를 수 있다. Argon과 3.8 Flash에서 옮기는 방법과 Google AI Pro 구독자가 5시간·주간 한도를 아껴 쓰는 방법을 함께 적었다."
date: "2026-11-29T13:30:00+09:00"
updated: "2026-12-25T15:33:00+09:00"
tags:
  - gemini
  - gemini-4
  - google-ai-pro
  - antigravity
  - llm
  - model-release
  - agent-engineering
draft: false
---

10월에 [#83](/blog/83-gemini-4-argon/)을 쓸 때 Gemini 4는 Argon 하나뿐이었다. 그래서 고민도 단순했다. 쓰던 3.8 Flash에 머물지, Argon으로 올라갈지만 정하면 됐다. 그런데 11월 들어 Google이 Carbon, Hydrogen, Neon을 연달아 내놓으면서 선택지가 넷으로 늘었다.

게다가 12월 1일이면 Argon과 Carbon의 출시 할인이 끝나 API 단가가 두 배가 된다. 한 달 전에는 Argon이 무난한 선택이었는데, 새 모델과 오른 가격을 함께 놓고 보면 이야기가 달라진다. 정가로 돌아간 Argon은 더 새롭고 점수도 높은 Neon보다 비싸다.

그래서 네 모델 중 무엇을 써야 하는지, 지금 쓰는 코드는 어디를 고쳐야 하는지, 월 $19.99짜리 Google AI Pro 구독자는 한도 안에서 어떻게 나눠 쓰면 좋은지 따져 봤다. API를 직접 돌려 잰 것은 아니고 Google의 요금표와 모델 카드, Artificial Analysis(이하 AA)의 측정치로 계산했다.

## 12월 1일이 지나면 Argon이 애매해진다

먼저 가격부터 보자. 모델 이름 옆은 출시일이고, 가격은 입력 / 캐시 읽기 / 출력 순으로 100만 토큰당 단가다.

| 모델 | 11월 30일까지 | 12월 1일부터 | 기본 `thinking_level` |
|---|---|---|---|
| Hydrogen (11월 12일) | 할인 없음 | $1.50 / $0.075 / $7.50 | `high` |
| Neon (11월 18일) | 할인 없음 | $3.00 / $0.15 / $15.00 | `high` |
| Argon (10월 13일) | $2.00 / $0.10 / $10.00 | $4.00 / $0.20 / $20.00 | `medium` |
| Carbon (11월 10일) | $2.00 / $0.10 / $10.00 | $4.00 / $0.20 / $20.00 | `high` |
| 3.8 Flash (9월 2일) | $0.75 / $0.075 / $3.75 | 1월 1일부터 $1.50 / $0.15 / $7.50 | `medium` |

할인 중에는 Argon이 Neon보다 쌌다. 12월부터는 반대로 Argon이 3분의 1 더 비싸고, 최상위 모델인 Carbon과 같은 값이 된다. 3.8 Flash도 1월에 할인이 끝나면 Hydrogen과 단가가 같아진다.

비싼 만큼 잘하면 괜찮겠지만 그렇지도 않다. AA가 잰 지능 지수와 작업당 비용을 정가 기준으로 놓으면 이렇다.

| 모델과 `thinking_level` | AA 지능 지수 | 작업당 비용 |
|---|---|---|
| 3.8 Flash `high` | 41 | $1.24 (1월부터 $2.48) |
| Hydrogen `high` | 51 | $1.87 |
| Argon `high` | 53 | $3.98 (11월까지 $1.99) |
| Hydrogen `xhigh` | 54 | $3.16 |
| Neon `medium` | 55 | $1.90 |
| Neon `high` | 60 | $3.74 |
| Carbon `high` | 60 | $7.76 |
| Neon `xhigh` | 61\~62 | $6.44\~$6.86 |

Neon을 `medium`으로만 돌려도 Argon보다 2점 높은데 비용은 절반이 안 된다. 같은 돈을 쓸 생각이면 Neon `high`로 60점을 받을 수 있다. 아래 등급인 Hydrogen도 `xhigh`로 올리면 Argon을 앞선다. 위아래가 모두 더 나은 조건이니 새로 시작하는 작업에 Argon을 고를 이유는 거의 없다. Google도 Neon을 내면서 Gemini 앱의 모델 메뉴에서 Argon을 빼기 시작했다.

## 가장 비싼 Carbon은 언제 쓰나

표에는 이상한 점이 하나 더 있다. 최상위 모델이라는 Carbon이 Neon과 점수는 같은데 비용은 두 배가 넘는다. Neon은 Carbon에서 파생해 속도와 토큰 효율을 다듬은 모델인데, AA의 과제에서는 원본의 장점이 드러나지 않은 것이다.

코딩에서도 차이가 크지 않다. 터미널 작업을 재는 Terminal-Bench에서 Carbon과 Neon은 똑같이 65.2%를 받았다. 4.0과 4.1로 버전이 달라 정확한 비교는 아니지만, 같은 평가 4.0에서 57.4%에 그쳤던 Argon의 약점을 두 모델이 메웠다는 정도는 알 수 있다.

그러니 평소 작업은 Neon으로 시작하고, Neon을 `xhigh`까지 올려도 풀리지 않는 문제에만 Carbon을 써 보는 순서가 맞다고 본다. 아키텍처를 통째로 다시 설계하거나 취약점을 찾는 일처럼 오래 추론해야 하는 작업이 후보다. [#92](/blog/92-claude-fable-5-2/)에서 본 Opus 5.5와 Fable 5.2의 관계와 비슷하다.

## API로 쓰고 있다면 무엇을 고칠까

옮기기 전에 꼭 확인할 것이 하나 있다. Argon과 3.8 Flash는 `thinking_level`의 기본값이 `medium`이지만 Hydrogen과 Neon은 `high`다. 모델 이름만 바꾸면 모델이 전보다 오래 생각하고, 그만큼 출력 토큰 비용이 늘어난다. 싸게 쓰려고 옮겼다가 청구액이 오를 수 있으니 값을 직접 적어 두자.

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="로그에서 실패한 요청 원인을 분류해 줘...",
    generation_config={
        "thinking_level": "medium",  # 생략하면 high로 동작한다
    },
)
```

3.8 Flash를 쓰고 있다면 Hydrogen으로 옮기면 된다. 1월부터는 단가가 같은데 `high`끼리 비교한 지수는 10점 높고, 캐시 읽기는 절반 값이다. 지금 성능으로 충분하다면 `medium`이 3.8 Flash `high`와 비슷한 점수대다. 다만 `caches.create`나 `cached_content`로 캐시를 직접 만들던 코드는 지워야 한다. Gemini 4는 앞부분이 같은 프롬프트를 자동으로 캐시하므로, 시스템 프롬프트와 참조 문서처럼 바뀌지 않는 내용을 맨 앞에 두면 된다. 최소 길이는 4,096토큰이고 Cloud에서는 6,144토큰이다.

Argon에서 Neon으로 가는 길은 더 짧다. API 형식이 같아서 모델 ID와 `thinking_level`만 바꾸면 된다. `medium`부터 시작하면 할인받던 시절의 Argon `high`와 비슷한 비용으로 조금 더 높은 점수를 얻는다.

예외는 Argon의 낮은 환각률을 보고 고른 경우다. Argon은 모르면 답을 미루는 성향이 있어서, 법률이나 감사처럼 틀린 답이 더 위험한 업무에 맞춰 검증까지 끝낸 팀도 있을 것이다. 그렇다면 지수가 높다는 이유만으로 바꾸지 말고, 같은 평가셋에서 Neon이 모르는 문제를 얼마나 솔직하게 넘기는지부터 확인하는 편이 안전하다.

## AI Pro 구독자는 한도를 어떻게 아낄까

구독자는 토큰값을 직접 내지 않는 대신 5시간 한도와 주간 한도를 신경 써야 한다. 새 모델이 열렸다고 Neon `high`나 Carbon을 기본으로 켜 두면 정작 필요할 때 한도가 떨어지기 쉽다.

가장 효과가 큰 방법은 `Medium`을 기본으로 두는 것이다. Neon을 `medium`에서 `high`로 올리면 점수는 5점 오르지만 작업당 비용은 두 배가 된다. 구독 한도가 API 비용과 똑같은 비율로 줄어든다고 단정할 수는 없어도, 많이 생각할수록 많이 쓴다는 점은 같다. `High`는 `Medium`으로 풀리지 않는 버그를 만났을 때만 잠깐 올리면 된다.

Antigravity에서 코딩할 때는 설계와 반복 작업을 나누는 것도 좋다. 어떻게 만들지 정하는 처음 몇 턴은 Neon에 맡기고, 파일을 찾고 테스트를 돌리고 린트 오류를 고치는 나머지는 Hydrogen으로 내린다. 서브에이전트도 Hydrogen으로 지정해 둘 만하다.

로컬 파일이 필요 없는 일은 Gemini 웹 앱에서 먼저 하자. 웹 앱과 Antigravity는 한도를 따로 세기 때문에, 긴 논문 요약이나 자료 조사를 웹에서 끝내고 결론만 가져오면 코딩에 쓸 한도가 남는다. 터미널에서 구독 한도로 쓰려면 예전 `gemini-cli` 대신 `agy`를 설치해야 한다.

마지막으로 한 대화를 너무 길게 끌지 않는 것이 좋다. [#90](/blog/90-token-saving-tools/)에서 봤듯 코딩 에이전트가 쓰는 토큰은 대부분 지난 대화를 다시 읽는 데 들어간다. 100만 토큰까지 들어간다고 해서 다 채울 필요는 없다. 할 일이 바뀌면 `/compact`로 줄이거나 새 대화를 여는 편이 낫다.

## 옮기기 전에 내 작업으로 확인하기

여기 나온 점수와 비용은 AA의 평가 과제에서 나온 평균이라 내 작업에서는 순서가 달라질 수 있다. 자주 하는 작업 열 개쯤을 골라 지금 쓰는 모델과 Neon `medium`, Hydrogen `high`에 똑같이 맡겨 보고, 성공한 작업 하나에 얼마가 들었는지 비교해 보면 된다. 실패해서 다시 시킨 비용까지 넣어야 한다. 단가가 싼 모델이 두 번 만에 성공했다면 결코 싼 게 아니기 때문이다.

급한 순서로는 Argon이 먼저다. 12월 1일부터 바로 두 배를 내야 하고, 3.8 Flash는 아직 한 달이 남아 있다.

---

*참고: [Gemini 4 모델 카드](https://deepmind.google/discover/model-cards/), [Gemini API 요금표](https://ai.google.dev/gemini-api/docs/pricing), [Google Antigravity 문서](https://antigravity.google/), [Artificial Analysis](https://artificialanalysis.ai/). 새 모델 세 개의 AA 수치는 2026년 11월 하순 공개 측정치이고, Argon과 3.8 Flash는 [#83](/blog/83-gemini-4-argon/)에서 정리한 10월 16일 기준값이다. Argon의 12월 비용과 3.8 Flash의 1월 비용은 할인가로 잰 값에 단가 인상분을 곱해 계산했다.*
