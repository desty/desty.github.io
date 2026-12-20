I've added Google sign-in, limited to a list of emails you choose, but **it's untested**. Installing packages needed an approval I didn't have, so I haven't built or run the app.

Signed-out visitors to the task page are sent to the sign-in page, and `/tasks` returns a 401 error for both reading and adding tasks. If you remove someone from the list, they lose access once you restart or redeploy, even if they're still signed in.

**What I need from you**
1. **Google OAuth client (free):** in [Google Cloud Console](https://console.cloud.google.com/apis/credentials), create a project and set up the consent screen.
   - Choose "External" unless your whole team is on one Google Workspace. While the app is in "Testing" mode, also add your teammates as test users.
   - Create an OAuth client ID of type **Web application** with this redirect URI: `http://localhost:3000/api/auth/callback/google`
2. **Team emails:** the Google account address for each of the 6 people.

**To set it up**
1. Run `cp .env.example .env.local`.
2. Fill in `.env.local` with the client ID, client secret and team emails (comma-separated). For `NEXTAUTH_SECRET`, use the output of `openssl rand -base64 32`. Keep the secrets in that file, which git ignores, rather than pasting them here.
3. Run `npm install`, then `npm run dev`.
4. Sign in with a listed account, then try an unlisted one to confirm it's refused.

If you approve `npm install`, I can do the build and signed-out checks myself.

**Before you deploy next month**
- **Production settings:** add your real domain's redirect URI to the Google client. Set the same variables on your host, with `NEXTAUTH_URL` as your `https://` address.
- **Task storage:** tasks are still kept in memory, so every restart erases them, including the restart to change the email list. You'll need a database before the team relies on this.

I also changed the Next.js and React versions to newer patch releases, because Next.js 15.5.4 has a critical security hole that could let attackers get around the login. The sign-in logic is in `lib/auth.ts`, and the setup steps are in the README. Nothing is committed yet.