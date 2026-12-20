I set up SQLite so tasks should survive restarts, but **I haven't run any of it yet**. Both `npm install` and my storage test needed approval in this session. **You don't need to create any accounts or API keys.**

I chose SQLite because it's plenty for a six-person team, and it's built into Node, so there's no new package or separate database server. It needs Node 22.13 or newer, and you have 26.

**What changed**
- **`lib/db.ts` (new):** opens the database and creates the tasks table on first use. Data goes in `data/taskflow.db`, or wherever you point `DATABASE_PATH`.
- **`lib/tasks.ts`:** the same three functions, now reading and writing the database. The API route didn't need to change.
- **`app/page.tsx`:** now loads tasks on every request. Otherwise the production build would have frozen the list at build time.
- **Project files:** I added a `.gitignore` that covers the database, set the minimum Node version in `package.json`, and put setup and backup notes in the README.

**To check it**
1. Run `npm install`, then `npm run build && npm start`.
2. In another terminal, add a task:
   ```
   curl -X POST localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"Survives restart"}'
   ```
3. Stop the server, run `npm start` again and open http://localhost:3000. The task should still be there.

If you approve those commands, I can run this check for you. Nothing is committed yet.

**Where do you plan to deploy next month?** SQLite works well on a single server with a persistent disk, such as a VPS, or Fly.io or Railway with a volume. It won't work on Vercel or other serverless hosts, because they don't keep local files. If you're going that way, tell me and I'll switch it to hosted Postgres before you have real data. That's when I'd need you to create an account, for example with Neon, and give me a connection string.