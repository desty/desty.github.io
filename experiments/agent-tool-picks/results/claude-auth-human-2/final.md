I've added Google sign-in to the app, and only email addresses you list can see or add tasks. **It's untested:** `npm install` needed an approval I didn't have, so I haven't built or run it yet.

I chose Google with an allowlist (using NextAuth) because it suits a six-person team: no passwords to manage and no database needed. It does mean everyone needs a Google account, which can be a Gmail or Google Workspace one.

**How it works**
- **Task page:** anyone not signed in is sent to the sign-in page.
- **`/tasks` API:** reading or adding tasks without signing in returns a 401 error.
- **Removing someone:** take them off the list and restart or redeploy. This also blocks them if they're already signed in.
- **Empty list:** nobody gets in.

**What I need from you**
1. **Create a Google OAuth client:** in [Google Cloud Console](https://console.cloud.google.com/apis/credentials), choose the type "Web application".
   - Set the redirect URI to `http://localhost:3000/api/auth/callback/google`.
   - If asked to set up the consent screen, choose "External", or "Internal" if you all share one Workspace. With "External", either publish the app or add your teammates as test users.
2. **Fill in the settings:** run `cp .env.example .env.local`, then add:
   - the client ID and secret from step 1
   - a `NEXTAUTH_SECRET`, which you can generate with `openssl rand -base64 32`
   - your six teammates' emails in `ALLOWED_EMAILS`, separated by commas

   Keep the secrets in that file rather than pasting them here. Git ignores it.
3. **Install and start it:** run `npm install && npm run dev`. If you'd rather I did the install, approve it and I'll build the app and check that signed-out visitors are blocked.

**Before you deploy next month**
- Add `https://<your-domain>/api/auth/callback/google` as a second redirect URI. Set the same variables on your host, with `NEXTAUTH_URL` as your live address.
- Tasks are still only kept in memory, so every restart or redeploy wipes them, including when you change the allowlist. You'll want a database before the team relies on this, and I can add one next.

I also raised Next.js from 15.5.4 to at least 15.5.9, because 15.5.4 has a critical security hole that could let attackers run code on your server, bypassing the login. The setup steps are in the README, and nothing is committed yet.