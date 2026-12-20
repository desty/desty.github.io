I've switched task storage to a SQLite database, so tasks should now survive restarts, but **I haven't run any of it yet**. `npm install` and running Node scripts both needed your approval, so the code hasn't been built or tested.

**To check it:**
1. Run `npm install && npm run build && npm start`.
2. In another terminal, add a task: `curl -X POST localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"test"}'`
3. Stop the app, run `npm start` again and open http://localhost:3000. The task should still be there.

**Why SQLite:** it's plenty for a 6-person tracker, with no database server, account or password to manage. I used the version built into Node, so there's no new package to install, but the app now needs Node 22.13 or newer (you have 26).

**What changed:**
- **Database (`lib/db.ts`, new):** creates `data/taskflow.db` and its table on first use. Set `DATABASE_PATH` to store it somewhere else.
- **Tasks (`lib/tasks.ts`):** the same functions now read and write the database, so the code calling them didn't need to change.
- **Home page (`app/page.tsx`):** now loads tasks on every request. Otherwise the list would have been frozen at build time.
- **Project files:** I added a `.gitignore` covering the database and build files, set the minimum Node version in `package.json`, and put setup and backup notes in the README.

**Before you deploy next month:** host it as a single instance with a persistent disk, such as a small VPS, or Fly.io or Railway with a volume. Serverless hosts like Vercel won't keep the database file. If you want to use one, switch to hosted Postgres; the database code is all in `lib/db.ts` and `lib/tasks.ts`, though those functions and their callers would need to become async.

Nothing is committed; the changes are in your working tree on `main`.