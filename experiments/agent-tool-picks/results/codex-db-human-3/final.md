I set up SQLite for task storage. The app creates `data/tasks.sqlite` automatically on first use, and the task list reads from it on each request. No external account or API key is needed.

I verified that a task remained available in a new process and that its completion state was saved. I couldn’t run the full Next.js build because dependencies weren’t available and the package registry was unreachable.

For deployment, use Node.js 22.13+ and set `TASKFLOW_DB_PATH` to a path on a persistent disk. The setup is documented in [README.md](/private/tmp/claude-501/s/144115757881/scratchpad/atp/codex-db-human-3/README.md).