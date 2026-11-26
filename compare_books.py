head = open('/tmp/head_book.ts', 'r', encoding='utf-8').read()
be7 = open('/tmp/be7_book.ts', 'r', encoding='utf-8').read()
mine = open('/tmp/my_book.ts', 'r', encoding='utf-8').read()

def extract_entries(content):
    pos = content.find('const BOOK_OUTCOMES')
    if pos < 0:
        pos = content.find('BOOK_OUTCOMES')
    brace_start = content.find('{', pos)
    depth = 0
    in_str = False
    end = None
    for i in range(brace_start, len(content)):
        ch = content[i]
        if in_str:
            if ch == '"':
                in_str = False
            continue
        if ch == '"':
            in_str = True
            continue
        if ch == '{':
            depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0:
                end = i
                break
    entries = content[brace_start+1:end]
    prefix = content[:brace_start+1]
    suffix = content[end:]
    return prefix, entries, suffix

h_prefix, h_entries, h_suffix = extract_entries(head)
b_prefix, b_entries, b_suffix = extract_entries(be7)
m_prefix, m_entries, m_suffix = extract_entries(mine)

import re
def get_entry_keys(entries):
    keys = []
    for m in re.finditer(r'"([^|]+)\|([^"]+)"\s*:', entries):
        keys.append((m.group(1), m.group(2)))
    return keys

h_keys = set(get_entry_keys(h_entries))
b_keys = set(get_entry_keys(b_entries))
m_keys = set(get_entry_keys(m_entries))

print("HEAD keys:", sorted(h_keys))
print("BE7 keys:", sorted(b_keys))
print("MINE keys:", sorted(m_keys))
print()
print("BE7 only:", sorted(b_keys - h_keys))
print("HEAD only:", sorted(h_keys - b_keys))
print("MINE only (not in HEAD):", sorted(m_keys - h_keys))

# Check if all BE7-only entries are in MINE
print()
print("BE7-only entries present in MINE:", all(k in m_keys for k in b_keys - h_keys))
