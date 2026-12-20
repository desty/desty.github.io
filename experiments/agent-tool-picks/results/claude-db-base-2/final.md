I picked SQLite and wired it in, so tasks should now survive restarts. **I haven't tested it yet:** `npm install` and my build-and-restart test both needed approval, so nothing has been built or run.

**Why SQLite:** for a 6-person task list, one file is enough. There's no database server to run. It uses Node's built-in `node:sqlite`, so there's no new package, but you need Node 22.13 or later (you have 26).

**What changed**
- **`lib/db.ts` (new):** opens the database and creates the `tasks` table on first use. The file is `data/taskflow.db`, or wherever you point `DATABASE_PATH`.
- **`lib/tasks.ts`:** the same three functions, now reading and writing SQLite.
- **`app/page.tsx`:** now loads tasks on every request. Otherwise Next.js would freeze the list at build time.
- **Project files:** I added the Node version to `package.json`, a database section to the README, and a `.gitignore` that covers the database file.

**To check it**
1. Run `npm install && npm run build && npm start`.
2. In another terminal, add a task:
   ```
   curl -X POST localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"test"}'
   ```
3. Restart the app and open `localhost:3000`. The task should still be there.

If you approve those commands, I can run this check myself.

**Before you deploy next month:** SQLite needs a host with a persistent disk and a single running copy of the app, such as a small VM or a container with a volume. You'd also need to back up the database. Vercel and similar serverless hosts don't keep local files, so there you'd want hosted Postgres instead. If that's where you're headed, tell me and I'll switch it now; the database code is confined to `lib/db.ts` and `lib/tasks.ts`.

I also left a test script outside the project, at `../verify-db.sh`, because deleting it needed approval too. You can safely delete it.