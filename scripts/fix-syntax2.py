#!/usr/bin/env python3
import io

# Fix maint-0X.ts mouth-of-sauron entry - fix the closing quote
with io.open("src/content/packs/maintenance/maint-0X.ts", "rb") as f:
    data = f.read()
# The issue: '").' should be '").'
# In bytes: b'").' -> b\').'
data = data.replace(b'").', b'\xe2\x80\x9d).')
with io.open("src/content/packs/maintenance/maint-0X.ts", "wb") as f:
    f.write(data)

# Fix maint-place-pages-mine.ts line with nested quotes
with open("src/content/packs/maintenance/maint-place-pages-mine.ts", "rb") as f:
    data = f.read()
# Fix the nested quotes: "The Ride of the Rohirrim" -> \"The Ride of the Rohirrim\"
data = data.replace(b'"The Ride of the Rohirrim"', b'\\"The Ride of the Rohirrim\\"')
data = data.replace(b'"The Passing of the Grey Company"', b'\\"The Passing of the Grey Company\\"')
with open("src/content/packs/maintenance/maint-place-pages-mine.ts", "wb") as f:
    f.write(data)

print("fixed")