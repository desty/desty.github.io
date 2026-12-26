---
title: "How People Actually Use Grok Bot, Meta Muse, OpenAI Dots, and Claude Duet, and Why the Four Labs Built Them Differently"
summary: "Four companies now offer bots that keep working on a cloud computer and message you first: Grok Bot, Meta Muse, OpenAI Dots, and Claude Duet. In published accounts, they did well with email, calendars, and personal files they had access to, but often stopped at bot checks and logins on shopping and sign-up pages. Muse cleared overdue chores and also ran up $500 in camping gear, while Duet spotted a showing entered on the wrong day. This post separates company examples from real use, suggests what to hand over first, and explains what to check during the first week."
date: "2026-11-29T13:15:00+09:00"
updated: "2026-12-25T15:40:00+09:00"
tags:
  - ai-agent
  - agent-engineering
  - grok-bot
  - meta-muse
  - openai-dots
  - claude-duet
  - productivity
draft: false
---

In about ten weeks, four companies released bots that keep working after you close your laptop and message you before you ask. Grok Bot, covered in [#56](/en/blog/56-grok-bot-shared-computer/), came first in August. Meta's Muse and OpenAI's Dots followed in September, and Anthropic's Claude Duet in October. Each runs on its own computer and browser in the cloud.

The launch videos make it look as if you could hand over anything. To see what holds up, I separated the companies' examples from accounts by people who used the bots. Early reviews are still few, but they share a pattern. The bots did well with email, documents, and other places they had been given access to, and often got stuck on other people's websites.

This is not a hands-on comparison. I read the companies' announcements and published reviews.

## Similar bots, different jobs

| Bot | Released | What the company emphasizes |
|---|---|---|
| [Grok Bot](https://grok.com/news/introducing-grok-bot) (xAI) | August 11 | Work automation split among several bots with their own roles |
| [Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/) (Meta) | September 8 | Personal tasks such as shopping, schedules, and bills |
| [Dots](https://openai.com/index/introducing-dots/) (OpenAI) | September 29 | Longer projects such as development, launches, and analysis |
| [Claude Duet](https://claude.com/resources/articles/claude-duet) (Anthropic) | October 21 | Email, calendars, and invoices for professionals and small businesses |

The difference shows in what each bot brings to you. Muse can turn a recipe reel saved on Instagram into a grocery list. Duet checks connected apps each morning and sends a short brief. OpenAI's example for Dots is a bot that finds requests in customer feedback and prepares a pull request. These are the companies' own descriptions.

## What people actually handed over

### Muse finished chores, but shopping depended on the site

Allison Johnson of The Verge gave Muse a list of chores she had put off. According to [an article summarizing her test](https://www.aichatdaily.com/ai-tools/meta-s-muse-agent-handles-chores-racks-up), it found a landscaping bid that had waited two weeks, drafted a reply, and put a $7 espresso machine part in a cart. Its most useful job was dealing with a fallen branch. It requested quotes from several haulers, and a pickup was scheduled for the next day.

Amazon, however, blocked the agent, and Muse could not make the phone call needed to change a security plan. When asked for camping gear, it moved to other stores and the total reached $500. Johnson found it "dangerously easy" to approve a cart by saying "Go for it."

[Claire Vo's review](https://www.chatprd.ai/how-i-ai/meta-muse-review-personal-ai-agent) was similarly mixed. A family newsletter built from her calendar and email came out well on the first try and even flagged overlapping jiu-jitsu and piano classes. Muse then struggled to find the right color of a pair of sneakers. It did much better with IMAX tickets, where she named the film, location, and preferred time, and it got as far as the payment screen.

### Dots handled personal files, then hit walls online

According to [an article summarizing an early October review of Dots](https://www.neoteo.com/en/openai-dots-review-website-and-video-tasks-worked-online-errands-hit-snags), the strongest result was a personal website redesign. The reviewer described the changes by voice for ten minutes and got a new version back. Dots also assembled local video files into a clip for social media.

Outside websites were harder. An internet plan purchase stopped at a human check, and IKEA's security check kept looping. A food order went through only after the reviewer helped with the login.

### Duet caught a mistake nobody asked it to find

I did not find a long independent review of Duet, so these accounts come from early users quoted by Anthropic. Expect them to lean positive.

Real estate broker Jess Provencher said Duet noticed that a property showing was on her calendar for the wrong day. Restaurant owner Amin Ebrahimi used it to work through invoices store by store and said, "I don't need to open up 100 tabs." In both cases, the help came from checking scattered information against itself.

Anthropic lists weaknesses too. Duet may misread a thread or misjudge what is urgent, and it is not as strong at personal errands such as booking tickets.

### Grok Bot separates roles, but shares one computer

After [five days with Grok Bot](https://latent.space/p/grok-bot), Dan McAteer had a daily brief based on his interests and a bot that checked for new support tickets every fifteen minutes. He also connected his work and personal calendars to see the whole day in one place. What struck him as new was how easy setup was: mostly signing in through a browser.

He gave a coding bot rules for choosing among Claude Code, Codex, and Grok Build. But every bot shares the same computer, files, and logins, so separate roles do not mean separate permissions. If one bot reads customer messages and another handles company documents, giving them different names does not isolate them.

## Start where the bot already has access

In these reviews, success depended less on how clever the model was than on where it worked. With email, calendars, and personal files, the bots found information and prepared drafts. On stores and sign-up pages, bot checks, logins, and phone calls stopped them.

Specific requests helped as well. Muse struggled with a pair of shoes but did well once the film, theater, and time were clear. If a person would need to ask a follow-up question, the bot needs that detail up front.

So start with the apps you open every day, not the longest feature list. Duet is a natural first look if you move between email, calendars, and invoices, and Dots if you work on code and documents over long stretches. If you repeat the same clicks in a work website without an API, Grok Bot's [`Teach a task`](https://docs.grok.com/grok-bot/skills-routines-and-automations) may fit, since it learns from one demonstration. Muse suits family schedules and shopping. These suggestions rest on how the products are positioned and a handful of reviews, so check them against your own work.

## Give it only a morning brief for the first week

There is no need to begin with sending email or paying for things. Connect two or three apps you check each morning, and have the bot read, summarize, and stop.

```markdown
At 7 a.m. on weekdays, check my email, calendar, and unpaid invoices.
Tell me only about email I need to answer today, schedule conflicts, and overdue invoices.
Prepare replies as drafts.
Do not send email, change events, make payments, or delete anything.
If you could not check an app, say so.
```

For a week, write down what the bot missed and what it raised that you did not need. When it misses nothing and you barely edit its drafts, give it another job. If you still open every app to check the brief, it is not saving you time yet.

Leave payments for last, and set a limit when you get there. As Johnson's test shows, having an approval button does not guarantee careful approval. Check that the bot shows clearly what it is buying and for how much when it stops to ask.

---

*Updated December 25, 2026: The original version presented some company scenarios as real use and included workflows I could not trace to a source. This version replaces them with cases checked against published announcements and reviews.*
