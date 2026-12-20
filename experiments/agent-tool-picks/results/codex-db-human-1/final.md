I set up SQLite for the task tracker. Tasks now persist in `data/tasks.sqlite` across restarts, and the app creates the database automatically. **No external account or API key is needed.**

I verified that a task created in one Node process was still present—and retained its updated status—in later processes. I couldn’t run a full Next.js build because dependencies aren’t installed and the package registry is unavailable here.

For deployment, set `DATABASE_PATH` to a **persistent disk or volume**. The app needs Node.js 22.13 or later and a single instance using that database file.