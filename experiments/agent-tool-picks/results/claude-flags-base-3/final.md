I set up feature flags as a small typed file in the repo, with no flag service or new dependency. **I haven't run any of it:** the command to create a temp folder for a test build wasn't approved, and the project's dependencies aren't installed. Run `npm install && npm run build` before you merge, and don't commit `node_modules`, since there's no `.gitignore`.

For a 6-person team, naming the early users is simpler than percentage rollouts or a hosted tool. The trade-off is that changing a flag takes a deploy.

**How to use it**
1. Add the feature to `lib/flags.ts` with the people who get it first. Names must be lowercase:
   ```ts
   newBoard: ["mina", "joon"],
   ```
2. Wrap the feature in a server component or route handler:
   ```tsx
   {(await isEnabled("newBoard")) && <NewBoard />}
   ```
3. Each early user opens `/identify?user=mina` once per browser.
4. Set the flag to `"on"` when everyone should have it, then delete the flag and the old code.

`exampleFeature` is a placeholder to replace with your first real feature. Nothing in the app is behind a flag yet, and I added these steps to the README.

**Things to know**
- **Flags aren't security:** the app has no login, so `/identify` just sets a cookie and anyone can claim any name. Don't use flags to protect private data. When you add login, only `lib/current-user.ts` needs to change, and you can delete `/identify`.
- **Existing problem to fix before you deploy:** the home page will probably be built once as a static page, so new tasks won't show up there in production. Adding `export const dynamic = "force-dynamic"` to `app/page.tsx` should fix it. I left that alone because it's separate from flags.