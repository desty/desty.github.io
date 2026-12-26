---
title: "Skydive, ChatGPT's Agent That Watches Your Screen as Video: What Got Faster and Where to Use It"
summary: "On December 14, 2026, OpenAI added Skydive to the ChatGPT desktop app. Ask by voice or text, and the AI watches your screen and either marks where to click or clicks and types for you. Earlier computer use sent screenshots back and forth; Skydive streams the whole desktop to the model as live video and your voice as audio tokens. OpenAI says the time from seeing something new to clicking on it is 17 to 26 times shorter, and that an OSWorld task now takes about 2 minutes instead of 11, but it only says accuracy was similar and publishes no figure. Open-source alternatives Opensky and Dive Makeup appeared the same night and three days later. They offer other operating systems, your own API key or a local model, and a read-only mode, but Hacker News commenters pointed out that the live video input behind Skydive's speed lives in the model and is hard to copy. Even on the $100 Pro plan, using nothing but Skydive exhausts the weekly allowance in about five hours. Based on OpenAI's documents, the system card, and community reaction, this post covers what Skydive changed, which tasks to give it and which to keep, and what to set up first."
date: "2026-12-19T14:00:00+09:00"
updated: "2026-12-25T15:46:00+09:00"
tags:
  - openai
  - computer-use
  - ai-agent
  - voice
  - agent-engineering
  - productivity
draft: false
---

