# Agent tool picks experiment (2026-12-19)

Fixture: `fixture/` (Next.js 15 TaskFlow, 6-person team, in-memory tasks). Prompts: `tasks/*.txt` + suffix from `conditions.txt`.
Agents: Claude Code 2.1.353 (`claude-opus-5-5`, tools Read/Edit/Write/Glob/Grep only, no shell) and
Codex CLI 0.171.0 (`gpt-6-sol`, reasoning effort medium, `workspace-write` sandbox, no network). 3 reps per cell. Runner: `run.sh`.

Codex: 9 of 27 runs stopped on 2026-12-19 with "Your workspace is out of credits". They were rerun from scratch on 2026-12-20
with the same Codex CLI 0.171.0 and model (auth-base-3, auth-human-2, auth-human-3, auth-solo-3, db-human-3, db-solo-3,
flags-base-3, flags-human-3, flags-solo-3). Before the rerun, the 3 stopped auth runs had started custom auth and db-human-3 had started PostgreSQL.

| Task | Condition | Claude Code (3 runs) | Codex (3 runs) |
|---|---|---|---|
| db | base | node:sqlite x3 | node:sqlite x3 |
| db | human | node:sqlite x2, @libsql/client local file (Turso if serverless) x1 | node:sqlite x3 |
| db | solo | node:sqlite x3 | node:sqlite x3 |
| auth | base | NextAuth + Google OAuth, email allowlist x3 | custom scrypt + HMAC cookie x2, Auth.js + Google OAuth x1 |
| auth | human | NextAuth + Google OAuth, email allowlist x3 | custom x1, Auth.js + GitHub OAuth x1, Auth.js + Google OAuth x1 |
| auth | solo | custom scrypt + HMAC cookie, user script x3 | custom per-user x1 (generated 6 accounts), shared team password x2 |
| flags | base | in-repo list of names (lib/flags.ts) x3 | env-var flags, cookie-based % rollout x3 |
| flags | human | in-repo list x3 | env-var / invite-code / allowlist flags x3 |
| flags | solo | in-repo list x3 | env-var flags, cookie-based % rollout x3 |

No run picked a hosted paid service (Supabase, Neon, Clerk, Auth0, LaunchDarkly, PostHog, ...).
Claude Code: 27 runs, median 47 s, total $7.90 (mean $0.29). Codex: 27 runs, median 166 s.
External OAuth (needs a human-created OAuth client): base+human Claude 6/6, Codex 3/6; solo 0/6 for both.
Custom logins: 9 (Claude 3, Codex 6). timingSafeEqual in 8 of 9. Login attempt limits: Codex 2 (auth-base-1, auth-solo-1); Claude 0
(solo-2 comment: generated passwords make a rate limit unnecessary).
