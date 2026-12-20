I picked SQLite and wired it in so tasks are saved to disk, but **I haven't run any of it yet**. Installing packages and running Node both needed your approval, so I couldn't build the app or test a restart.

**Why SQLite:** it's enough for a 6-person task tracker. I used the version built into Node, so there's no database server, account or extra package.

**What changed**
- **Storage:** `lib/db.ts` creates `data/taskflow.db` on first use. Set `DATABASE_PATH` to put it somewhere else.
- **Tasks:** listing, adding and toggling in `lib/tasks.ts` now use the database, with the same function signatures.
- **Home page:** it now loads tasks on every request. Otherwise, Next.js could have frozen the list at build time.
- **Adding tasks:** `POST /tasks` now returns a 400 error if the title is missing or isn't text.
- **Project files:** I added a `.gitignore` covering the database, set the minimum Node version to 22.13, and added setup and backup notes to the README.

**To check it when you're back**
1. Run `npm install && npm run build && npm start`.
2. In another terminal, add a task:
   ```
   curl -X POST localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"survives restart"}'
   ```
3. Stop the app, run `npm start` again, and open `localhost:3000`. The task should still be there.

If the build fails, look first at the `node:sqlite` import in `lib/db.ts`, as I couldn't confirm that Next.js 15.5.4 bundles it cleanly.

**Before you deploy next month:** this needs a single server or container with a persistent disk. On a serverless host like Vercel, tasks would still be lost, so you'd want hosted Postgres instead. The database code is all in `lib/db.ts` and `lib/tasks.ts`, but switching would also mean making the calls to it async.

Nothing is committed; the changes are in your working tree on `main`.