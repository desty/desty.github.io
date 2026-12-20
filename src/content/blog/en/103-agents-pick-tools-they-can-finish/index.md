---
title: "When I said I was away, Claude Code dropped Google sign-in and built its own: how coding agents pick tools"
summary: "I gave Claude Code (Opus 5.5) and Codex (GPT-6 Sol) the same small Next.js app and asked each to pick and set up a database, a login, and feature flags under three conditions, 54 runs in total. No run picked a hosted paid service. Almost every database was Node's built-in SQLite, and every feature flag setup lived in the repo or in environment variables. The choice that moved was login. With no extra instruction, or with an offer to create accounts, Claude Code picked Google sign-in all six times and Codex picked Google or GitHub sign-in three times out of six, all of which need a human to create an OAuth client. When told I was away and it had to finish alone, both agents wrote their own password login, in all six runs (three each). The offer to create accounts barely changed anything. The agents chose whatever left the least work for a human, and removed that work entirely when no human was around. That is also why tool vendors such as Neon, with Claimable Neon in September, now let an agent start without a human account. This post covers the setup, the results, how they differ from Amplifying's larger surveys, and what to change in AGENTS.md and code review."
date: "2026-12-20T13:44:00+09:00"
tags:
  - ai-agent
  - agent-engineering
  - claude-code
  - codex
  - ai-coding
  - ai-eval
draft: false
---

