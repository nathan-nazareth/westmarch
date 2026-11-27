#!/usr/bin/env python3
with open('src/content/packs/maintenance/maint-0X.ts', 'rb') as f:
    content = f.read()

# The exact bytes: " + followed by smart quote (e2 80 9d)
pattern = b'" +\xe2\x80\x9d'
print(f'Pattern bytes: {pattern.hex()}')

# Find all occurrences
positions = []
start = 0
while True:
    pos = content.find(pattern, start)
    if pos == -1:
        break
    positions.append(pos)
    start = pos + 1

print(f'Found {len(positions)} occurrences')
for p in positions:
    # Get line number
    line_start = content.rfind(b'\n', 0, pos) + 1
    line_end = content.find(b'\n', pos)
    if line_end == -1:
        line_end = len(content)
    line_content = content[line_start:line_end]
    print(f'  Position {p}, line: {line_content[:80]}')

# Replace the first occurrence
if positions:
    pos = positions[0]
    new_content = content[:pos] + b'"' + content[pos+len(pattern):]
    with open('src/content/packs/maintenance/maint-0X.ts', 'wb') as f:
        f.write(new_content)
    print('Replaced first occurrence')
    # Test
    import subprocess
    result = subprocess.run(['bun', 'run', 'seed'], capture_output=True, text=True, cwd='/home/nathan/westmarch')
    print('stdout:', result.stdout[-300:] if len(result.stdout) > 300 else result.stdout)
    print('stderr:', result.stderr[-300:] if len(result.stderr) > 300 else result.stderr)
else:
    print('No pattern found')