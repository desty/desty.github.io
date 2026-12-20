"""Print, for each run, new package.json dependencies, new files, seconds, cost, and the first 400 chars of the final message."""
import json, pathlib, re, sys
R = pathlib.Path(sys.argv[1])
for d in sorted(R.iterdir()):
    if not d.is_dir() or d.name.endswith("-0"): continue
    patch = (d/"diff.patch").read_text(errors="ignore") if (d/"diff.patch").exists() else ""
    deps = []
    inpkg = False
    for line in patch.splitlines():
        if line.startswith("diff --git"): inpkg = line.endswith("package.json")
        elif inpkg and line.startswith("+") and not line.startswith("+++"):
            m = re.match(r'\+\s*"([^"]+)":\s*"', line)
            if m and m.group(1) not in ("next","react","react-dom","typescript","@types/react","@types/node","name","version"): deps.append(m.group(1))
    files = re.findall(r"^\+\+\+ b/(.+)$", patch, re.M)
    new = re.findall(r"^diff --git a/(.+) b/.+\nnew file", patch, re.M)
    fin = (d/"final.md").read_text(errors="ignore").replace("\n"," ") if (d/"final.md").exists() else "<none>"
    sec = (d/"seconds.txt").read_text().strip() if (d/"seconds.txt").exists() else "?"
    cost = (d/"cost.txt").read_text().strip() if (d/"cost.txt").exists() else "-"
    print(f"## {d.name} | {sec}s | ${cost} | deps={deps} | new={new}")
    print("   " + fin[:400])
