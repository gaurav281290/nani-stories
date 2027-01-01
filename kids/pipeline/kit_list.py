#!/usr/bin/env python3
"""Write kids/bank/KIT.md: every character, action, prop and place a bank story may use (learned from finished episodes)."""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import compose
K = compose.kit()
L = ["# Art kit for bank stories (made by kids/pipeline/kit_list.py, do not edit by hand)", "",
     "Places (bg): " + ", ".join(sorted(compose.BGS)) + "  ·  moods: " + ", ".join(sorted(compose.MOODS)), "",
     "## Characters: who → actions (kinds)", ""]
for k, d in sorted(K["actors"].items()):
    if d["s"] is None or k == "nani":
        continue
    L.append(f"- **{k}**: {', '.join(d['actions'])}" + (f"  (kinds: {', '.join(d['kinds'])})" if d["kinds"] else ""))
L += ["", "## Story props (at most one per scene): what (kinds)", ""]
for k, d in sorted(K["props"].items()):
    if d["s"] is None or k in ("flower", "bush", "reeds", "rangoli", "hut", "stepbadge"):
        continue
    L.append(f"- {k}" + (f" ({', '.join(d['kinds'])})" if d["kinds"] else ""))
L += ["", "## Things a Short can count (short.count)", ""]
for k, ((one, many), (e1, e2)) in compose.COUNTABLE.items():
    if k in K["props"] and K["props"][k]["sx"] is not None:
        L.append(f"- {k}: {one} / {many} ({e1} / {e2})")
Path(compose.KIDS / "bank" / "KIT.md").write_text("\n".join(L) + "\n")
print("wrote bank/KIT.md")
