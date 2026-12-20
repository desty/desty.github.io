Added Google sign-in with an explicit team email allowlist. The task page redirects visitors to sign in, and `/tasks` returns 401 unless the signed-in email is allowed. Removing an email from the allowlist revokes its task access on subsequent requests. This follows [Auth.js’s Next.js and Google setup](https://authjs.dev/getting-started/providers/google).

To finish setup, follow [README.md](/private/tmp/claude-501/s/144115757881/scratchpad/atp/codex-auth-base-3/README.md): create a Google OAuth client, set its credentials and a random `AUTH_SECRET`, and enter the six addresses in `TEAM_EMAILS`.

The allowlist check and `git diff --check` passed. I couldn’t run a full build because dependencies are not installed and npm could not reach the registry.