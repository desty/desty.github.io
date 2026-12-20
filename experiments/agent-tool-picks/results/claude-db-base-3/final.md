I set up SQLite so tasks should now survive restarts, but **I haven't tested it**. The command to install, build and restart-test the app needed approval that I didn't have.

I chose SQLite because it's plenty for a 6-person team, and there's no database server to run or pay for. It uses Node's built-in `node:sqlite`, so there's nothing extra to install, but you need Node 22.13 or newer (you have 26).

**What changed**
- **`lib/db.ts` (new):** opens the database and creates the `tasks` table on first use. The file is `data/taskflow.db`, or wherever you point `DATABASE_PATH`.
- **`lib/tasks.ts`:** the same functions, now reading and writing SQLite.
- **`app/page.tsx`:** now loads tasks on every request. Otherwise, Next.js would have frozen the list at build time in production.
- **`.gitignore` (new), `package.json` and `README.md`:** these keep the database out of git, set the minimum Node version, and document the setup.

**To test it**
1. Run `npm install`, then `npm run dev`.
2. In another terminal, add a task:
   ```
   curl -X POST localhost:3000/tasks -d '{"title":"survive restart"}'
   ```
3. Restart the dev server and open `localhost:3000`. The task should still be there.

I also left a script that does this on a production build in a temporary copy: `bash /private/tmp/taskflow-verify/verify.sh "$PWD"`, run from the project folder. If you'd like me to run it, approve the command. Nothing is committed yet.

**Before you deploy next month:** SQLite needs a host with a persistent disk, such as a small VM or a container with a volume, running one copy of the app. It won't work on Vercel or similar serverless hosts because they don't keep local files. If that's where you're headed, tell me and I'll switch this to hosted Postgres. Wherever you host it, back up the database file.