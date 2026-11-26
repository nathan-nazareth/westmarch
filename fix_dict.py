import re

with open('src/content/guide/dictionary.ts', 'r') as f:
    content = f.read()

lines = content.split('\n')
line66 = lines[65]
print('Line 66 length:', len(line66))
# Find all double quote positions
for m in re.finditer(r'"', line66):
    print(f'  Quote at {m.start()}: ...{line66[max(0,m.start()-10):m.start()+40]!r}...')

print()
line73 = lines[72]
print('Line 73 length:', len(line73))
for m in re.finditer(r'"', line73):
    print(f'  Quote at {m.start()}: ...{line73[max(0,m.start()-10):m.start()+40]!r}...')