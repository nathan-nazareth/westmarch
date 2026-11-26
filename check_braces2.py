import sys

content = open(sys.argv[1], 'r', encoding='utf-8').read()
depth = 0
in_str = False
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
        if depth < 0:
            print(sys.argv[1], 'NEGATIVE at', i)
            break
print(sys.argv[1], 'Final depth:', depth)
