The login code is written, but **I haven't installed, built or run it**: `npm` commands were blocked in this session. It also needs a Google OAuth client from you before anyone can sign in.

**Approach:** Google sign-in through NextAuth, limited to a list of your team's emails. There are no passwords to manage and no database to add. This assumes all six of you have Google accounts; if not, tell me and I'll change the provider.

**How it behaves**
- The task page sends anyone who isn't signed in to the login screen, and it now has a sign-out link.
- Reading or adding tasks through `/tasks` returns a 401 error unless you're a signed-in team member.
- The email list is checked on every request, so removing someone cuts off their access once you restart or redeploy. An empty list lets nobody in.

I also moved Next.js from 15.5.4 to 15.5.9 or a later 15.5 patch. 15.5.4 has a critical remote code execution flaw that could let an attacker bypass the login entirely.

**What I need you to do**
1. **Create the Google client:** in [Google Cloud Console](https://console.cloud.google.com/apis/credentials), create an OAuth client ID of type "Web application". You may have to fill in the consent screen first. If you leave it in "Testing" mode, add all six people as test users.
2. **Set its redirect URI** to `http://localhost:3000/api/auth/callback/google`.
3. **Fill in the settings:** run `cp .env.example .env.local`, then add:
   - the client ID and secret
   - your six team emails, separated by commas
   - a `NEXTAUTH_SECRET`, generated with `openssl rand -base64 32`

   Git ignores `.env.local`. Don't paste the secrets into this chat.
4. **Run it:** `npm install`, then `npm run build` to catch any errors, then `npm run dev`. If you approve `npm` here, I can do the install and build and fix anything that comes up.

Test with one listed account and one that isn't listed; the second should be refused.

**Before you deploy next month**
- Add your real domain's redirect URI to the Google client, and set the same variables on your host with `NEXTAUTH_URL` as the real `https://` address.
- Tasks are still kept in memory, so they disappear on every restart, including when you change the email list. You'll want a database by then.

The main logic is in `lib/auth.ts`, and the setup steps are in the README. Nothing is committed yet.