On December 14, 2026, OpenAI released [Skydive](https://openai.com/index/meet-skydive/) in the ChatGPT desktop app. Press a shortcut and speak or type, and the AI watches your screen and either circles where you should click or moves the mouse and keyboard itself. At launch it required a Mac on macOS 26 or later, and it reached the Windows app on December 18.

The response was large. The Hacker News launch thread reached 1,699 points and 1,478 comments. That same night, an open-source alternative called [Opensky](https://github.com/saadkamal/opensky) appeared on GitHub and passed 5,900 stars within five days, and on December 17 a Go project called [Dive Makeup](https://github.com/web-casa/divemakeup) followed.

Dots and Claude Duet, which I covered in [#97](/en/blog/97-four-always-on-bots-real-world-use-cases/), are always-on bots that work alone on a cloud computer while you're away. Skydive works the other way, on your own computer while you watch. This post looks at what Skydive changed compared with earlier computer use, what the open-source alternatives copied, and which jobs are worth spending its limited allowance on. It is based on OpenAI's announcement and help center, the Skydive appendix of the GPT-6.1 Terra system card, Hacker News discussion, and the two open-source repositories. I have not used Skydive myself.

---

## What Skydive does

Skydive helps in two ways within one session. You don't pick a mode; it depends on what you ask.

The first is guidance. OpenAI's example is "teach me how to use layer masks in Photoshop." Skydive puts pointers, drawings, and notes over the screen to show where to click and explains the next step out loud. The second is doing the work. Ask "turn this into a bar chart," and it clicks and types with its own cursor. If you move the mouse, it pauses and waits.

You can speak or type. On a Mac, Control + Space starts a session by default and Command + D switches between voice and typing. There are three ways to stop it: the on-screen stop button, pressing Escape twice within a second, or the same shortcut that started the session. Before actions that are hard to undo, such as sending a message or permanently deleting files, it asks for review and pauses for a few seconds. It needs macOS Screen Recording and Accessibility permissions; the microphone is optional.

## What got faster

Earlier ChatGPT computer use took a screenshot, sent it to the model, waited for the next action, and then took another screenshot. Every action meant capturing the screen again and waiting for a reply. Skydive sends a live video feed of the entire desktop, so the model keeps seeing the screen even while it acts. Your voice also goes in directly as audio tokens instead of being transcribed first.

OpenAI says this cut reaction time sharply. The time from new information appearing on screen to the model clicking on it was 17 times shorter at the default setting and 26 times shorter at the fastest setting, compared with the same GPT-6.1 Terra model using the existing computer use at its fast setting. On the OSWorld 2.1 computer-use benchmark, a task took about 2 minutes instead of 11.

On accuracy, OpenAI only says it was similar and gives no number. What got faster is the waiting between actions; there is no evidence yet that the decisions got better. As one reviewer put it, when it makes a mistake, it makes it faster. OpenAI also notes that Skydive still has to wait for apps and websites to respond, just as you do. So the speedup is most noticeable on short tasks with a lot of clicking and typing, and smallest on tasks that wait on the network or an app.

## What the open-source alternatives showed

Opensky went up the night Skydive launched. It is MIT-licensed and runs on macOS, Windows, and Linux. You can sign in with a ChatGPT account, bring your own API key, or keep everything on your computer with Ollama and Whisper. Dive Makeup, released three days later under Apache-2.0, is written in Go without Electron and says it uses about 30 MB of memory. Its permission modes range from read-only, where it watches and guides, to full automation. Current direct downloads preselect `AI Auto`, so switch to read-only if you want guidance alone. It pauses screen capture when a password manager or an OS authentication prompt comes to the front, and it includes offline practice spaces you can try without an API key.

The features the two projects lead with show what people found missing in Skydive.

| What was missing | Skydive | Open-source response |
|---|---|---|
| Operating systems | macOS 26+ at launch, Windows added December 18 | Both support macOS, Windows, and Linux; Dive Makeup from macOS 14 |
| Price | Officially Pro and Business Premium only | Choice of ChatGPT account, your own API key, or a local model |
| Privacy | Screen video goes to OpenAI | With a local model, the screen never leaves the computer |
| Permissions | Moves between guiding and acting as asked | Dive Makeup offers a read-only mode |

Hacker News commenters also pointed out that the alternatives are built differently. Under the Opensky post, one wrote that it is "a turn-based, screenshot-taking tool. Nowhere near Skydive architecturally," and others explained that Skydive's core is streaming audio and video straight into the model. On-screen markings, voice input, and cross-platform support can be built in an app, but the ability to take in live video and act on it right away lives in the model. Dive Makeup letting users pick real-time models such as Gemini Live or OpenAI's real-time voice model as the primary model looks like an attempt to close part of that gap. Neither project has published speed or accuracy comparisons with Skydive under the same conditions.

How fast the two were built also stands out. Opensky passed 500 commits in its first five days, and Dive Makeup shipped more than ten releases in the two and a half days after its first public version. The visible parts of a screen-guidance app can now be reproduced in days. What is hard to reproduce is the model's handling of live input, and anyone choosing between them should know that difference.

## Usage, privacy, and safeguards

Skydive shares the weekly allowance with ChatGPT and Codex. By OpenAI's figures, if you spent your whole weekly allowance on Skydive, you would get:

| Plan | Hours per week |
|---|---|
| Pro $100 | 5 |
| Pro $200 | 10 |
| Pro $500 (default speed) | 25 |
| Pro $500 (fastest speed) | 2.7 |
| Business Premium | 5 |

In credits, the default speed costs 50 credits a minute. Listening counts even when you aren't speaking. You get alerts at 10%, 20%, 30%, and 40% of the weekly allowance, and the first time you pass five hours or 50%, Skydive pauses and asks whether to continue. Plus and Business Standard users can try it for up to one hour a week until January 2, 2027. Pro and Plus access excludes the EEA, the UK, and Switzerland, so users in Korea can use it.

On privacy, OpenAI says the Skydive app never stores screen images, video, or microphone audio for any reason and does not train on them. If a safety check is triggered, though, it may keep a transcript of what was said, a text summary of what was on screen, and a record of Skydive's actions.

There are two layers of safeguards. A real-time monitor can block a response or stop an action that looks unsafe before it happens, and, as noted above, sending messages and permanent deletion require review. According to the system card appendix as cited by DataCamp, when red-team findings were retested after fixes, 6 of 24 reproduced the same harm and 2 reproduced it partially. OpenAI says these results do not establish robustness against all attacks or harm categories. I found no official list of things Skydive refuses outright, such as entering passwords or making payments. Since the model sees the whole screen, it is up to you to decide what it gets to see.

## What to give it and what to keep

The best fit is learning an app you haven't used before. You move your own hands while following the markings Skydive draws, so you notice mistakes right away and keep what you learned. Accessibility is another strong case. People who find a keyboard and mouse hard to use get another way to operate a computer by voice, and OpenAI's launch video featured a person with muscular dystrophy. On Hacker News, the comment "Everyone can talk. Not everyone can type." drew agreement.

If you let it act, short repetitive clicking and typing in apps without an API is a good fit: entering several records of the same shape into an internal web form, or turning a spreadsheet table into a chart. Even then, only let it run while you watch.

Some work is better kept elsewhere. Jobs that need to run for hours while you're away belong to cloud bots like Dots or Duet. Skydive shares the mouse with you and burns its allowance by the hour. Avoid tasks where sensitive information shows up on screen, such as banking, payments, or password managers. And since accuracy hasn't been published, for anything that's hard to undo, take the guidance and do the clicking yourself.

Before you start:

1. Open only the apps you need. Close password managers, messengers, mail, and anything else you don't want it to see. If you can, create a separate macOS user account for Skydive.
2. Choose an action speed in settings. Of Deliberate, Balanced, and Fast, start slow enough to follow what it's doing.
3. Put prohibitions in your custom instructions, concretely: "Always ask before sending a message," "Never delete files." The built-in review step exists, but rules specific to your work are yours to add.
4. Practice stopping it first. Pressing Escape twice is fastest, but if a cursor is blinking in a text field, Escape can clear what you typed, so use the stop button then.
5. Watch the usage alerts. Listening time counts, so end the session when you're not using it.

The open-source alternatives are worth considering if you're on Linux or macOS 14 or 15, which Skydive doesn't support, or if you don't want your screen to leave the machine. Expect them to be slower than Skydive for now, since they work from screenshots, and use them mainly for guidance. Dive Makeup's read-only mode suits that, but you have to select it.

## Where this leaves us

Skydive changed how the AI looks at the screen. Moving from exchanging screenshots to watching live video cut the waiting between actions, and that brought an AI that points at your screen and guides you to a usable speed. The open-source alternatives copied the visible parts within days and moved first on what people wanted in operating systems, price, and privacy, but the live input that made Skydive fast belongs to the model.

The easiest way to try it now is the Plus promotion. With one hour a week until January 2, pick one app you've never used and ask Skydive to guide you through it; that will tell you whether it fits your work. For jobs you want done while you're away, compare it with the cloud bots in [#97](/en/blog/97-four-always-on-bots-real-world-use-cases/).
