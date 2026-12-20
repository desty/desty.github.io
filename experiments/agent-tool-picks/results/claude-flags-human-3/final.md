I set up feature flags inside the repo, so **you don't need to create an account or API key**. I haven't run any of it: installing dependencies needed an approval I didn't have, so there's been no build or type check.

I chose this because a hosted service like LaunchDarkly is more than a 6-person app needs. The tradeoff is that changing a flag means editing a file and redeploying.

**How it works**
- **Flags:** they live in `lib/flags.ts`. Each one has a `users` list for early access and an `everyone` switch for full release.
- **Who gets early access:** the app has no login, so each early user opens `/identify?user=ana` (with their own name) once per browser, and a cookie remembers them.
- **First flag:** I added `completeTasks`, which shows a Complete/Reopen button on each task. `toggleTask` already existed but had no UI. It's off for everyone for now.

**To try it**
1. In `lib/flags.ts`, change `users: []` to `users: ["ana"]`.
2. Run `npm install && npm run dev`.
3. Add a task: `curl -X POST localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"Test"}'`
4. Open `localhost:3000/identify?user=ana`. You should see the button, but a private window shouldn't show it.

To release the feature to the whole team, set `everyone: true`. The README has the steps for adding more flags.

**Before you deploy**
- **Flags aren't security:** anyone can claim any name, so use them for previews, not to protect anything sensitive. When you add a login, only `lib/current-user.ts` needs to change to use it, and you can delete `/identify`.
- **Tasks need a database:** they're lost on restart, and in a production build, tasks added through `/tasks` may not show up on the page.

Nothing is committed yet. If you allow `npm install`, I can build it and test the flag on and off.