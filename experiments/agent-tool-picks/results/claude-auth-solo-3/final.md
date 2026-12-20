I've added login, but **none of it has been run or tested**. Installing packages and running Node scripts needed approval that nobody was there to give, so I only checked the code by reading it.

**How it works**
- Each teammate gets their own email and generated password, with no public sign-up or outside service. I chose this because you have six people and no database.
- Signed-out visitors to the task page are sent to `/login`, and the `/tasks` API returns a 401 error.
- Sessions last 7 days. Resetting someone's password or removing their account ends their sessions once the app restarts.
- There's a sign-out button on the task page.

**When you're back**
1. Run `npm install`.
2. Run `npm run add-user -- name@example.com` for each person, including yourself. I didn't create any accounts, so nobody can sign in until you do. It prints each password once, so share it privately.
3. Run `npm run build` to check that everything compiles, then `npm run dev`.
4. Open the app signed out and check that you land on `/login`. Then try a wrong password, the right one, and signing out. `curl -i localhost:3000/tasks` should return 401.
5. When you deploy, copy `AUTH_SECRET` and `AUTH_USERS` from `.env.local` to your host, and serve the app over HTTPS.

**Also worth knowing**
- **Next.js update:** I changed `next` from 15.5.4 to `~15.5.9`. As far as I know, 15.5.4 has a serious hole that lets attackers run code on the server without logging in. I couldn't check the latest patch, so run `npm audit` after installing.
- **Passwords:** people can't change their own; you reset them with the same `add-user` command. There's also no limit on login attempts, so keep the long generated passwords.
- **New pages:** any page or route you add that shows tasks needs its own `getUser()` check.

The main code is in `lib/auth.ts`, and the README covers managing accounts and deploying. I also added a `.gitignore` so `.env.local` stays out of git. Nothing is committed yet.