import sys

def depths(path):
    content = open(path, 'r', encoding='utf-8').read()
    depth = 0
    in_str = False
    result = []
    for i, ch in enumerate(content):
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
        result.append(depth)
    return content, result

head_content, head_depths = depths('/tmp/head_book.ts')
my_content, my_depths = depths('src/content/book-outcomes.ts')

# Find where they diverge
min_len = min(len(head_content), len(my_content))
for i in range(min_len):
    if head_content[i] != my_content[i]:
        # Find line start/end
        line_start = head_content.rfind('\n', 0, i) + 1
        line_end = head_content.find('\n', i)
        if line_end < 0:
            line_end = len(head_content)
        print(f'Diverge at char {i} (line starting {line_start}):')
        print(f' HEAD:   {head_content[line_start:line_end]!r}')
        print(f' MINE:   {my_content[line_start:line_end]!r}')
        print(f' HEAD depth at this point: {head_depths[i] if i < len(head_depths) else "?"}')
        print(f' MY depth at this point: {my_depths[i] if i < len(my_depths) else "?"}')
        break
else:
    print('No divergence found in common prefix')
    print(f'HEAD len={len(head_content)}, MY len={len(my_content)}')

print(f'HEAD final depth: {head_depths[-1] if head_depths else 0}')
print(f'MY final depth: {my_depths[-1] if my_depths else 0}')
