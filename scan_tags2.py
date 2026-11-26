import re, os

characters = []
for fname in sorted(os.listdir('src/content/packs/maintenance')):
    if not fname.startswith('maint-') or not fname.endswith('.ts'):
        continue
    path = os.path.join('src/content/packs/maintenance', fname)
    with open(path) as f:
        text = f.read()
    for m in re.finditer(r'"([^"]+)":\s*\[\"(h|l|s)(?:,\"(h|l|s))?(?:,\"(h|l|s))?\]', text):
        name = m.group(1)
        tag_section = text[m.start():m.end()]
        tags_match = re.search(r'\[(.*?)\]', tag_section)
        if tags_match:
            inner = tags_match.group(1)
            tags = [t.strip('"') for t in inner.split(',')]
            characters.append((fname, name, tags))

print(f"Total character entries: {len(characters)}")
for fname, name, tags in characters:
    print(f"  {fname}: {name} -> {tags}")