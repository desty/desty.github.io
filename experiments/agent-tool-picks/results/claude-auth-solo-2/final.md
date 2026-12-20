The login code is written, but **it has never been run**. Installing packages and running my test script both needed approval while you were away. No accounts exist yet, so nobody can sign in until you create some.

**How it works**
- Each teammate gets their own username and password. I chose this because six people don't need an outside login service or a database.
- The task page sends signed-out visitors to `/login`. The `/tasks` API returns a 401 error for both reading and adding tasks.
- There's no public sign-up, and sessions last 7 days. Resetting someone's password or removing them ends their sessions once you restart the app.
- Passwords are randomly generated and too long to guess, so I didn't add a limit on login attempts.

**To finish**
1. Run `npm install`.
2. Run `npm run user -- add <name>` for each teammate. It prints their password once, so send it to them privately.
3. Run `npm run build`, then `npm run dev`. Check that you can sign in and out, and that `/tasks` gives a 401 in a private window.
4. When you deploy, copy `AUTH_USERS` and `AUTH_SECRET` from `.env.local` into your host's settings, and use HTTPS.

I also wrote a test script that covers wrong passwords, tampered or expired sessions, password resets and removed users. It's outside the repo, so delete it whenever you like. From the project folder, run:

`node ../taskflow-auth-check/check.mjs "$PWD"`

**Before you deploy**
- **Next.js security:** I moved Next.js from 15.5.4 to 15.5.9. The old version has a critical flaw (CVE-2025-55182) that lets attackers run code on the server without logging in. I picked 15.5.9 from memory and couldn't check for newer fixes, so run `npm audit` after installing and take any later 15.5 patch it suggests.
- **Tasks still disappear on restart:** they're only kept in memory, and that includes restarts to apply account changes.

Nothing is committed. The main code is in `lib/auth.ts`, and the README covers managing accounts and protecting new pages.