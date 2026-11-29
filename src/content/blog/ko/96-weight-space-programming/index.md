---
title: "Weight-Space Programming 분석: 모델이 역전파 없이 다른 모델의 가중치를 직접 고칠 때 벌어지는 일"
summary: "11월 초 MIT CSAIL 연구진(Takehi, Teoh, Alex Zhang, Omar Khattab)이 공개한 Weight-Space Programming(WSP)은 프런티어 LLM이 다른 신경망의 가중치 행렬을 읽고 코드로 패치해 경사하강법이나 역전파 없이 성능을 높이는 기법이다. 대표 실험에서 GPT-6 Astra는 Qwen3.5-0.8B의 15·19번 층 MLP 출력 열 64개(전체 파라미터의 0.016%, 131,072개)만 수정해 반복 루프를 해소하고 MATH-500 점수를 7.9%에서 48.1%로, IFEval을 21.0%에서 62.3%로 올렸다. 뒤이어 나온 오픈소스 옵티마이저 dspy-wsp는 소형 판정 모델 d1-omni-600M의 정확도를 단일 맥북에서 $5~$8의 forward pass 25번만으로 16%p 올렸다. 11월 중순 잇달아 나온 세 편의 검증 논문(arXiv:2611.08070, 2611.09382, 2611.18553)을 대조해 보면, 이 능력이 출력층 부근의 통계 계산·사전 학습 암기·REPL 기반 국소 가중치 조향(steering)의 결합으로 작동한다는 점이 드러난다. 실제 작동 원리와 한계, 소형 모델 패치에 활용할 수 있는 범위를 정리했다."
date: "2026-11-22T18:00:00+09:00"
tags:
  - weight-space-programming
  - dspy
  - agent-engineering
  - slm
  - decision-model
  - mechanistic-interpretability
draft: false
---

