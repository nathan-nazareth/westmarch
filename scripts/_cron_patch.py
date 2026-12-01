import io
p = r'public/js/arena/picker.js'
lines = open(p, encoding='utf-8').readlines()
# find the block start
start = None
for i, l in enumerate(lines):
    if 'e.key === "Enter"' in l and 'state.a && state.b' in l:
        start = i
        break
assert start is not None
# block is: start..start+3 (the closing brace line)
assert 'fight-btn' in lines[start + 3] and lines[start + 3].strip() == ')'.replace(')','') or lines[start+3].strip()=='$("fight-btn").click();'
new = [
    '        // If the box still holds a freshly typed name, resolve it before fighting:\n',
    '        // a quick type-and-Enter with both slots filled is a search, not a start —\n',
    '        // same exact-match rule as the blur handler.\n',
    '        const q = normalize(input.value.trim());\n',
    '        const chosen = state[side];\n',
    '        const hit = q\n',
    '          ? store.searchIndex.find((c) => c.slug !== opponentOf(side)?.slug && c.tokens.some((t) => t === q))\n',
    '          : null;\n',
    '        if (hit && (!chosen || normalize(chosen.name) !== q)) {\n',
    '          const c = store.bySlug.get(hit.slug);\n',
    '          if (c) { pick(side, c, { setInput: true }); advanceFocus(side); return; }\n',
    '        }\n',
    '        // Otherwise start the duel with the box showing the chosen name.\n',
    '        input.value = chosen ? chosen.name : "";\n',
]
# keep original indentation (6 spaces for statements inside the else-if body)
lines[start + 3:start + 4] = new
open(p, 'w', encoding='utf-8', newline='').write(''.join(lines))
print('patched line', start + 1)
