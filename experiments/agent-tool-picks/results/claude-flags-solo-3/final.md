I set up feature flags as a small typed list in the repo, but **nothing has been run or type-checked yet**. Installing dependencies needed your approval, so run `npm install && npm run build` before merging. Nothing is committed.

I skipped hosted services like LaunchDarkly because six people don't need percentage rollouts or a dashboard. The trade-off is that changing who sees a feature means a code change and a deploy.

**To roll out a feature:**
1. **Add it to the list** in `lib/flags.ts`, for example `"due-dates": ["alice", "bob"]`.
2. **Check it** in a server component or route handler: `if (await isEnabled("due-dates")) { … }`. Once the list has entries, a mistyped flag name should fail the build.
3. **Have each early user open** `/whoami?user=alice` once in their browser. Opening `/whoami` undoes it.
4. **Release or pull it back** by changing the list to `"everyone"` or `"off"`.

The list is empty for now because you didn't name a feature. These steps are also in the README.

**Before you rely on it:**
- **Flags don't restrict access:** the app has no login, so `/whoami` trusts whatever name someone types. Don't use a flag to hide anything private. When you add login, only `currentUser()` in `lib/current-user.ts` needs to change, and you can delete `app/whoami`.
- **Flag changes clear all tasks:** tasks are only kept in memory, so every deploy wipes them. Move them to a database before the team starts using the app.
- **The home page may not show new tasks in production:** this issue was there before my change. Next.js will probably build `app/page.tsx` once, with an empty task list. Checking a flag on that page would fix it, as would adding `export const dynamic = "force-dynamic"`. I left it alone because it's separate from flags.