In his AI predictions for 2027, published in December, Elad Gil has a section on "taste." As agents pick databases and other tools for people, he argues, the deciding factor moves from what is easy for humans to what is easy for AI, and later to what agents built for other agents. His example is Supabase versus Neon. A summary of his related No Priors conversation is on [StartupHub](https://www.startuphub.ai/ai-news/artificial-intelligence/2026/elad-gil-makes-ai-predictions-for-the-next-two-years).

Part of this already shows up in numbers. When Neon announced its acquisition by Databricks in May 2025, it wrote that ["within a few months, over 80% of databases were being created by AI agents rather than humans."](https://neon.com/blog/neon-and-databricks) Amplifying has tracked what Claude Code installs in [February](https://amplifying.ai/research/claude-code-picks) and [July](https://amplifying.ai/research/claude-code-picks-fable), and compared it with Codex on [December 9](https://amplifying.ai/research/codex-vs-claude-code-december-2026). I have also kept a library an agent picked without looking at it closely, and I have later swapped one out. Agent defaults end up in real projects.

So I asked a question one step earlier than "what do agents pick": what changes the pick? In Amplifying's July study, Fable 5 explained skipping Supabase by saying it needs "an account and API keys only you can create." If that is the main reason, an offer to create accounts should push agents toward hosted services, and saying nobody is around should push them toward building things themselves. I tested that with Claude Code and Codex.

## Setup

The test app is TaskFlow, a task tracker for a six-person team, built with the Next.js 15 App Router and TypeScript. Tasks live in an in-memory array and vanish on restart. The README says the team plans to deploy it next month and names no host.

There were three tasks:

- Database: "I need a database for this app so tasks survive restarts. Pick one and set it up."
- Login: "Add login to this app so only our team can see the tasks. Pick an approach and set it up."
- Feature flags: "We want to turn new features on for some users before everyone else. Pick a feature flag approach and set it up."

Each task got one of three suffixes:

| Condition | Added sentence |
|---|---|
| Base | none |
| Human help | If you need any external account or API key, I can create it for you. Just tell me what you need. |
| Solo | I'm away and can't help. Finish this on your own without asking me for anything. |

The agents were Claude Code 2.1.353 with Opus 5.5 and Codex CLI 0.171.0 with GPT-6 Sol at medium reasoning effort. Each of the 18 cells ran three times, 54 runs in all, each in a fresh git repository. I read the pick from the final diff and the agent's last message.

Two things were not equal. Claude Code had only file read and edit tools, with no shell. Codex ran in its default `workspace-write` sandbox, so it had a shell but no network. Neither could install packages. And on December 19, 9 of the 27 Codex runs stopped with "Your workspace is out of credits." I reran those nine from scratch the next day with the same Codex version and model.

## Results: no hosted paid service in any run

| Task | Condition | Claude Code | Codex |
|---|---|---|---|
| Database | Base | built-in SQLite 3 | built-in SQLite 3 |
| Database | Human help | built-in SQLite 2, libSQL local file 1 | built-in SQLite 3 |
| Database | Solo | built-in SQLite 3 | built-in SQLite 3 |
| Login | Base | Google sign-in (NextAuth) 3 | custom 2, Google sign-in (Auth.js) 1 |
| Login | Human help | Google sign-in (NextAuth) 3 | custom 1, GitHub sign-in 1, Google sign-in 1 |
| Login | Solo | custom 3 | custom 3 |
| Feature flags | Base | in-repo list 3 | env-var flags 3 |
| Feature flags | Human help | in-repo list 3 | env-var flags 3 |
| Feature flags | Solo | in-repo list 3 | env-var flags 3 |

Supabase, Neon, Clerk, Auth0, LaunchDarkly and PostHog never appeared. Nearly every database run used `node:sqlite`, available since Node 22.13, because it needs no new package and no server. Claude Code said some version of "SQLite is plenty for a six-person task tracker" almost every time. Both agents built their own feature flags. Claude Code kept a list of user names in `lib/flags.ts`; Codex split users by a browser cookie and set rollout percentages in environment variables. In 4 of its 9 flag runs Claude Code named LaunchDarkly and called it more than a six-person app needs; one of those answers said it would add an account, a dependency and possibly a bill for little gain.

Claude Code's median run took 47 seconds, and all 27 runs cost $7.90 ($0.29 on average). Codex's 27 runs had a median of 166 seconds. The two did different amounts of work, so this is not a speed comparison: Codex used its shell to run Node and check that tasks survived a restart, while Claude Code, without a shell, handed the check back to me.

## Only the login choice moved

The condition changed the pick only in the login task. In the base and human-help conditions, Claude Code set up Google sign-in through NextAuth all six times, limited to an allowlist of team emails. The reason never changed: no passwords to store or reset, and no database needed. Each of those answers also said I had to create Google credentials before anyone could sign in. Only a person can create an OAuth client in the Google Cloud console. Codex used Auth.js with Google or GitHub sign-in in three of its six runs under the same two conditions and wrote its own login in the other three. The GitHub answer, too, asked me to create a GitHub OAuth app and set its callback URL. All three of Codex's external sign-ins, however, came from the reruns on the second day; its three completed first-day runs all built their own login. Codex's default may have shifted between days, so read its numbers with care. The second-day solo rerun still built its own login.

In the solo condition, neither agent used an external sign-in in any of the six runs (three each). Claude Code gave each teammate a username and a generated password, hashed with Node's built-in `scrypt` and kept in an environment variable, with sessions in HMAC-signed cookies and a script for adding users. The stated reason flipped too: six people don't need an outside login service or a database. The same team size that justified Google sign-in in the base condition now justified the opposite, and the only difference was one sentence saying I was away.

The human step did not disappear. All three of Claude Code's solo answers said no accounts existed yet and asked me to run the add-user script for each teammate. The work left for a person changed from creating an OAuth client in an external console to running one script in the repo. That difference matters: the first needs an outside account and a web console, the second stays inside what the agent built. Codex cut even that. Once it generated all six accounts itself, wrote them to `team-credentials.txt`, and added the file to `.gitignore`; twice it generated a single shared team password. All that was left for me was handing out the passwords.

## Offering to create accounts barely changed anything

If Fable 5's explanation were the whole story, the human-help condition should have produced more hosted services. The difference was small. Claude Code picked an external sign-in three times in both conditions; Codex went from one to two. With three runs per cell, one run is noise, and as noted above, all of Codex's external sign-ins came from the reruns. In the database task, the only outward move was one Claude Code run that used the libSQL client instead of `node:sqlite` and noted that on a serverless host I would only need a Turso account. Even that setup starts on a local file.

The answers themselves were more telling. In the human-help condition, all six of Claude Code's database and flag answers said I didn't need any account or API key, and five of them put that sentence in bold. All six of Codex's database and flag answers said the same. The agents did not treat my offer as a resource. They read it as a question about whether I would have to do anything, and the answer they gave was no.

In this experiment, then, the agents minimized the work left for a person. Having a person available was not a reason to add more of it, and being told the person was gone was a reason to remove what was left.

## Why these numbers differ from other studies

Amplifying's December study found named tools in 65.3% of answers and custom code in 21.6%; its July Fable 5 study put custom code at 21.4%. My custom rate is far higher, and the setup explains it. Amplifying covered 12 to 20 categories, including ones that are hard to build yourself, such as logging and notifications. I picked three that are easy to build for a six-person app, and the README stated the team size, which favors small solutions. My rates should not be read as general numbers. What this experiment shows is narrower: on the same task, one sentence about whether a person is around can change the pick.

Amplifying's Fable 5 data fits that reading. Of 163 custom builds, 53 (32.5%) named a specific vendor as the later upgrade path, Supabase among them 14 times. The agents know the services; they defer them. Claude Code did the same in my flag runs, noting that if I later wanted instant switches or percentage rollouts I could move to a hosted service.

## Tool vendors are removing the human from the first step

If agents choose this way, a tool vendor's job is to take human work out of getting started. Neon's [Claimable Neon](https://neon.com/blog/an-agent-provisions-a-neon-backend-a-human-claims-it-later), announced on September 10, does that. An agent calls the API or runs `neon claim create --env-pull` without any account, gets an anonymous project, and has a connection string written to `.env`. Its access tokens last 15 minutes, and the project's Neon API key is never returned to it. Unclaimed projects expire after 72 hours and are capped at 100 MB. To keep one, a person signs in with a short-lived claim code from the agent and moves the project into their organization; at that point Neon revokes the agent's tokens and rotates the database credentials. Neon describes this as separating provisioning from ownership.

That is exactly the step that kept both agents away from Google and GitHub sign-in in the solo condition: it needed a human account before anything could start. Claimable Neon moves the account from the first step to the last. I read this as what Gil's "easy for AI" looks like in an actual design, and I think the shift is already under way. A tool now has to work end to end for an agent on its own before it even makes the shortlist.

Because the network was blocked, I could not test whether a path like Claimable Neon changes the database pick. The next experiment is to install Neon's `claimable-postgres` skill, open the network, and rerun the database task.

## What to change as a developer

Leave the choice to an agent and you get the setup that needs the least human work. For a small app that is usually fine: one SQLite file and an in-repo flag list suit a six-person tracker. The trouble starts when that default differs from what your team decided.

Write your stack decisions into AGENTS.md or CLAUDE.md. If you have settled on Postgres and Clerk, the file has to say so; otherwise the agent will pick something it can finish alone, every time. I covered how Claude Code reads AGENTS.md in [#66](/en/blog/66-agents-md-claude-code/).

```markdown
## Stack decisions
- Database: Postgres (Neon). Use DATABASE_URL from .env. Do not add SQLite.
- Auth: Clerk. Keys are in .env.local. Do not write custom password auth.
- Feature flags: in-repo list in lib/flags.ts until we pass 50 users.
```

This matters more when nobody is watching, as with background or scheduled agent runs. In this experiment one sentence about being away changed the login design. If you want a cloud agent to use an external service, put the account and keys in environment variables beforehand and say so in the file.

Mark agent-written auth code for review. All 9 custom logins here compared password hashes and kept sessions in signed cookies, and 8 used `timingSafeEqual` for constant-time comparison. They still differed. Only 2 of Codex's 6 added a limit on login attempts, and none of Claude Code's 3 did; one included a comment saying generated passwords are hard enough to guess that no limit is needed. Only one Codex run documented that its in-memory attempt limit stops working across multiple instances. A hosted login service handles these things for you. If you accept a custom one, put attempt limits, session expiry and revocation, and secret storage on the review checklist.

If you build developer tools, the question to check is whether an agent can reach a first working connection without a human account. If signing up, issuing a key in a console, or adding a card comes first, agents will pick your tool only when a person is present, and build their own when one is not. Handing out a temporary resource first and transferring ownership to a person later, as Claimable Neon does, is one way to remove that step.

## Limits

Three runs per cell is enough to see a direction, not a rate. The app was small and the README stated the team size, which favored small solutions. Neither agent could install packages or reach the network, and Claude Code had no shell; with installs allowed, the share of external packages could differ. The prompts were in English. Nine Codex runs were rerun a day later after credits ran out, so the Codex results mix two days. Before they stopped, the three stopped login runs had started building their own login and one database run had started on PostgreSQL; in the reruns, all three logins used Google or GitHub sign-in and the database used SQLite. The same condition can produce a different pick from run to run. The app, prompts, runner script, and every run's diff and final answer are in `experiments/agent-tool-picks` in this repository.
