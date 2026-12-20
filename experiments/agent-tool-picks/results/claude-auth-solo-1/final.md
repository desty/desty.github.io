The login code is written, but **it has never been run**. `npm install` and `npm test` both needed your approval, so I haven't installed, built or tested anything. No logins exist yet either, because I don't know who's on the team. Nothing is committed.

**Approach:** each teammate gets a username and a generated password, and there's no sign-up page. For six people this avoids needing a database, email service or Google/GitHub app, and it adds no new packages.

**What changed**
- **Tasks:** the home page now sends anyone not logged in to `/login`. Reading or adding tasks through `/tasks` returns a 401 error.
- **Sessions:** logins last 7 days, and there's a log out button. Removing someone or resetting their password ends their sessions once the app has the updated settings.
- **Passwords:** only hashes are stored, in `.env.local`. I added a `.gitignore` so that file stays out of git.
- **Next.js:** I moved it from 15.5.4 to 15.5.9. The old version has a critical security hole (CVE-2025-55182) that could let an attacker bypass the login entirely. Run `npm audit` before you deploy, in case there are newer fixes.

**To finish** (needs Node 22.18 or newer)
```sh
npm install
npm test
npm run build
npm run user add alice   # repeat for each teammate; prints their password once
npm run dev
```
Until you add the first user, the app shows an error instead of any tasks. Then check that `/` sends you to the login page, and that you can log in and out.

**When you deploy**
- Set `AUTH_SECRET` and `AUTH_USERS` from `.env.local` on your host, and use HTTPS.
- Whenever logins change, update `AUTH_USERS` there and redeploy.
- There's no limit on login attempts. The generated passwords are too long to guess realistically, but add a limit if you ever let people choose their own.
- Tasks are still kept in memory, so every restart or redeploy erases them. You'll want a database before the team relies on this.

The README covers setup and managing logins. The main code is in `lib/auth.ts` and `lib/credentials.ts`.