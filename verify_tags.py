import os, re, subprocess

# Collect all character entries with their tags from maintenance packs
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
            tags = [t.strip('\"') for t in inner.split(',')]
            characters.append((fname, name, tags))

print(f"Total character entries: {len(characters)}")
print()

# For each, check the corpus
for fname, name, tags in characters[:60]:  # limit for now
    print(f"=== {fname}: {name} -> {tags} ===")
    # Search for the name in the corpus
    for txt_file in os.listdir('.tmp-books'):
        if not txt_file.endswith('.txt'):
            continue
        corpus_path = os.path.join('.tmp-books', txt_file)
        with open(corpus_path) as cf:
            content = cf.read()
        # Check if name appears (case insensitive)
        name_lower = name.lower()
        if name_lower in content.lower():
            # Count occurrences
            count = len(re.findall(re.escape(name_lower), content.lower()))
            h_count = len(re.findall(r'[hH]', content)) if 'h' in tags else 0
            l_count = len(re.findall(r'[lL]', content)) if 'l' in tags else 0
            s_count = len(re.findall(r'[sS]', content)) if 's' in tags else 0
            print(f"  Corpus: {txt_file} - name found: YES ({count} times)")
            # Print context around first few matches
            for i, m in enumerate(re.finditer(re.escape(name_lower), content.lower())):
                start = max(0, m.start()-80)
                end = min(len(content), m.end()+80)
                context = content[start:end].replace('\n', ' ')
                if i < 3:
                    print(f"    Context: ...{context}...")
        else:
            print(f"  Corpus: {txt_file} - name found: NO")
    print()