---
title: "9·10월 오픈웨이트 모델 정리: 지금 받을 수 있는 모델과 먼저 고칠 API 설정"
summary: "9월부터 10월 중순까지 '오픈웨이트'를 내건 대형 모델 발표가 이어졌다. 그중 10월 16일 기준으로 Hugging Face에서 가중치를 내려받을 수 있는 것은 MIT 라이선스의 DeepSeek V4.1 Flash와 Xiaomi MiMo V2.6 Pro·Flash다. Mistral Large 4와 Reflection AI의 Beam은 가중치를 10월 말에 내겠다고 예고한 상태이고, Mistral은 라이선스 이름도 아직 밝히지 않았다. 트래커에 10월 7일 출시로 올라온 'GLM 5.3 Fast'는 Z.ai의 새 체크포인트가 아니라 Baseten의 호스팅 상품이다. 셀프호스팅을 하지 않더라도 손볼 것이 있다. DeepSeek API는 V4-Flash를 종료하고 이름을 deepseek-flash로 바꿨고, Xiaomi는 10월 21일에 mimo-v2.5 계열 API를 종료한다. 두 API 모두 thinking이 기본으로 켜지고, 도구 호출 루프에서 reasoning_content를 돌려보내지 않으면 400 에러를 낸다. 모델별 직전 버전 대비 변화, 셀프호스팅에 필요한 용량, 전환할 때 고칠 코드, 비용·라이선스 기준 선택과 직접 비교하는 절차를 정리했다."
date: "2026-10-16T13:00:00+09:00"
tags:
  - open-weights
  - deepseek
  - mimo
  - mistral
  - llm
  - model-release
draft: false
---

