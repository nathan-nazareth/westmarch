content = open('src/content/book-outcomes.ts', 'r', encoding='utf-8').read()
depth = 0
in_str = None
for i, ch in enumerate(content):
    if in_str:
        if ch == in_str:
            in_str = None
        continue
    if ch == '"':
        in_str = '"'
        continue
    if ch == '{':
        depth += 1
    elif ch == '}':
        depth -= 1
        if depth < 0:
            print('NEGATIVE at', i)
            break
print('Final depth:', depth)
