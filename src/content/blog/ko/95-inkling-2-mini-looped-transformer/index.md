---
title: "Inkling 2 Mini 분석: 가중치를 세 번 돌려 쓰는 26B 모델을 로컬에서 돌릴 때 따져볼 것"
summary: "11월 20일 미라 무라티가 이끄는 Thinking Machines Lab이 오픈웨이트 멀티모달 모델 Inkling 2 Mini를 Apache 2.0으로 공개했다. 전체 26.4B 파라미터를 NVFP4·MXFP8 혼합 정밀도로 담아 체크포인트 크기를 약 20GB로 맞췄고, 24개 물리 층 가운데 중간 12개 층을 토큰마다 세 번 반복 실행해 논리적으로 48층 깊이를 낸다. 가중치를 재사용해 메모리 상주 크기는 줄였지만 루프 패스마다 별도의 KV 캐시를 유지하므로, 32GB 로컬 기기에서 실제로 쓸 수 있는 컨텍스트는 가중치보다 KV 캐시와 슬라이딩 윈도 구조가 좌우한다. 가변 루프 연구용 체크포인트(TML-d24-varloop-research)의 패스 수별 점수가 보여주는 루프 연산의 효과와 한계, Artificial Analysis 실측에서 드러난 출력 토큰 증가와 DSpark 추측 디코딩의 역할, Ollama·vLLM·Unsloth로 로컬이나 사내 서버에 붙일 때 바꿔야 할 설정을 정리했다."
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

11월 20일 미라 무라티(전 OpenAI CTO)가 설립한 Thinking Machines Lab이 오픈웨이트 멀티모달 모델 **Inkling 2 Mini**를 Apache 2.0 라이선스로 공개했다. 지난 7월 975B(활성 41B) 규모의 첫 플래그십 모델 Inkling과 594B(활성 17B) 규모의 Inkling 2 Small에 이어, 이번에는 32GB 통합 메모리를 가진 맥북이나 단일 데스크톱 GPU에서 오프라인으로 돌릴 수 있는 크기로 내려왔다.

발표에서 가장 눈에 띄는 대목은 층을 구성하는 방식이다. Inkling 2 Mini의 물리적 파라미터는 26.4B이고 패스 하나에서 활성화되는 고유 파라미터는 약 3.4B에 불과하지만, 24개 디코더 층 가운데 중간 12개 층을 토큰마다 세 번 반복해서 통과한다(Looped MoE Transformer). 가중치 수를 늘리는 대신 같은 가중치를 세 번 거쳐 토큰당 유효 연산량을 약 5.4B 수준으로 높이는 설계다.

