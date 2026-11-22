# ARTEX 조사 노트 (2026-10-16)

국내 금융권 침해에 쓰인 것으로 지목된 오픈소스 AI 침투 테스트 도구 ARTEX에 대한 외부 분석 자료 정리. 방어 관점 자료 위주로 모았다. ARTEX를 직접 실행하지는 않았다.

## 1. 개요

- 중국 개발자(Autumn-27)가 2026-07-26 GitHub에 AGPL-3.0으로 공개한 LLM 멀티 에이전트 기반 자율 침투 테스트 도구.
- 모델이 아니라 오케스트레이터. 외부 LLM과 보안 도구를 호출해 정보 수집, 취약점 탐색, 검증을 자동화한다.
- 2026-10-07 CrowdStrike가 국내 금융권 침해 도구로 지목했다.
- 2026-10-08 개발자가 오용을 이유로 저장소를 비공개로 전환했다. 업데이트도 중단했다.
- 포크는 남아 있다. 한국어판 포크 `jiwoochris/artex-global`은 2026-10-03에 만들어졌고, 10-16 기준 스타 1,558개, 포크 1,852개다(포크가 스타보다 많다). README 상단에 오남용 경고와 방어·탐지 가이드가 있다.

## 2. CrowdStrike 보고서 (2026-10-07)

출처: [Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance](https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/)

- **기간:** 2026년 9월 말 ~ 10월 초.
- **발견 경위:** 공격자가 통제하던 서버에 디렉터리가 열려 있었다. 그 안에서 Claude Code 세션 기록, Claude 메모리 파일, ARTEX 설정 파일이 나왔다.
- **인프라:** 서버 두 대. 홍콩 서버에 Claude Code 기록이 있었고, 다른 서버에서 ARTEX를 돌렸다. 프록시 IP 9개. 원문에 IoC 표가 있다.
- **모델:** ARTEX의 주 모델은 DeepSeek(v4.1-flash). API 재판매·중계 서비스를 거쳐 호출했다. GLM-5.3과 Grok 4.6을 일부 세션에서 썼다.
- **Claude Code 역할:** 침투가 아닌 보조 용도였다. 이력서 작성, 탈취 데이터 판매처(텔레그램 채널) 조사 등.
- **침투 지점:** 주력 시스템이 아닌 주변 서비스였다. 한 은행은 대출 중개인용 대출 진행 조회 서비스, 다른 은행은 직원용 모바일 업무 지원 시스템.
- **ATT&CK:** VPS 확보(T1583.003), 오픈소스 AI 침투 도구 확보(T1588.007), 프록시 경유(T1090). 새로운 공격 기법은 없었다.
- **탐지 힌트:** 웹 서버 HTML의 `ARTEX` 문자열, 외부에 노출된 `.claude/` 디렉터리나 `CLAUDE.md` 파일.
- **확신도:** 행위자 국적·동기는 moderate. ARTEX와 국내 침해의 연결은 IP와 대상이 겹친다는 근거로 likely. 피해 기관 수는 미확인. 운영자 신원도 확정하지 못했다.
- **한계:** 근거가 공격자 로그뿐이다. 피해 기관이나 당국이 독립적으로 확인한 내용은 없다. 크리덴셜 스터핑 같은 전통적 수법이었을 가능성도 거론된다.

## 3. 피해 보도

- The Register: 최소 5곳(신한·KB국민·하나·예가람저축은행·BNK부산). 신한 약 2만 5천 명, KB 119명, 하나 89명.
- 매체에 따라 5·7·9곳, 노출 인원 약 6만 8천 명으로 집계가 다르다.
- 노출 정보: 이름, 연락처, 주민등록번호, 연소득, 대출 한도.
- 금융위원회가 고객 경보를 발령했고, 경찰청이 수사 중이다. 10-19 국정감사에 5대 시중은행장 소환이 의결됐다.

## 4. 안랩 분석 (2026-10-09)

