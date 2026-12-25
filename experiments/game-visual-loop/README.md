# One prompt, one racing game

Claude Opus 5.6 (Claude Code 2.1.358) and GPT-6.3 Astra (Codex CLI 0.180.0) built a 3D racing game from the same single prompt (`prompt.txt`) at medium effort, 2026-12-25.

`play_game` (`server.mjs`) loads the game in Chrome and runs key steps. In the `see` condition it returns screenshots; in `blind` it returns only the text on the page, frame rate and errors.

| Run | Time | Output tokens | play_game calls | Input tokens (cached) |
|---|---|---|---|---|
| claude-see | 1,834 s | 94,191 | 11 | 2,067,076 (1,840,065) |
| codex-see | 518 s | 12,885 | 4 | 812,633 (772,099) |
| codex-blind | 383 s | 11,407 | 4 | 695,758 (673,653) |
| claude-blind | stopped by hand after about 11 minutes to save quota | - | 1 | - |

One run per cell. The agents ran two at a time. Claude Code had file tools only; Codex also had its sandboxed shell. `tour.mjs <game dir>` holds the accelerator for 56 seconds and saves screenshots.

To play a result, copy `fixture/lib` into its `game` folder and serve that folder with `python3 -m http.server`. For `codex-see`, run `python3 bundle.py` there first.

`fixture/lib` is not committed. After `npm install`, run `mkdir -p fixture/lib && cp node_modules/three/build/three.{module,core}.js fixture/lib/`.
