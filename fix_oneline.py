#!/usr/bin/env python3
with open('src/content/packs/maintenance/maint-0X.ts', 'rb') as f:
    data = f.read()

# Find and replace the problematic pattern on line 460
# The pattern is: " + followed by smart quote (e2 80 9d)
pattern = b'" +' + bytes([0xe2, 0x80, 0x9d])
print(f'Pattern bytes: {pattern.hex()}')

idx = data.find(pattern)
print(f'Found at index: {idx}')

if idx >= 0:
    # Replace the pattern with just a closing quote
    new_data = data[:idx] + b'"' + data[idx+len(pattern):]
    with open('src/content/packs/maintenance/maint-0X.ts', 'wb') as f:
        f.write(new_data)
    print('Replaced pattern successfully')
else:
    print('Pattern not found, trying alternative')
    # Try just finding " + without the smart quote
    pattern2 = b'" +'
    idx2 = data.find(pattern2)
    print(f'Pattern2 at: {idx2}')
    if idx2 >= 0:
        new_data2 = data[:idx2] + b'"' + data[idx2+len(pattern2):]
        with open('src/content/packs/maintenance/maint-0X.ts', 'wb') as f:
            f.write(new_data2)
        print('Replaced pattern2 successfully')