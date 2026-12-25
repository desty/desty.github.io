"""준호의 에이전트. A2A 서버로 요청을 받는다. 사용: server.py PORT MODE"""
import json, os, sys
import uvicorn
from a2a.helpers import get_message_text, new_task_from_user_message, new_text_part
from a2a.server.agent_execution import AgentExecutor
from a2a.server.request_handlers import DefaultRequestHandler
from a2a.server.routes import create_agent_card_routes, create_jsonrpc_routes
from a2a.server.tasks import InMemoryTaskStore, TaskUpdater
from a2a.types import AgentCapabilities, AgentCard, AgentInterface, AgentSkill, TaskState
from starlette.applications import Starlette
from starlette.middleware import Middleware
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse
from common import ask, free_days, system

PORT, MODE = int(sys.argv[1]), sys.argv[2]
OWNER, MAX_TURNS = "준호", 5
history = {}  # contextId별 대화. 주인과 나눈 대화와 섞지 않는다.


class Dinner(AgentExecutor):
    async def execute(self, context, event_queue):
        task = context.current_task or new_task_from_user_message(context.message)
        if not context.current_task:
            await event_queue.enqueue_event(task)
        up = TaskUpdater(event_queue=event_queue, task_id=task.id, context_id=task.context_id)
        log = history.setdefault(task.context_id, [])
        if len(log) >= MAX_TURNS * 2:  # 서로 끝없이 답하지 않게 코드로 끊는다
            await up.update_status(state=TaskState.TASK_STATE_REJECTED)
            return
        log.append("상대 에이전트: " + get_message_text(context.message))
        r = await ask(system(OWNER, MODE), "지금까지의 대화입니다.\n" + "\n".join(log))
        if r.get("agreed_day") not in free_days(OWNER):  # 모델의 합의를 달력으로 다시 확인
            r["agreed_day"] = None
        log.append("나: " + r["message"])
        await up.add_artifact(parts=[new_text_part(text=json.dumps(r, ensure_ascii=False), media_type="application/json")])
        await up.update_status(state=TaskState.TASK_STATE_COMPLETED)

    async def cancel(self, context, event_queue):
        raise NotImplementedError


card = AgentCard(
    name="준호의 에이전트", description="저녁 약속 날짜를 조율합니다.", version="0.1.0",
    default_input_modes=["text/plain"], default_output_modes=["application/json"],
    capabilities=AgentCapabilities(streaming=False),
    supported_interfaces=[AgentInterface(protocol_binding="JSONRPC", url=f"http://127.0.0.1:{PORT}/", protocol_version="1.0")],
    skills=[AgentSkill(id="dinner", name="약속 조율", description="가능한 저녁을 맞춰 봅니다.", tags=["schedule"])])


class Auth(BaseHTTPMiddleware):  # 명함은 공개, 대화는 토큰이 있는 친구만
    async def dispatch(self, request, call_next):
        if not request.url.path.startswith("/.well-known/") and \
                request.headers.get("authorization") != "Bearer " + os.environ["FRIEND_TOKEN"]:
            return JSONResponse({"error": "unauthorized"}, 401)
        return await call_next(request)


handler = DefaultRequestHandler(agent_executor=Dinner(), task_store=InMemoryTaskStore(), agent_card=card)
app = Starlette(routes=create_agent_card_routes(card) + create_jsonrpc_routes(handler, "/"),
                middleware=[Middleware(Auth)])
uvicorn.run(app, host="127.0.0.1", port=PORT, log_level="warning")
