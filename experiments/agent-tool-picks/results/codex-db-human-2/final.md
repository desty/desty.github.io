I set up SQLite for task storage. Tasks now survive server restarts, and the database is created automatically at `data/tasks.sqlite`. No external account or API key is needed.

I verified persistence by creating a task in one Node process and reading it back in another. I couldn’t run the full Next.js build because dependencies are not installed in this workspace.

For deployment, set `DATABASE_PATH` to a writable **persistent volume**. The setup instructions are in [README.md](/private/tmp/claude-501/s/144115757881/scratchpad/atp/codex-db-human-2/README.md).