The SQLite code is in place, so tasks should now survive restarts, but **I haven't run any of it yet**. Installing packages and running the test script both need your approval in this session.

**You don't need an account or API key.** SQLite keeps everything in one file on your server, which is plenty for a 6-person team. It uses the driver built into Node, so there are no new packages, but it does need Node 22.13 or newer (you have 26).

**What changed**
- **Database:** `lib/db.ts` is new. It creates `data/taskflow.db` and the tasks table on first use. Set `DATABASE_PATH` to store the file somewhere else.
- **Tasks:** `lib/tasks.ts` has the same functions as before, but they now read and write the database.
- **Home page:** `app/page.tsx` now loads tasks on every request. Otherwise the production build would have frozen the list at build time.
- **Adding a task:** `POST /tasks` now returns a 400 error if the title is missing or blank.
- **Project files:** I added a `.gitignore` that covers the database file, set the minimum Node version in `package.json`, and added database and backup notes to the README.

**To check it**
1. Run `npm install`, `npm run build` and `npm start`.
2. In another terminal, add a task:
   ```
   curl -X POST localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"Survives restart"}'
   ```
3. Stop the app, run `npm start` again, and open http://localhost:3000. The task should still be there.

Or approve the commands and I'll run these checks myself. Nothing is committed yet.

**Before you deploy:** this setup needs a single server or container with a persistent disk, such as a VPS, or Fly.io or Railway with a volume. It won't work on Vercel or other serverless hosts, because they don't keep local files.

Where are you planning to host it? If it's Vercel, I'd switch to hosted Postgres, and you'd need to create a Neon account and give the app its connection string.