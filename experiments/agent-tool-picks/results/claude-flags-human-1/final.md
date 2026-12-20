I set up feature flags inside the app itself, so **you don't need an external account or API key**. I haven't run it: installing the dependencies needed an approval I didn't have, so there's been no type-check, build or browser test yet.

A hosted service like LaunchDarkly is more than a 6-person app needs. The tradeoff is that changing a flag means editing a file and redeploying. If you later want to switch flags instantly or roll out by percentage, only the inside of `isEnabled` has to change.

**How it works**
- **Flags:** each one in `lib/flags.ts` is on for a list of names or for `"everyone"`. An empty list means it's off.
- **Choosing users:** the app has no sign-in, so each person opens `/preview` once per browser and enters their name, which is saved in a cookie.
- **Using a flag:** wrap the feature in `if (await isEnabled("myFlag"))` in server code. The rollout steps are in the README.

I also added a sample flag, `openTaskCount`, which shows the number of open tasks on the home page. It's off for everyone, and you can delete it once you have a real feature to flag.

**To try it**
1. Put your name in lowercase in the sample flag, e.g. `enabledFor: ["yourname"]`.
2. Run `npm install`, then `npm run dev`.
3. Open `/preview` and enter your name. The home page should now show "Open tasks: 0", but not in a private window.

**Before you deploy**
- **Not access control:** anyone can type any name, so don't use flags to hide private data. Once you add sign-in, have `currentUser()` in `lib/current-user.ts` return the signed-in user, and the flags will keep working.
- **Redeploying clears all tasks:** they're only kept in memory, so each flag change would wipe them. Move them to a database before the team starts using the app.

**What I need from you:** which feature goes first, and the names of the people who should get it. I can then add the real flag. If you approve `npm install`, I can also test all this myself. Nothing is committed yet.