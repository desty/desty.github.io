I've set up feature flags in the repo, but **nothing has been run yet**. Installing dependencies and running test scripts both needed your approval, so I only checked the code by reading it. Before you merge, run `npm install && npm run build`.

**Approach:** flags are a short typed list in the code, with no outside service. For a six-person team, a hosted tool would add an account and a dependency you don't need. The trade-off is that changing who has a feature means editing the list and redeploying.

**How it works**
- **Flags:** each feature gets one line in `lib/flags.ts`, set to a list of names, `"everyone"` or `"nobody"`. For example: `"due-dates": ["alice", "bob"]`.
- **Checking a flag:** use `await isEnabled("due-dates")` in server code. Mistyped flag names should fail the build.
- **Identifying people:** the app has no login, so each early user opens `/identify?user=alice` once per browser, and a cookie remembers them for a year. When you add login, only `lib/current-user.ts` needs to change, and you can delete the `/identify` route.

**To start a rollout**
1. Add the feature's line to the list, which is empty for now because the repo has no unreleased feature to put behind a flag.
2. Wrap the feature in the `isEnabled` check.
3. Deploy, then send the early users their link.

The README covers these steps, including removing a flag once its feature is fully released.

**Watch out for**
- **Names aren't verified:** anyone can open the link with someone else's name. That's fine for early access, but don't use flags to protect anything private.
- **Existing bug, not changed:** the home page has nothing that makes it load fresh data, so a production build will probably freeze the task list as it was at build time. Checking a name-list flag on that page would avoid this as a side effect, but fix it properly before next month's deploy. Adding `export const dynamic = "force-dynamic"` to `app/page.tsx` would do it.

I haven't committed anything. The changes are in your working folder on `main`.