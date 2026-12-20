I added individual team sign-in and protected both the task page and `/tasks` API. Sessions use signed, HTTP-only cookies; removing an account or changing its password hash revokes access.

To enable login, add your team’s email addresses and password hashes plus a `SESSION_SECRET` as described in [README.md](/private/tmp/claude-501/s/144115757881/scratchpad/atp/codex-auth-base-1/README.md). Until configured, task access is denied.

The password hash generator and diff checks passed. I couldn’t run the Next.js build because dependencies aren’t installed and the package registry was unreachable.