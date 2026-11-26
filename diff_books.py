head = open('/tmp/head_book.ts', 'r', encoding='utf-8').read()
be7 = open('/tmp/be7_book.ts', 'r', encoding='utf-8').read()
mine = open('/tmp/my_book.ts', 'r', encoding='utf-8').read()

# Find BOOK_OUTCOMES boundaries
def find_entries(content):
    # Find where BOOK_OUTCOMES object starts
    start = content.find('const BOOK_OUTCOMES')
    if start < 0:
        start = content.find('BOOK_OUTCOMES')
    # Find the opening brace after that
    brace_start = content.find('{', start)
    # Find matching closing brace by tracking depth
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
    return content[start:brace_start+1], content[brace_start+1:end], content[end:]

h_prefix, h_entries, h_suffix = find_entries(head)
b_prefix, b_entries, b_suffix = find_entries(be7)
m_prefix, m_entries, m_suffix = find_entries(mine)

print("=== HEAD entries ===")
print(h_entries)
print()
print("=== BE7 entries ===")
print(b_entries)
print()
print("=== MINE entries ===")
print(m_entries)