새 모델이 나오면 따져보는 시리즈는 그동안 Claude, GPT, Gemini, Grok처럼 API로만 쓰는 모델을 주로 다뤘다. 오픈웨이트 모델은 7월 [#33 Kimi K3](/blog/33-kimi-k3/) 이후 처음이다. 9월부터 10월 중순까지 "오픈웨이트"를 내건 대형 모델이 다섯 곳에서 나왔는데, 발표문을 모아 보니 같은 단어가 가리키는 상태가 서로 달랐다.

이 글에서는 다섯 발표를 세 가지로 나눈다. 가중치가 실제로 공개된 모델, 공개를 약속만 한 모델, 그리고 새 모델처럼 집계됐지만 실제로는 새 모델이 아닌 것이다. 그다음 이미 이전 버전을 쓰고 있는 팀이 무엇을 고쳐야 하는지 정리한다. 셀프호스팅을 하지 않고 API로만 쓰는 팀도 이번에는 고칠 것이 있다. DeepSeek와 Xiaomi가 구버전 API를 이미 종료했거나 곧 종료하기 때문이다.

확인 범위를 먼저 밝힌다. 각 회사의 발표문, Hugging Face 모델 카드와 API 메타데이터, API 문서, Artificial Analysis(이하 AA)의 공개 지수, LiteLLM·SiliconFlow 같은 연동 업체 문서를 읽었다. 모델을 직접 내려받아 돌리거나 API를 호출해 측정하지는 않았다. 벤치마크 점수는 별도 표시가 없으면 각 회사가 발표한 수치다.

---

## 다섯 발표를 한 표로

| 모델 | 발표 | 크기(전체/활성) | 가중치 | 라이선스 |
|---|---|---|---|---|
| DeepSeek V4.1 Flash | 9월 10일 | 552B / 8B(입력)·16B(출력) | 공개됨 | MIT |
| Xiaomi MiMo V2.6 Pro | 9월 21일 | 1.02T / 42B | 공개됨 | MIT |
| Xiaomi MiMo V2.6 Flash | 9월 21일 | 309B / 15B | 공개됨 | MIT |
| Reflection AI Beam | 10월 5일 | 501B / 23B | 이달 말 예정 | Apache 2.0 예정 |
| Mistral Large 4 | 10월 6일 | 1.05T / 52B | 이달 말 예정 | 밝히지 않음 |

DeepSeek와 Xiaomi 모델은 Hugging Face API에서 MIT 라이선스와 게이트 해제 상태를 확인했다. MiMo는 9월 21일에 RL 체크포인트를 먼저 올렸고, 9월 27일에 MOPD라는 후속 체크포인트를 따로 올렸다(뒤에서 설명한다).

Mistral Large 4는 공식 변경 기록에 "Open weights are coming soon"이라고 적혀 있다. 모델 카드에는 라이선스 자리에 "Open"이라는 단어만 있고 이름이 없다. AA는 현재 이 모델을 오픈웨이트가 아닌 독점 모델로 분류하고 있다. 직전 모델인 Mistral Large 3가 Apache 2.0이었으니, 같은 조건이 유지된다고 가정하고 계획을 세우면 위험하다.

Beam은 Reflection AI의 첫 공개 모델이다. 발표문은 가중치, 기술 보고서, 모델 카드가 모두 "이달 말"에 나온다고 했고 라이선스는 Apache 2.0으로 못 박았다. 지금은 대기자 명단에 등록한 일부만 API로 쓸 수 있고 가격은 공개되지 않았다.

### 트래커의 'GLM 5.3 Fast'는 Baseten의 호스팅 상품

릴리즈 트래커 몇 곳은 10월 7일 출시 목록에 Z.ai의 "GLM 5.3 Fast"를 올렸다. 찾아보면 이 이름은 Baseten이 GLM-5.3을 빠르게 서빙하는 호스팅 상품의 이름이다. Z.ai가 같은 이름의 체크포인트를 낸 기록은 없다.

Z.ai의 실제 릴리즈는 8월이다. GLM-5.3은 8월 14일 API로 먼저 나왔고 8월 28일 가중치가 공개됐다. Hugging Face 메타데이터에는 라이선스가 `other`, 이름은 `glm-5.3`으로 적혀 있어 MIT와 다른 전용 라이선스다. 경량판 GLM-5.3-Flash(320B/18B)는 8월 26일 MIT로 공개됐다. 9월과 10월에 바뀐 것은 배포처다. Mistral은 9월 28일 자기 플랫폼에서 GLM 5.3을 정식 제공하기 시작했고, 기존 GLM 5.2는 10월 31일에 종료한다고 공지했다. Mistral 플랫폼에서 GLM 5.2를 쓰는 팀이라면 이 날짜를 챙겨야 한다.

트래커는 호스팅 업체의 상품 출시와 모델 출시를 같은 줄에 올리는 경우가 있다. 새 이름을 보면 모델을 만든 회사의 Hugging Face 조직이나 변경 기록에 같은 이름이 있는지 먼저 확인하는 편이 안전하다.

---

## 성능은 어디쯤인가

회사마다 고른 벤치마크가 달라서 발표 수치끼리 직접 비교하기 어렵다. 같은 기준으로 잰 값은 AA 지능 지수(v4.3.2)뿐이다. AA 오픈웨이트 페이지 기준 순위는 다음과 같다.

| 모델 | AA 지수 | 출력 속도(토큰/초) |
|---|---|---|
| MiMo V2.6 Pro | 46 | 48 |
| GLM-5.3 (max) | 45 | 67 |
| Kimi K3 (max) | 44 | 43 |
| GLM-5.3-Flash | 42 | 66 |
| DeepSeek V4.1 Flash (max) | 39 | 179 |

Mistral Large 4는 AA가 독점 모델로 분류해서 이 페이지에는 없다. 모델별 페이지에서 38.4점으로 집계됐다는 보도가 있다. Beam과 MiMo V2.6 Flash는 아직 AA 지수가 없다.

이 표에서 MiMo V2.6 Pro는 7월에 다룬 Kimi K3를 지수로 앞섰다. DeepSeek V4.1 Flash는 지수가 7점 낮지만 출력 속도가 3배 이상 빠르다. 지수만 보고 고르면 놓치는 차이다.

발표 수치 중에서는 Beam의 발표문이 흥미롭다. Reflection AI가 직접 만든 비교표에 DeepSeek V4.1 Flash가 들어 있는데, 에이전트 코딩 항목에서 Beam이 뒤진다. Terminal-Bench 2.1은 Beam 80.1, DeepSeek V4.1 Flash 90.6이고, DeepSWE v1.1은 44.4 대 74.2다. Reflection AI가 내세운 장점은 "GLM-5.2와 비슷한 추론 성능을 3\~4배 적은 연산으로 낸다"는 효율이다. 지금 MIT로 받을 수 있는 모델이 자사 표에서 더 높게 나오는 상황이라, Beam이 셀프호스팅 후보로 의미가 있으려면 가중치가 나온 뒤 실제 서빙 비용을 재 봐야 한다.

Mistral Large 4의 발표 수치는 DeepSWE v1.1 61.7%로, 같은 지표에서 MiMo V2.6 Pro(71.9)와 DeepSeek V4.1 Flash(74.2)보다 낮다. Mistral이 앞세운 것은 다른 쪽이다. 657개 업무 자동화 과제로 구성된 AutomationBench에서 59.9%를 냈고, 이는 같은 지표에서 DeepSeek V4.1 Flash(54.8)와 GLM-5.3(48.2)보다 높다. 사이버 보안 과제와 EU 공식 언어를 포함한 160여 개 언어 학습, 유럽 데이터센터에서의 서빙도 강조했다. 코딩 에이전트용으로 고를 모델이라기보다는 유럽 데이터 규정과 업무 자동화가 중요한 조직을 겨냥한 모델로 읽힌다.

---

## DeepSeek V4.1 Flash: 무엇이 달라졌나

DeepSeek는 V4.1 Flash를 "새 아키텍처 계열의 가장 작은 모델"이라고 소개했다. 이름은 V4의 소수점 업데이트지만 구조가 크게 바뀌었다.

- **크기와 구조.** V4 Flash는 284B/13B였다. V4.1 Flash는 552B 백본에 인코더 20층과 디코더 20층을 둔 구조이고, 활성 파라미터가 입력 처리 때 8B, 출력 생성 때 16B로 다르다. 별도로 196B 규모의 Engram이라는 조건부 메모리 테이블이 붙는다.
- **KV 캐시.** 공식 발표 기준으로 KV 캐시에 필요한 HBM이 이전 세대의 1/4, SSD 저장 용량이 1/8이다. 토큰당 전역 KV 캐시는 890바이트다.
- **이미지 입력.** V4 Flash와 별도 실험 모델(V4-Flash-Vision-Exp)로 나뉘어 있던 비전 기능이 기본 모델에 들어왔다.
- **발표 성능.** V4 Flash 대비 Terminal-Bench 2.1이 82.7에서 90.6으로, DeepSWE v1.1이 54.4에서 74.2로 올랐다. SiliconFlow가 정리한 자료에는 같은 모델이라도 하네스에 따라 DeepSWE 점수가 65.5에서 74.2까지 갈린다는 기록이 있다. 자기 하네스에서 다시 재야 하는 이유다.

### API에서 바뀐 것

API 사용자가 먼저 알아야 할 변화는 V4 Flash가 종료됐다는 사실이다. 가격 페이지에 따르면 `deepseek-v4-flash`와 `deepseek-v4-flash-vision-exp`라는 이름은 아직 받아 주지만 요청은 V4.1 Flash로 넘어가고 V4.1 Flash 요금으로 청구된다. 앞으로는 `deepseek-flash`라는 이름을 쓰라고 안내한다.

`deepseek-v4-pro`는 상태가 분명하지 않다. 9월 10일 공지는 9월 14일부터 V4-Pro 요청을 V4.1 Flash로 보낸다고 했고 이를 전한 제3자 자료도 있다. 그런데 10월 16일 현재 가격 페이지에는 `deepseek-v4-pro`가 V4-Pro-0813 버전으로 따로 올라 있다. V4-Pro를 쓰고 있다면 응답의 `model` 필드에 어떤 모델이 찍히는지 직접 확인해야 한다. 이름으로 V4-Pro와 V4.1 Flash를 비교했다면 사실은 같은 모델끼리 비교했을 수도 있다.

요금은 시간대에 따라 달라진다. 비혼잡 시간대는 혼잡 시간대의 절반이다.

| deepseek-flash (100만 토큰당) | 비혼잡 | 혼잡 |
|---|---|---|
| 입력(캐시 히트) | $0.003 | $0.006 |
| 입력(캐시 미스) | $0.15 | $0.30 |
| 출력 | $0.60 | $1.20 |

혼잡 시간대는 평일 UTC 01:00부터 04:00까지, 06:00부터 10:00까지다. 한국 시간으로 바꾸면 평일 오전 10시부터 오후 1시까지, 오후 3시부터 7시까지다. 한국 회사의 업무 시간과 거의 겹친다. 야간 배치 작업은 절반 가격으로 돌릴 수 있지만, 낮에 개발자가 쓰는 코딩 에이전트는 대부분 혼잡 요금을 낸다고 보고 비용을 계산해야 한다.

### DeepSeek 셀프호스팅 조건

Hugging Face 저장소 용량은 510GB다. Maple이 정리한 vLLM 레시피(10월 13일 갱신) 기준으로 기본 구성은 GPU 메모리 614GB 이상이 필요하다. Engram 테이블 183GiB를 호스트 메모리로 옮기면 H100 80GB 8장짜리 노드 한 대에서 서빙할 수 있다고 한다. vLLM은 아직 나이틀리 빌드가 필요하다.

기존 V4 Flash를 직접 서빙하던 팀이 놓치기 쉬운 부분은 채팅 템플릿이다. 모델 카드에 Jinja 채팅 템플릿이 들어 있지 않다. 대신 파이썬 참조 구현(`encoding.py`)과 Rust로 만든 `deepseek-recipe` 라이브러리로 프롬프트를 인코딩하라고 안내한다. `tokenizer.apply_chat_template()`에 기대던 코드는 그대로 동작하지 않는다.

---

## MiMo V2.6: 같은 가격에 성능만 올렸다

Xiaomi MiMo V2.6은 Pro(1.02T/42B)와 Flash(309B/15B) 두 모델이다. 둘 다 텍스트, 이미지, 영상, 오디오를 입력으로 받고 컨텍스트는 100만 토큰이다. Pro의 전체 크기는 V2.5 Pro(1.02T)와 같다. 모델 카드의 V2.5 Pro 대비 수치를 보면 개선은 주로 에이전트 작업에 몰려 있다.

| 벤치마크 | V2.5 Pro | V2.6 Pro | V2.6 Flash |
|---|---|---|---|
| DeepSWE v1.1 | 19.0 | 71.9 | 67.9 |
| Terminal-Bench 2.1 | 65.2 | 89.9 | 87.6 |
| Toolathlon-Verified | 49.1 | 76.9 | 73.6 |

Xiaomi는 개선 원인으로 강화학습 규모 확대와 MOPD2라는 증류 단계를 들었다. MOPD2는 분야별로 따로 학습한 여러 교사 모델의 능력을 학생 모델에 옮기는 방식이다. 9월 27일에 올라온 `-MOPD` 체크포인트가 이 단계를 거친 버전이고, 모델 카드는 같은 도구를 진척 없이 반복 호출하는 문제를 줄였다고 설명한다. 9월 21일의 `-RL` 체크포인트를 받아 둔 팀이라면 MOPD 버전으로 바꿔 비교해 볼 만하다.

가격은 그대로다. LiteLLM 문서에 따르면 Pro는 100만 토큰당 입력 $0.435, 출력 $0.87로 V2.5 Pro와 같다. Flash는 입력 $0.14, 출력 $0.28이다. Pro의 캐시 입력은 $0.0036으로 일반 입력의 1/121 수준이라, 캐시를 잘 쓰는 에이전트에서는 실제 청구액이 표의 단가보다 훨씬 낮아진다. 같은 문서에 따르면 캐시 쓰기는 당분간 무료다.

### 10월 21일에 V2.5 API가 종료된다

API 사용자가 챙길 날짜는 10월 21일이다. `mimo-v2.5-pro`와 `mimo-v2.5`가 베이징 시간 10시, 한국 시간 11시에 종료된다(이 글을 쓰는 10월 16일 기준 닷새 뒤). 가격이 같으니 모델 이름을 `mimo-v2.6-pro`나 `mimo-v2.6-flash`로 바꾸는 것이 기본이다. 다만 아래에서 설명할 thinking 설정을 같이 확인해야 한다.

### MiMo 셀프호스팅 조건

Hugging Face 저장소 용량은 Pro MOPD가 573GB, Flash MOPD가 178GB다. 모델 카드의 SGLang 예시는 Pro를 두 노드에 `--tp 16`으로 띄우고, Flash의 vLLM 예시는 `--tensor-parallel-size 4`를 쓴다. 두 서버 모두 `--reasoning-parser mimo`와 `--tool-call-parser mimo`, `--trust-remote-code`가 필요하다. 이번에 나온 모델 중 한 노드 안에서 가장 가볍게 띄울 수 있는 것은 MiMo V2.6 Flash다.

---

## Mistral Large 3에서 Large 4로

Mistral Large 3는 2025년 12월에 나온 675B/41B 모델이고 Apache 2.0, 컨텍스트 256K였다. Large 4는 1.05T/52B, 컨텍스트 1M으로 커졌다. 바뀐 조건을 정리하면 다음과 같다.

| 항목 | Large 3 | Large 4 |
|---|---|---|
| API 이름 | `mistral-large-2512` | `mistral-large-4` (공개 프리뷰) |
| 크기 | 675B / 41B | 1.05T / 52B |
| 컨텍스트 | 256K | 1M |
| 입력 / 출력 정가 | $0.5 / $1.5 | $1.36 / $4.18 |
| 라이선스 | Apache 2.0 | 밝히지 않음 |
| 가중치 | 공개 | 이달 말 예정 |

정가 기준으로 입력은 2.7배, 출력은 2.8배 올랐다. 출시 2주 동안 50% 할인이 붙어 있지만, 할인을 적용해도 Large 3보다 약 1.4배 비싸다. 할인은 10월 6일부터 2주라 곧 끝난다.

Large 3를 쓰고 있다면 지금 옮길 이유는 크지 않다. Mistral 변경 기록에 Large 3 종료 공지는 없다. Large 4는 아직 프리뷰이고 라이선스와 가중치가 확정되지 않았다. 셀프호스팅을 염두에 둔 팀이라면 가중치와 라이선스 원문이 나온 뒤에 판단하는 편이 맞다. 4비트로 양자화해도 메모리가 약 500GB 필요하다는 추정이 있어서, Large 3를 돌리던 장비에 그대로 올라간다고 가정할 수도 없다.

API로 Large 4를 시험해 볼 만한 경우는 두 가지다. 유럽 리전에서 데이터를 처리해야 하는 조직, 그리고 사이버 보안이나 업무 자동화처럼 Mistral이 직접 강조한 작업이 주 용도인 팀이다.

---

## 두 API에 공통으로 고칠 것: thinking과 reasoning_content

DeepSeek와 MiMo로 옮길 때 가장 먼저 부딪히는 문제는 같다. 두 API 모두 **thinking이 기본으로 켜져 있다**. 그리고 도구를 쓰는 대화에서는 **이전 턴의 `reasoning_content`를 돌려보내야 한다.** 빠뜨리면 400 에러가 난다.

DeepSeek 문서의 규칙은 이렇다. `tools` 없이 대화할 때는 이전 턴의 `reasoning_content`를 보내도 무시된다. `tools`를 넘기는 순간부터는 도구 호출이 없던 턴까지 포함해 이전 모든 턴의 `reasoning_content`를 보내야 한다. 도구 루프 안에서는 `content`, `reasoning_content`, `tool_calls`가 모두 들어 있는 assistant 메시지를 그대로 붙인 뒤 도구 결과를 추가하라고 안내한다. LiteLLM 문서는 MiMo V2.6에도 같은 조건이 있다고 적었다.

OpenAI 호환 클라이언트로 루프를 짠 경우 보통 이렇게 메시지를 쌓는다.

```python
# 수정 전: 표준 필드만 골라 담는다
messages.append({
    "role": "assistant",
    "content": msg.content,
    "tool_calls": msg.tool_calls,
})
```

이 코드는 OpenAI나 이전 비추론 모델에서는 문제가 없었다. 하지만 `reasoning_content`가 빠지므로 DeepSeek V4.1 Flash와 MiMo V2.6에서는 다음 요청이 400으로 실패한다.

```python
# 수정 후: 응답 메시지를 통째로 보존한다
assistant = msg.model_dump(exclude_none=True)  # reasoning_content 포함
messages.append(assistant)
for call in msg.tool_calls or []:
    messages.append({"role": "tool", "tool_call_id": call.id,
                     "content": run_tool(call)})
```

직접 짠 루프보다 프레임워크를 쓸 때 더 조심해야 한다. 메시지를 자체 형식으로 바꿨다가 다시 API 형식으로 되돌리는 라이브러리는 모르는 필드를 버리는 경우가 많다. 전환 전에 도구 호출이 두 번 이상 이어지는 대화를 하나 만들어 400이 나는지부터 확인한다. [#33](/blog/33-kimi-k3/)에서 Kimi K3를 다룰 때도 같은 규칙을 적었다. 중국 오픈웨이트 모델의 API에서는 이 방식이 사실상 공통 규약이 됐다.

thinking 설정 방법은 두 회사가 조금 다르다.

| 항목 | DeepSeek (`deepseek-flash`) | MiMo V2.6 |
|---|---|---|
| 기본값 | thinking 켜짐 | thinking 켜짐 |
| 끄는 법 | `thinking: {type: "disabled"}` | `thinking: {type: "disabled"}` |
| 추론 강도 | `reasoning_effort`: low, high, max (기본 high) | `reasoning_effort` 대신 `thinking.type`으로 조절 |
| OpenAI SDK | `extra_body`로 전달 | LiteLLM은 `allowed_openai_params=["thinking"]` 필요 |

DeepSeek는 다른 회사의 effort 이름도 받아 준다. 다만 minimal과 low는 low로, medium·high·xhigh는 high로, max는 max로 묶는다. 다른 모델에서 쓰던 `reasoning_effort: "medium"`을 그대로 넘기면 high로 돌아서 토큰을 더 쓸 수 있다. 응답 속도 때문에 V2.5나 V4 Flash에서 비추론 모드를 쓰던 경로라면 thinking을 명시적으로 꺼야 이전과 비슷한 지연 시간과 비용이 나온다. DeepSeek의 FIM(코드 중간 채우기) 기능은 비추론 모드에서만 동작한다.

---

## 어떤 조건에서 무엇을 고르나

라이선스와 배포 방식, 비용을 기준으로 나누면 다음과 같다.

- **지금 내려받아 상업적으로 쓰려면** MIT인 DeepSeek V4.1 Flash와 MiMo V2.6 중에서 고른다. 공개 지수가 가장 높은 것은 MiMo V2.6 Pro다. 속도와 서빙 비용이 중요하면 DeepSeek V4.1 Flash, 장비가 가장 적게 드는 것은 MiMo V2.6 Flash다.
- **API로 대량 처리를 맡기려면** 단가가 가장 낮은 것은 MiMo V2.6 Flash(입력 $0.14, 출력 $0.28)다. DeepSeek는 한국 업무 시간에 혼잡 요금이 붙으므로, 야간 배치라면 DeepSeek 비혼잡 요금과 비교해 볼 만하다.
- **유럽 데이터 규정이 걸려 있으면** Mistral Large 4 API를 시험한다. 셀프호스팅 계획은 라이선스 원문을 본 뒤 세운다.
- **미국 회사가 만든 Apache 2.0 모델이 필요하면** Beam을 기다린다. 가중치와 모델 카드가 나오기 전까지는 판단할 자료가 없다.
- **GLM-5.3을 쓰려면** 전용 라이선스 원문을 읽어야 한다. MIT인 GLM-5.3-Flash와는 조건이 다르다.

---

## 직접 비교하는 절차

모델을 직접 돌려 보지는 않았으므로 아래는 제안하는 절차다. [#75](/blog/75-opus-5-5-gpt-6-sol/)의 절차에 오픈웨이트 모델에서 따로 확인할 항목을 더했다.

1. **대표 과제 20개에서 50개를 고르고 완료 기준을 정한다.** 지금 쓰는 모델과 설정으로 성공률, 완료 작업당 비용, 소요 시간, 사람이 개입한 횟수를 기준선으로 기록한다.
2. **도구 호출이 이어지는 대화로 400이 나는지 먼저 본다.** `reasoning_content` 보존 문제는 성능 비교 전에 걸러야 한다. 그렇지 않으면 실패율이 모델 성능처럼 보인다.
3. **응답의 `model` 필드를 기록한다.** DeepSeek처럼 옛 이름을 새 모델로 넘기는 경우, 무엇을 비교했는지 나중에 확인할 수 있어야 한다.
4. **thinking을 켠 경우와 끈 경우를 나눠 잰다.** 기본값이 켜짐으로 바뀌었으니, 모델 교체 효과와 thinking 효과를 분리해야 어느 쪽 덕분인지 알 수 있다.
5. **OpenRouter 같은 중개 서비스를 쓰면 제공 업체를 고정한다.** 같은 모델이라도 업체마다 양자화 방식과 컨텍스트 제한이 달라 결과가 흔들린다.
6. **셀프호스팅 후보라면 GPU 시간당 처리량으로 환산한다.** API 단가와 비교하려면 같은 과제를 처리하는 데 든 GPU 시간과 장비 비용을 계산해야 한다. 지수 차이보다 이 숫자가 결정에 더 큰 영향을 준다.
7. **되돌릴 조건을 정해 둔다.** 예를 들어 성공률이 기준선보다 2%p 넘게 떨어지면 기존 구성을 유지한다. MiMo V2.5처럼 구버전 API가 종료되는 경우에는 되돌릴 곳이 없으므로, 같은 회사의 다른 등급(Pro와 Flash)이나 다른 모델을 대안으로 미리 재 둔다.

---

## 정리

오픈웨이트라는 이름으로 묶여 발표됐지만 지금 당장 가중치를 내려받아 상업적으로 쓸 수 있는 후보는 MIT 라이선스의 DeepSeek V4.1 Flash와 MiMo V2.6 두 계열뿐이다. Mistral Large 4와 Reflection AI의 Beam은 가중치와 라이선스 원문이 실제로 공개된 뒤에 셀프호스팅 계획을 세우는 것이 맞다.

API 사용자가 먼저 할 일은 세 가지다. DeepSeek는 모델 이름을 `deepseek-flash`로 바꾸고 응답의 `model` 필드를 확인한다. MiMo는 10월 21일 V2.5 종료 전에 V2.6으로 옮긴다. 두 API 모두 thinking 기본값과 도구 호출 루프의 `reasoning_content` 보존을 먼저 확인해야 400 에러 없이 성능을 비교할 수 있다.

---

*참고: [DeepSeek V4.1 Flash 공지 (DeepSeek API 문서, 2026-09-10)](https://api-docs.deepseek.com/news/news260910), [DeepSeek 모델·가격](https://api-docs.deepseek.com/quick_start/pricing), [DeepSeek Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode), [DeepSeek-V4.1-Flash 모델 카드](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash), [MiMo-V2.6-Pro-RL 모델 카드](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Pro-RL), [MiMo-V2.6-Flash-MOPD 모델 카드](https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Flash-MOPD), [Xiaomi MiMo 발표 (X)](https://x.com/XiaomiMiMo/status/2102138559952290106), [LiteLLM: Day 0 Support Xiaomi MiMo V2.6](https://docs.litellm.ai/blog/mimo_v2_6), [Mistral Large 4 발표](https://mistral.ai/news/mistral-large-4), [Mistral Large 4 모델 카드](https://docs.mistral.ai/models/mistral-large-4), [Mistral Large 3 모델 카드](https://docs.mistral.ai/models/mistral-large-3-25-12), [Mistral 변경 기록](https://docs.mistral.ai/resources/changelogs), [Introducing Beam (Reflection AI, 2026-10-05)](https://reflection.ai/blog/introducing-beam), [GLM-5.3 모델 카드](https://huggingface.co/zai-org/GLM-5.3), [Z.ai GLM-5.3 가중치 공개 (X)](https://x.com/Zai_org/status/2093354097122455713), [Baseten: GLM-5.3 Fast](https://www.baseten.co/library/glm-53-fast/), [Atoms: GLM 5.3 Fast 제공 경로](https://atoms.dev/blog/glm-5-3-fast-provider-cost), [Artificial Analysis 오픈웨이트 모델](https://artificialanalysis.ai/models/open-source), [OrcaRouter: Mistral Large 4 프리뷰](https://www.orcarouter.ai/blog/mistral-large-4-0-public-preview), [SiliconFlow: DeepSeek V4.1 Flash 마이그레이션](https://www.siliconflow.com/blog/deepseek-v4-1-flash-api-migration), [Maple: DeepSeek V4.1 Flash 가이드](https://maple.ai/blog/deepseek-v4-1-flash-guide). AA 지수와 속도는 2026-10-16 기준(v4.3.2)이다. Mistral Large 4의 AA 점수(38.4)와 4비트 메모리 추정(약 500GB)은 제3자 보도 기준이다. MiMo 가격과 V2.5 종료 일정은 LiteLLM 문서 기준이며 Xiaomi 플랫폼 원문은 확인하지 못했다. Hugging Face 용량은 저장소 전체 크기(usedStorage)다. 벤치마크는 별도 표시가 없으면 각 회사 발표 수치이고, 모델을 직접 실행해 측정하지 않았다.*
