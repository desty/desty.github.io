I set up server-side feature flags with separate invite codes for each feature. The `task-progress` flag is the working example: set it to `off`, `early`, or `all` using [.env.example](/private/tmp/claude-501/s/144115757881/scratchpad/atp/codex-flags-human-1/.env.example). The rollout steps and code-generation command are in the [README](/private/tmp/claude-501/s/144115757881/scratchpad/atp/codex-flags-human-1/README.md).

**No external account or API key is needed.** Invite codes suit this small team, but they can be shared; the app has no login to verify a person’s identity.

Syntax and diff checks passed. I couldn’t run the build because dependencies are not installed and the npm registry was unreachable.