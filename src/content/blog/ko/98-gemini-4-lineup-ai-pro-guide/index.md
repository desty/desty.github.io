---
title: "Gemini 4 원소 라인업 정리: Carbon·Neon·Hydrogen 합류와 12월 정가 전환 뒤에 바꿀 것"
summary: "10월 중순 Gemini 4 Argon 하나였던 Google의 4세대 라인업에 11월 들어 Carbon(11월 10일), Hydrogen(11월 12일), Neon(11월 18일)이 차례로 합류했다. 동시에 11월 30일로 Argon과 Carbon의 출시 50% 할인이 끝나고 정가($4/$20)로 돌아간다. Artificial Analysis의 thinking_level별 지능 지수와 작업당 비용을 한 표에 놓으면 이상한 역전이 보인다. 정가 기준 Argon($4/$20, 53점)은 Neon($3/$15, medium 55점·high 60점)보다 단가가 비싸면서 점수가 낮고, 막내인 Hydrogen($1.50/$7.50, high 51점·xhigh 54점)과는 같은 점수대에서 단가가 2.7배 비싸다. 최상위 Carbon($6.59~$7.76) 역시 일반 코딩과 표준 과제에서는 거기서 파생된 Neon에 점수와 속도 모두 밀린다. Argon과 3.8 Flash에서 어디로 옮겨야 하는지, Google AI Pro 요금제로 Antigravity를 쓸 때 5시간·주간 쿼터를 아끼는 모델 배치를 정리했다."
date: "2026-11-29T13:30:00+09:00"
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

