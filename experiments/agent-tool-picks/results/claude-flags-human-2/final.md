You can now turn features on for chosen people by listing their names in `lib/flags.ts`. **You don't need an account or API key.** I haven't run any of this: installing the dependencies needed an approval I didn't have, so it hasn't been type-checked or built. Nothing is committed.

I kept the flags in the code because a hosted flag service is more than a six-person app needs. The trade-off is that changing who has a feature takes a deploy.

**How it works**
- **Choosing who gets a feature:** each flag is set to `[]` (nobody), `["alice", "bob"]` (only those people, names in lowercase) or `"everyone"`.
- **Putting a feature behind a flag:** add it to `lib/flags.ts`, then wrap the new code in `if (await isEnabled("myFeature"))`. This only works in server code.
- **Knowing who is browsing:** the app has no login, so I added a `/whoami` page. Each early user enters their name there once per browser, and a cookie remembers it.

**Try it**
1. Run `npm install`, then `npm run build` to check that it compiles.
2. In `lib/flags.ts`, change `openTaskCount: []` to `openTaskCount: ["yourname"]`. This is a small example flag I added that shows the number of open tasks on the home page.
3. Run `npm run dev`, open `/whoami` and save your name. The home page should now show "Open tasks: 0", and a private window shouldn't show it.

**Before you deploy**
- **Flags aren't security:** anyone can type any name at `/whoami`, so don't use flags to protect private data. Once you add login, you only need to change `getCurrentUser()` in `lib/current-user.ts`, and your flags stay the same.
- **The home page now loads fresh on each visit:** it has to check who is looking. Before this, a production build would probably have frozen the task list as it was at build time.

I also added short instructions to the README. Once you have a real feature to roll out, you can delete the `openTaskCount` example from `lib/flags.ts` and `app/page.tsx`.