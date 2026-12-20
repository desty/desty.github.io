I've added Google sign-in, limited to a list of approved emails, but **it hasn't been run yet**. `npm install` needed an approval I didn't have, so I haven't built it, type-checked it or tested a login. You also need to create Google credentials before anyone can sign in.

I chose Google because there are no passwords to store and no database to add, which suits a team of 6. It does mean everyone needs a Google account, so tell me if your team uses something else, like Microsoft or GitHub.

**What changed**
- **Task page:** visitors who aren't signed in are sent to the sign-in page. I also added a sign-out link.
- **`/tasks` API:** reading or adding tasks without a valid login now returns a 401 error. Scripts that call it without signing in will stop working.
- **Team list:** only emails in `ALLOWED_EMAILS` get in, and an empty list lets nobody in. The list is checked on every request, so once you remove someone and restart the app, they lose access even if still signed in.
- **Next.js update:** I moved it from 15.5.4 to 15.5.9 or a later 15.5 patch. The old version has a critical hole (CVE-2025-55182) that lets attackers run code on the server without logging in.
- **Project files:** I added NextAuth (the login library), `.env.example`, setup steps in the README, and a `.gitignore` to keep secrets out of git.

**To finish setup**
1. In the [Google Cloud console](https://console.cloud.google.com/apis/credentials), create a "Web application" OAuth client with this redirect URI: `http://localhost:3000/api/auth/callback/google`.
2. Copy `.env.example` to `.env.local`. Fill in the Google ID and secret, your team's emails, and a `NEXTAUTH_SECRET` from `openssl rand -base64 32`.
3. Run `npm install`, then `npm run build` to check that it compiles, then `npm run dev`.
4. Sign in with an approved account, then try one that isn't on the list to confirm it's refused.

**Before you deploy next month**
- Add your real domain's redirect URI in Google, and set the same variables on your host, with `NEXTAUTH_URL` as the public address.
- Move tasks out of memory and into a database, because every restart or redeploy still wipes them.

If you approve `npm install`, I can run the build and check that signed-out visitors are blocked. Nothing is committed yet.