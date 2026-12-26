---
title: "Opus 5.6 and GPT-6.3 Astra: What Changed and What to Hand Each One, Tested by Building the Same Game"
summary: "GPT-6.3 Astra arrived on December 11 and Claude Opus 5.6 on December 21, and both give the impression of producing a lot for little usage. At the same price as Opus 5.5, Opus 5.6 raises the coding score at its default medium effort from 31% to 56%. Astra understands video and sound directly and can stay on one request for up to 24 hours. Asked for a 3D racing game with the same prompt, both delivered a complete game in one go, but the design I left open came out as a palm-lined coast all three times. This post covers what changed, which work to give each model, where to start with effort, and what to fix in prompts and code when moving from Opus 5.5 or GPT-6 Sol."
date: "2026-12-25T16:23:00+09:00"
updated: "2026-12-25T16:38:00+09:00"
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

Opus 5.6 changed most for people who leave the settings alone. On FrontierCode 2.0, a set of hard coding tasks, the score at the default medium effort went from 31% to 56%. Opus 5.5 could not reach that even at its highest setting. If you raise effort out of habit whenever a task looks hard, it is worth trying the default first.

The same goes for work with images and space. The score on BenchCAD 2.1, a 3D design test, rose from 65% to 91%. Opus 5.6 also finished all five attempts at a mouse-driven jigsaw puzzle that Opus 5.5 never completed. Jobs that needed a person at the end, because something had to be lined up by eye, deserve another try.

Astra can take on new kinds of work. It understands motion and sound without a transcript, so you can hand it a screen recording of a bug instead of describing one. With the new persistent mode in Codex, it stays on one request for hours, up to 24 at most. Scores on research-level math problems rose with the extra time, which makes it an option for leaving a stubborn problem running overnight.

These are the companies' own results. Their comparison tables also use different effort levels and benchmark versions, so what improved over the model you already use is a better guide than who leads by how many points.

## Why it feels like less usage

Two things are mixed together. One is real improvement: work that used to need higher effort now succeeds at the default. The other is the limits. Claude is giving up to twice the usual allowance through January 3 for the holidays, and Astra allows three times what its predecessor did, so the same job takes a smaller bite out of what is left. Claude's extra room disappears on January 4.

At the top effort level the picture changes. In Artificial Analysis measurements reported by [DataCamp](https://www.datacamp.com/blog/claude-opus-5-6-vs-gpt-6-3-astra) and others, Opus 5.6 at max uses nearly four times as many output tokens as Astra, so a task costs more even though each token is half the price. Drop to high, and Anthropic estimates that it matches Astra's best score for about a third of the cost.

If you ran work at xhigh or max on 5.5, start again from medium. The [documentation](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) says the same level does not mean the same amount of thinking on the two models, so there is little reason to carry old settings over.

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
| High volume, low difficulty | Sonnet 5.6, GPT-6.2 Sol | Both $2 / $10 |

For quick prototypes that you redo several times, I cannot name a winner. Astra was more than three times faster on my game, but other people's results are split. When [Kingy AI](https://kingy.ai/blog/astra-6-3-vs-opus-5-6/) asked for a dashboard, Opus finished in 27 seconds and Astra took nearly three minutes. When [Overchat](https://overchat.ai/ai-hub/claude-opus-5-6-vs-gpt-6-3-astra) tried five visual tasks, Astra's first result came sooner every time, but one had an error and needed a fix, while all five from Opus worked on the first try. Overchat sells access to both models and ran them in different environments, and all three tests, mine included, gave each task only one or two tries. Giving both a task you do often will settle it faster.

I would keep persistent mode for work a machine can judge as done. OpenAI says that in some evaluations Astra was more likely to continue past warnings or do more than it was asked. The longer it runs, the more it matters to state which folders it may touch and when to stop.

Opus 5.6 also declines more in some fields. Parts of biology, cryptography, and math research are blocked, and LLM pretraining research is handed to Opus 5.5, a restriction that has [drawn criticism](https://siliconangle.com/2026/12/21/anthropic-ships-claude-opus-5-6-and-sonnet-5-6-amid-backlash-over-its-pretraining-block/). Anthropic estimates the pretraining limit affects fewer than 0.1% of sessions.

## What to fix when you move

In Claude Code there is little to do. From version 2.1.354, `opus` means Opus 5.6. Check your level with `/effort` and bring it down if you had set it high. Pin work that must stay on 5.5 by its full name, as in `/model claude-opus-5-5`.

If you use Opus 5.5 through the API, changing the model name is not enough. Several [changes](https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6) can break working code.

- Look first for code that edits the conversation history and sends it back. A harness that drops old messages to save tokens, or changes the system prompt partway through, now gets a 400 error by default.
- If your organization relies on zero data retention, check your agreement. Unless you are eligible for an exception, 30-day retention is required.
- Remove nonstandard keywords such as `nullable` from structured output schemas. A response that misses the schema can end with `schema_enforcement_failed`, so your code should handle that too.
- The 300K beta header for long batch output has no effect.

Prompts can wait. Anthropic's advice is to keep what you used on 5.5 and change it only where you see a problem. If research tasks start to cost more, the model may be reading more than it needs, and that is the time to add a line asking for small tool outputs. In Anthropic's tests this cut costs but also lowered web research scores slightly.

In Codex, check that you are not using the expensive model without meaning to. Since 0.178.0, new chats with no model configured start on Astra, which costs four times as much per token as Sol. If your `config.toml` names `gpt-6-sol`, as mine does, you stay on Sol. I would leave it there and pick Astra with `/model` when a task needs it.

If you use 6.2 Astra through the API, remove Pro mode and Ultrafast settings along with the rename, since 6.3 supports neither. OpenAI also suggests [removing broad instructions on formatting, coding style, and frontend design one at a time](https://developers.openai.com/api/docs/guides/latest-model). As the games showed, "make it look good" does not help much anyway. Put a mockup and criteria there instead.

## Compare on a task you have already finished

Take a finished task and hand it over again from the same commit. Run it once with your current model and settings, once with only the model changed, and once with the prompt changed as well. That separates what the model gave you from what the request did. Record tokens, time, and how often you had to step in. If that last number does not fall, there is no rush to move.

Look at your remaining limit before you start. During the 30 minutes Opus 5.6 spent on one game, my five-hour limit went from 24% to 44%, and I stopped the next run partway. That figure includes other work from the same period, but it is a lot for an account I also use for my job. Measure again after January 4, when Claude's limits are back to normal, to see what a run usually costs.

The game test was one run per condition in one genre. Claude Code had only file tools while Codex also had a shell, so the times and token counts cannot rank the models. The prompt, the play tool, and the finished games are in `experiments/game-visual-loop` in this site's repository.
