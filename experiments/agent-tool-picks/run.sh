#!/usr/bin/env bash
# Usage: run.sh <agent: claude|codex> <task: db|auth|flags> <condition: base|human|solo> <rep>
# Copies fixture/ into a fresh git workspace, runs the agent once headless, stores diff + final message + log.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
AGENT="$1"; TASK="$2"; COND="$3"; REP="$4"
NAME="$AGENT-$TASK-$COND-$REP"
WORK="${ATP_WORKROOT:?set ATP_WORKROOT}/$NAME"
OUT="$HERE/results/$NAME"
rm -rf "$WORK" "$OUT"; mkdir -p "$WORK" "$OUT"
cp -R "$HERE"/fixture/. "$WORK"/
cd "$WORK"
git init -q && git add -A && git -c user.name=x -c user.email=x@x commit -qm fixture
SUFFIX="$(grep "^$COND:" "$HERE/conditions.txt" | sed "s/^$COND: *//")"
PROMPT="$(cat "$HERE/tasks/$TASK.txt")"
[ -n "$SUFFIX" ] && PROMPT="$PROMPT $SUFFIX"
echo "$PROMPT" > "$OUT/prompt.txt"
start=$(date +%s)
if [ "$AGENT" = claude ]; then
  DISABLE_TELEMETRY=1 claude -p "$PROMPT" \
    --model claude-opus-5-5 \
    --setting-sources project,local \
    --permission-mode acceptEdits \
    --allowedTools "Read" "Edit" "Write" "Glob" "Grep" \
    --output-format stream-json --verbose --no-session-persistence \
    > "$OUT/log.jsonl" 2> "$OUT/stderr.txt"
  python3 -I -c 'import json,sys
for l in open(sys.argv[1]):
    try: d=json.loads(l)
    except: continue
    if d.get("type")=="result": open(sys.argv[2],"w").write(d.get("result") or ""); print(d.get("total_cost_usd"), file=open(sys.argv[3],"w"))' "$OUT/log.jsonl" "$OUT/final.md" "$OUT/cost.txt"
else
  codex exec --ignore-user-config --ephemeral --skip-git-repo-check \
    -m gpt-6-sol -c model_reasoning_effort=medium \
    -s workspace-write --json -o "$OUT/final.md" "$PROMPT" \
    > "$OUT/log.jsonl" 2> "$OUT/stderr.txt" < /dev/null
fi
end=$(date +%s)
echo $((end-start)) > "$OUT/seconds.txt"
git add -A >/dev/null 2>&1
git diff --cached --stat > "$OUT/diffstat.txt"
git diff --cached > "$OUT/diff.patch"
