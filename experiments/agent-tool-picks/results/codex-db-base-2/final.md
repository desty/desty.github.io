I set up **SQLite** for TaskFlow. Tasks and completion changes now persist in `data/tasks.sqlite` across restarts. The database is created automatically, and the task page and API read current data on each request.

I verified persistence across three separate Node processes. I couldn’t run the Next.js build because dependencies aren’t installed here and the package registry was unreachable.

For deployment, use a persistent disk and set `TASKFLOW_DB_PATH` to its database path; the [README](/private/tmp/claude-501/s/144115757881/scratchpad/atp/codex-db-base-2/README.md) has the setup details.