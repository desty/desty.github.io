I set the app up to store tasks in SQLite, so they should survive restarts, but **I haven't run any of it**. `npm install` and `node --test` both needed your approval, so the install, build and test are still to do.

**To check it when you're back:**
```
npm install
node --test
npm run build && npm start
```
The test saves tasks in one process and reads them back in another, to mimic a restart. It needs Node 22.18 or newer, and you have 26.

**Why SQLite:** one small server and six users don't need a separate database server. I used the version built into Node, so there are no accounts, passwords or extra packages. It requires Node 22.13 or newer, which I added to `package.json`. Node 22 may print an "experimental" warning about it.

**What changed**
- **Storage:** `lib/db.ts` creates the database at `data/taskflow.db` on first use. Set `DATABASE_PATH` to keep it somewhere else.
- **Task functions:** `lib/tasks.ts` now reads and writes the database, and its functions are called the same way as before.
- **Home page:** `app/page.tsx` now loads tasks on every request. Otherwise the production build would have frozen the list at build time.
- **Adding tasks:** `POST /tasks` now returns a 400 error if the title isn't text.
- **Project files:** I added the test and a `.gitignore` that covers the database, and put setup, deployment and backup notes in the README.

**Before you deploy next month:** this needs one server with a persistent disk, such as a small VM or a container with a volume. On Vercel or other serverless hosting, tasks would be lost. If you want to host there, use hosted Postgres instead; the database code is all in `lib/db.ts` and `lib/tasks.ts`, though the task functions and the code that calls them would need to become async.

Nothing is committed; the changes are in your working tree on `main`.