path = r"public/theme.css"
with open(path, encoding="utf-8") as f:
    lines = f.readlines()
anchor = "   color: var(--text-mute);\n"
idx = None
for i, ln in enumerate(lines):
    if ln == anchor and i > 0 and lines[i-1].strip().startswith("/* A disabled control drops"):
        idx = i
        break
assert idx is not None, "anchor not found"
insert = [
"   /* The wash steps up one tier like the disabled text-input family above, so\n",
"      a greyed-out button and its sibling inputs share the same muted surface\n",
"      instead of the button holding its live surface-1 wash. */\n",
"   background: var(--surface-2);\n",
]
lines = lines[:idx+1] + insert + lines[idx+1:]
with open(path, "w", encoding="utf-8") as f:
    f.writelines(lines)
print("inserted after line", idx+1)
