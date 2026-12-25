#!/usr/bin/env bash
# Usage: GVL_WORKROOT=<dir outside the repo> CODEX_BIN=<codex> run.sh <claude|codex> <see|blind>
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
AGENT="$1"; COND="$2"; NAME="$AGENT-$COND"
WORK="${GVL_WORKROOT:?}/$NAME"; OUT="$HERE/results/$NAME"
[ -e "$WORK" ] && { echo "$WORK exists"; exit 1; }
mkdir -p "$WORK" "$OUT"; cp -R "$HERE/fixture/." "$WORK/"
cd "$WORK"; git init -q; git add -A; git -c user.name=x -c user.email=x@x commit -qm fixture
PROMPT="$(cat "${GVL_PROMPT:-$HERE/prompt.txt}")"
V=0; [ "$COND" = see ] && V=1
start=$(date +%s)
if [ "$AGENT" = claude ]; then
  CFG="$GVL_WORKROOT/$NAME.mcp.json"
  printf '{"mcpServers":{"game":{"command":"node","args":["%s/server.mjs"],"env":{"VISUAL":"%s","GAME_DIR":"%s","PLAY_LOG":"%s/plays.jsonl"}}}}' "$HERE" "$V" "$WORK" "$OUT" > "$CFG"
  MCP_TOOL_TIMEOUT=240000 claude -p "$PROMPT" --model claude-opus-5-6 --effort medium \
    --setting-sources project --strict-mcp-config --mcp-config "$CFG" \
    --tools "Read,Write,Edit,Glob,Grep" --permission-mode acceptEdits --allowedTools "Read,Write,Edit,Glob,Grep,mcp__game__play_game" \
    --output-format stream-json --verbose --no-session-persistence > "$OUT/log.jsonl" 2> "$OUT/stderr.txt" < /dev/null
else
  "${CODEX_BIN:?}" exec --ignore-user-config --ephemeral --skip-git-repo-check -m gpt-6.3-astra --effort medium \
    -s workspace-write --json -o "$OUT/final.md" \
    -c "mcp_servers.game.command=\"node\"" -c "mcp_servers.game.args=[\"$HERE/server.mjs\"]" \
    -c "mcp_servers.game.env={VISUAL=\"$V\",GAME_DIR=\"$WORK\",PLAY_LOG=\"$OUT/plays.jsonl\"}" \
    -c "mcp_servers.game.tool_timeout_sec=240" -c "mcp_servers.game.default_tools_approval_mode=\"approve\"" \
    "$PROMPT" > "$OUT/log.jsonl" 2> "$OUT/stderr.txt" < /dev/null
fi
echo "exit $?" > "$OUT/exit.txt"
echo $(( $(date +%s) - start )) > "$OUT/seconds.txt"
mkdir -p "$OUT/game"; rsync -a --exclude .git --exclude lib "$WORK/" "$OUT/game/"
