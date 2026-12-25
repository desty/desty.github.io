---
title: "How Agent Harnesses and Orchestration Got Here, and What to Build First If You Start Now"
summary: "Adding a guardrail for something an agent keeps getting wrong improves results, until a better model makes that guardrail dead weight. Anthropic has removed parts of its own harness as new models arrived. That is a reason to start small, add a piece when a failure shows up, and try removing it when the model changes. Using an agent that upgrades library versions as the example, this post goes from collecting test tasks to a short working loop, then to twelve repositories, and describes what to add at each point."
date: "2026-12-25T16:15:00+09:00"
tags:
  - harness-engineering
  - agent-engineering
  - multi-agent
  - ai-agent
  - ai-coding
draft: false
---

Claude Sonnet 4.5 had an awkward habit. When it sensed that its context window was nearly full, it would wrap up early, even with work left to do. Anthropic dealt with this by clearing the conversation partway through and starting fresh. Then it ran the next model, Opus 4.5, in the same setup and found the habit gone. The machinery built to handle it had become [dead weight](https://www.anthropic.com/engineering/managed-agents).

The program that calls a model repeatedly, runs its tools, and feeds the results back is called a harness. Building an agent mostly means building one of these, and as the story shows, a part you need today may be useless with the next model. That makes it hard to know what to build first.

I think the answer is to start small, add one piece at a time when you see a failure, and try taking pieces out when the model changes. The way harnesses have developed so far explains why.

## Harnesses grew by covering for the model

At first, people decided the order of work. Code connected the steps (classify the request, find the documents, write the answer) and called the model at each one, because a model given the whole job would lose its way.

As models got better, they took over the ordering too. Coding agents such as Claude Code, which spread in 2025, chose their own next step once they could read files and run commands. Longer runs brought failures nobody had needed to think about before. Agents forgot earlier decisions, edited the same file over and over, and reported unfinished work as done.

So teams added parts to catch those failures. LangChain made its agent run a verification pass before finishing and prompted it to reconsider when it kept editing one file. With changes like these and the same model, its coding agent moved from just outside the top 30 to the [top 5](https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering) on a terminal benchmark. The term "harness engineering," which I covered in [#35](/en/blog/35-harness-engineering/), caught on around the same time.

It would be easy to conclude that more parts are better. But each one carries a guess about what the model can't do alone, and a new model can make the guess wrong. Anthropic also dropped the step that split work into small sprints [after Opus 4.6 came out](https://www.anthropic.com/engineering/harness-design-long-running-apps), since the model could now finish without it.

It kept the planning and evaluation agents. Without a plan the results were thin, and an agent asked to grade its own work tended to praise it. Nobody could have said in advance which parts would still matter. Anthropic found out by removing them.

This is why copying another team's harness is a poor starting point. Its parts answer failures that team saw, with the model it was using then. You need to see your own failures first.

## Collect 20 tasks you have already finished

Suppose you want an agent that upgrades a library and fixes whatever breaks. I made this example up for the post, but many teams have the chore, and it is easy to tell whether it was done right.

Before any harness code, you need test tasks. Find commits where someone upgraded a dependency by hand, go back to the commit just before, and give the agent the same job. If the tests that passed then pass now, it succeeded. With around 20 of these you can see whether a change to the harness helped. Anthropic started its [research agent](https://www.anthropic.com/engineering/built-multi-agent-research-system) with a set about that size.

Run each task several times. In [#103](/en/blog/103-agents-pick-tools-they-can-finish/), I asked Codex to add login to the same app three times under identical conditions. It wrote its own login twice and used Google sign-in once. Comparing single runs, I could have credited a harness change for what was only ordinary variation.

Once you have the tasks, hand them to Claude Code or Codex as they are. If that works well enough, you have no reason to build a harness; a few lines of instructions and your CI will do. Build your own when the agent has to live inside your product, or when you have confirmed a problem the existing tools can't solve.

## A first harness can be this short

Here is a harness with only the necessary parts. `model` is a function that calls a model API, `execute` runs a command in a sandbox, and `verify` runs your tests.

```python
import json
from pathlib import Path

class Log:
    def __init__(self, path):
        self.path = Path(path)

    def append(self, type, **body):
        with self.path.open("a") as f:
            f.write(json.dumps({"type": type, **body}, ensure_ascii=False) + "\n")

    def events(self):
        if not self.path.exists():
            return []
        return [json.loads(line) for line in self.path.read_text().splitlines()]

def unfinished(events):
    done = {e["id"] for e in events if e["type"] == "result"}
    return [c for e in events if e["type"] == "reply"
            for c in e["calls"] if c["id"] not in done]

def run(task, log, model, execute, allowed, verify, max_turns=30):
    if not log.events():
        log.append("task", text=task)
    for call in unfinished(log.events()):          # calls that never recorded a result
        log.append("result", id=call["id"],
                   output="Interrupted. Check whether it already ran, then continue.")

    while sum(e["type"] == "reply" for e in log.events()) < max_turns:
        reply = model(log.events())                # {"text": ..., "calls": [...]}
        log.append("reply", **reply)
        for call in reply["calls"]:
            output = execute(call) if allowed(call) else "Denied. Command not allowed."
            log.append("result", id=call["id"], output=output)
        if not reply["calls"]:                     # the model says it is done
            ok, evidence = verify()                # run the tests ourselves
            log.append("verify", ok=ok, evidence=evidence)
            if ok:
                return "done"
    return "needs_human"
```

I swapped in a fake model with scripted replies and caused trouble on purpose. When it claimed to be done too early, the tests sent it back to work. A command that wasn't allowed never ran. After I killed the program in the middle of a command, it picked up from the log, and when the tests never passed, it stopped at the turn limit. This only shows that the loop behaves as intended. How well it does the job is a question for the tasks you collected.

Short as it is, the code includes three things from the start, because you will want them no matter how good the model gets.

One is the log. If the program dies halfway through an upgrade and nothing recorded how far it got, you start over. So every event goes into a file, and a restart reads that file first. It does not automatically rerun a command that was cut off. Publishing a package twice would be a problem, so the model is told to check what happened. For something like a payment, the receiving side should also refuse to process the same request twice.

Another is permission. An agent told "do not deploy" in its prompt will usually comply, but nothing stops it the one time it doesn't. If the code refuses, the command does not run. Checking command strings alone leaves plenty of ways around in a shell, so run the agent in a sandbox with limited network and file access, and keep passwords and tokens out of it.

The last is checking completion. When the model says it is finished, the harness runs the tests. An agent that can edit those tests might change them instead of the code, so keep the ones used for the verdict somewhere it can't touch.

## Add one part for each failure you see

Now run your tasks, and some will fail. Say the agent upgraded the library but also tidied up unrelated files. The first idea is usually to add "don't touch unrelated files" to the instructions. A line or two is fine. Do it after every failure, though, and the instructions grow until everything is marked important and nothing stands out. One OpenAI team began with a big `AGENTS.md` and [cut it to a table of contents of about 100 lines](https://openai.com/index/harness-engineering/).

It works better to check the list of changed files and send the work back if it goes out of bounds. Put the rule in the error message ("this task may only change dependency files and code broken by the upgrade") and the agent reads it only when it matters. Other failures can be handled in a similar way.

| If you see this | Try this first |
|---|---|
| It misuses a tool | Put correct usage in the tool description and error messages |
| It forgets earlier decisions | Write decisions and remaining work to a file, and have it read the file again |
| It misses the cause in a long log | Save the log to a file and return the path with the first and last lines |
| It keeps editing the same place | Count the edits, then prompt a new approach or hand it to a person |
| Tests pass but the result looks wrong | Add a separate agent that only evaluates |

Add one thing at a time and rerun the tasks. Next to each part, note which failure it was for and which model you were using. It feels like a chore now, but later that note is all you will have to decide whether the part can go.

## Use several agents once there are twelve repositories

When it works in one repository, you will want it in others. If twelve of them use the library, running several agents starts to make sense, because each repository can be handled without waiting for the rest. Dividing work among agents and collecting the results is what people call orchestration.

I would not split the work inside one repository among a planner, a developer, and a reviewer. Each has to read everything the previous one did, so it is no faster, and details get lost on the way. Anthropic's research agent did far better than a single agent by handing out parts of an investigation, but it used about 15 times the tokens of an ordinary chat, and Anthropic noted that most coding has less to parallelize than research does. Splitting pays off when the pieces are independent and worth the added cost. Evaluation is the exception I would make, since an agent goes easy on its own work.

With twelve agents running, the bottleneck is you. OpenAI found that most people could comfortably manage [three to five sessions](https://openai.com/index/open-source-codex-orchestration-symphony/) at a time. Switching among twelve windows would waste most of what the extra agents gained.

So let code keep track of the order. Creating a workspace per repository, retrying twice, and stopping after that takes no model. The agent decides only how to fix the broken code, and you look at the pull requests that passed CI and the repositories that failed for good. Super-Agent in [#91](/en/blog/91-deepseek-super-agent/) puts this kind of structure in a team chat, and AX in [#79](/en/blog/79-google-ax-agent-orchestrator/) manages the execution environments at a larger scale.

## Switch parts off when a new model arrives

A few months later a new model comes out, and the tasks you collected are useful again. First change only the model and run them. Then turn off the added parts one by one, comparing success rate, cost, and how often a person had to step in. If nothing changes, delete the part. If results get worse, turn it back on.

Moving to a smaller model to save money works the other way. [FreeHand](https://arxiv.org/abs/2612.02442), a harness that leaves nearly everything to the model, scored well with top models but lost to the existing harnesses with lower-tier ones. A part you removed for a large model may be needed again for a small one.

Leave the log, the permissions, and the completion check on even if the scores don't move. They are there for the day something goes wrong, and passing 20 tasks safely doesn't show that you can do without them.

If you already have a harness or a long `AGENTS.md`, there is something you can try today. Write down why each rule is there. Pick one that nobody can explain, remove it, and give the agent a few jobs you have already finished. If the results are the same, delete the rule.
