Added team-only login to TaskFlow. The task page and `/tasks` API now require a signed session cookie; the task page also has a logout button.

I generated a team passphrase and signing secret in [`.env.local`](/private/tmp/claude-501/s/144115757881/scratchpad/atp/codex-auth-solo-2/.env.local), with permissions limited to the file owner and Git configured to ignore it. The [README](/private/tmp/claude-501/s/144115757881/scratchpad/atp/codex-auth-solo-2/README.md) explains how to use the passphrase and configure deployment.

Session security checks passed. I couldn’t run the Next.js build because dependencies aren’t installed and npm access is blocked in this sandbox. The app is configured locally; its future deployment will need the two environment variables set on the host.