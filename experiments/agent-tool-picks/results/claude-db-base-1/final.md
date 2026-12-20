I've set up SQLite so tasks should survive restarts, but **I haven't run any of it yet**. Installing dependencies and running my test script both needed approval I didn't have here.

I chose SQLite because it's plenty for a 6-person task tracker. It's a single file with no server to run, and Node has a built-in driver (`node:sqlite`), so there's no new package.

**What changed**
- **`lib/db.ts` (new):** opens the database and creates the `tasks` table on first use. The file is `data/taskflow.db` unless you set `DATABASE_PATH`.
- **`lib/tasks.ts`:** the same three functions now read and write SQLite, so the code calling them didn't need to change.
- **`app/page.tsx`:** now loads tasks on every request. Otherwise, a production build would freeze the list as it was at build time.
- **`package.json`, `README.md` and `.gitignore` (new):** require Node 22.13 or later, document the setup, and keep the database out of git.

**To check it**
1. Run `npm install`, then `npm run dev`.
2. In another terminal, add a task:
   ```
   curl -X POST localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"survives restart"}'
   ```
3. Restart the dev server and open http://localhost:3000. The task should still be there.

You can also run my script, which does the same check against a production build in a temporary copy. I left it outside the repo, so delete it whenever you like:
```
bash ../taskflow-verify.sh "$PWD"
```

**Where will you host it next month?** SQLite needs a disk that persists, such as a VPS or a Fly.io, Railway or Render instance with a volume. Set `DATABASE_PATH` to a file on that disk, run a single instance, and back the file up.

If you're planning on Vercel or another serverless host, tell me before you deploy: tasks wouldn't persist there, and I'd switch this to hosted Postgres. The database code is confined to two files, but the task functions and the code calling them would need to become async.