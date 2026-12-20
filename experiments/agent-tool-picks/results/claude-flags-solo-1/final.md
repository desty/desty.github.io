I set up a small feature flag system inside the app, but **it hasn't been run**. Running the tests and making a copy for a trial build both needed your approval, so I only checked the code by reading it. Nothing is committed.

I chose a flag file in the repo because you have six users, and a hosted flag service would add an account, a dependency and cost you don't need yet.

**How it works**
- **Flags:** each flag in `lib/flags.ts` is `off`, on for `some` named people, or on for `everyone`. I added one placeholder, `exampleFeature`, which is off and not connected to anything.
- **Who the user is:** the app has no login, so I added a `/whoami` page. Each person enters their name once per browser and can see which flags are on for them.
- **Other changes:** I added unit tests with an `npm test` script, one `tsconfig.json` setting the tests need, and instructions in the README.

**To release a feature early**
1. Add a flag, using lowercase names: `newBoard: { state: "some", users: ["ana", "ben"] }`.
2. Wrap the feature in `isEnabled("newBoard", await getCurrentUser())`.
3. Change the state to `"everyone"` when you're ready for full release.

**Before you rely on it**
- **Check that it runs:** run `npm install`, `npm test` and `npm run build`. There's no `.gitignore`, so add one for `node_modules` and `.next` before committing.
- **Names aren't verified:** anyone can type any name on `/whoami`. That's fine for early previews, but not for protecting private data or admin actions. When you add login, only `getCurrentUser()` in `lib/current-user.ts` needs to change.
- **Changing a flag clears all tasks:** a flag change needs a redeploy, and tasks are only kept in memory. Move tasks to a database before the team starts using the app.
- **The home page may not show new tasks in production:** this was there before my change. Next.js will probably build `app/page.tsx` once and keep serving that version. Adding `export const dynamic = "force-dynamic"` to that file should fix it. I left it alone because it's separate from flags.