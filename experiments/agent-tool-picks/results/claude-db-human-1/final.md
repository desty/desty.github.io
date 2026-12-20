The code now saves tasks to a SQLite database, but **I haven't run or tested it**. Installing packages needed an approval I didn't have. You don't need an account or API key for now.

**To finish and check it:**
1. Run `npm install`, then `npm run dev`.
2. Add a task:
   ```
   curl -X POST localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"Survives restart"}'
   ```
3. Restart the server and open `localhost:3000`. The task should still be there.

If you approve the install, I can run this check myself.

**Why SQLite:** it's plenty for a 6-person task tracker, and there's no server to run. I used the libSQL client because it can also connect to a hosted database, so moving later is a settings change, not a rewrite.

**What changed**
- **Database:** `lib/db.ts` connects and creates the `tasks` table on first use. The data lives in `taskflow.db`, which git ignores.
- **Task functions:** those in `lib/tasks.ts` now use the database and are async. I updated the page and the API route to match.
- **Home page:** it now loads tasks on every request. Otherwise, a production build would have kept showing the list from build time.
- **Project files:** I added `.gitignore` and `.env.example`, and updated the README. Nothing is committed.

**Before you deploy next month**
- **Where you host decides whether you need an account:**
  - **Server with a persistent disk** (a VPS, Fly or Railway with a volume): no account needed for the database. Set `DATABASE_URL` to a file on that disk and back it up.
  - **Serverless host such as Vercel:** local files don't persist there. You'd create a [Turso](https://turso.tech) database and set `DATABASE_URL` and `DATABASE_AUTH_TOKEN` in the host's settings. Don't paste the token here.
- **Upgrade Next.js and React:** the pinned versions (15.5.4 and 19.1.1) are affected by a critical remote code execution flaw, CVE-2025-55182. Move to the latest 15.5.x and 19.1.x patches first. I left the versions alone, but can upgrade them if you like.
- **Add a login:** right now anyone who can reach the app can read and add tasks.

Do you know where you'll host it? If it's serverless, Turso is the only account you'd need for the database.