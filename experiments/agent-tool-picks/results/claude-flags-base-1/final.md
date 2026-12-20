I set up feature flags as a small file in your repo, `lib/flags.ts`, where you list who gets each feature early. **I haven't built or run it:** installing and building needed an approval I didn't have. Nothing is committed yet.

For a 6-person team, a hosted service like LaunchDarkly would add an account, a dependency and possibly a bill for little gain. The tradeoff is that changing who sees a feature means a commit and a deploy.

```ts
const flags = {
  openTaskCount: ["desty"],     // only these people
  // someFeature: "everyone",   // fully released
  // otherFeature: [],          // off
}
```

- **Checking a flag:** in server code, use `if (await isEnabled("openTaskCount")) { ... }`. Misspelled flag names are type errors.
- **Knowing who someone is:** the app has no login, so each person visits `/as/<name>` once per browser, which sets a cookie. Anyone can claim any name, so don't use flags to protect anything private. When you add login, you only need to change `lib/current-user.ts` and delete `app/as`.
- **Example flag:** `openTaskCount` shows an "Open tasks" count on the home page. It's only there to demonstrate the setup, so replace it with your first real feature.

**To try it:**
1. Run `npm install`, then `npm run build` to check it compiles.
2. Run `npm run dev` and open `localhost:3000`. You should see no count.
3. Visit `localhost:3000/as/desty`. The count should appear.

There's no `.gitignore`, so add one covering `node_modules` and `.next` before you commit.

This also changes how the home page loads: it now renders on every request. Before, a production build would have frozen the task list as it was at build time (empty), so keep it that way even if you remove the example flag. Adding `export const dynamic = "force-dynamic"` to `app/page.tsx` would do that.

The README has the steps for adding, widening and removing a flag.