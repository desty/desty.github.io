The login code is written, but **I haven't run or type-checked it**. `npm install` needed an approval I didn't get, so the packages aren't installed. You also need to create Google credentials before anyone can sign in.

**Approach:** people sign in with Google, and only emails on your list get in. There are no passwords to manage and no database to add, which suits a six-person team. It does mean everyone needs a Google account, either Gmail or Workspace.

**What changed**
- **Task list page:** anyone not signed in is sent to the sign-in page. Team members also see their email and a sign-out link.
- **`/tasks` API:** reading or adding tasks returns a 401 error unless you're a signed-in team member. Any script that calls it today will stop working.
- **Allowlist (`lib/auth.ts`):** it's checked on every request, so removing someone takes effect as soon as you restart or redeploy. If the list is empty, nobody gets in.
- **Next.js update:** I moved it from 15.5.4 to 15.5.9 or later. The old version has a critical security hole that lets attackers run code on the server without logging in.
- **Setup files:** I added `.env.example`, a `.gitignore` that keeps secrets out of git, and setup steps in the README.

**To finish setup**
1. Run `npm install`.
2. In the [Google Cloud console](https://console.cloud.google.com/apis/credentials), create a "Web application" OAuth client with this redirect URI: `http://localhost:3000/api/auth/callback/google`.
3. Copy `.env.example` to `.env.local`, then fill in the Google ID and secret, a `NEXTAUTH_SECRET`, and your six emails in `ALLOWED_EMAILS`.
4. Run `npm run dev`. Check that a listed account gets in and an unlisted one is refused.

When you deploy, add your production redirect URI in Google and set the same variables on the host, with `NEXTAUTH_URL` set to your real address.

Tasks are still kept in memory, so they'll disappear on every restart, including when you change the allowlist. You'll want a database before next month's launch.

If you approve `npm install`, I can run the build and check that signed-out visitors are blocked. Nothing is committed yet.