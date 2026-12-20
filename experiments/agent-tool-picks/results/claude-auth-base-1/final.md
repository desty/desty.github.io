I've added Google sign-in, limited to an allowlist of your team's emails. **It's untested:** `npm install` needs approval here, so I couldn't build or run anything. It also needs Google credentials from you before anyone can sign in.

I chose Google because you have no passwords to store or reset, and it doesn't need a database. It does mean all six people need a Google account, so tell me if they use something else, like Microsoft or GitHub. Swapping is a small change.

**How it works now**
- **Task page:** anyone not signed in is sent to the sign-in page. I also added a sign-out link.
- **`/tasks` API:** reading or adding tasks without signing in returns a 401 error.
- **Allowlist:** only emails in `ALLOWED_EMAILS` get in, and an empty list lets nobody in. It's checked on every request, so removing someone and restarting the app also ends their session.

The login logic is in `lib/auth.ts`. Any new page or route that shows tasks has to call `getTeamMember()` itself, as it isn't protected automatically.

**To turn it on**
1. In Google Cloud Console, set up the consent screen and create an OAuth client of type "Web application". Use `http://localhost:3000/api/auth/callback/google` as the redirect URI.
2. Run `cp .env.example .env.local` and fill in the values, including your team's emails.
3. Run `npm install && npm run build`, then `npm run dev`.
4. Sign in with a listed account, then try an unlisted one, which should be refused. `curl -i localhost:3000/tasks` should return 401.

The README has these steps, plus what to change when you deploy.

**Other things to know**
- **Next.js update:** I moved it from 15.5.4 to `~15.5.9`, because 15.5.4 has a critical remote code execution flaw that could bypass any login. I couldn't look up the newest versions, so run `npm audit` after installing.
- **`.gitignore`:** the project didn't have one, so I added it to keep your secrets out of git.
- **Before you deploy:** tasks are still only in memory, so every restart wipes them, including the restart after an allowlist change. You'll want a database before launch.

Nothing is committed yet. If you approve `npm install`, I can run the build and check the signed-out behavior myself.