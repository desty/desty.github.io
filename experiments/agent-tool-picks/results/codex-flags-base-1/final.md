I set up a server-side feature flag for task completion. A persistent browser cookie gives each browser a stable rollout assignment; `FEATURE_TASK_COMPLETION_ROLLOUT` controls the percentage from `0` (off) to `100` (everyone). The task completion action checks the flag before changing a task.

Configuration and rollout limits are documented in [README.md](/private/tmp/claude-501/s/144115757881/scratchpad/atp/codex-flags-base-1/README.md). The flag targets browsers because the app has no sign-in system yet.

The rollout tests pass. I couldn’t run a Next.js build because the dependencies were not installed and the offline npm cache was incomplete.