이 글에서는 공식 발표문, Hugging Face에 함께 올라온 두 저장소([`thinkingmachines/Inkling-2-Mini`](https://huggingface.co/thinkingmachines/Inkling-2-Mini)와 가변 루프 연구용 체크포인트 [`TML-d24-varloop-research`](https://huggingface.co/thinkingmachines/TML-d24-varloop-research))의 설정 및 평가표, vLLM의 Day-0 지원 문서, Unsloth의 GGUF 메모리 측정값, Artificial Analysis(이하 AA)의 독립 측정치를 대조해 세 가지를 따져본다. 가중치 루프가 무엇을 높이고 무엇은 높이지 못하는지, "32GB 기기에서 100만 토큰 컨텍스트"라는 숫자가 로컬 메모리에서 실제로 어떻게 계산되는지, 기존 Qwen3.8-27B나 Gemma 4 31B를 쓰던 환경에서 옮길 때 어떤 설정을 고쳐야 하는지다. 모델을 직접 내려받아 실행하지는 않았고 공개된 설정과 측정치로 계산했다.

<!-- 필자 확인: 로컬 장비(Mac 또는 GPU)에서 직접 ollama run inkling-2-mini를 돌려 본 체감이나 기존 로컬 코딩 모델과의 비교 경험이 있다면 도입부나 로컬 실행 절에 한두 문장 추가 -->

---

## 24개 물리 층으로 48층 깊이를 내는 구조

일반적인 트랜스포머는 토큰 하나가 0번 층부터 마지막 층까지 한 번씩만 지나간다. 층 수를 두 배로 늘려 추론 깊이를 확보하려면 가중치 용량도 두 배가 되어 로컬 기기 메모리에 들어가지 않는다. Inkling 2 Mini는 [`config.json`](https://huggingface.co/thinkingmachines/Inkling-2-Mini)의 `inkling2_loop` 아키텍처로 이 문제를 풀었다.

24개 물리 층은 세 구간으로 나뉜다.

| 구간 | 물리 층 번호 | 토큰당 실행 횟수 | 논리적 층 방문 수 | 역할 |
|---|---|---|---|---|
| Prelude | 0 ~ 5 (6개 층) | 1회 | 6 | 초기 임베딩과 텍스트·이미지 특징 추출 |
| Loop Core | 6 ~ 17 (12개 층) | 3회 반복 (가중치 공유) | 36 ($12 \times 3$) | 반복 추론 및 문맥 조합 |
| Coda | 18 ~ 23 (6개 층) | 1회 | 6 | 최종 표현 정리 및 출력 토큰 투영 |
| 합계 | 24개 물리 층 | - | 48회 방문 | 물리 가중치 26.4B, 유효 활성 약 5.4B |

각 층은 전체 128개 전문가(expert) 중 8개를 고르는 희소 MoE 구조(히든 크기 2,304)이고, 어텐션과 MLP 앞뒤에 짧은 합성곱(short convolution)이 붙어 있다.

같은 층을 세 번 거칠 때 표현이 무너지지 않도록 두 번째 패스부터는 모든 서브레이어(어텐션 QKV와 MLP 입력)가 직전 패스에서 넘어온 메시지를 함께 읽는다. vLLM 구현 문서에 따르면 이 메시지는 rank-64 컨트롤러를 거치는 게이트 잔차(gated residual) 방식으로 합쳐진다. 한 번 계산한 중간 층의 출력을 다시 입력에 반영해 두 번 더 계산하는 구조다.

체크포인트 용량을 줄이기 위해 가중치 정밀도도 처음부터 나눴다. 전문가 층 가중치는 대부분 4비트 부동소수점인 NVFP4로, 마지막 4개 층은 MXFP8로, 나머지 공유 가중치는 BF16으로 학습해 배포했다. 그 결과 26.4B 모델의 원본 체크포인트 전체 크기가 약 **20GB**다. 별도의 사후 양자화를 거치지 않은 원본 상태로도 32GB 메모리에 들어간다.

---

## 루프를 더 돌리면 무엇이 좋아지고 무엇이 그대로인가

가중치를 반복 실행하면 실제로 어떤 능력이 올라갈까? Thinking Machines Lab이 함께 공개한 가변 루프 연구용 체크포인트 [`TML-d24-varloop-research`](https://huggingface.co/thinkingmachines/TML-d24-varloop-research)의 모델 카드에 실험 결과가 나와 있다. 이 체크포인트는 중간 훈련(mid-training) 후반부에 루프 횟수를 1회에서 5회까지 `1:2:6:2:1` 비율로 섞어 학습해, 추론할 때 `loop_num_passes` 설정만으로 루프 횟수를 바꿔가며 점수를 비교할 수 있게 만든 모델이다.

모델 카드에 공개된 패스 수별 평가 점수를 나란히 놓으면 루프 연산의 성격이 드러난다.

| 벤치마크 | 평가 성격 | 1회 통과 (~3.4B) | 2회 통과 (~4.4B) | 3회 통과 (~5.4B) | 4회 통과 (~6.4B) | 5회 통과 (~7.4B) | Inkling 2 Mini (고정 3회) |
|---|---|---|---|---|---|---|---|
| GraphWalks BFS 256K | 긴 문맥 내 다단계 그래프 탐색 | 23.5% | 56.0% | **64.3%** | 64.3% | 63.8% | **69.7%** |
| MRCR v2 (8-needle, 256K–512K) | 긴 문맥 내 다중 상호참조 추적 | 27.2% | 65.2% | 89.2% | **93.4%** | 92.1% | 46.4%* |
| SimpleQA Verified | 외부 자료 없는 단답형 사실 암기 | 6.3% | 6.5% | **7.3%** | 6.8% | 6.7% | **8.4%** |

*(\*MRCR v2에서 고정 3회 모델과 가변 루프 모델의 점수 차이는 사후 학습 데이터 배합 차이로 모델 카드에 보고된 값이다.)*

이 표가 보여주는 사실은 두 가지다.

첫째, **문맥 안에 정보가 이미 들어 있는 다단계 추적·조합 과제는 루프 횟수에 따라 점수가 크게 오른다.** 25만 토큰 안에서 그래프 경로를 따라가는 GraphWalks BFS는 루프를 1번만 돌리면 23.5%에 그치지만, 2번 돌리면 56.0%, 3번 돌리면 64.3%까지 오른다. 여러 단서를 동시에 추적하는 MRCR v2 역시 1회 27.2%에서 3회 89.2%, 4회 93.4%로 오른다. 같은 26.4B 가중치라도 토큰 하나를 만들 때 중간 층을 세 번 거치게 하면 문맥 안의 관계를 조합하는 단계가 깊어진다.

둘째, **가중치 안에 저장된 사실을 꺼내는 능력은 루프를 더 돌려도 늘지 않는다.** 외부 문서 없이 암기된 사실 지식을 묻는 SimpleQA Verified는 1회 통과(6.3%)나 5회 통과(6.7%)나 차이가 거의 없다. AA가 독립 측정한 AA-Omniscience v1.1에서도 Inkling 2 Mini의 사실 정확도는 31.4%(비환각률 63.4%)로, 물리 파라미터 크기가 비슷한 다른 소형 모델들과 같은 수준에 머문다.

이 구분은 [#87](/blog/87-small-decision-models/)에서 본 소형 판정 모델의 특성과 맞닿아 있다. 루프 아키텍처는 프롬프트나 도구 결과로 주어진 코드와 문서를 여러 단계에 걸쳐 읽고 조합하는 추론 연산을 가중치 용량 증가 없이 확보하는 기술이다. 따라서 로컬에서 Inkling 2 Mini를 쓸 때도 모델의 내부 암기 지식에 의존하는 질의보다, 코드 파일·문서 이미지·검색 결과를 컨텍스트에 직접 넣어주는 에이전트 작업에 배치해야 설계 의도에 맞는다.

또한 3회를 넘어가면(4~5회) 점수 상승이 멈추거나 조금 떨어지는데, 중간 훈련에서 3회 패스의 비중(`1:2:6:2:1`)이 가장 컸고 사후 학습을 3회로 고정했기 때문이기도 하지만 토큰당 연산량이 패스마다 약 1.0B씩 늘어나는 것에 비해 추가 이득이 줄어들기 때문이다. 상용 체크포인트인 Inkling 2 Mini가 루프를 3회로 고정한 이유다.

---

## 벤치마크 발표치와 AA 독립 측정에서 갈리는 지점

Thinking Machines Lab이 발표한 벤치마크 표는 주로 비슷한 체급의 밀집(dense) 모델인 Qwen3.8-27B(27B 전체 활성), Gemma 4 31B(31B 전체 활성), 그리고 더 큰 MoE인 Nemotron 3.5 Super VL(125B 전체 / 12B 활성)을 비교 대상으로 삼는다.

| 분야 | 벤치마크 | Inkling 2 Mini (26.4B / 유효 5.4B) | Qwen3.8-27B (27B dense) | Gemma 4 31B (31B dense) | Nemotron 3.5 Super VL (125B / 12B) |
|---|---|---|---|---|---|
| 에이전트 코딩 | DeepSWE v1.1 (`mini-swe-agent`) | **48.2%** | 42.2% | 4.4% | 24.7% |
| 에이전트 코딩 | SWE-bench Verified | **79.2%** | - | - | - |
| 도구 호출 | MCP Atlas (Public) | **82.7%** | 77.3% | 75.5% | 67.7% |
| 문서 읽기 | OmniDocBench v1.6 | **92.8%** | 91.5% | 90.4% | 77.9% |
| 화면 조작 (GUI) | ScreenSpot Pro (기본 / Python 도구) | **76.5% / 87.7%** | - | 75.4% / - | 43.5% / - |

*(모두 Thinking Machines Lab 모델 카드에 실린 자체 측정값이다.)*

유효 활성 파라미터가 5분의 1 수준(5.4B 대 27B~31B)인데도 저장소 단위 코딩(DeepSWE 48.2%), MCP 도구 라우팅(MCP Atlas 82.7%), 문서 구조 인식(OmniDocBench 92.8%), 화면 내 UI 좌표 찾기(ScreenSpot Pro 76.5%, Python 크롭 도구 결합 시 87.7%)에서 동급 밀집 모델을 앞선다. 로컬 기기에서 코드 수정 에이전트나 화면·문서를 읽는 컴퓨터 사용(computer use) 에이전트를 돌리려는 목적에 맞는 결과다.

여기에 [Artificial Analysis의 독립 측정치](https://artificialanalysis.ai/models/inkling-2-mini)를 나란히 놓으면 발표문만 봐서는 알기 어려운 특징이 하나 드러난다.

| 항목 (AA Intelligence Index 기준) | Inkling 2 Mini | Qwen3.8-27B | Nanbeige4.3-33B | 읽는 법 |
|---|---|---|---|---|
| AA 지능 지수 | 20 (20.1) | 20 | 20 | 5~6배 큰 활성 모델과 동점 |
| 과제당 평균 출력 토큰 | 약 15만 2천 | 약 11만 | 약 15만 8천 | Qwen3.8-27B보다 출력 토큰을 38% 더 씀 |
| 과제당 총 연산량 (FLOPs) | 기준 | 약 2.8배 | 약 5배 | 토큰을 더 써도 활성 크기가 작아 총연산은 적음 |
| 출력 속도 (호스팅 API 기준) | 초당 280토큰 | - | - | 첫 토큰 지연(TTFT) 9.72초 |
| 과제당 평균 완료 시간 | 9.0분 | 38.2분 | - | 약 4.2배 빠름 |
| 과제당 비용 (1st-party API 단가) | $0.59 | $3.53 | - | 입력 $0.15 / 출력 $0.50 / 캐시 $0.015 (100만 토큰당) |

발표 자료나 일부 요약 기사는 "토큰마다 내부에서 층을 세 번 돌리기 때문에 긴 출력 토큰을 생성하지 않고도 깊게 추론한다"고 설명한다. 하지만 AA 실측에서 Inkling 2 Mini는 지수 전체를 도는 동안 총 1억 6,100만 출력 토큰(과제당 약 15만 2천 토큰)을 생성했다. 비교 대상 중앙값(8,570만 토큰)의 약 1.9배이고, Qwen3.8-27B(과제당 약 11만 토큰)보다도 38% 많다.

즉, 기본 설정에서는 내부 루프(3회 반복)와 긴 외부 추론 토큰(`thinking`)을 동시에 쓰고 있다. 그럼에도 과제 완료 시간이 38.2분에서 9.0분으로 4배 이상 줄어든 이유는 토큰 하나를 생성할 때 거치는 활성 파라미터가 5.4B로 작고, 아래에서 살펴볼 내장 추측 디코딩(DSpark)으로 초당 생성 속도를 높였기 때문이다.

이 점은 로컬에서 돌릴 때 특히 중요하다. 호스팅 서버는 초당 280토큰으로 생성해 15만 토큰을 9분 만에 처리하지만, 로컬 맥북이나 단일 GPU에서는 초당 토큰 생성 속도가 그보다 낮다. 출력 토큰이 많은 모델을 기본 설정(`reasoning_effort="high"`) 그대로 로컬에서 돌리면 응답 대기 시간이 길어진다. 로컬에서 응답 지연을 줄이려면 추론 강도를 낮추는 설정을 함께 조정해야 한다.

---

## "32GB 기기에서 100만 컨텍스트"의 실제 메모리 계산

Inkling 2 Mini가 내세운 또 하나의 사양은 100만 토큰(`1,048,576`) 컨텍스트다. 가중치가 약 20GB이고 32GB 맥북에서 돌아가며 100만 컨텍스트를 지원한다고 하면, 32GB 맥북에서 100만 토큰을 모두 채워 쓸 수 있는 것처럼 들린다. 실제로는 루프 구조와 하이브리드 어텐션의 KV 캐시 계산을 확인해야 한다.

### 루프 패스마다 따로 쌓이는 KV 캐시와 5:1 하이브리드 어텐션

vLLM과 모델 아키텍처 문서를 보면 중간 12개 층을 세 번 돌릴 때 각 패스는 KV 캐시를 공유하지 않고 따로 유지한다. 첫 번째 패스의 Key·Value와 세 번째 패스의 표현 분포가 다르기 때문이다. 따라서 KV 캐시 메모리는 물리 층 수인 24층이 아닌 **논리적 방문 수인 48층 규모**로 쌓인다.

만약 48회 방문 전체에 일반 글로벌 어텐션을 썼다면 컨텍스트가 길어질 때 메모리가 빠르게 소진됐을 것이다. Thinking Machines Lab은 이를 줄이기 위해 두 가지를 결합했다.

1. **GQA (Grouped-Query Attention)**: 어텐션 헤드 24개에 KV 헤드는 8개(차원 128)만 둔다.
2. **5:1 슬라이딩 윈도 + 글로벌 어텐션 배합**: 48회의 논리적 층 방문 가운데 40회는 최근 1,024토큰만 보는 슬라이딩 윈도 어텐션을 쓰고, 8회만 전체 문맥을 보는 글로벌 어텐션을 쓴다.

슬라이딩 윈도 층 40개는 컨텍스트가 3만 토큰이든 100만 토큰이든 항상 1,024토큰분 캐시만 유지한다. 컨텍스트 길이에 비례해 늘어나는 것은 글로벌 어텐션 방문 8회분뿐이다(토큰당 약 32KiB). 그 결과 표준 26B 전체 어텐션 모델보다는 긴 문맥 KV 캐시가 약 2.6배 작지만, 여전히 컨텍스트 길이에 따라 다음과 같이 메모리를 차지한다(BF16 KV 캐시 기준).

| 컨텍스트 길이 | KV 캐시 메모리 | 원본/Q8 가중치(~20–24GB) 합산 | Unsloth Q4_K_XL(~17.6GB) 합산 | 32GB 기기에서 가능한가 |
|---|---|---|---|---|
| 32K 토큰 | 약 1.2 ~ 1.3 GiB | 약 22 ~ 26 GB | 약 19 GB | 여유 있게 가능 |
| 128K 토큰 | 약 4.2 ~ 4.5 GiB | 약 25 ~ 29 GB | 약 22 GB | 가능 (OS·앱 메모리 고려 시 32GB 상한 근처) |
| 1M 토큰 | 약 32 ~ 35 GiB | 약 53 ~ 60 GB | 약 50 GB | 32GB 기기에서는 불가 (64GB+ 통합 메모리 또는 서버급 GPU + FP8 KV 캐시 필요) |

*(비전 입력을 함께 쓰면 비전 프로젝터 `mmproj-F16.gguf` 약 639MB와 이미지 토큰 버퍼가 추가로 붙는다.)*

계산해 보면 **32GB 맥북이나 24~32GB 단일 GPU에서 오프라인으로 안정적으로 쓸 수 있는 실용 컨텍스트 구간은 32K에서 128K 토큰 사이다.** 128K를 넘기면 가중치를 4비트(`UD-Q4_K_XL`, 17.6GB)로 낮추거나 KV 캐시 자체를 8비트/4비트로 양자화해야 디스크 스왑(swap) 없이 동작한다. 100만 토큰 전체를 로컬에서 쓰려면 64GB 이상의 통합 메모리를 가진 Mac Studio/MacBook Pro나 데이터센터 GPU가 필요하다.

---

## 내장 추측 디코딩(DSpark)과 실행 경로별 차이

루프 구조는 패스를 세 번 연속(serial)으로 실행해야 하므로, 같은 3.4B 활성 파라미터를 한 번만 통과하는 일반 MoE보다 토큰당 지연 시간이 길어진다. 이를 보완하려고 체크포인트 안에 **DSpark**라는 전용 추측 디코딩(speculative decoding) 드래프터 가중치(`mtp.safetensors`)가 함께 들어 있다.

DSpark는 별도 소형 모델을 띄우는 대신 블록 병렬 드래프트 백본에 저랭크 마르코프 헤드(low-rank Markov head)와 신뢰도 헤드(confidence head)를 붙여 한 번에 후보 토큰 여러 개(vLLM 기본 설정 7개)를 생성하고 루프 본체로 한꺼번에 검증한다.

다만 어떤 런타임으로 돌리느냐에 따라 지원 범위와 속도가 다르다.

- **vLLM 서버 (NVIDIA Hopper, Blackwell, DGX Spark, RTX 4090/5090 등)**: 출시 당일부터 패스별 개별 KV 캐시 관리, 게이트 메시지 커널 퓨전, 내장 DSpark(`--speculative-config '{"method":"dspark","num_speculative_tokens":7,"draft_sample_method":"probabilistic"}'`)를 모두 지원한다. 원본 혼합 정밀도(NVFP4 + MXFP8)도 하드웨어에서 바로 가속된다.
- **로컬 Mac / 소비자용 GPU (`Ollama`, `llama.cpp`, `Unsloth`)**: `ollama run inkling-2-mini` 한 줄로 내려받아 실행할 수 있고, Unsloth와 `llama.cpp`도 루프 레이어 전용 커널과 양자화본(`UD-Q4_K_XL` 17.6GB ~ `UD-Q8_K_XL` 24GB)을 출시 당일에 지원했다. 다만 하드웨어 의존성이 있는 NVFP4 네이티브 커널이나 DSpark 추측 디코딩은 로컬 GGUF 런타임에서 동일하게 가속되지 않는 경우가 있어, 서버 벤치마크(초당 280토큰)보다 로컬 생성 속도는 낮게 나온다.

---

## 기존 로컬·오픈웨이트 모델에서 옮길 때 고칠 것

지금 로컬이나 사내 서버에서 Qwen3.8-27B, Gemma 4 31B, 또는 클라우드 경량 모델(Claude Haiku 5.5, Gemini 3.8 Flash)을 코딩·문서 에이전트로 쓰고 있다면, Inkling 2 Mini로 옮기거나 병행할 때 세 가지를 조정해야 한다.

### 1. `reasoning_effort`가 실수(0.0~0.99)와 단계 이름을 모두 받는다

Hugging Face 저장소의 [`chat_template.jinja`](https://huggingface.co/thinkingmachines/Inkling-2-Mini)를 보면 추론 강도(`reasoning_effort`) 기본값이 `high` (`0.9`)로 잡혀 있다. 다른 모델과 달리 문자열 단계와 `0.0`~`0.99` 사이의 부동소수점 숫자를 모두 받는다.

| 단계 이름 | 매핑되는 숫자 | 동작 특징 및 권장 용도 |
|---|---|---|
| `none` | `0.0` | 추론을 완전히 끄지는 않고 최소화함. 짧은 분류·단순 질의 |
| `minimal` | `0.1` | 지연 시간이 중요한 실시간 자동완성·간단한 도구 선택 |
| `low` | `0.2` | 로컬 기기에서 돌리는 일상 코딩 보조, 문서 요약 |
| `medium` | `0.7` | 다단계 도구 호출(MCP), 화면 조작(ScreenSpot) |
| `high` (**기본값**) | `0.9` | 저장소 단위 버그 수정(DeepSWE), 복잡한 추론 |
| `xhigh` / `max` | `0.99` | 최대 추론. 출력 토큰이 크게 늘어나므로 로컬에서는 비권장 |

앞서 AA 측정에서 봤듯 기본값(`high`)으로 두면 과제당 출력 토큰을 평균 15만 개씩 생성한다. 로컬 맥북에서 Aider나 OpenCode 같은 코딩 에이전트에 연결해 쓸 때는 기본값을 그대로 쓰지 말고 **`low`(`0.2`)나 `medium`(`0.7`), 혹은 `0.3`~`0.5` 같은 중간 실수값**으로 낮춰서 응답 시간을 맞추는 것이 먼저다. 또한 공식 생성 설정의 기본 `temperature`는 `1.0`이다. 기존 코드에서 `temperature=0`으로 고정해 두었다면 루프 추론과 도구 호출에서 반복 출력이 생기지 않는지 먼저 확인해야 한다.

```python
# Transformers에서 추론 강도를 낮춰 호출하는 예시
inputs = processor.apply_chat_template(
    messages,
    reasoning_effort=0.4,  # 또는 "low", "medium"
    tokenize=True,
    add_generation_prompt=True,
    return_dict=True,
    return_tensors="pt",
)
```

### 2. vLLM 서빙 시 전용 파서와 KV 캐시 양자화 지정

사내 GPU 서버에 vLLM으로 띄워 OpenAI 호환 API로 연결할 때는 Thinking Machines 전용 추론·도구 파서(`inkling`)와 DSpark 설정을 함께 켜야 한다. 도구 응답 토큰 형식은 `<|message_tool|>`을 쓰므로 표준 파서로 두면 도구 호출 루프가 정상 동작하지 않는다.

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

32GB 단일 GPU에서 64K 이상의 긴 컨텍스트나 동시 요청을 처리하려면 `--kv-cache-dtype fp8`을 추가해 48회 방문분 KV 캐시 메모리를 절반으로 줄이는 편이 안전하다.

### 3. 로컬 코딩·컴퓨터 사용 에이전트에 연결할 때

- **Aider / OpenCode 연결**: Ollama에 올라온 모델(`ollama run inkling-2-mini`)을 `aider --model ollama/inkling-2-mini`로 바로 연결할 수 있다. 다만 Ollama의 기본 컨텍스트 길이는 대개 2K~4K로 작게 잡혀 있으므로, 저장소 코드를 넣으려면 Modelfile이나 요청 옵션에서 `num_ctx`를 `32768` 또는 `65536`으로 명시적으로 늘려야 한다(32GB 기기라면 `65536` 이하 권장).
- **문서·화면 인식 에이전트**: OmniDocBench(92.8%)와 ScreenSpot Pro(87.7%) 점수가 보여주듯, 이미지·PDF 페이지·화면 스크린샷을 직접 읽고 UI 좌표를 찾거나 문서를 구조화하는 작업에서 기존 27B~31B 오픈 모델보다 점수가 높다. 외부 API로 사내 화면이나 보안 문서를 보내기 어려운 환경에서 로컬 비전 에이전트로 쓰기에 적합하다.
- **단순 사실 질의는 RAG나 검색 도구를 함께 연결한다**: `TML-d24-varloop-research` 실험에서 확인했듯 루프는 암기 지식을 늘려주지 않는다(SimpleQA 8.4%). 사내 지식 응답에 쓸 때는 검색 도구(MCP)로 관련 문서를 찾아 컨텍스트에 넣어주는 구조로 구성해야 한다.

---

## 어떤 경우에 적합하고 어떻게 검증할까

지금까지의 수치를 종합하면 Inkling 2 Mini의 용도는 다음과 같이 정리된다.

- **적합한 경우**: 보안·비용·오프라인 제약 때문에 32GB 노트북이나 단일 GPU 워크스테이션 안에서 코딩 에이전트, MCP 도구 라우팅, 화면·문서 인식 에이전트를 돌려야 하는 경우. 같은 20GB 안팎의 메모리 예산에서 Qwen3.8-27B나 Gemma 4 31B보다 에이전트 코딩(DeepSWE)과 도구 호출(MCP Atlas) 점수가 높고 활성 연산량이 작다.
- **적합하지 않은 경우**: 외부 네트워크 연결이 자유롭고 클라우드 API를 쓸 수 있는 환경에서 더 높은 추론 성능을 원하는 경우. 예를 들어 [#84](/blog/84-claude-sonnet-haiku-5-5/)에서 다룬 Claude Haiku 5.5(AA 지수 29~43점, 작업당 $0.02~$0.21)나 [#83](/blog/83-gemini-4-argon/)의 Gemini 3.8 Flash(AA 지수 41점)는 AA 지수 20점인 Inkling 2 Mini보다 점수대가 높다. Inkling 2 Mini는 클라우드 모델을 대체하기보다 로컬 20GB 메모리 안에 들어오는 오픈웨이트 모델의 성능을 높이는 데 초점이 맞춰져 있다.

내 작업에서 기존 로컬 모델(예: Qwen3.8-27B)과 비교해 전환할지 결정하려면 다음 순서로 확인하면 된다.

1. **메모리와 컨텍스트 상한부터 고정한다.** 32GB 기기라면 GGUF `UD-Q4_K_XL`(17.6GB)이나 기본 Ollama 이미지를 띄우고 컨텍스트(`num_ctx`)를 32K와 64K로 고정한 뒤, 실제 에이전트 루프를 돌릴 때 메모리 스왑이 발생하지 않는지 확인한다.
2. **`reasoning_effort`를 세 단계(`0.2`, `0.5`, `0.9`)로 나눠 측정한다.** 대표 코딩·문서 과제 20~30개에서 기본값(`0.9`)이 내는 출력 토큰 수와 완료 시간을 재고, `0.5`나 `0.2`로 낮췄을 때 정답률이 유지되면서 지연 시간이 얼마나 줄어드는지 확인한다.
3. **도구 호출과 비전 과제를 따로 본다.** 일반 텍스트 대화보다 이 모델이 강점을 보인 MCP 도구 연쇄 호출과 스크린샷·PDF 표 읽기 과제를 평가셋에 넣는다.
4. **되돌릴 기준을 정한다.** 예를 들어 "`reasoning_effort=0.5`에서 기존 로컬 모델보다 과제 완료 시간이 길거나, 32K 컨텍스트에서 도구 호출 파싱 실패율이 높으면 기존 모델 유지"처럼 속도와 성공률을 함께 놓고 판단한다.

---

## 정리

Inkling 2 Mini는 물리 층 24개 중 중간 12개 층을 세 번 반복 실행하고 NVFP4·MXFP8 혼합 정밀도를 써서, 48층 깊이의 멀티모달 에이전트 모델을 20GB 체크포인트 안에 담았다. 가변 루프 체크포인트의 실험 결과는 이 구조의 역할과 한계를 명확히 보여준다. 가중치를 반복 통과한다고 모델이 모르던 사실을 새로 기억해 내지는 못하지만, 컨텍스트 안에 주어진 코드와 문서의 관계를 여러 단계로 추적하는 능력은 패스를 거듭할수록 올라간다.

로컬이나 사내 서버에 도입할 때 챙겨야 할 설정은 세 가지다. 첫째, 가중치는 20GB로 줄었어도 KV 캐시는 루프 패스마다 따로 쌓이므로 32GB 기기에서는 컨텍스트를 32K~128K 안으로 잡아야 한다. 둘째, 기본 추론 설정(`high`, `0.9`)은 출력 토큰을 많이 쓰므로 로컬에서는 `reasoning_effort`를 `0.2`~`0.7` 사이로 낮춰 지연 시간을 맞춰야 한다. 셋째, 서버(vLLM)에서는 전용 `inkling` 파서와 내장 DSpark 추측 디코딩, `--kv-cache-dtype fp8`을 함께 켜야 발표된 속도와 메모리 효율을 얻을 수 있다.

---

*참고: [Inkling 2 Mini 모델 카드 (Thinking Machines Lab, 2026-11-20)](https://thinkingmachines.ai/model-card/inkling-2-mini/), [thinkingmachines/Inkling-2-Mini (Hugging Face)](https://huggingface.co/thinkingmachines/Inkling-2-Mini), [thinkingmachines/TML-d24-varloop-research (Hugging Face)](https://huggingface.co/thinkingmachines/TML-d24-varloop-research), [Inkling 2 Mini on vLLM: Day-0 Support for a Looped Model (vLLM Blog, 2026-11-20)](https://vllm.ai/blog/inkling-2-mini-on-vllm-day-0-support-for-a-looped-model), [unsloth/Inkling-2-Mini-GGUF 문서](https://huggingface.co/unsloth/Inkling-2-Mini-GGUF), [Ollama — inkling-2-mini](https://ollama.com/library/inkling-2-mini), [Artificial Analysis — Inkling 2 Mini](https://artificialanalysis.ai/models/inkling-2-mini). 벤치마크 비교표와 패스 수별 평가 점수는 Thinking Machines Lab의 공식 모델 카드 수치이고, 지능 지수(20점)와 과제당 출력 토큰(약 15만 2천), 완료 시간(9.0분), 비용($0.59)은 Artificial Analysis 측정치다. KV 캐시 메모리와 GGUF 양자화별 메모리 요구량은 아키텍처 사양(토큰당 32KiB)과 Unsloth 문서를 기준으로 정리했다. 이 글은 공개된 문서와 측정치로 분석했으며 모델을 직접 실행해 측정하지 않았다.*