출처: [서울경제](https://m.sedaily.com/article/20099790), [runtimewire](https://runtimewire.com/article/south-korea-bank-breaches-artex-ai-probe)

- **v2 구조:** 총괄 '플래너' 에이전트가 여러 '워커' 에이전트에 작업을 나눠 준다. 에이전트별 진행 상태, 실행 시간, 도구 사용 기록, 공유 작업 공간, 보고서, 외부 도구 연동을 갖췄다. 안랩은 이를 "플랫폼 형태로 발전"했다고 평가했다.
- **인터넷 노출 시스템 추적:** ARTEX 접속 화면 394개, Sub2API(AI API 중계) 252개, Scope Sentry(노출 자산 점검) 22개, CyberStrikeAI 15개. 외신의 "600개 IP"는 연합뉴스 요약으로 보인다.
- **주의:** 설치 사실만으로 악성이라 보기 어렵고, 같은 운영자의 소행이라고 단정할 수 없다고 밝혔다.

## 5. 티오리 백서와 탐지 룰 (2026-10-15)

출처: [보안뉴스](https://www.boannews.com/news/articleView.html?idxno=146407), [ZDNet Korea](https://zdnet.co.kr/view/?no=20261015170836), [이투데이](https://www.etoday.co.kr/news/view/2636046), 저장소 [theori-io/aipt-detections](https://github.com/theori-io/aipt-detections)

### 실험 결과
- 통제된 환경에서 ARTEX와 CyberStrikeAI를 직접 실행해 네트워크·서버 로그의 흔적을 측정했다.
- AI 도구는 사람 없이 계획하고 도구를 실행하면서 고유 식별 정보를 남긴다. 요청 순서·빈도·반복 양상에 패턴이 있고, 추론을 마친 뒤 요청을 한꺼번에 몰아 보낸다.
- CyberStrikeAI가 호출한 스캐너는 20분 동안 약 3만 2천 건의 요청을 보냈다. 대상 서비스 가용성에 영향을 줄 수 있는 수준.
- ARTEX로 단순 취약점 점검을 하던 중 실험용 데이터가 실제로 삭제됐고, LLM 기반 안전장치를 켠 상태에서도 막지 못했다.

### 권고
- 통제된 AI 보안 도구로 자기 자산을 더 짧은 주기로 점검한다.
- 검증되지 않은 오픈소스 AI 도구를 운영 환경에 바로 도입하지 않는다.
- 탐지 룰을 플레이북과 연계해 대응을 자동화한다.

### aipt-detections 저장소
- 대상 도구 11종: ARTEX(v0.3.15, 커밋 `e6ec569`), CyberStrikeAI, HexStrike-AI, PentAGI, Strix, Shannon, MetasploitMCP, PentestGPT, Decepticon, Villager.
- 형식과 수량: Suricata 82개, Sigma 54개 + 상관 룰 8개, YARA 파일 룰 13개 + 메모리용 6개, ModSecurity(OWASP CRS v4 플러그인) 24개, KQL·SPL 헌팅 쿼리.
- 관찰 위치 5곳으로 나눴다.
  - A: 내 웹 서버, WAF, 리버스 프록시 로그 (일반 서비스 운영자는 여기만 해당)
  - B: 아웃바운드 프록시, DNS, 방화벽
  - C: 인터넷에 노출된 도구 콘솔
  - D: 침해·압수된 호스트
  - E: LLM 제공사와 중계 프록시
- 룰은 지문 수준(User-Agent, URL 경로, 헤더, TLS 필드, 도구 함수명)이다. 공격 페이로드는 보지 않고, 허가받은 점검과 공격을 구분하지 못한다. User-Agent를 바꾸면 버스트, 404 비율, 경로 수 같은 행위 패턴만 남는데, 이는 일반 스캐너와도 겹친다.
- 실측: GLM-5.3 같은 호스팅 모델은 LLM 응답 지연 중앙값이 6~20초였다. 20분 실행에서 "생각한 뒤 몰아서 요청하는" 주기가 간격 기준 30초일 때 4~7번, 5초일 때 10~19번 나타났다. CPU 로컬 모델이면 간격이 분 단위로 늘어난다.
- 배포 원칙: 모든 룰은 관찰 전용(Suricata는 alert, ModSecurity는 점수 0)으로 배포된다. 차단은 룰마다 따로 승인하고 롤백을 먼저 시험하라고 권한다. 허가받은 점검 출처를 예외로 둬도 도구별 룰은 계속 울린다.
- 오탐 보고서(`docs/fp-report.md`)를 공개했지만 테스트 하네스와 코퍼스는 비공개라 재현은 안 된다.

## 6. 기타 해석·자료

- **CSA 리서치 노트** ([HTML](https://labs.cloudsecurityalliance.org/research/csa-research-note-artex-agentic-pentest-bank-breaches-202610/), [PDF](https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/10/CSA_research_note_artex_agentic_pentest_bank_breaches_20261009-csa-styled.pdf)): 새로운 기법보다 공격 능력의 비용이 내려간 점이 핵심이라고 본다. 권고는 외부 자산 목록 갱신, 크리덴셜 스터핑 내성 확인, 자동화 도구 행위 탐지, 민감 필드 암호화·토큰화, 허가된 범위에서 같은 계열 도구로 자기 점검. 문서 스스로 AI 보조로 작성됐고 CSA 공식 검토를 거치지 않았다고 밝힌다.
- **경향신문** ([2026-10-11](https://khan.co.kr/article/202610111622001)): 오픈웨이트 모델 확산 맥락. 허깅페이스 공개 모델 약 314만 개(1년 새 48% 증가), abliterated 태그 저장소 약 1만 1,600개. 미스트랄은 신형 모델을 자사 서버로 먼저 제공하고 10-27에 가중치를 공개할 계획.
- **보안뉴스** ([한국어판 공개 배경](https://www.boannews.com/news/articleView.html?idxno=146220)): 기여자들은 방어자의 이해를 돕기 위해 한국어판을 공개했다고 밝혔다. 같은 분야 Strix는 스타 6만 6,700여 개. 크리밋 김동현 대표는 도구에 지나친 의미를 두기보다 공격 비용 하락과 '머신스피드' 공격에 대비해 방어자도 이런 도구를 연구하고 보안을 시스템에 내재화해야 한다고 말했다.
- **커뮤니티 프로젝트:** [Forests2/StayThere-IDS](https://github.com/Forests2/StayThere-IDS). ARTEX 탐지용 Windows IDS라고 소개하는 개인 프로젝트로, 검증하지 않았다.
- 그 밖의 보도: [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/chinese-hacker-ai-korean-banks/), [Security Affairs](https://securityaffairs.com/?p=200661), [Cyber Magazine](https://cybermagazine.com/news/crowdstrike-on-south-korea-bank-ai-cyber-attack), [이로운넷](https://www.eroun.net/news/articleView.html?idxno=91971), [한스경제](https://www.hansbiz.co.kr/news/articleView.html?idxno=872968).

## 7. 사건에서 얻은 방어 교훈

1. **2선 시스템이 먼저 뚫린다.** 대출 조회, 직원용 모바일 같은 주변 서비스가 진입점이었다. 외부에 열린 자산을 전부 목록으로 만들고 쓰지 않는 것은 닫는다.
2. **"귀찮아서 안 뚫겠지"라는 전제가 사라졌다.** 에이전트가 정찰과 시도를 자동으로 반복하면 작은 서비스도 똑같이 훑는다. 사소한 엔드포인트에도 인증, 요청 횟수 제한, 입력 검증을 둔다.
3. **크리덴셜 스터핑 내성.** 로그인에 요청 횟수 제한, 이상 징후 탐지, 다중 인증.
4. **민감 데이터 최소화.** 주민번호·소득·대출 한도처럼 노출되면 피해가 큰 필드는 저장하지 않거나 필드 단위로 암호화한다.
5. **LLM 에이전트를 만든다면 그것도 점검 대상이다.** 프롬프트 인젝션, 도구 권한 남용, 비밀값 노출. promptfoo 레드팀, garak 같은 LLM 전용 점검 도구가 있다.
6. **내 운영 기록 노출 점검.** 공격자가 잡힌 이유가 서버에 열어 둔 Claude Code 기록이었다. 세션 기록, `.env`, 메모리 파일이 배포물이나 공개 디렉터리에 섞여 나가지 않는지 확인한다.
7. **출처가 불분명한 포크는 실행하지 않는다.** 공격 도구로 유명해진 코드의 포크는 백도어 가능성을 염두에 둬야 한다.

## 8. 직접 점검 (2026-10-16, 이 블로그)

CrowdStrike 탐지 힌트(노출된 `.claude/`, `CLAUDE.md`)를 이 블로그에 적용해 봤다.

- `npm run build` 성공. `dist/`에 `.claude`, `CLAUDE.md`, `AGENTS.md`, `.env`, `*.jsonl` 파일 없음. 이름에 claude가 들어간 것은 블로그 글 슬러그 디렉터리뿐이었다.
- 실제 사이트 요청 결과: `AGENTS.md`, `CLAUDE.md`, `.claude/settings.json`, `.claude/`, `.env`, `.git/config` 모두 404.
- `.claude/`는 `.gitignore` 29행에서 제외된다. `AGENTS.md`는 공개 저장소에 의도적으로 포함돼 있다(글쓰기 지침만 담고 있음).
- 결론: 정적 빌드는 `src`와 `public`에서 만든 결과물만 내보내서 안전하다. 위험한 경우는 작업 디렉터리를 그대로 웹으로 서빙하는 구성(디렉터리 목록이 켜진 서버 등)이다. 이번 공격자가 바로 그런 경우였다.

## 9. 블로그 소재 메모

- 블로그 #89 원고 작성은 중단했다. 쓴다면 방어 관점(사건 경과, 탐지 자료, 운영 교훈)으로 범위를 좁히는 것이 적절하다.
- 관련 기존 글: #70 jev-four-builds(정규식 차단 목록의 한계), #76 openai-agent-incidents(에이전트 보안).
- 1차 소스가 모두 2026년 10월 것이라 최신성 기준을 충족한다.
