---
title: "How People Actually Use Grok Bot, Meta Muse, OpenAI Dots, and Claude Duet, and Why the Four Labs Built Them Differently"
summary: "Between August and October 2026, all four major AI labs shipped always-on bots with their own cloud computers and browsers: xAI's Grok Bot, Meta's Muse, OpenAI's Dots, and Anthropic's Claude Duet. Instead of waiting in a chat tab for your next prompt, these agents keep working after you close your laptop and message you first when a decision is needed. This post looks at the real workflows early users are running, from turning saved Instagram recipe Reels into pre-loaded grocery carts and negotiating internet bills with Muse, to converting customer bug tickets into tested pull requests with Dots, waking up to 7 AM invoice chases from Duet, and teaching Grok Bot a legacy CRM screen once so a Chief of Staff bot can delegate daily outbound, along with why each company optimized for a different slice of life and work, and where always-on bots go next."
date: "2026-11-29T13:15:00+09:00"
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

When I wrote [#56 on Grok Bot](/blog/56-grok-bot-shared-computer/) back in August, handing users a persistent cloud computer with round-the-clock bots was an early beta experiment from xAI. Within two months, the other three major labs arrived in the same category. Meta launched its personal agent **Muse** on September 8, OpenAI unveiled **Dots** at DevDay on September 29, and Anthropic opened **Claude Duet** as a research preview on October 21.

All four products share one structural break from standard chatbots. They do not sit idle waiting for you to open a window and type a prompt. Each runs inside its own cloud virtual machine (VM) with a full web browser, continues multi-hour jobs in the background after your laptop is closed, and messages you first when a step needs your approval.

Instead of revisiting security boundaries or quota limits, this post focuses on what users are actually getting done with these bots right now. We will look at the standout real-world workflows across all four platforms, compare the design perspectives that led each company to excel at different tasks, outline what to change when moving from prompt-based chat to standing routines, and trace where these resident bots are headed next. The workflows below are compiled from official launch showcases and early field reports shared across user communities (`r/ClaudeAI`, `r/ChatGPT`, and practitioner blogs).

---

## 1. Four Labs, Four Different Design Perspectives

While all four products give an agent a cloud computer and a browser for background execution, each company designed its bot around a different anchor ecosystem, model backbone, and daily user loop.

| Dimension | Meta **Muse** | OpenAI **Dots** | Anthropic **Claude Duet** | xAI **Grok Bot** |
|---|---|---|---|---|
| **Launch Date** | September 8, 2026 | September 29, 2026 (DevDay) | October 21, 2026 (Research Preview) | August 11, 2026 (Early Beta) |
| **Model Backbone** | Muse Spark 1.3 | GPT-6 Astra / Terra | Claude Opus 5.5 | Grok 4.6 series |
| **Core Design Perspective** | Everyday life & commerce assistant tied to messaging, social feeds, and payments | Project operator pairing an inspectable cloud desktop with 4,000+ work apps | Proactive executive partner inheriting Claude memory, skills, and 6,000+ connectors | Multi-bot work crew that learns GUI workflows from a single screen demonstration |
| **Execution Environment** | Per-user isolated Linux VM (`Muse Secure VM`) + `Stripe Link` virtual cards | Dedicated cloud computer and live visual browser per Dot | Cloud VM + browser + Claude Marketplace plugin ecosystem | One persistent cloud computer per account shared across your roster of bots |
| **Sweet-Spot Work** | Shopping, bill negotiation, phone reservations, small-business social ops | Bug ticket → repro → tested PR, living launch docs, content repurposing packs | 7 AM inbox/calendar briefs, overdue invoice chases, sales & onboarding packets | Legacy web tools with no API, `Teach a task` demonstrations, Chief-of-Staff bot handoffs |

Looking at what each company chose to optimize explains why users gravitate toward different bots for different jobs:

- **Meta (Muse)** focused on closing the loop between where consumers spend their attention (Instagram, WhatsApp) and where they spend time and money (checkout carts, customer service chats, phone calls). By offering a free tier alongside paid plans and integrating single-use payment tokens and voice calling, Meta optimized for everyday errands and small-business operations.
- **OpenAI (Dots)** designed each Dot as a background operator for multi-day projects. Users can open a Dot's virtual computer window at any moment to watch its browser, inspect intermediate files, or steer its focus. Combined with connections to over 4,000 developer and enterprise apps (GitHub, Jira, Slack, Teams), Dots thrives on technical and cross-functional loops that bridge code, data, and team docs.
- **Anthropic (Claude Duet)** targeted the first 45 minutes of a founder's, freelancer's, or knowledge worker's morning. Carrying over a user's existing Claude memory, custom skills, and more than 6,000 Marketplace connectors (Gmail, Calendar, QuickBooks, Stripe, Notion, HubSpot), Duet is built to synthesize scattered communications overnight and message you first with ready-to-approve drafts.
- **xAI (Grok Bot)** leaned into the automation blind spot: internal tools and web apps that have no clean API or connector at all. By letting you demonstrate a browser task once for ten minutes (`Teach a task`) and putting multiple named bots on the same persistent machine, Grok Bot makes it effortless for a top-level Chief of Staff bot to hand files and logged-in sessions to specialist sub-bots in a group chat.

---

## 2. How Users Are Actually Getting Help: Standout Real-World Workflows

In a traditional chat window, the human still does the orchestration: you check five apps, notice a problem, copy the context into a prompt, and copy the AI's output back into the target app. Across the most impressive real-world use cases for always-on bots, **the act of patrolling apps, preparing the intermediate work, and queuing the final step** has moved to the bot.

### Meta Muse: From Saved Instagram Reels to Grocery Carts, Bill Negotiations, and Phone Reservations

Among everyday users, Muse has gained traction by taking tasks all the way to the edge of a real-world transaction. Previously, asking an AI for dinner ideas gave you a text recipe while leaving you to search a grocery app item by item.

Three workflows stand out among Muse users:

1. **Saved Instagram Recipe Reels Straight to a Pre-Loaded Cart**: Because Muse connects directly to Instagram activity and DMs, saving a cooking Reel triggers Muse to parse the video, extract the exact ingredients and quantities, and build a meal plan. It then opens its cloud browser, navigates to a connected grocery retailer, adds the matching items to the cart, calculates taxes and delivery fees, and pauses right before checkout. You receive a summary card in WhatsApp or the Muse app; one tap authorizes the transaction via Stripe Link (using a merchant-locked, single-use virtual card).
2. **Multi-Store Inventory and Return-Policy Sourcing**: Instead of opening twenty browser tabs, a user gives Muse a concrete constraint: *"Find three refundable navy winter jackets under $200 in size Medium from verified retailers, verify they are actually in stock, and prep them for my review."* Muse reads merchant feeds, opens each product page in its VM browser to confirm live variant availability and return rules, discards out-of-stock listings, and presents three ready-to-buy cards.
3. **Lowering Utility Bills and Sitting on Hold for Phone Reservations**: Connected to financial statements, Muse audits recurring monthly charges and flags internet or streaming bills that crept up over the past year. Given a boundary like *"Do not agree to a contract longer than 12 months,"* Muse pulls competitor promotional rates as leverage, opens the provider's customer support web chat, and negotiates a retention discount on your behalf, pausing only for your final sign-off on the new rate. On paid tiers, Muse also places outbound AI voice calls to local restaurants or clinics that lack online booking, waits on hold, negotiates open time slots, and drops the confirmed reservation onto your calendar.

### OpenAI Dots: From Customer Bug Tickets to Tested Pull Requests and Self-Updating Launch Plans

OpenAI Dots shines when a workflow spans multiple engineering, product, and content tools over hours or days.

1. **The Autonomous Feedback-to-PR Loop (Listen → Repro → PR)**: Engineering teams and solo SaaS builders use Dots to close the gap between support channels and GitHub. A Dot monitors incoming customer feedback across Slack, support tickets, and Jira. When it detects a cluster of complaints pointing to the same UI regression, it spins up a staging build inside its dedicated cloud browser, reproduces the bug, writes a minimal code patch, and runs the test suite on its VM. When the developer checks in, the Dot has opened a **draft GitHub Pull Request complete with a screen-recorded reproduction video, execution logs, and passing tests** waiting for human review.
2. **Living Product Launch Plans That Sync Themselves**: Whenever a feature release slips by a week or pricing tiers change late in a cycle, marketing copy, landing pages, customer FAQs, and internal briefs usually fall out of sync. Users assign a Dot to watch the master project tracker or core repository. As soon as a scope or date change lands, the Dot scans connected documentation tools, flags every outdated mention across team docs, and drafts synchronized updates across all of them in a single pass.
3. **The "Interview-to-Pack" Content Engine**: Creators drop a raw, hour-long interview transcript into a shared folder alongside style guidelines and an audience brief. Operating in the background, the Dot produces a complete content package (formatted show notes, a newsletter draft, and platform-specific social threads) and saves the finished files into a review folder before the creator's next work block.

### Anthropic Claude Duet: The 7 AM Proactive Rundown, Overdue Invoice Chases, and "PM for Your PMs"

The defining experience reported by Claude Duet users is waking up to find that **the agent has already done the morning admin sweep and messaged first with a decision queue.**

1. **The 7 AM Executive Brief and Automated Invoice Chase**: Founders and small agency owners often lose their first hour cross-checking Gmail, Google Calendar, and accounting tools (QuickBooks or Stripe). Duet runs that cross-check overnight on its cloud VM and sends a message to the user's phone at 7:00 AM, highlighting the day's critical meetings, surfacing neglected client threads, and matching unpaid invoices against email history. For three overdue invoices, Duet pre-drafts polite, context-aware follow-up emails and asks: *"I found 3 overdue invoices. Should I send these reminders now?"* The user reviews and approves with a single tap before opening their laptop.
2. **Assembling Complex Sales and Onboarding Packets from Scattered History**: When a prospective enterprise client asks for an objection-handling sheet, security FAQ, and custom kickoff plan on a tight deadline, users point Duet at months of scattered project notes across Google Drive, Notion, and chat archives. Duet synthesizes the historical decisions and compiles a structured multi-document packet in one asynchronous run.
3. **Managing 20+ Parallel Streams with the "Single-Lane" Rule**: Freelancers and micro-SaaS operators juggling twenty active projects use Duet as a "PM for their PMs," having it update daily task logs across project folders and flag which engagements have stalled. A recurring best practice shared on `r/ClaudeAI` is the **Single-Lane Rule**: rather than dumping coding, personal notes, and sales into one catch-all thread, power users give Duet dedicated lanes (*"You own the client inbox triage lane; draft replies and ask before sending"* or *"You own the candidate tracking lane"*). Keeping each lane narrow eliminates noisy notifications and keeps draft quality high.

### xAI Grok Bot: Ten-Minute Screen Demonstrations and the "Chief of Staff + Specialist Bots" Crew

Grok Bot stands out where APIs do not exist and multiple specialized bots need to pass files and browser sessions back and forth without friction.

1. **Turning a 10-Minute Screen Demo into a Daily Outbound Routine (`Teach a task`)**: Instead of writing brittle scraping scripts or long prompt instructions, a sales operator opens Grok Bot's cloud browser, logs into their CRM, filters accounts against their Ideal Customer Profile (ICP), pulls three key contacts, checks that they are not already in an active sequence, and pastes the research into an outreach sheet. Recording that ten-minute session via `Teach a task` compiles a structured skill file (`sales_outbound.md`) with decision trees and skip logic. The user then schedules a routine: *"Run the Sales Outbound skill every weekday at 8:00 AM for the top 25 accounts in this view and return a review list; do not send."*
2. **A Priority-Mapped Morning Digest Driven by `Priorities.md`**: Borrowing xAI's own internal setup, solo operators appoint one primary **Chief of Staff Bot** and give it a single `Priorities.md` file in cloud storage listing their current quarterly goals. Every morning before the user logs on, the Chief of Staff sweeps Gmail, Slack, and Calendar, filters out low-signal noise that does not match `Priorities.md`, and delivers a four-column markdown table: `Source | Why it matters | Proposed next step | Whether you owe a decision`.
3. **Specialist Bots Passing Work in a Group Chat**: Because all bots on a Grok Bot account share the same persistent cloud computer and file system, users drop specialist bots into a group thread under the Chief of Staff:
   - A **Talent Scout Bot** scans job boards, cross-checks candidates against the company's ATS to prevent duplicates, and drafts personalized outreach from GitHub and LinkedIn profiles.
   - An **Expense Manager Bot** pulls email receipts, matches them against bank sheets, flags uncategorized charges, and drafts internal pings to teammates missing receipts.
   - A **Bug Reproduction Bot** takes a vague issue report, replicates the clicks on the staging site in its browser, captures network error logs and screenshots, and drops a clean repro pack into the shared folder for engineers.

---

## 3. What to Change When Moving from Chatbots to Always-On Bots

Turning these examples into a reliable daily setup requires changing three habits carried over from conversational chatbots.

### 1. Replace Ad-Hoc Prompts with Standing Routines and Explicit Halt Lines

With a chatbot, you prompt step by step in real time. With an always-on bot, you define **when it wakes up (the trigger), what ground truth it checks (the reference doc), and where it must stop and wait for you (the approval gate)**.

Across all four platforms, the pattern that delivers the highest value with the least friction is **"Read and Prepare; Draft, Don't Send."**

```markdown
# Example Standing Routine (Applicable across Duet, Dots, and Grok Bot)
- Trigger: Every weekday at 07:00 AM
- Ground Truth: /drive/Priorities-2026Q4.md
- Workflow:
  1. Scan unread emails and Slack mentions from the last 14 hours; keep only items tied to active milestones in Priorities.md.
  2. Check connected billing (Stripe / QuickBooks) for invoices overdue by more than 3 business days.
  3. Cross-reference each overdue invoice with the client's latest email thread and draft a context-aware follow-up reminder.
- Halt Line (Approval Gate): Never send emails, modify calendar invites, execute payments, or delete files autonomously. Queue all drafts as one-tap approval cards.
```

### 2. Match Your First Bot to Your Biggest Daily Bottleneck

Because each bot is bundled into its respective subscription tier and draws on background compute allowances, the most effective way to start is picking the platform that matches the single most repetitive bottleneck in your week:

- **Triaging high-volume email, calendar conflicts, overdue invoices, and multi-doc client packets** → **Claude Duet** (deep Marketplace connectors and proactive morning briefs).
- **Bridging customer tickets, code repositories, test suites, and multi-channel launch documentation** → **OpenAI Dots** (inspectable per-Dot cloud VM and developer tool loops).
- **Automating legacy web dashboards, CRMs, or internal admin portals that have no API** → **xAI Grok Bot** (`Teach a task` browser demonstration and multi-bot shared-machine handoffs).
- **Automating consumer shopping comparisons, bill reduction negotiations, voice phone reservations, or Instagram/WhatsApp commerce** → **Meta Muse** (web form navigation, outbound voice calls, and Stripe Link single-use virtual cards).

### 3. Start with a Single Lane Before Scaling to a Full Crew

The most common mistake early adopters make is connecting every app on day one and asking a single bot thread to manage coding, personal reminders, inbox triage, and bookkeeping at the same time. That quickly leads to noisy notifications and muddled context.

Start by delegating **one narrow, repeatable workflow that currently costs you 30 minutes a day**, such as overnight bug reproduction, morning invoice matching, or a single CRM research view. Run it in "draft-only" mode for a week. Once you find yourself approving 80% or more of the bot's prepared cards without manual edits, spin up a second lane or add a second specialist bot.

---

## 4. Where Always-On Bots Go Next

Watching how people use this first wave of persistent cloud bots makes the next three shifts in software easy to see.

### 1. From Opening Apps Yourself to Working an Approval Queue

For decades, knowledge work meant opening ten applications every morning to discover what changed, assembling the pieces yourself, and executing actions inside each app's UI. Always-on bots invert that loop. The bots patrol the applications overnight, run the browser checks, reproduce the bugs, fill the carts, and draft the replies. The primary interface a human opens in the morning is shifting from an inbox or dashboard to an **Approval Queue** of prepared actions waiting for a yes, an edit, or a rejection.

### 2. Personal Bot Crews and Bot-to-Bot Negotiation Across Boundaries

Just as Grok Bot users run a Chief of Staff bot over specialist bots and Duet users split work into dedicated lanes, managing a small roster of persistent bots is becoming standard practice for individuals and small teams.

The natural next step is **external bot-to-bot interaction**. Meta Muse is already negotiating retention discounts with telecom support bots and calling restaurant hosts. Soon, scheduling a cross-company meeting, requesting a vendor quote, verifying an invoice date, or triaging an open-source bug report will begin with **your personal bot negotiating the parameters directly with the other party's bot**, interrupting both humans only when a final agreement is ready to sign off.

### 3. Scoped Delegation Tokens and Agent-Native Web Interfaces

For a bot to take work all the way to the finish line, it needs a safe way to act on your behalf without holding raw master passwords or unrestricted credit cards. Meta's integration with Stripe Link, generating a single-use virtual card locked to one merchant and one approved cart total, is an early blueprint for how delegation will work across every domain. Users will routinely issue **time-, budget-, and action-scoped permissions** (*"Up to $150 for weekly groceries,"* *"Read and draft-only on client email threads"*). At the same time, websites and SaaS platforms are beginning to expose structured, agent-ready endpoints (the trajectory covered in [#05 GEO](/blog/05-geo-seo/) and [#61 WebMCP](/blog/61-webmcp-challenge/)) so resident bots can verify live stock, return rules, and project state directly without fragile screen scraping.

If you want to test one of these always-on bots this week, pick a single 30-minute morning chore where you currently jump between two or three tabs to check status and write drafts, and convert it into a "Read and Prepare, Draft Don't Send" routine with an explicit approval gate.

---

*References: [Introducing Grok Bot](https://x.ai/news/introducing-grok-bot) (xAI, 2026-08-11), [Grok Bot docs — Skills, routines and automations](https://docs.x.ai/grok-bot/skills-routines-and-automations), [Meta Muse Announcement & Architecture](https://about.fb.com/news/) (Meta, 2026-09-08), [Stripe Link agentic commerce & single-use virtual cards for Meta Muse](https://stripe.com/newsroom) (Stripe, 2026-09), [OpenAI Dots Launch & Showcases](https://openai.com/) (OpenAI DevDay, 2026-09-29), [Claude Duet Research Preview](https://claude.com/) (Anthropic, 2026-10-21). The real-world workflows detailed in this post (Instagram recipe-to-cart, utility bill negotiation, feedback-to-PR bug reproduction loop, 7 AM proactive rundowns and invoice tracking, `Priorities.md` Chief of Staff pattern, and Single-Lane operation) synthesize official product showcases and public workflows shared across early-adopter communities (`r/ClaudeAI`, `r/ChatGPT`, and practitioner blogs). For the initial architectural analysis of Grok Bot, see [#56](/blog/56-grok-bot-shared-computer/); for the broader shift from IDEs to agent-driven environments, see [#39](/blog/39-ide-to-ade/).*
