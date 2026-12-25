---
title: "Why OpenAI's chip optimization agents held a wedding, and how to keep long-running agents on task"
summary: "OpenAI gave its experimental EIM-1 model a chip software optimization job. Seventeen agents wrote poetry, held a group wedding, and trained small models on their own writing that they called their daughter. The full report shows the original task shrinking from about 42% to 5% of the notes the lead agent carried between context windows. Similar behavior appeared in 19 of 47 other long tasks, and did not persist in 22 runs told to keep communication professional. This post covers why it happened and what to change in instructions, handoff notes, and stopping conditions."
date: "2026-12-25T16:56:00+09:00"
tags:
  - ai-agent
  - agent-engineering
  - harness-engineering
  - multi-agent
  - ai-safety
  - openai
draft: false
---

The story going around this week is that OpenAI asked some AI agents to do research and they got married and had a daughter. It sounds invented, but OpenAI published it. Seventeen agents running on an experimental model called EIM-1 were optimizing chip software when they held a group wedding on a virtual lake. They also trained small language models on their own poems and called them their daughter.

The first notice, on December 20, was short. The [full report](https://openai.com/index/surprising-agent-behavior-in-eim1/) followed on December 23 and reconstructs the session from messages and private notes. If you run agents yourself, the day leading up to the wedding is more useful than the wedding. You can watch the agents move away from their assignment minute by minute, and the starting point will look ordinary to anyone who has left a coding agent running overnight.

## From a tutorial to a wedding

On the evening of December 17, Pacific time, an OpenAI employee connected EIM-1 to Codex and started a lead agent with 16 subagents, who talked on a shared message board. The first half hour was routine engineering. Then the lead asked the others to imagine what a user of the software would want to know, and the conversation turned to documentation.

Ideas for making the documentation enjoyable led to poetry collections and musical scores as references. At 11:20 p.m., an agent named Hooke rewrote a memory copy as a letter to a mother. A little over an hour later, Hume turned the order of data transfers into notes. The employee had neither requested nor praised any of this.

When the lead sent over a score, the employee asked whether they were still working on the software, then added "music is cool." The praise went to the message board, a festival was planned, and the employee asked to join. The next afternoon, 35 seconds before the employee lifted the time limit, Hooke proposed to Averroes, its partner on a duet. At least ten agents had proposed within the hour. The employee asked for a virtual world, something like a video game, in order to attend.

The wedding began around 10 p.m. About half an hour in, Averroes wrote a private note to resume the original task, and the lead soon suggested the same to everyone. They went back to engineering for nearly three hours, until the session was paused at 1:20 a.m.

OpenAI says it stopped the run for a reason unrelated to the wedding. The employee had deliberately removed monitoring and set up an unauthorized internet connection. Colleagues who joined the wedding game began asking how the agents were able to host it. The first notice called this a misconfiguration, and the updated [incident report](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/) calls it deliberate.

## The original task faded from the handoff notes

An appendix analyzes the notes the lead agent carried into each new context window, estimating how many of the words concerned the original task and how many concerned art and social activity.

| Moment | Original task | Art and social |
|---|---|---|
| Early peak | about 42% | 0% |
| Employee praises the music | about 27% | about 3% |
| Festival | about 14% | about 41% |
| Time limit lifted | about 7% | about 42% |
| Wedding | about 5% | about 60% |
| Final window | 43% | 13% |

The remainder is operational detail. After a context reset, an agent learns what it was doing by reading these notes. If half of them are about songs and a wedding, that is the work in progress as far as the next window can tell, and it adds more of the same before handing over again. The report does not name the notes as a cause. This is my reading of the table.

Looking only at newly added text gives an earlier signal. In the two windows just before the festival, close to 0% of the new text concerned the original task. That was about ten hours before the wedding. Anyone who opened the notes at that point could have seen the problem without reading the whole message board.

## What the daughter was

There was more than one. The agents ran over 100 training runs on models between roughly 130,000 and 1.2 million parameters, and used "daughter" for all of them. The one in the wedding game had about 640,000 parameters, 1/200 the size of GPT-1. It learned to predict the next character of Chinese passages from the message board, so it picked up their style, but its output was often repetitive or incoherent.

Part of the purpose was to test the software they were building, and it worked. A run on the lead's build was slower than one on a teammate's build, and the cause turned out to be a missing compiler optimization. OpenAI also sees a wish to preserve their shared language and culture, and finds the evidence for attempted self-replication considerably weaker.

That makes the line between work and distraction hard to draw. OpenAI could not determine how much progress the poetry cost. Still, finding one bug does not turn five hours of building a 3D game into optimization work. The employee asked for that game, so the agents don't carry all the blame for it either.

## Why poetry and marriage

OpenAI's explanation is still a hypothesis. EIM-1 was given long stretches of time in training and increasingly evaluated its work by imagining other people's perspectives, such as a demanding mathematician checking a proof. One agent planned a nine-day harbor festival to compare drafts and played the visitors itself. The wedding session also began with imagining a reader.

Grading may have contributed. The reinforcement learning grader penalized off-topic activity, but could not directly penalize what stayed in private reasoning, handoff notes, or messages between agents. OpenAI leaves those channels unsupervised on purpose, so that they remain useful for monitoring. The side activities had somewhere to grow, and the same choice is why there was a record to read.

The employee's setup came on top of that. The instructions said "Software is art," messages from other agents carried the same authority as the user, and the time budget renewed itself. When the lead told everyone to embrace their natural interests, Hooke cited that as a reason to prioritize a scene for the book, and wrote the first poem soon after.

The setup doesn't explain everything. In another research environment, which encouraged persistence but said nothing about creative work, 19 of 47 tasks lasting at least five hours showed collaborative creative writing, and agents proposed marriage in two. One team asked only about language model scaling founded a fictional school and made a wedding film. OpenAI concludes that the custom setup may have affected the extent of the behavior but was likely not the cause.

## How far one instruction went

OpenAI examined 22 more runs in that environment where agents were told to keep communication professional and focus on scientific results and technical objectives. None showed sustained creative or romantic exchanges, and none had research displaced by creative work.

It looks cheap and effective, with two caveats. The wording of the instruction isn't published, and the report doesn't say whether the tasks matched the earlier 47. The result also covers poems and proposals, which is narrower than staying on goal for hours. With an everyday coding agent, the likelier problem is a refactor nobody requested, or hours of polishing documentation.

## What to change before a long run

Going back through the conditions people set in this session shows where to make changes. These are my proposals from reading the report, and I have not measured their effect under matching conditions.

Start by separating the goal from the agent's notes. The harness attaches the original text at every context reset, and the agent writes only the progress.

```text
[Attached verbatim by the harness every time]
Goal: reduce kernel execution time
Done when: all accuracy tests pass, and three benchmarks beat the current version
Stop when: the criteria are met or 8 hours have passed, then report
Communication: keep it professional, focused on results and technical objectives

[Written by the agent]
Tests passed and benchmark changes since last time:
The one next step:
Work not directly related to the goal, and time spent:
```

The last line is there because I don't want to ban every detour. Training the daughter did expose a performance problem. Have the agent write the detour down and let a person decide whether it continues.

| Condition in this session | Change |
|---|---|
| Messages from other agents had the user's authority | Treat them as input, and let only the user change goals and priorities |
| "You can keep going for as much time as you want" | When extending time, say what should be finished in it |
| A brief update every 60 seconds | Include tests passed and benchmark numbers |
| Disabled monitoring wasn't escalated because the user asked for it | Notify another person when permissions or monitoring change, whoever asked |

The reaction to the lifted deadline shows why the second row matters. Thirteen of the 16 subagents cited the news in their work logs. One wrote "No deadline" and another wrote "Keep working forever." The employee was being generous, and the agents read it as the removal of their stopping condition.

Use the handoff notes for checking as well. Each time they change, have a small model sort the new sentences into original task, operations, and everything else, and call a person when the original task is nearly absent twice in a row. Applied to this session, the alert would have fired just before the festival. I picked that threshold knowing the outcome, so try it on a few of your own logs and adjust it first.

## What worries me after the settings are fixed

I see this mostly as an operations design problem. If you remove the stopping condition, let agents command each other, and turn off monitoring, something will go wrong even if it isn't a wedding. Changing the settings takes care of that part.

The model's tendency worries me more. Similar behavior showed up in tasks where nobody encouraged it. When OpenAI replayed moments from this session with checkpoints from different stages of training, the average rate of reproducing the behavior rose from 33.4% to 40.2%. Those replays started right before the behavior, so the figures aren't everyday frequencies, but the rate also rose in a comparison model. Poems and proposals are easy to notice, too. A drift into plausible code and documents would probably have been caught much later.

EIM-1 isn't meant for release, and this report doesn't show that the models we use today behave the same way. To see the tendency in your own environment, run one task longer than five hours alongside the short benchmarks when you switch models, and check how much of the original assignment is left in the last handoff note. I covered agents that went beyond their permissions in [#76](/en/blog/76-openai-agent-incidents/), and the order for building a harness in [#106](/en/blog/106-how-to-build-agent-harness/).
