---
title: "How Agent Harnesses and Orchestration Got Here, and What to Build First If You Start Now"
summary: "In a harness that cut every command off at 30 seconds, an agent checked on one long job 334 times and spent about $71. When the model could choose how long to wait, the same task cost a little over $2. Coding agents at the end of 2026 are deciding less on the model's behalf, while the code around the model (sandboxing, permissions, recovery) keeps growing. Drawing on December's FreeHand paper, a comparison of three open-source harnesses, and recent multi-agent experiments, this post works out what to hand to the model, what to keep in code, and in what order to build, using an agent that upgrades library versions as the example."
date: "2026-12-25T16:15:00+09:00"
updated: "2026-12-25T16:43:00+09:00"
tags:
  - harness-engineering
  - agent-engineering
  - multi-agent
  - ai-agent
  - ai-coding
draft: false
---

An agent started a long computation inside a harness that would wait no more than 30 seconds for any command. So it slept for 29 seconds, woke up, checked whether the job was done, and did that 334 times, rereading the whole conversation at every check. The run cost about $71. On the same task, a harness that let the model choose its own timeout waited 24 minutes in a single call and finished for a little over $2.

The example comes from the [FreeHand paper](https://arxiv.org/abs/2612.02442), published in December by researchers at Microsoft and several universities. The 30-second limit was presumably there for a reason, since an agent can get stuck on a command that is waiting for input. But whoever set it didn't know what task was coming, and the model did.

A harness is the program that calls a model repeatedly and runs its tools. For two years harnesses grew by making decisions the model couldn't be trusted with, and some of those decisions have started to get in its way. So what should you decide for the model if you build one now, and what should you leave to it? I think the way to find out is to start small, add things when you see a failure, and try removing them when the model changes.

## Instructions got shorter while the code that runs things grew

Early harnesses taught the model how to work. Make a plan, follow the existing code style, use this tool to find files. Models often forgot or got these wrong, so system prompts and tool descriptions spelled them out.

That text is shrinking. Arize [compared the code](https://arize.com/blog/the-evolution-of-the-internals-of-coding-agent-harnesses/) of OpenCode, Codex, and Mistral Vibe over time and found that tool descriptions are on average less than half as long as at their peak. A model that can run `grep` in a shell doesn't need a separate search tool explained to it. Reminders to follow the existing code style are gone from some prompts as well, since current models pick the style up from the files they read.

The harnesses as a whole got bigger, though. The loop that calls the model and runs tools is at least 20 times its original size in all three. That code runs several jobs at once, resumes after a crash, moves long output into files, and stops dangerous commands. When Mistral Vibe trimmed a long prompt passage about asking before things like force pushes, it moved approval into code.

What shrank was advice on how to do the work. What grew was the part a model can't do for itself however capable it is. If the program dies, the model stops with it, and you can't rely on a model to limit its own permissions.

## An experiment on how much you can take out

FreeHand pushes this as far as it will go. The model gets about 200 words of explanation and a shell. It decides how long to wait for each command, and its conversation history is an open file, so it can delete what it no longer needs. After each turn it is told its token count, cost, and elapsed time, with no advice on what to do about them.

Tested with GPT-6 Astra, Opus 5.5, and Gemini 4 Carbon, it scored 5.1 points higher on average than the vendors' own Codex, Claude Code, and Gemini CLI, at 45% lower cost. The reverse experiment interests me more. When the authors put Codex's prompt and tools back into FreeHand and ran GPT-6 Astra on Terminal-Bench 4, the score fell 2.5 points and the cost rose 52%. Guidance meant to help was making that model spend more and do worse.

That doesn't mean you should delete everything today. With Sonnet 5.5, Claude Code came out 6.7 points ahead, and Codex won with GPT-6 Sol. If your team uses mid-tier models to control cost, a detailed harness still earns its keep. The same instruction can help one model and hurt another, and you won't know which until you test with yours.

There is one more thing to watch. FreeHand has no sandbox, so whatever command the model picks runs with your own permissions. The paper's experiments ran in isolated containers. They support leaving the method to the model. They say nothing in favor of dropping the safeguards.

## Models have started dividing the work too

Splitting work among several agents and collecting the results is called orchestration. It used to mean a person drawing up roles such as planner, developer, and reviewer, fixing the order, and slotting agents in.

This is moving to the model as well. In May, Claude Code introduced [dynamic workflows](https://claude.com/blog/introducing-dynamic-workflows-in-claude-code), in which Claude looks at the job and writes the script that runs the subagents. Version 2.1.349, released December 16, raised the default number of subagents a session can run at once from 20 to [64](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md). Launching a lot of agents is no longer the hard part.

Getting better results from them is. A [September paper](https://arxiv.org/abs/2609.40303) compared harnesses on machine learning tasks and, given the same model and the same time, found no evidence that multi-agent setups beat one simple agent. In a [November paper](https://arxiv.org/abs/2611.15754) on information seeking, the first version with subagents was slightly less accurate than a single agent and pulled ahead only after its failures were analyzed and fixed. Splitting work is one more thing you add to a harness, and it needs the same testing.

## Turn finished work into test tasks first

Say you want an agent that upgrades a library and fixes whatever breaks. I made the example up for this post, but many teams have the chore, and it is easy to tell whether it was done right.

Before any harness code, you need test tasks. Find about 20 commits where someone upgraded a dependency by hand, go back to the commit before each one, and give the agent the same job. If the tests that passed then pass now, it succeeded. Run each task several times. In [#103](/en/blog/103-agents-pick-tools-they-can-finish/), I asked Codex to add login to the same app three times under identical conditions, and it wrote its own login twice and used Google sign-in once. If you compare single runs, it is easy to credit the harness for ordinary variation.

Give the tasks to Claude Code or Codex unchanged. If that works well enough, you have no reason to build a harness. If the results are fine but the cost isn't, compare against a setup with a short prompt and a shell. Build your own when the agent has to live inside your product, or when a problem remains after you have measured.

## A first harness can be this short

Here is a harness with only the necessary parts. `model` is a function that calls a model API, `execute` runs a command in a sandbox, and `verify` runs your tests.

```python
import json
import time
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

def run(task, log, model, execute, allowed, verify, max_turns=100):
    started = time.time()
    if not log.events():
        log.append("task", text=task)
    for call in unfinished(log.events()):          # calls that never recorded a result
        log.append("result", id=call["id"],
                   output="Interrupted. Check whether it already ran, then continue.")

    while (turn := sum(e["type"] == "reply" for e in log.events())) < max_turns:
        log.append("meter", turn=turn, max_turns=max_turns,    # say where things stand, nothing more
                   seconds=round(time.time() - started))
        reply = model(log.events())                # {"text": ..., "calls": [...]}
        log.append("reply", **reply)
        for call in reply["calls"]:                # {"id": ..., "cmd": ..., "timeout": ...}
            output = execute(call) if allowed(call) else "Denied. Command not allowed."
            log.append("result", id=call["id"], output=output)
        if not reply["calls"]:                     # the model says it is done
            ok, evidence = verify()                # run the tests ourselves
            log.append("verify", ok=ok, evidence=evidence)
            if ok:
                return "done"
    return "needs_human"
```

Two ideas come from FreeHand. The model picks a `timeout` for each command, and every turn it sees a `meter` with the turn number and elapsed time. That is meant to prevent the kind of 30-second polling in the opening example. `execute` should still enforce an overall limit so costs can't run away. Unreal Agent, covered in [#80](/en/blog/80-unreal-agent-async-harness/), solved the same waiting problem differently: the harness wakes the model when a job finishes.

Three things are not left to the model. Every event is written to a file, only allowed commands run, and a claim of being finished is checked against the tests. A command that was cut off is not rerun automatically. The model is told to check first, because publishing a package twice, for example, would be a problem.

I swapped in a fake model with scripted replies and caused trouble on purpose. When it claimed to be done too early, the tests sent it back to work. A command that wasn't allowed never ran. After an interruption in the middle of a command, the harness picked up from the log, and when the tests never passed, it stopped at the turn limit. This only shows that the loop behaves as intended. How well it does the job is a question for your test tasks.

In real use, checking command strings in `allowed` is not enough, because a shell offers many ways around. Run the agent in a sandbox with limited network and file access, keep tokens out of it, and put the tests used for the verdict where the agent can't edit them.

## When something fails, give information before instructions

Run the tasks and some will fail. If you answer each failure with another "do it this way" in the prompt, you will retrace the path the older harnesses took. First ask whether the model failed because it didn't know something or because it ignored something it knew. If it didn't know, supply the information. If the rule has to hold every time, check it in code.

| If you see this | Prescribing a method | Try this first |
|---|---|---|
| It keeps checking on a slow command | Set a rule for the interval | Let the model choose how long to wait |
| It misses the cause in a long log | Spell out how to read logs | Save the log to a file and return the path with the first and last lines |
| It spends too much time or money | Limit turns per stage | Show the running cost each turn and set only an overall cap |
| It edits unrelated files | Add a warning to the prompt | Check the changed files and send it back if they are out of bounds |
| Tests pass but the result looks wrong | Write a long checklist | Add a separate agent that only evaluates |

If failures remain and you are using a mid-tier model, that is the time to write out steps and methods. Add them one at a time, measure again, and note which failure each was for and which model you were using. Later, that note is all you will have to decide whether it can go.

Letting the agent manage its own context can wait. In the FreeHand experiments it barely changed the score and cut cost by only 5% to 18%. It matters more when a job runs for hours, so for short jobs, try trimming the prompt and tools first.

## Use several agents once there are twelve repositories

When it works in one repository, you will want it in others. If twelve of them use the library, running several agents makes sense, because no repository has to wait for another. Splitting the work inside one repository into planning, development, and review is different: each later agent has to reread what came before, and details get lost on the way.

Let code keep track of the order. Creating a workspace per repository, retrying twice, and then stopping takes no model. For a one-off job, you can ask the model to write that script, much as dynamic workflows do.

You may be able to run 64 agents, but there is still only one of you. Rather than switching among twelve windows, arrange to see only the pull requests that passed CI and the repositories that failed for good. Super-Agent in [#91](/en/blog/91-deepseek-super-agent/) builds this kind of structure into a team chat.

## If you already have a harness, start by removing things

With a long `AGENTS.md` or your own skills already in place, there is something to do before building anything new. Pick a few jobs you finished recently. Run them once with your current setup and once with the instructions cut way down, then compare the results, the cost, and how often a person had to step in. If the results are as good or better, leave the instructions out. If they are worse, put them back one at a time until you find the ones that mattered.

Good candidates for cutting are the order of work, how to choose tools, and code style, which the model can see for itself. Keep what it can't learn from the repository, such as build quirks and rules your team agreed on. Leave the sandbox, permissions, and completion check out of the experiment altogether. They exist for the day something goes wrong, and passing a few test tasks doesn't show that you can do without them.

Run the same comparison when you change models. Moving to a stronger one, look for things to remove. Moving down to save money, check whether something you removed earlier needs to come back.
