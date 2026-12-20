I've added feature flags as a short list in your code, with no outside service or new dependencies. **I haven't built or run it yet**: dependencies aren't installed, and my attempt to set up a temporary test copy needed approval. Run `npm install && npm run build` before relying on it. Nothing is committed.

I chose this because you have six users, so naming people directly is simpler than a paid flag service or percentage rollouts.

**To release a feature to some people first:**
1. Add it to `lib/flags.ts`, for example `dueDates: ["alice", "bob"]`.
2. Wrap the feature in a check, in a server component or route handler: `if (await isEnabled("dueDates")) { ... }`. Misspelled flag names are type errors.
3. When it's ready, change the list to `"everyone"`, or to `"off"` to pull it back. Delete the flag once the feature has settled.

The list starts empty because there's no new feature to put behind a flag yet.

**How it knows who's who:** the app has no login, so each person visits `/me?name=alice` once per browser, which saves their name in a cookie. The route is in `app/me/route.ts`, and I added instructions to the README.

**Limits:**
- **Not security:** anyone can enter any name, so don't use flags to hide anything private. If you add a login, only `currentUser()` in `lib/flags.ts` needs to change.
- **Changes need a redeploy:** that also clears your tasks, because they're only kept in memory.

**Existing problem to fix before you deploy:** Next.js will probably pre-render the home page at build time, so in production it would keep showing an empty task list. Adding `export const dynamic = "force-dynamic"` to `app/page.tsx` fixes that. I left it alone because it's separate from flags, but I can add it if you'd like.