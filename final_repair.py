with open('src/content/packs/maintenance/maint-0X.ts', 'r') as f:
    content = f.read()

# Add numenor place entry after the rhun entry in the places array
old = '    // rhun: appears in LotR Appendices; NOT in Silmarillion — tag l,s → l\n    ["rhun", "Rhûn", "region", "l",\n      "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."],\n  ],'

new = '    // rhun: appears in LotR Appendices; NOT in Silmarillion — tag l,s → l\n    ["rhun", "Rhûn", "region", "l",\n      "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."]\n    // Batch 50: numenor appears in Silmarillion (Akallabêth) AND LotR Appendices — tag s → s,l\n    ["numenor", "Númenor", "island", "s,l",\n      "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron\'s counsel, sailed against the gods, and the sea folded over it. Only Elendil\'s family escaped."\n  ],'

if old in content:
    content = content.replace(old, new)
    print('numenor place entry added')
else:
    print('numenor pattern not found')
    # Debug: print the actual rhun section
    idx = content.find('// rhun: appears in LotR Appendices')
    if idx >= 0:
        print('Found rhun at', idx)
        print(repr(content[idx:idx+300]))

with open('src/content/packs/maintenance/maint-0X.ts', 'w') as f:
    f.write(content)