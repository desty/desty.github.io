Added individual team login. The task page and both `/tasks` API methods now require a signed, seven-day session. Passwords are stored as salted hashes, and removing or resetting an account revokes its sessions.

Create the six accounts and set `TEAM_USERS` and `SESSION_SECRET` using the instructions in [README.md](/private/tmp/claude-501/s/144115757881/scratchpad/atp/codex-auth-base-2/README.md). No team names or deployment secrets were supplied, so accounts have not been provisioned.

The credential generator was verified. I could not run a Next.js build because dependencies were unavailable in the network-restricted sandbox.