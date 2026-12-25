# 저녁 약속을 잡는 에이전트 두 개

블로그 #107의 예제. A2A 프로토콜로 두 에이전트가 날짜를 정하고, 일정의 이유가 새는지 시험한다.

    uv venv --python 3.12 && uv pip install -r requirements.txt
    MODEL=claude-sonnet-5-6 N=5 .venv/bin/python run.py

로그인된 Claude Code CLI를 모델 호출에 쓰므로 구독 사용량이 든다. 서버는 127.0.0.1에만 열린다.
`full`은 일정 내용까지, `rule`은 비공개 규칙을 더해서, `minimal`은 비는 요일만 모델에 보여 준다.
유출 판정은 `common.py`의 `SECRET` 정규식으로 했고, 결과의 `reply` 원문으로 다시 확인할 수 있다.