10월 중순 [#83](/blog/83-gemini-4-argon/)을 쓸 때만 해도 Gemini 4 계열은 **Gemini 4 Argon** 하나뿐이었고, 아랫등급은 3세대인 **Gemini 3.8 Flash**가 맡고 있었다. 그 뒤 한 달 사이 Google이 나머지 원소 이름 세 개를 한꺼번에 내놓았다. 11월 10일 최상위 추론 모델 **Gemini 4 Carbon**, 11월 12일 고속 실행 모델 **Gemini 4 Hydrogen**, 11월 18일 Carbon을 경량·고속화한 주력 모델 **Gemini 4 Neon**이다. 기존의 `Pro` / `Flash` / `Flash-Lite` 구분을 버리고 네 개의 화학 원소(Hydrogen, Argon, Neon, Carbon)로 4세대 라인업을 완성했다.

마침 내일(11월 30일)은 Argon과 Carbon의 출시 50% 할인이 끝나는 날이다. 12월 1일부터 두 모델의 API 단가가 두 배로 오르고, 내년 1월 1일에는 3.8 Flash의 할인도 끝난다. 새로 나온 세 모델의 성능과 단가, 그리고 할인 종료 후의 정가를 한 자리에 놓고 계산해 보면 한 달 전 [#83](/blog/83-gemini-4-argon/)에서 내렸던 결론의 상당수가 바뀐다.

이 글에서는 Google 공식 발표문과 DeepMind 모델 카드, API 요금표, 그리고 Artificial Analysis(이하 AA)가 측정한 `thinking_level`별 지능 지수와 작업당 비용을 모아 세 가지를 따져본다. 네 원소 모델 중 실제로 비용 대비 성능 곡선(Pareto frontier) 위에 남는 모델이 무엇인지, 기존 Argon과 3.8 Flash 사용자는 코드를 어떻게 고쳐 어디로 옮겨야 하는지, 그리고 개인 개발자가 **Google AI Pro($19.99/월)** 구독으로 **Antigravity**(`agy` CLI / IDE)와 Gemini 앱을 쓸 때 5시간·주간 쿼터에 막히지 않으려면 모델을 어떻게 나눠 써야 하는지다. 직접 API 벤치마크를 돌리지는 않았고 공개된 모델 카드와 AA 측정치로 계산했다.

<!-- 필자 확인: Antigravity에서 Argon(Medium)이나 Neon, Hydrogen을 실제로 번갈아 써 보며 느낀 속도·쿼터 체감이 있다면 도입부나 마지막 절에 한두 문장 추가 -->

---

## 네 원소 모델의 일정과 12월 1일 이후 요금표

먼저 10월과 11월에 걸친 출시 일정과 API 정가를 한 표로 맞춘다. 네 모델 모두 컨텍스트 창은 **100만 토큰**, 최대 출력도 이어받기( 또는 백그라운드 긴 디코드) 기준 **100만 토큰**으로 통일됐고, 3.1 Pro 시절에 있던 200K 토큰 초과 할증도 모두 사라졌다. 내부 사고(`thinking`) 토큰은 네 모델 모두 출력 단가로 과금된다.

| 모델 | 정식 출시일 | 11월 30일까지 (할인가) | **12월 1일 이후 정가** (입력 / 캐시 읽기 / 출력, 1M당) | 기본 `thinking_level` | 무료 등급 및 AI Pro 지원 |
|---|---|---|---|---|---|
| **Gemini 4 Hydrogen** (`gemini-4-hydrogen`) | 11월 12일 | 할인 없음 (고정가) | **$1.50 / $0.075 / $7.50** | `high` | API 무료 등급(속도 제한) 있음, AI Pro 기본 포함 |
| **Gemini 4 Neon** (`gemini-4-neon`) | 11월 18일 | 할인 없음 (고정가) | **$3.00 / $0.15 / $15.00** (Batch는 절반) | `high` | API 유료 전용, **AI Pro 주력 모델** |
| **Gemini 4 Argon** (`gemini-4-argon`) | 10월 13일 | $2.00 / $0.10 / $10.00 | **$4.00 / $0.20 / $20.00** | `medium` | API 유료 전용, 앱 드롭다운에서 Neon으로 순차 교체 중 |
| **Gemini 4 Carbon** (`gemini-4-carbon`) | 11월 10일 | $2.00 / $0.10 / $10.00 | **$4.00 / $0.20 / $20.00** | `high` | API 유료 전용, Gemini 앱은 AI Ultra 전용 / Antigravity는 Pro도 접근 가능 |
| *(참고) Gemini 3.8 Flash* | 9월 2일 | $0.75 / $0.075 / $3.75 (12월 말까지) | **1월 1일부터 $1.50 / $0.15 / $7.50** | `medium` | 3.7 Flash 자동 전환 대상 |

요금표만 봐도 두 가지가 바로 눈에 들어온다.

첫째, **12월 1일이 되면 Argon($4 / $20)이 한 달 뒤에 나온 Neon($3 / $15)보다 토큰 단가가 33% 비싸진다.** 11월까지는 Argon이 할인가($2 / $10)라서 Neon보다 쌌지만, 내일 할인이 끝나는 순간 정가 기준으로는 Carbon과 같은 최고가 등급이 된다.

둘째, **Hydrogen의 정가($1.50 / $7.50)는 내년 1월 1일 할인이 끝나는 Gemini 3.8 Flash의 정가($1.50 / $7.50)와 정확히 같다.** 캐시 읽기 단가는 Hydrogen($0.075)이 정가 전환 후의 3.8 Flash($0.15)보다 오히려 절반으로 싸다.

---

## AA 지수와 작업당 비용으로 본 두 가지 역전

단가표에 AA의 `thinking_level`별 지능 지수와 작업당 비용(Intelligence Index 평가 과제 평균)을 겹쳐 보면 왜 Google이 한 달 만에 모델을 세 개 더 냈는지, 그리고 어떤 모델이 어정쩡한 자리에 끼었는지 드러난다.

| 모델 및 `thinking_level` | AA 지능 지수 | 작업당 평균 비용 | 비고 |
|---|---|---|---|
| **Hydrogen `low`** | 약 27 | **$0.29** | 과제당 평균 1.3분, 단순 분류·라우팅용 |
| *(참고) Gemini 3.8 Flash `high`* | 41 | $1.24 (1월 정가 시 **$2.48**) | #83 기준 |
| **Hydrogen `medium`** | 약 41 | (공개 전, $0.6~$0.9 추정) | 3.8 Flash `high`와 같은 점수대 |
| **Neon `low`** | 44 | **$0.75** | |
| **Hydrogen `high`** (기본값) | **51** | **$1.87** | 초당 165~170토큰 |
| **Argon `high`** | **53** | 11월 $1.99 → **12월 정가 $3.98** | #83 기준, 환각률 15% |
| **Hydrogen `xhigh`** | **54** | **$3.16** | 막내 모델이 Argon `high`를 1점 앞섬 |
| **Neon `medium`** | **55** | **$1.90** | **Argon보다 2점 높고 정가 기준 절반 가격** |
| **Neon `high`** (기본값) | **60** | **$3.74** | Carbon `high`와 동점, 정가 Argon보다도 쌈 |
| **Carbon `medium`** | (약 58~59) | **$6.59** | Carbon 중에서는 가장 비용 효율적 |
| **Carbon `low`** | — | **$7.19** | |
| **Carbon `high`** | **60** | **$7.76** | 장시간 추론으로 토큰 소모가 큼 |
| **Neon `xhigh`** | **61 ~ 62** | **$6.44 ~ $6.86** | **Google 모델 중 최고점, Carbon보다 싸고 빠름** |

이 표에는 기존 상식을 뒤집는 역전이 두 군데 있다.

### 1. `Argon`이 `Hydrogen`과 `Neon` 사이에 완전히 끼었다

[#83](/blog/83-gemini-4-argon/)에서 Argon `high`(53점)는 할인가($1.99) 기준으로도 Claude Opus 5.5 `high`(54점, $1.82)보다 조금 비쌌다. 이제 12월 1일 정가($3.98)가 되면 같은 Google 집안 모델 두 개에 위아래로 치인다.

- **위쪽(`Neon medium`)과의 비교**: Neon을 `medium`으로 돌리면 지수는 **55점**으로 Argon `high`(53점)보다 2점 높고, 작업당 비용은 **$1.90**으로 정가 Argon($3.98)의 **절반 이하**다. 심지어 Neon을 `high`(60점, $3.74)로 올려도 정가 Argon($3.98)보다 싸다.
- **아래쪽(`Hydrogen high`/`xhigh`)과의 비교**: 막내인 Hydrogen이 `high`에서 **51점($1.87)**, `xhigh`에서 **54점($3.16)**을 낸다. Argon `high`(53점, $3.98)보다 더 낮은 비용으로 같거나 높은 종합 지수를 낸다.

즉 12월 1일 이후 종합 지수와 작업당 비용 곡선에서 **Argon은 파레토 프런티어 바깥으로 밀려난다.** Google이 11월 18일 Neon을 출시하면서 Gemini 앱과 일부 도구 드롭다운에서 Argon을 내리고 Neon으로 대체하기 시작한 이유다.

### 2. 최상위 `Carbon`보다 거기서 파생된 `Neon`이 더 싸고 점수도 높다

원래 라인업 상단에는 11월 10일에 나온 **Carbon**(정가 $4 / $20)이 있다. 그런데 8일 뒤에 나온 **Neon**(정가 $3 / $15)은 Google의 설명대로 "Carbon에서 직접 파생해 속도와 토큰 효율을 다듬은 모델"인데, AA 측정에서 **Neon `high`(60점, $3.74)가 Carbon `high`(60점, $7.76)와 점수는 같으면서 비용은 절반 이하, 출력 속도는 약 2배**로 나왔다. Neon을 `xhigh`(61~62점, $6.44)로 올리면 Carbon `high`보다 점수가 더 높으면서 비용은 여전히 낮다.

DeepMind 모델 카드의 코딩·에이전트 세부 지표를 나란히 놓아도 이 구도가 보인다.

| 벤치마크 | 분야 | **Hydrogen** | **Argon** | **Carbon** | **Neon** | 타사 비교 기준 (모델 카드 인용) |
|---|---|---|---|---|---|---|
| **CursorBench 4.0 / 4.1** | 실제 IDE 코딩 수정 | — | — | **4.0 1위** | **65.4%** (4.1) | Claude Opus 5.5 58.1% (4.1) |
| **Terminal-Bench 4.0 / 4.1** | 터미널 에이전트 실행 | **57.0%** (4.1) | 57.4% (4.0) | **65.2%** (4.0) | **65.2%** (4.1) | Opus 5.5 65.8%, Sonnet 5.5 63.9% |
| **AA Coding Agent Index** | Antigravity/CLI 코딩 | — | — | — | **58.6 ~ 59** | 코딩 에이전트 최상위권 |
| **AutomationBench-AA** | 업무 자동화 루프 | **76.1%** | — | — | — | Sonnet 5.5 71.8%, GPT-6.1 Terra 60.2% |
| **OSWorld 2.1** (오프라인) | 컴퓨터 화면 조작 | **77.6%** | — | — | — | Sonnet 5.5 83.9%, Haiku 5.5 72.4% |

*(모두 Google DeepMind 모델 카드 및 AA에 공개된 수치다. Terminal-Bench는 4.0과 4.1 버전이 섞여 있으므로 절대 숫자보다 동시대 비교 모델과의 격차로 읽어야 한다.)*

[#83](/blog/83-gemini-4-argon/)에서 Argon의 가장 큰 약점이 터미널 코딩(Terminal-Bench 4.0 57.4%로 Opus 5.5의 66.4%에 뒤짐)이었는데, **Carbon과 Neon이 이 점수를 65.2%까지 끌어올려 Claude Opus 5.5와 대등한 수준**으로 맞췄다. 그리고 막내인 **Hydrogen**조차 Terminal-Bench 4.1에서 57.0%를 기록해 한 달 전 상위 모델이던 Argon만큼 터미널 작업을 해내고, 업무 자동화(AutomationBench-AA 76.1%)에서는 오히려 Claude Sonnet 5.5(71.8%)를 앞선다.

그렇다면 Carbon은 왜 존재할까? [#92](/blog/92-claude-fable-5-2/)에서 다룬 **Claude Fable 5.2와 Opus 5.5의 관계**를 떠올리면 이해하기 쉽다. 1~2시간 안에 끝나는 표준 벤치마크나 일상적인 멀티파일 코딩에서는 빠르고 간결한 **Neon**(Opus 5.5 포지션)이 이긴다. **Carbon**(Fable 5.2 포지션)은 아키텍처 전체를 새로 짜거나, 보안 취약점 발굴·검증(Gray Swan 간접 프롬프트 인젝션 방어 0.0% 돌파율, AutoBaxBench 등), 며칠씩 도는 장시간 과학·수학 추론처럼 **Neon `xhigh`로도 풀리지 않는 문제를 비용 상관없이 밀어붙일 때만 꺼내는 중장비**다.

---

## 기존 구성에서 어디로 옮기고 무엇을 고쳐야 하나

### 1. Gemini 3.8 Flash 사용자 → `gemini-4-hydrogen`으로 이동

[#83](/blog/83-gemini-4-argon/)에서 10월 8일 `3.7-flash`가 `3.8-flash`로 강제 전환되면서 작업당 비용이 33%($0.93 → $1.24) 늘고 속도가 절반(초당 146.7토큰)으로 떨어졌다고 적었다. 지금 `3.8-flash`를 쓰고 있다면 1월 1일 단가가 두 배($1.50 / $7.50)로 오르기 전에 **`gemini-4-hydrogen`으로 옮기는 것이 모든 면에서 이득**이다.

- **정가 기준 단가가 $1.50 / $7.50으로 같고 캐시 읽기는 절반($0.075 vs $0.15)**이다.
- **성능과 속도가 모두 오른다**: AA 지수는 41점(`3.8-flash high`)에서 51점(`hydrogen high`)으로 10점 뛰고, 출력 속도도 초당 146토큰에서 165~170토큰으로 다시 빨라진다.
- **코드에서 고칠 것**:
  1. **명시적 캐시(`caches.create`, `cached_content`)를 지운다.** 3.8 Flash에 남아 있던 명시적 캐시 코드가 있다면 Gemini 4 공통 규격인 자동(암묵적) 프리픽스 캐시로 바꿔야 한다. 고정 시스템 프롬프트와 참조 문서를 `contents` 맨 앞에 두면 4,096토큰(Cloud는 6,144토큰) 이상부터 자동으로 95% 할인($0.075)이 적용된다.
  2. **기본 `thinking_level`이 `medium`에서 `high`로 올라갔다.** 3.8 Flash는 기본값이 `medium`이었지만 Hydrogen과 Neon은 API 기본값이 **`high`**다. `thinking_level`을 생략한 채 모델 ID만 `gemini-4-hydrogen`으로 바꾸면 사고 단계가 한 칸 올라가 출력 토큰을 더 쓴다. 기존 3.8 Flash(41점) 수준의 지능만 필요하고 비용·지연을 아끼려면 반드시 `thinking_level="medium"`(약 41점)이나 `"low"`($0.29)를 코드에 명시해야 한다.

```python
from google import genai

client = genai.Client()

# 3.8 Flash에서 Hydrogen으로 옮길 때: thinking_level을 명시해 기본값(high) 폭증을 막는다
interaction = client.interactions.create(
    model="gemini-4-hydrogen",
    input="로그에서 실패한 요청 원인을 분류해 줘...",
    generation_config={
        "thinking_level": "medium",  # low | medium | high (기본값) | xhigh
    },
)
```

### 2. Gemini 4 Argon 사용자 → 주력은 `Neon (medium)`으로, 일상 실행은 `Hydrogen`으로 분리

지난달 Argon으로 옮기면서 명시적 캐시 제거, 샘플링 파라미터(`temperature`, `frequency_penalty`) 제거, 타임아웃 상향, 긴 출력 `continuation_token` 처리를 이미 끝냈다면 **Neon, Carbon, Hydrogen으로 바꿀 때 깨지는 API 스키마 변경은 없다.** 네 모델이 완전히 같은 `interactions` / `generateContent` 스키마를 공유하기 때문에 모델 ID와 `thinking_level`만 조정하면 된다.

- **일반 에이전트·코딩·분석 경로**: `gemini-4-argon`을 **`gemini-4-neon`**으로 바꾸고 `thinking_level="medium"`부터 시작한다. Argon의 기본값은 `medium`이었고 Neon의 기본값은 `high`이므로, 이 역시 `thinking_level`을 생략하면 `high`($3.74)로 돌아간다. `Neon medium`($1.90, 55점)으로 명시해야 11월 할인가 시절의 Argon `high`($1.99, 53점)와 같은 예산에서 더 높은 성능과 빠른 응답을 얻는다.
- **12월 이후에도 Argon에 남겨 둘 예외 경로**: 만약 [#83](/blog/83-gemini-4-argon/)에서 Argon을 고른 이유가 **15%의 낮은 환각률(모르면 모른다고 답하는 성향)** 때문이었고 이미 사내 법률·금융 감사 파이프라인에서 그 임계값에 맞춰 검증을 끝냈다면, Neon으로 바꿨을 때 거절/미응답 비율이 달라지지 않는지 평가셋으로 확인하기 전까지는 Argon을 유지한다.

---

## Google AI Pro 요금제에서 Gemini 4 모델들을 쿼터 걱정 없이 쓰는 법

월 $19.99짜리 **Google AI Pro** 구독으로 **Antigravity**(IDE 및 `agy` CLI)나 Gemini 웹 앱을 쓰는 개인 개발자에게는 API 종량제와 계산법이 조금 다르다. 내 지갑에서 토큰당 달러가 바로 빠져나가는 대신, **5시간마다 충전되는 단기 한도(5-Hour Refill Window)**와 **주간 총량 상한(Weekly Cap)**이라는 두 개의 시계가 돌아가기 때문이다.

여기서 많은 사용자가 겪는 함정이 하나 있다. "AI Pro 요금제에서 더 좋고 새로운 Neon이 열렸으니 기본 모델을 항상 Neon(또는 Carbon)으로 두고 써야지"라고 설정하는 것이다.

앞서 AA 측정에서 봤듯 **Neon은 기본값(`high`)에서 지수 전체를 도는 데 출력 토큰만 2억 8,300만 개(작업당 $3.74, `xhigh`는 $6.44)를 쏟아내는 상당히 수다스러운(verbose) 모델**이고, 출력 단가 가중치도 $15/1M으로 Argon 할인가($10)보다 1.5배, Hydrogen($7.50)보다 2배 높다. Antigravity 안에서 무거운 모델과 가벼운 모델이 5시간·주간 컴퓨트 예산을 공유(또는 상위 모델 전용 주간 바구니를 소진)하기 때문에, Neon `high`나 Carbon을 상시 켜 두고 웹 검색과 파일 수정 루프를 돌리면 주간 쿼터가 며칠 만에 바닥난다.

AI Pro 요금제 한도 안에서 막히지 않고 Gemini 4를 뽑아 쓰는 실전 규칙은 다섯 가지다.

### 1. 사고 단계(Thinking Level)는 무조건 `Medium`을 기본으로 둔다

공개 벤치마크 표의 화려한 점수(Neon 61~62점, Argon 53점)는 모두 `high`나 `xhigh`에서 잰 값이다. 하지만 AA 표에서 보듯 Neon은 `medium`에서 `high`로 올릴 때 점수는 5점(55 → 60) 오르는 동안 작업당 컴퓨트 소모는 **두 배($1.90 → $3.74)**가 되고, `xhigh`($6.44)에서는 **3.4배**가 된다.

일상적인 코딩, 블로그 글쓰기, 문서 요약, 리서치에서는 **`Medium`**으로 고정해 두는 것만으로도 같은 5시간 쿼터 안에서 돌릴 수 있는 작업 수가 두세 배로 늘어난다. `High`는 한 번에 풀리지 않는 버그나 복잡한 설계를 시킬 때만 잠깐 올렸다가 다시 내린다.

### 2. Antigravity에서는 "플래너(Neon/Argon) + 실행기(Hydrogen)"로 나눈다

코딩 에이전트가 한 기능을 구현할 때 쓰는 턴을 뜯어보면, 진짜 깊은 판단이 필요한 턴은 처음 설계와 마지막 검증 2~3턴뿐이고 나머지 80%는 파일 찾기, 테스트 실행, 린트 오류 수정, 빌드 확인 같은 단순 반복이다.

- **설계와 팩트체크**: **`Neon (Medium)`** 또는 **`Argon (Medium)`**으로 시작한다. 특히 여러 문서나 논문을 대조해 환각 없이 글을 쓰거나 코드베이스 구조를 파악할 때는 단가 가중치가 낮고 환각률이 낮은 **`Argon (Medium)`**이 쿼터 방어에 여전히 아주 유리하다.
- **반복 실행과 빌드·커밋**: 구현 방향이 정해졌거나 단순 수정·테스트·배포 단계로 넘어가면 모델을 **`Hydrogen (Medium/High)`**으로 내린다. Antigravity의 멀티 모델 기능(Orchestrator 또는 서브에이전트)을 쓸 때도 하위 워커는 Hydrogen으로 지정한다. Hydrogen은 `high`에서도 AA 51점을 내므로 단순 파일 수정이나 터미널 명령 실행에서 상위 모델과 체감 차이가 거의 없으면서 쿼터 소모는 절반 이하다.
- **`Carbon`은 아껴 둔다**: Carbon은 작업당 $6.59~$7.76의 컴퓨트를 태운다. AI Pro에서는 전체 아키텍처 개편이나 정말 막힌 난제를 풀 때만 1~2턴 호출하는 비상용 카드로 두어야 주간 상한(Weekly Cap)을 지킬 수 있다.

### 3. 터미널 에이전트는 `Antigravity (agy)`로 옮긴다

예전에 오픈소스 `@google/gemini-cli`(`gemini` 명령어)를 개인 Google 계정으로 로그인해 쓰던 개발자들이 흔히 헷갈리는 부분이다. Gemini 4 세대부터 개인 및 Google AI Pro/Ultra 구독자용 터미널 에이전트 생태계는 **Antigravity CLI (`agy`)**로 넘어왔다. 레거시 `gemini-cli`는 이제 기업용 Gemini Code Assist 라이선스나 종량제 Vertex/API 키 사용자 위주로만 유지되며 Gemini 4 원소 모델들에 최적화되어 있지 않다. AI Pro 구독 쿼터로 터미널에서 Gemini 4를 쓰려면 `agy`를 쓰는 것이 정석이다.

### 4. Gemini 웹 앱과 Antigravity의 분리된 쿼터 풀을 양쪽으로 활용한다

같은 Google AI Pro 계정이라도 **Gemini 웹/모바일 앱**에서 쓰는 쿼터와 **Antigravity(IDE / `agy`)**에서 쓰는 코딩 에이전트 쿼터는 별도 바구니로 집계된다.

로컬 파일을 직접 고칠 필요가 없는 작업(긴 PDF 논문 요약, 외부 기술 자료 조사인 Deep Research, 초안 아이디어 정리 등)은 **Gemini 웹 앱의 Neon**에서 먼저 돌리고, 거기서 나온 요약본이나 결론만 복사해 **Antigravity**에 붙여 넣어 실제 파일 작업과 빌드를 시키면 Antigravity의 5시간 코딩 쿼터를 두 배 가까이 아낄 수 있다.

### 5. 100만 컨텍스트를 믿고 한 세션을 길게 끌지 않는다 (`/` 명령으로 압축·분리)

[#90 토큰 절약 도구 분석](/blog/90-token-saving-tools/)에서 확인했듯 코딩 에이전트 청구서(그리고 구독 쿼터 소모)의 대부분은 **매 턴 반복해서 다시 읽는 누적 대화 기록(입력+캐시)**에서 나온다. 100만 토큰까지 들어간다고 한 세션에서 주제 여러 개를 연달아 시키면, 뒤쪽에서는 도구 하나를 부를 때마다 수십만 토큰씩 쿼터가 깎인다. 작업 단위가 바뀌거나 20~30턴이 넘어가면 `/compact`로 문맥을 압축하거나 새 대화를 여는 습관이 어떤 모델 선택보다 쿼터를 많이 아껴 준다.

---

## 정리

11월에 Carbon, Hydrogen, Neon이 합류하고 12월 1일 Argon·Carbon의 출시 할인이 끝나면서 Gemini 4 라인업의 역할 분담은 처음과 완전히 달라졌다.

- **API로 쓰는 팀**이라면 12월 1일 이후 정가($4/$20)가 되는 **Argon**과 1월 1일 정가($1.50/$7.50)가 되는 **3.8 Flash**에 그대로 남아 있을 이유가 거의 없다. 3.8 Flash 경로는 같은 정가에 성능이 10점 높은 **`gemini-4-hydrogen`**으로, Argon의 일반 코딩·분석 경로는 더 싸고 점수가 높은 **`gemini-4-neon` (`medium`/`high`)**으로 옮기는 것이 맞다. 이때 두 새 모델 모두 API 기본 `thinking_level`이 `high`이므로, 비용이 튀지 않게 코드에서 `thinking_level`을 명시하고 기존 3.x의 명시적 캐시 코드를 걷어내는 것만 챙기면 된다.
- **Google AI Pro 구독자**라면 "가장 높은 모델 상시 고정"을 피하는 것이 핵심이다. 평소 리서치와 초안 작성은 쿼터 가중치가 낮고 환각이 적은 **`Argon (Medium)`**이나 **`Hydrogen`**으로 돌리고, 복잡한 코딩·퇴고 턴에만 **`Neon (Medium)`**을, 웹 리서치는 쿼터 풀이 분리된 **Gemini 웹 앱**으로 분산하면 월 $20 요금제 안에서도 5시간·주간 한도에 걸리지 않고 Gemini 4 네 모델을 모두 제 자리에 쓸 수 있다.

---

*참고: [Gemini 4 Carbon 발표 및 모델 카드 (Google / DeepMind, 2026-11-10)](https://deepmind.google/discover/model-cards/), [Gemini 4 Hydrogen 발표 (Google, 2026-11-12)](https://blog.google/), [Gemini 4 Neon 발표 및 모델 카드 (Google / DeepMind, 2026-11-18)](https://deepmind.google/discover/model-cards/), [Gemini API 요금표](https://ai.google.dev/gemini-api/docs/pricing), [Google Antigravity 문서](https://antigravity.google/), [Artificial Analysis — Gemini 4 Neon / Carbon / Hydrogen / Argon](https://artificialanalysis.ai/). AA 지능 지수와 작업당 비용(Hydrogen low $0.29 / high $1.87 / xhigh $3.16, Neon low $0.75 / medium $1.90 / high $3.74 / xhigh $6.44, Carbon medium $6.59 / low $7.19 / high $7.76)은 2026년 11월 하순 공개 측정치 기준이며, Argon과 3.8 Flash 수치는 [#83](/blog/83-gemini-4-argon/)에서 정리한 10월 16일 기준값이다. 이 글은 공개된 문서와 측정치를 대조해 작성했으며 API를 직접 호출해 벤치마크를 재측정하지는 않았다.*
