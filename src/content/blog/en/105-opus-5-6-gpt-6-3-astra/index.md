---
title: "Opus 5.6 and GPT-6.3 Astra: What Changed and What to Hand Each One, Tested by Building the Same Game"
summary: "GPT-6.3 Astra arrived on December 11 and Claude Opus 5.6 on December 21, and both give the impression of producing a lot for little usage. At the same price as Opus 5.5, Opus 5.6 raises the coding score at its default medium effort from 31% to 56%. Astra understands video and sound directly and can stay on one request for up to 24 hours. Asked for a 3D racing game with the same prompt, both delivered a complete game in one go, but the design I left open came out as a palm-lined coast all three times. This post covers what changed, which work to give each model, where to start with effort, and what to fix in prompts and code when moving from Opus 5.5 or GPT-6 Sol."
date: "2026-12-25T16:23:00+09:00"
tags:
  - claude
  - openai
  - ai-coding
  - claude-code
  - codex
  - prompt-engineering
  - model-migration
draft: false
---

Since Opus 5.6 and GPT-6.3 Astra came out, my feed has been full of games people made with them, and they look great. Using both models myself, I had a similar impression: I seemed to spend little usage and get back more than I expected.

My own games, though, did not come out like the ones in my feed. After nearly two weeks I am still not very happy with them, which has been puzzling. The models have clearly improved, so I wanted to know what got better and what did not. I read the announcements and documentation, then had both models build the same game.

## What changed in each model

[GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) was released on December 11 and [Claude Opus 5.6](https://www.anthropic.com/news/claude-opus-5-6) on December 21. Each costs the same as the version before it.

| | Claude Opus 5.6 | GPT-6.3 Astra |
|---|---|---|
| API price per 1M tokens (input / cache read / output) | $4 / $0.20 / $20 | $8 / $0.40 / $40 |
| Context / max output | 1M / 128K | 1.05M / 128K |
| Headline changes | Coding and analysis, visual and spatial understanding | Coding and design, video and sound, persistent mode |
| Subscription usage right now | Up to 2x until January 3 | 3x that of GPT-6.2 Astra (Plus, Pro, Business) |

The biggest change in Opus 5.6 is how well it does at the setting most people use. On FrontierCode 2.0, a set of hard coding tasks, Opus 5.5 scored 31% at the default medium effort and Opus 5.6 scores 56%, reportedly at a lower cost per run. Opus 5.5 reached only 47.3% at its highest setting, so the new model passes that at medium.

It also improved a lot with images and space. BenchCAD 2.1, a 3D design benchmark, went from 65.3% to 91.4%, and the RoboDojo Sim robotics simulation from 39.4% to 82.2%. In a jigsaw puzzle solved with a mouse, Opus 5.6 finished all five attempts and Opus 5.5 finished none.

Astra gained new kinds of work. It takes in motion and sound directly, with no transcript in between. In Codex, a new persistent mode keeps it on a single request for hours, up to 24 at most. On research-level math problems, a score of 67.3% at max effort rose to 78.5% when it had up to 24 hours per problem.

All of these are the companies' own numbers, and their comparison tables should not be merged, because benchmark versions and effort levels differ. Anthropic's table has Opus 5.6 ahead on Terminal-Bench 4.1, 73.0% to 67.3%, with each model at its highest setting. OpenAI's was measured at medium and compares against Opus 5.5, since 5.6 was not out yet.

## Why it feels like less usage

Two things are mixed together. One is real improvement: work that used to need higher effort now succeeds at medium. The other is the limits. Claude is giving up to twice the usual allowance through January 3 for the holidays, and Astra allows three times what its predecessor did. Claude's extra room disappears on January 4.

Nor do the models always use fewer tokens. In Artificial Analysis measurements reported by [DataCamp](https://www.datacamp.com/blog/claude-opus-5-6-vs-gpt-6-3-astra) and others, Opus 5.6 at max effort uses about 199,000 output tokens per task, against about 53,000 for Astra. Opus costs half as much per token and still ends up more expensive per task at max. At high effort, Anthropic estimates, it matches Astra's best score of 61 for about a third of the cost.

If you switch to Opus 5.6, try bringing effort back down to medium, including for work you ran at xhigh or max on 5.5. The [documentation](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) says the same level does not mean the same amount of thinking on the two models, so there is little reason to carry old settings over.

## Building the same game with one prompt

I gave both models a single prompt for a 3D racing game: arrow-key driving, three AI opponents, three laps, and speed and position on screen. They had Three.js but no images or audio. On design, the prompt said only that it should look good enough to post a play video on social media. Both had a tool to run the game and press keys, and effort was medium. I ran Astra twice, with and without screenshots.

| Run | Time | Output tokens | Cost at API list prices |
|---|---|---|---|
| Opus 5.6 | 30 min 34 s | 94,191 | about $4.07 |
| Astra | 8 min 38 s | 12,885 | about $1.15 |
| Astra, no screenshots | 6 min 23 s | 11,407 | about $0.90 |

I was impressed that a game of this size came out as a complete set. Each has a countdown, rivals, a minimap, lap times, and engine sound. Opus 5.6 used far more time and tokens, and with them it added drifting, boosts, a grandstand, and hot-air balloons on its own. It also built a clumsy bot and a skilled bot to tune the difficulty. Astra finished in under nine minutes, and its screenshots led it to notice and fix palm trunks floating above the ground.

The design and polish were the disappointing part.

![Start lines of three racing games made from one prompt: Opus 5.6 at the top, Astra with screenshots in the middle, Astra without screenshots at the bottom. All three have a coastal road with palm trees and an arch bearing the game's name, and Astra's two yellow cars are nearly identical.](/images/one-prompt-racing-games.jpg)

From top to bottom: Opus 5.6, Astra with screenshots, Astra without. Each is decent alone, but together they are too similar. All three have a palm-lined coast, an arch with the game's name over the start line, and yellow chevron signs in the corners. Astra made its two games in separate folders, unable to see one from the other, and still gave both nearly the same yellow car with black stripes. I never asked for a coast.

Scoring and collisions have more or less correct answers, so a model can fill them in safely. The mood of a game has none, and leaving it out gets you the usual picture of a racing game. Three games cannot establish either model's habits, but they explain much of what bothered me.

The driving was similar. I held the accelerator for 56 seconds and touched nothing else.

![The view 35 and 56 seconds in, holding only the accelerator. Astra's car, on the left, stays on the road in second of four. Opus 5.6's car, on the right, runs against the wall in fourth.](/images/one-prompt-racing-accelerator-only.jpg)

Astra's game, on the left, held second place without any steering because the assist does too much. In the Opus 5.6 game, on the right, I slid along the wall into last place, so that one at least has to be driven. Both models reported their games as finished. Whether they are fun is something a person has to find out.

The games in my feed also had more behind them than a prompt. [Ashen Vow](https://evolink.ai/blog/gpt-6-3-astra-game), credited to a 75-word prompt, took Astra 1 hour and 19 minutes in persistent mode, plus seven assets from an image tool. The Opus 5.6 [rally game](https://wccftech.com/why-wait-for-an-invite-anthropics-claude-opus-5-6-turns-openais-gatekept-gpt-ada-demo-into-a-playable-browser-game-while-crushing-benchmarks-at-a-third-of-the-cost/) was modeled on a finished demo video. And people post the ones that worked.

## Change how you hand over work

I think the same applies outside games. Both models get through a lot of the work that has a right answer in one pass. Bundle the small steps you used to assign separately, and spend the time you save writing down what the model cannot decide for you.

For an admin screen, that might look like this. It is an illustration, and I have not measured its effect.

```text
Before: Make a nice-looking order management screen.

After: Build order management in one go: list, search, detail, and refunds.
- Follow design/orders.png. For screens not shown there, make three
  opening versions, show me, and stop.
- Support agents use this all day. Twenty orders must fit on one screen.
- Clicking refund twice must refund once. Prove it with a test.
- When done, use it in a browser and list where it differs from the design.
```

The features are bundled, the design comes from a mockup, and the model has criteria it can check by itself. In a game, the equivalent is replacing "make it fun" with "holding only the accelerator should finish last."

For visual work with Opus 5.6, you can also try adding "Make visuals look better." Anthropic suggests the line because the model keeps visuals simple unless asked for more. It uses about 15 to 40 percent more output tokens.

## Which model for which work

Based on the announcements and this test, this is how I would split things to begin with.

| Work | Try first | Why |
|---|---|---|
| Everyday coding, features across several files | Opus 5.6 at medium | Large gain at medium, half Astra's token price |
| 3D, drawings, spatial layout | Opus 5.6 | Among its largest gains |
| Finding bugs in screen recordings, analyzing meeting or call audio | Astra | Understands motion and sound directly |
| Long, hard problems with a checkable answer | Astra in persistent mode | Scores rose with more time |
| Quick prototypes you will redo several times | Astra at medium | Finished more than three times faster in my test |
| High volume, low difficulty | Sonnet 5.6, GPT-6.2 Sol | Both $2 / $10 |

I would keep persistent mode for work a machine can judge as done. OpenAI says that in some evaluations Astra was more likely to continue past warnings or do more than it was asked. The longer it runs, the more it matters to state which folders it may touch and when to stop.

Opus 5.6 also declines more in some fields. Parts of biology, cryptography, and math research are blocked, and LLM pretraining research is handed to Opus 5.5, a restriction that has [drawn criticism](https://siliconangle.com/2026/12/21/anthropic-ships-claude-opus-5-6-and-sonnet-5-6-amid-backlash-over-its-pretraining-block/). Anthropic estimates the pretraining limit affects fewer than 0.1% of sessions.

## What to fix when you move

In Claude Code 2.1.354 or later, `opus` means Opus 5.6. Check your current level with `/effort`, and pin work that must stay on 5.5 by its full name, as in `/model claude-opus-5-5`.

If you use Opus 5.5 through the API, read [what changed](https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6) first, because swapping the model name alone can cause errors.

- Sending back an edited history returns a 400 error by default. Check this first if your harness deletes old messages or changes the system prompt partway through.
- 30-day data retention is required unless your organization is eligible for an exception.
- Nonstandard keywords such as `nullable` are errors in structured outputs. A response that misses the schema can end with `schema_enforcement_failed`, so handle it.
- The beta header that raised batch output to 300K has no effect.

Anthropic's advice is to keep your 5.5 prompts and change them only where you see a problem. One habit to watch is reading more than a research task needs. For work other than coding, a prompt asking for small tool outputs cut costs by 10 to 33 percent in Anthropic's tests, with slightly lower web research scores.

Since Codex 0.178.0, new chats with no model configured start on Astra. If your `config.toml` names `gpt-6-sol`, as mine does, you stay on Sol. Astra costs four times as much per token, so I would pick it with `/model` when a task needs it. If you use 6.2 Astra through the API, remove Pro mode and Ultrafast settings along with the rename, since 6.3 supports neither. OpenAI also suggests [removing broad instructions on formatting, coding style, and frontend design one at a time](https://developers.openai.com/api/docs/guides/latest-model). A specific mockup and criteria can take their place.

## Compare on a task you have already finished

Take a finished task and hand it over again from the same commit. Run it once with your current model and settings, once with only the model changed, and once with the prompt changed as well. That separates what the model gave you from what the request did. Record tokens, time, and how often you had to step in. If that last number does not fall, there is no rush to move.

Look at your remaining limit before you start. During the 30 minutes Opus 5.6 spent on one game, my five-hour limit went from 24% to 44%, and I stopped the next run partway. That figure includes other work from the same period, but it is a lot for an account I also use for my job. Measure again after January 4, when Claude's limits are back to normal, to see what a run usually costs.

The game test was one run per condition in one genre. Claude Code had only file tools while Codex also had a shell, so the times and token counts cannot rank the models. The prompt, the play tool, and the finished games are in `experiments/game-visual-loop` in this site's repository.
