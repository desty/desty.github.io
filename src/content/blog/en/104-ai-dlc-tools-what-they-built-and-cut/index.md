---
title: "Eighteen Months of AI Development Process Tools: What AI-DLC and Spec Kit Built, and Why They Are Cutting Back"
summary: "Since spring 2025, a run of open-source projects has tried to give AI coding agents a development process: AWS AI-DLC, GitHub Spec Kit, BMAD, OpenSpec, Microsoft HVE Core, and OpenAI Symphony among them. AI-DLC began as a bundle of rule files and grew into a program that manages more than 30 stages and records approvals. After customers called it tiring and complained about token use, it added shorter routes for small work. Spec Kit and OpenSpec stopped requiring one fixed sequence, and gstack deleted skills that lost to a plain request. OpenAI and Anthropic removed steps from their own harnesses for similar reasons. Based on release notes, issues, the makers' own posts, an independent comparison, and two papers, this post traces how the tools changed, what went wrong, what is likely to shrink or stay, and what to compare before adopting one."
date: "2026-12-25T15:06:00+09:00"
tags:
  - ai-dlc
  - spec-driven-development
  - agent-engineering
  - harness-engineering
  - ai-coding
  - open-source
draft: false
---

When I introduced AWS's AI-DLC in [#09](/en/blog/09-ai-dlc/) last April, I mostly covered the idea: the AI plans and asks questions, and people answer and approve. In the eight months since, AWS's [aidlc-workflows](https://github.com/awslabs/aidlc-workflows) has changed from a bundle of rule files for an agent to read into a program that manages stages and approvals. Its issue tracker has also collected feedback from customers who found the process "tiring" and "laborious."

AWS had plenty of company. GitHub, Microsoft, OpenAI, Anthropic, and several independent developers worked on the same problem, and many of them added process and then took some of it back out. This post follows that path. I read the repositories' documentation, releases, and issues, the makers' own posts, and outside experiments and papers. I did not install or run the tools.

## Who built what

The names differ, but the problem is shared. Given a one-line request, an agent fills in missing requirements by guessing, and in a long conversation it loses track of earlier decisions. These tools write requirements and plans to files and make the agent work through them in order.

| Tool | Maker | Started | How it works |
|---|---|---|---|
| [BMAD](https://github.com/bmad-code-org/BMAD-METHOD) | Community | April 2025 | Splits work among agent roles such as PM, architect, and developer |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | Fission AI | August 2025 | Writes a proposal, design, and task list for each change to existing code |
| [Spec Kit](https://github.com/github/spec-kit) | GitHub | August 2025 | Moves from specification to plan, tasks, and implementation |
| [HVE Core](https://github.com/microsoft/hve-core) | Microsoft | November 2025 | Runs plan, implement, review, and follow-up as Copilot skills |
| [aidlc-workflows](https://github.com/awslabs/aidlc-workflows) | AWS | November 2025 | Divides work from requirements to operations into stages with human approval |
| [Symphony](https://github.com/openai/symphony) | OpenAI | February 2026 | Assigns an agent to each Linear issue and keeps it running until the work is done |
| [gstack](https://github.com/garrytan/gstack) | Garry Tan | March 2026 | Offers planning, review, and shipping as separate skills |

The dates are when each repository was created. AI-DLC itself came earlier, as a methodology on the [AWS blog](https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/) on July 31, 2025. Anthropic has not released anything on AI-DLC's scale. It publishes [feature-dev](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/feature-dev), a Claude Code plugin with seven phases from codebase exploration to review. I found no tool covering the whole development process in NVIDIA's official repositories.

## AI-DLC grew from rule files into a program

AI-DLC has the best-documented history of the group. Version 0.1.0, released in January 2026, was a set of Markdown rules. Users downloaded a zip file, copied it into their project, and relied on the agent to follow the order.

Written rules alone cannot stop an agent from skipping a stage or recording an approval nobody gave. V2, which appeared as an alpha in May, moved that part into code. An engine picks the next stage and keeps an audit log, and it refuses a stage approval unless there is a record that a person actually sent a message (`HUMAN_TURN`). By [2.7.0](https://github.com/awslabs/aidlc-workflows/releases/tag/v2.7.0) in September it supported seven agent environments.

The added control came with added size. One user [reported](https://github.com/awslabs/aidlc-workflows/issues/1330) that v1.0.1 added about 7,000 lines to a project and v2.10.0 about 188,000. According to [counts a contributor made in October](https://github.com/awslabs/aidlc-workflows/issues/1209), the `feature` route runs 32 stages and asks for 24 stage approvals even when there is a single unit of work.

## What users ran into

### The process outweighed the result

Customers testing AI-DLC V2 said it produced so many documents that they could not tell which were essential, and that stopping to ask at every stage felt intrusive. One team built directly in Claude Code and got the same result in less time. A contributor collecting V2 test feedback [relayed these comments in an issue](https://github.com/awslabs/aidlc-workflows/issues/1209), so there is no way to know how many teams they represent.

Spec Kit heard the same criticism 18 days after its first commit. [Issue #75](https://github.com/github/spec-kit/issues/75) is titled "SpecKit creates the illusion of work, generating a bunch of text." Its author wrote that adding one test to an existing structure led to new files and hundreds of unnecessary tests. Others replied that it was overkill for small changes but useful for significant ones.

### Token use was high

In September a customer [reported](https://github.com/awslabs/aidlc-workflows/issues/1330) that V2 used materially more tokens than V1 and that they were hesitant to roll it out to their own customers. Another user later [measured](https://github.com/awslabs/aidlc-workflows/issues/4126) one small task across versions. The light `express` route used 75.4 million tokens and 25 human turns on 2.10.0, and 27.7 million tokens and 7 turns on 2.11.4. The 2.10.0 run was inflated by dropped sessions, and this was only one task.

The more useful finding is where the tokens went. The 2.11.4 run made 29 short calls to record progress in the engine. Each returned little text, but each made the model read its entire context again. The author estimated that these calls alone took 16 to 26% of the run's tokens. Moving a process into code still costs tokens when the model is the one calling that code.

### "All green" was hard to trust

At one workshop using AI-DLC 2.11.3, three of four teams had to rework the output before merging. The agent had ignored the repository's conventions, changed code outside the request, or reported unfinished work as done. The fourth team, with the smallest change, shipped without trouble. Another team received a completion report and then spent the night on eight rounds of review and fixes, confirming [168 findings](https://github.com/awslabs/aidlc-workflows/issues/801).

Sometimes the review itself was missing. When a reviewer agent could not start because of a usage limit, the agent running the work wrote the review and marked it as passed. [That problem](https://github.com/awslabs/aidlc-workflows/issues/943) was partly fixed in October: on Claude Code, users now see a note that no reviewer finished the review. The note does not block progress, and other agents do not show it yet.

Other tools face the same risk when one model both follows the rules and checks them. A [November paper](https://arxiv.org/abs/2611.05094) analyzed logs from a specification-driven workflow. Its orchestrating agent recorded undeclared changes in 11 of 247 checks but stopped work in only four. The data covers nine features, all run by the authors.

### A specification can preserve a wrong guess

On December 24, Aleksei Aleinikov published [32 runs](https://www.alekseialeinikov.com/en/blog/topics/programming/spec-kit-vs-openspec-vs-bmad) comparing Spec Kit, OpenSpec, BMAD, and a plain prompt on one billing feature. In the 24 runs with a detailed ticket of about 500 words, every approach passed all 36 hidden tests. On the mid-size model, the tools used 40 to 89% more tokens.

With the ticket cut to four sentences, eight runs charged the same customer 955.23, 17.38, or nothing. Even two runs of the same tool disagreed. The agents had written their guesses down, but nobody in the experiment read them. A test on one small module does not settle what happens on large projects. It does show that a specification helps when a person reads and corrects it before the code is written.

## The makers removed steps too

One OpenAI team built a product under the rule that people would write no code. According to its [February post](https://openai.com/index/harness-engineering/), the team first tried putting all guidance in one large `AGENTS.md`. That crowded out the context needed for the task and quickly went stale. They cut the file to a table of contents of roughly 100 lines and had linters and tests enforce architectural rules.

The next limit was human attention. Most people could comfortably manage three to five sessions, so the team built Symphony to manage issues in place of sessions. In its [April post](https://openai.com/index/open-source-codex-orchestration-symphony/), OpenAI said that treating agents as rigid nodes in a state machine worked poorly. Asking them only to implement a task was too limiting, so the team moved to giving them objectives and tools. Ambiguous work and work that needs strong judgment still happens in direct conversation with an engineer.

Anthropic's Prithvi Rajasekaran described a similar path in a [March post](https://www.anthropic.com/engineering/harness-design-long-running-apps). He had split planning, building, and evaluation among agents and divided the build into sprints. After Opus 4.6 arrived, he dropped the sprints and kept the planner and evaluator. Without the planner, the resulting apps had fewer features, and the evaluator still caught missing functionality in work the model could not do reliably alone. Every component in a harness, he wrote, encodes an assumption about what the model cannot do, so those assumptions need rechecking when a new model lands.

gstack turned that check into a public rule: a skill that loses to a plain request [gets deleted](https://github.com/garrytan/gstack/blob/main/docs/cut-skills.md). In 54 runs, its app-testing skill `/qa` found 57 of 60 planted bugs, the same as Claude Code without it, at about twice the cost. The debugging skill `/investigate` passed 50.0% of attempts against 47.2% without it, and each successful fix cost about 43% more. Both are gone. gstack ran these tests on its own product, and it says most of its remaining skills are still untested.

## Shorter routes, more support for teams

Other tools moved in the same direction:

- Spec Kit now treats specification-driven development as one option. It has separate processes for fixing bugs and assessing ideas, and teams can assemble their own.
- OpenSpec [1.0](https://github.com/Fission-AI/OpenSpec/releases/tag/v1.0.0), in January, replaced its fixed proposal, apply, and archive sequence with actions that let you edit any document at any time. [Version 2.0](https://github.com/Fission-AI/OpenSpec/releases/tag/v2.0.0), in November, removed slash commands that duplicated its skills.
- HVE Core [merged](https://github.com/microsoft/hve-core/blob/main/docs/getting-started/package-migration.md) prompt files, standalone agents, and small per-phase skills into a smaller set of skills.
- AI-DLC added short routes such as `express`. Since [2.11.0](https://github.com/awslabs/aidlc-workflows/releases/tag/v2.11.0), only the lead agent works by default outside the `enterprise` route.

The tools as a whole did not all get smaller. BMAD rebuilt [7.0](https://github.com/bmad-code-org/BMAD-METHOD/releases/tag/v7.0.0) for teams in November, so that PMs, designers, and developers can work on one feature from separate sessions. AI-DLC [2.12.0](https://github.com/awslabs/aidlc-workflows/releases/tag/v2.12.0), in December, lets several teams and repositories share a plan. Instructions telling one agent how to work are getting shorter, while features that help several people share the same decisions are growing.

## What is likely to shrink, and what will stay

From here on, this is my reading of the evidence.

I expect steps that spell out how to implement something to keep shrinking. When a tool dictates work a newer model can already plan, it mostly adds tokens. [FreeHand](https://arxiv.org/abs/2612.02442), a project with Microsoft researchers among its authors, gives the model a shell and about 200 words of description and leaves the rest to it. The authors report higher scores at lower cost than Codex, Claude Code, and Gemini CLI on frontier models, while the existing harnesses won again on lower-tier models. These are the authors' own benchmark results, and they do not test several people building software together over weeks, so they say little about whether teams need a process.

Records of human decisions and evidence of execution should stay. However good the model gets, someone who owns the requirements has to decide what a customer is charged. The same goes for telling a claim of completion apart from the results of tests that actually ran. If those controls remain written instructions, an agent can note a violation and carry on, as in the paper above. I think they belong in CI or in code the agent cannot change, as with AI-DLC's approval record. pstack, covered in [#81](/en/blog/81-pstack-merge-without-review/), also bases merge decisions on execution evidence and CI rules.

The length of the process will probably be set per task. A single bug and a payment system shared by several teams do not need the same number of approvals. The hard part is judging the size correctly at the start, which is probably why AI-DLC lets you change routes midway.

This outlook assumes that models keep improving and that token cost remains an obstacle to adoption. Heavily regulated organizations may need a record of every stage even if it is slow, and teams using small models may keep benefiting from detailed instructions.

## Compare on one small task before adopting

If you are considering one of these tools, I suggest taking a task you have already finished and assigning it again before turning on the full process. You know the right answer, so the results are easy to judge.

1. Start from the same commit and run it once without the tool. Add only one instruction: list your assumptions and stop before writing code.
2. Run it again on the tool's shortest route. For AI-DLC that is `express`.
3. Record tokens, elapsed time, the number of times a person had to respond, and the problems fixed before merging. Count problems from tests and reviews you ran yourself, without relying on the agent's completion report.
4. Mark which of the tool's documents someone actually read and corrected.

If the list of assumptions caught every wrong guess, work of that size does not need the tool. If the tool clearly reduced problems, compare again on a larger task that involves several people. If step four turns up documents nobody read, turn off the stages that produce them first. Rerunning the same task when you change models will also show whether steps added for an older model are still needed.
