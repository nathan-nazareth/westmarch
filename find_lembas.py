import re

with open('src/guide-dictionary.ts', 'r', encoding='utf-8') as f:
    content = f.read()

match = re.search(r'\["lembas".*?"l,s"\]', content, re.DOTALL)
if match:
    print(repr(match.group(0)))