지금까지 모델이 자기 자신이나 다른 모델을 개선하는 방식은 크게 두 가지였다. 하나는 큰 모델이 합성 데이터나 판정 라벨을 만들어 작은 모델을 다시 학습(경사하강법·역전파)시키는 방식이고([#73 Jev 부트스트랩 분류기](/blog/73-jev-bootstrap-classifier/)), 다른 하나는 가중치를 그대로 둔 채 모델을 감싼 하네스의 프롬프트·스킬·메모리를 에이전트가 고치는 방식이다([#54 Prime Agent](/blog/54-prime-agent-self-improving-harness/)). 어느 쪽이든 신경망의 가중치 텐서 자체는 경사하강법 옵티마이저만 갱신하는 영역으로 다뤄졌다.

11월 초 MIT CSAIL의 Rikiya Takehi, Jayden Teoh, Alex Zhang, Omar Khattab이 공개한 [**"Sparks of Weight-Space Programming"**](https://rikiyat.github.io/blog/weight-space-programming/)은 다른 접근을 시험했다. 공저자인 Alex Zhang과 Omar Khattab은 [#54](/blog/54-prime-agent-self-improving-harness/)에서 다룬 RLM(Recursive Language Models) 논문의 저자들이기도 하다. RLM에서 긴 프롬프트를 파이썬 REPL의 변수로 두고 모델이 코드로 탐색하게 했던 구조를, 이번에는 **다른 신경망의 가중치 텐서**에 적용했다.

실험에서 GPT-6 Astra는 `Qwen3.5-0.8B`의 가중치 중 **0.016%(131,072개 파라미터)**만 파이썬 코드로 수정해, 역전파(backpropagation) 없이 MATH-500 점수를 7.9%에서 48.1%로, GSM8K를 13.8%에서 67.1%로, 지시 준수 평가인 IFEval을 21.0%에서 62.3%로 올렸다. 이어 Cmpnd는 이를 DSPy 옵티마이저로 구현한 오픈소스 [`cmpnd-ai/dspy-wsp`](https://github.com/cmpnd-ai/dspy-wsp)를 공개했고, [#87](/blog/87-small-decision-models/)에서 다룬 587M 규모의 소형 판정 모델 `d1-omni-600M`의 정확도를 파인튜닝 없이 16.0%p 올렸다고 발표했다.

이후 2주 사이에 이를 검증하는 후속 논문 세 편([arXiv:2611.08070](https://arxiv.org/abs/2611.08070), [arXiv:2611.09382](https://arxiv.org/abs/2611.09382), [arXiv:2611.18553](https://arxiv.org/abs/2611.18553))이 나왔다. 원 연구와 Simon Willison의 로컬 재현 실험, `dspy-wsp`의 구현 구조, 세 검증 논문의 대조 실험을 나란히 놓고 무엇이 실제로 작동하는 메커니즘이고 어디까지가 한계인지 따져본다.

<!-- 필자 확인: 이 사례를 처음 접했을 때 든 생각이나, #54 Prime Agent / #73 Jev 실험과 연결해 덧붙이고 싶은 필자의 한 줄 판단이 있다면 여기에 추가 -->

---

## 0.016% 가중치 수정은 실제로 어떻게 동작했나

"LLM이 다른 LLM의 가중치를 고쳐 수학 점수를 6배 올렸다"는 요약만 보면, 큰 모델이 작은 모델에 수학 지식을 새로 넣어준 것처럼 들린다. 원 실험(Experiment 8)의 로그([`RikiyaT/lm_understand-logs`](https://github.com/RikiyaT/lm_understand-logs))와 후속 분석을 보면 실제 과정은 훨씬 구체적이고 범위가 좁다.

1. **기존 결함 진단**: `Qwen3.5-0.8B`는 기본 상태에서 수학 문제를 풀 때 같은 문장이나 추론 단계를 되풀이하는 반복 루프(repetition loop) 문제를 겪고 있었다. 공식 모델 카드에도 언급된 알려진 결함이었고, 이 때문에 응답의 약 93%가 최대 토큰 한도(timeout)에 걸려 잘리면서 오답 처리됐다. 수학 계산 능력이 없어서 7.9%가 나온 것이 아니라 답을 내기 전에 루프에 걸려 멈췄던 것이다.
2. **REPL 안에서 활성화와 가중치 탐색**: 작성자 모델(GPT-6 Astra)은 파이썬 커널 안에서 몇 개의 연습 문항으로 forward pass를 실행해 층별 은닉 상태(hidden state)와 가중치 행렬의 특이값·노름(norm)을 확인하며 어느 층에서 반복 방향 벡터가 증폭되는지 찾았다.
3. **국소 가중치 차감(projection subtraction)**: Astra는 임베딩이나 어텐션, 출력 헤드는 건드리지 않고 15번 층과 19번 층의 MLP `down_proj` 행렬에서 특정 출력 열 64개만 골라, 반복 루프를 유발하는 방향 성분을 빼내는(subtract) 패치를 적용했다. 수정된 파라미터 수가 두 층 합쳐 131,072개(8억 개 중 0.016%)다.

| 평가 벤치마크 | 수정 전 (`Qwen3.5-0.8B`) | 0.016% 패치 후 | 변화 | 실제 원리 |
|---|---|---|---|---|
| **MATH-500** | 7.9% | **48.1%** | +40.2%p | 93%에 달하던 반복 루프 절단 해소 |
| **GSM8K** | 13.8% | **67.1%** | +53.3%p | 이미 학습돼 있던 산술 추론 경로 복구 |
| **IFEval** (지시 준수) | 21.0% | **62.3%** | +41.3%p | 수학용 패치가 일반 생성 루프도 함께 완화 |

이 실험에서 일어난 일은 **모델이 원래 가지고 있었지만 특정 층의 과도한 활성화 방향 때문에 가로막혀 있던 능력을 에이전트가 REPL 실험으로 찾아내 해당 성분을 줄인(ablation/steering) 것**이다.

후속 논문인 상하이 AI 연구소·퉁지대·푸단대 팀의 [arXiv:2611.09382](https://arxiv.org/abs/2611.09382)(*Exploring Weight-Space Programming: Capabilities, Generalization, and Limitations*)는 이 실험을 `Qwen3.5-0.8B`와 `Qwen3.5-9B`로 넓혀 재현했다. 여기서도 1,023개 파라미터만 수정해 MATH-500 점수를 29.45%p 올리는 데 성공했고, 수학 문항으로 찾은 패치가 GPQA Diamond와 IFEval 점수까지 함께 올리는 교차 과제 일반화(cross-task generalization)를 확인했다. 다만 에이전트가 어떤 탐색 경로(trajectory)를 밟느냐에 따라 패치 성능의 편차가 크고, 9B 이상으로 모델이 커질수록 국소 패치 하나로 얻는 향상 폭은 줄어든다는 한계도 함께 보고했다.

---

## 도구 없이 가중치 텍스트만 읽는 실험: 로컬 27B 재현과 라벨 섞기 반증

MIT CSAIL 연구의 또 다른 축은 도구 없이 가중치 숫자만 텍스트로 읽고 신경망이 하는 일을 맞히는 실험(Zero-Shot Weight Reading)이다. 10×10 격자 위에서 퐁(Pong), 브레이크아웃(Breakout), 팩맨(Pac-Man), 프리웨이(Freeway)를 플레이하도록 PPO 강화학습으로 훈련한 작은 정책 신경망(파라미터 약 17,253개)의 부동소수점 배열을 설명 없이 프롬프트에 그대로 넣었을 때, GPT-6 Astra가 어떤 게임인지 맞혔다는 내용이다.

11월 3일 Simon Willison은 [자신의 맥북에서 LM Studio로 `Qwen 3.8 27B` (`Q4_K_M.gguf`)를 돌려 이 실험을 그대로 재현](https://simonwillison.net/)했다. 코드 실행 도구를 주지 않고 1만 7천여 개의 가중치 텍스트만 넣었는데, 로컬 27B 모델이 한 네트워크당 46분에서 1시간 넘게 행·열 산술 추론 토큰을 생성한 끝에 4개 중 3개(팩맨, 퐁, 브레이크아웃)를 72~88% 확신도로 맞혔다(프리웨이만 팩맨류 격자 게임으로 오답). 가중치 해석이 중형 오픈웨이트 모델에서도 재현된다는 점을 보여준 실험이었다.

닷새 뒤 나온 Nazmus Sakib Ahmed의 감사 논문([arXiv:2611.08070](https://arxiv.org/abs/2611.08070), *Can an LLM Actually Reason and Program about Neural Network's Weights or is it just memorization on steroids?*)은 이 가중치 해석이 실제로 어떤 계산을 수행하는지 대조 실험으로 검증했다.

저자는 Claude Opus 5.5에게 파이썬 도구 없이 텍스트로 다양한 이미지 분류 신경망의 가중치를 읽혔다. 결과는 모델이 실제로 계산하는 영역과 사전 지식에 의존해 추측하는 영역을 구분해 보여준다.

1. **네트워크 가장자리(입출력층·정규화층)의 국소 산술은 실제로 계산한다**: 모델은 배치 정규화(BatchNorm)의 평균·분산 통계를 보고 학습이 몇 스텝쯤 진행됐는지 추론하거나, 마지막 출력층 가중치의 부호(sign) 패턴과 코사인 유사도를 계산해 10개 출력 클래스가 크게 두 묶음(예: CIFAR-10의 탈것 4종과 동물 6종)으로 갈라진다는 군집 구조를 정확히 찾아냈다.
2. **중간 층을 관통하는 연산 흐름은 추적하지 못하고 사전 학습된 데이터셋 템플릿으로 빈칸을 채운다**: 모델이 "이 네트워크는 CIFAR-10을 학습했다"고 답한 이유는 가중치 전체의 특징 추출 회로를 따라가서가 아니었다. 입력 차원과 출력 클래스 수(10개), 그리고 앞서 구한 두 묶음 구조를 보고 사전 학습 데이터에서 가장 흔히 본 템플릿인 CIFAR-10을 연결한 것이었다.
   - 패스트푸드 이미지로 학습한 네트워크를 주자 똑같이 "CIFAR-10"이라고 답했다.
   - 일본어 고전 문자 데이터셋인 KMNIST로 학습한 네트워크는 "MNIST 숫자"로 답했다.
   - 위성 사진 데이터셋인 SAT-6 분류기는 "CIFAR-10 동물 사진"으로 읽었고, 나무(tree) 특징에 강하게 반응하는 출력 뉴런을 동물 데이터셋일 것이라는 전제에 맞춰 "개구리(frog)"라고 분류했다.
3. **라벨 순서 섞기(Label Permutation) 대조 실험**: 연구자가 CIFAR-10의 클래스 라벨 번호(0~9번) 순서를 임의로 섞어 다시 학습시킨 네트워크의 가중치를 주자, 모델은 출력층 산술 계산을 통해 바뀐 인덱스 번호에서 탈것 그룹과 동물 그룹이 갈라진다는 구조적 분할 자체는 정확히 찾아냈다. 그러나 각 인덱스가 구체적으로 어떤 클래스(비행기, 개구리, 말 등)인지 이름을 붙일 때는 자신이 기억하고 있던 원래 CIFAR-10 라벨 순서를 그대로 적용해 모든 클래스 쌍의 의미 해석이 틀렸다.

이 대조 실험이 보여주는 결론은 분명하다. LLM이 텍스트로 주어진 가중치를 읽을 때 수행하는 작업은 **가장자리 층(입출력·편향·정규화)에 대한 국소 산술 계산과 사전 학습 문헌에서 익힌 데이터셋·아키텍처 전제의 결합**이다. 중간 은닉층 수십 개를 통과하는 비선형 행렬 곱셈을 컨텍스트 안에서 시뮬레이션해 의미를 읽어내는 방식은 아니다.

---

## 표준 벤치마크(WeightBench)로 본 현재 모델들의 수준

11월 18일 공개된 [arXiv:2611.18553](https://arxiv.org/abs/2611.18553)(*WeightBench: Evaluating Language Models as Weight-Space Programmers*)은 이 능력을 5개 트랙, 42개 과제로 표준화해 주요 모델을 같은 기준선에서 평가했다. 대상 네트워크는 2,000개 파라미터 규모의 제어 정책 MLP부터 7B 트랜스포머 언어 모델까지 포함된다.

| 트랙 | 평가 내용 | 현재 프런티어 모델의 성취 수준 |
|---|---|---|
| **1. READ** (정적 진단) | 실행 없이 가중치만으로 기능·결함·훈련 상태 파악 | 소형 네트워크와 가장자리 통계 진단에 강함 |
| **2. FIX** (가중치 패치) | 결함이 있는 기존 네트워크의 가중치를 고쳐 복구 | 반복 루프·단일 편향 교정은 성공하나 대형 모델에서는 부작용(collateral damage) 빈발 |
| **3. META** (불가능성 검증) | 요구된 가중치 수정이 구조적으로 불가능한지 판별 | 가장 취약함 — 불가능한 수정과 어려운 수정을 구분하지 못하고 무리한 패치 시도 |
| **4. WRITE** (제로샷 합성) | 학습 루프 없이 규칙만 보고 동작하는 소형 신경망 가중치 작성 | 2K급 단순 제어·게임 정책에서는 RL 학습 모델과 대등하거나 앞섬 |
| **5. SYSTEMS** (시스템 최적화) | 데이터 없는 모델 압축(data-free compression) 등 | 대형 언어 모델 압축에서는 기존 양자화·가지치기 기법 대비 실효성 낮음 |

42개 과제 전체에 대한 모델별 매크로 평균 점수는 다음과 같다.

| 모델 | WeightBench 매크로 평균 | 비고 |
|---|---|---|
| **GPT-6.1 Sol** | **0.568** | 38개 과제 기준 |
| **Claude Opus 5.5** | **0.535** | 42개 전체 과제 완료 |
| **Claude Sonnet 5.5** | 0.466 | 42개 과제 |
| **Claude Haiku 5.5** | 0.402 | 42개 과제 |
| **DeepSeek V4 Flash** | 0.215 | 42개 과제 |

가장 높은 GPT-6.1 Sol과 Claude Opus 5.5도 절반을 조금 넘는 점수(0.53~0.57)에 머문다. 특히 7B급 언어 모델을 수정하는 과제에서는 한 가지를 고치면 다른 능력이 떨어지는 부작용(collateral damage)과 데이터 없는 압축 실패, 구조적으로 불가능한 요구를 거르지 못하는(META 트랙) 한계가 나타났다.

---

## 실무에서 활용할 수 있는 영역: `dspy-wsp`로 소형 판정 모델 패치하기

검증 결과를 종합해 보면 Weight-Space Programming이 당장 실용적인 효과를 내는 영역은 **파라미터가 600M~2B 수준으로 작고, 입출력 형식이 고정된 온디바이스 판정 모델(decision model)**이다.

11월 중순 Cmpnd가 공개한 [`cmpnd-ai/dspy-wsp`](https://github.com/cmpnd-ai/dspy-wsp)가 그 예다. 이 도구는 DSPy 프레임워크 안에 `WeightSpace`라는 옵티마이저를 추가해, GPU 학습 클러스터나 역전파 파이프라인 없이 단일 맥북에서 소형 판정 모델의 가중치를 패치한다.

### `dspy-wsp`의 실행 구조와 보안 경계

`dspy-wsp`는 도구 없는 가중치 텍스트 읽기에 의존하지 않고 샌드박스 안의 제한된 실험 루프로 동작한다.

1. **격리된 샌드박스 실행**: 작성자 모델(예: GPT-6 Astra)이 타깃 소형 모델의 레이어를 검사하고 파이썬 텐서 수정 코드를 작성하면, 호스트는 이를 Linux의 `bubblewrap`이나 macOS의 `sandbox-exec`로 격리된 환경에서 실행한다.
2. **Forward Pass 25회 예산 제한**: 역전파(gradient 계산)는 쓰지 않고, 소량의 연습 예제에 대해 최대 25번의 forward pass만 실행하며 수정한 가중치 패치가 점수를 올리는지 확인하고 수치를 조정한다.
3. **차분 패치 배포 포맷 (`manifest.json` + `edit.npz`)**: 최적화가 끝나면 수 기가바이트짜리 모델 전체를 다시 저장하지 않는다. 원본 공개 체크포인트의 SHA-256 해시와 수정된 소수 텐서 오프셋만 압축한 `edit.npz` + `manifest.json` 패치 파일만 내보낸다. 운영 환경에서는 원본 가중치를 로드한 뒤 이 패치만 덮어쓰면 된다.

### 모델 크기별 효과와 한계

Cmpnd가 400개 평가 문항으로 구성된 Typed Decisions 벤치마크에서 [#68](/blog/68-jev-style-engine/)과 [#87](/blog/87-small-decision-models/)에서 다룬 소형 판정 모델들을 패치해 측정한 결과다. 판정 임계값을 재보정하는 기존 DSPy 옵티마이저(`ReAnchor`)와 단독·결합 효과를 비교했다.

| 대상 판정 모델 | 크기 | 수정 전 | `WeightSpace` 단독 | `ReAnchor` 단독 | `WeightSpace + ReAnchor` | 단독 향상 폭 |
|---|---|---|---|---|---|---|
| **NanoJev** (`Qwen3-0.6B` 기반) | 0.6B | 39.2% | 52.4% | — | **56.4%** | **+13.2%p** |
| **Liquid AI `d1-omni-600M`** | 587M | 50.9% | 66.9% | 60.2% | **69.1%** | **+16.0%p** |
| **Liquid AI `d1-2B`** | 2B | 60.6% | 74.0% | — | **77.9%** | **+13.4%p** |
| **Cloudflare `Clef-Flash`** | 9B | 68.8% | 70.7% | — | **75.3%** | **+1.9%p** |

이 표는 모델 크기에 따른 효과 차이를 보여준다.

- **600M~2B 급 소형 판정 모델에서는 향상 폭이 크다.** [#87](/blog/87-small-decision-models/)에서 `d1-omni-600M`은 휴대폰이나 소형 보드에 들어갈 만큼 작지만 기본 판정 점수가 낮다는 것이 약점이었다. `dspy-wsp`는 단일 맥북에서 78~167분, 프런티어 API 비용 $5.42~$7.63을 들여 이 600M 모델의 판정 정확도를 50.9%에서 66.9%(ReAnchor 결합 시 69.1%)로 올렸다. LoRA 파인튜닝용 GPU 서버를 빌리고 수천 개의 학습 데이터를 구축하기 전에 먼저 시도해 볼 만한 비용과 시간이다.
- **9B 급(`Clef-Flash`)으로 올라가면 `WeightSpace` 단독 효과가 +1.9%p로 줄어든다.** 모델이 커지고 사후 학습이 잘 되어 있을수록, 25번의 forward pass 탐색만으로 찾을 수 있는 단순 병목(특정 층의 편향이나 루프)이 거의 남아 있지 않기 때문이다. 9B 이상 모델에서는 가중치를 수정하는 것보다 출력 확률 임계값을 보정하는 `ReAnchor`(+4.6%p 추가 상승)나 프롬프트·스키마 조정이 더 안전하고 효과적이다.

---

## 기존 모델 개선 방식과의 비교 및 적용 순서

지금까지 이 블로그에서 다룬 모델·에이전트 개선 방식들과 나란히 놓으면 각 기법의 적용 범위가 구분된다.

| 방식 | 건드리는 대상 | 필요한 자원 | 강점 | 한계 및 위험 |
|---|---|---|---|---|
| **하네스 자기 개선** ([#54 Prime Agent](/blog/54-prime-agent-self-improving-harness/)) | 프롬프트, 스킬, 메모리, 도구 코드 | 실행 중 백그라운드 LLM 호출 | 모델 변경 없이 즉시 반영, ID 롤백 가능 | 스킬 라이브러리 오염(보상 해킹), 토큰 비용 증가 |
| **출구 보정 / 임계값 조정** ([#68](/blog/68-jev-style-engine/), `ReAnchor`) | 출력 logits 스케일링, 선택지 임계값 | 라벨된 검증 문항 수십~수백 개 | 수 분 내 완료, 원래 모델 능력 훼손 없음 | 모델 내부의 반복 루프나 구조적 결함은 못 고침 |
| **Weight-Space Programming** (`dspy-wsp`) | 가중치 텐서의 소수(0.01% 안팎) 열·편향 | 프런티어 API($5~$8) + 로컬 CPU/MPS에서 forward 25회 | 역전파·GPU 클러스터 없이 0.6B~2B 모델의 병목 제거, 수 메가바이트 `.npz` 패치 배포 | 새로운 도메인 지식 주입 불가, 7B+ 모델에서 부작용 위험 |
| **합성 데이터 증류 / LoRA 파인튜닝** ([#73](/blog/73-jev-bootstrap-classifier/)) | 어댑터 또는 전체 가중치 (역전파) | 검수된 라벨 수천 개 + 학습용 GPU | 새로운 도메인 규칙과 지식을 안정적으로 학습 | 데이터 구축·검수 비용과 학습 파이프라인 운영 부담 |

### 실무 적용 순서

소형 오픈웨이트 모델(0.6B~3B)의 성능을 높여야 한다면 다음 순서로 확인하는 것이 합리적이다.

1. **실패 원인이 지식 부족인지 출력 결함(반복 루프·과신·형식 이탈)인지 먼저 구분한다.** 모델이 학습하지 않은 사내 규정을 묻는 것이라면 WSP로는 해결되지 않으며 RAG나 파인튜닝을 써야 한다. 반대로 쉬운 문항에서도 반복 루프에 빠져 토큰 한도를 채우거나 특정 선택지로만 쏠리는 현상이라면 WSP 적용 대상이 된다.
2. **판정 모델이라면 `ReAnchor`(출력 보정)를 먼저 실행하고, 부족할 때만 `WeightSpace`를 추가한다.** 가중치를 수정하지 않는 온도 스케일링(temperature scaling)과 임계값 보정이 가장 안전하다. 그것으로 해결되지 않는 0.6B~2B 모델에서 `dspy-wsp`를 샌드박스(`bubblewrap`/`sandbox-exec`) 안에서 25 패스 예산으로 실행한다.
3. **교차 과제 회귀 테스트(collateral damage check)를 반드시 거친다.** WeightBench([arXiv:2611.18553](https://arxiv.org/abs/2611.18553))가 보여주듯 특정 벤치마크 점수를 올리는 국소 가중치 수정이 다른 입력에서 성능을 떨어뜨릴 수 있다. 목표 과제 평가셋뿐 아니라 기존에 정상 동작하던 일반 문항 세트를 함께 돌려 점수가 떨어지지 않았는지 확인한 뒤에만 `edit.npz` 패치를 배포한다.

---

## 정리

Weight-Space Programming은 경사하강법 없이도 에이전트가 다른 신경망의 가중치를 코드로 수정해 성능을 개선할 수 있음을 보여줬고, 뒤이어 나온 세 편의 검증 논문은 그 작동 범위와 한계를 구체적으로 밝혀냈다. 핵심 메커니즘은 **파이썬 REPL에서 층별 활성화와 가장자리 통계를 확인하며 반복 루프나 편향을 일으키는 소수(0.01% 안팎) 가중치 열을 찾아 차감·조향하는 국소 패치**다.

따라서 활용 범위도 명확하다. 새로운 지식을 주입하거나 7B 이상의 큰 모델을 수정하는 용도보다, 600M~2B 규모의 온디바이스 소형 모델이 겪는 반복 루프나 판정 쏠림을 GPU 학습 파이프라인 없이 소규모 `.npz` 패치로 교정하는 도구로 쓸 때 실용적이다.

---

*참고: [Sparks of Weight-Space Programming: LLMs can natively read & write neural network weights (Takehi, Teoh, Zhang, Khattab, MIT CSAIL, 2026-11)](https://rikiyat.github.io/blog/weight-space-programming/), [실험 로그 저장소 (RikiyaT/lm_understand-logs)](https://github.com/RikiyaT/lm_understand-logs), [Qwen 3.8 27B on my laptop can interpret model weights, too (Simon Willison, 2026-11-03)](https://simonwillison.net/), [Can an LLM Actually Reason and Program about Neural Network's Weights or is it just memorization on steroids? (Nazmus Sakib Ahmed, arXiv:2611.08070)](https://arxiv.org/abs/2611.08070), [Exploring Weight-Space Programming: Capabilities, Generalization, and Limitations (Hu et al., arXiv:2611.09382)](https://arxiv.org/abs/2611.09382), [WeightBench: Evaluating Language Models as Weight-Space Programmers (Marasini et al., arXiv:2611.18553)](https://arxiv.org/abs/2611.18553), [cmpnd-ai/dspy-wsp (GitHub)](https://github.com/cmpnd-ai/dspy-wsp). 이 글의 수치는 원 논문들과 공식 저장소, 후속 검증 논문의 공개 데이터를 대조해 정리한 것이며 직접 가중치 패치 실험을 실행하지는 않았다.*
