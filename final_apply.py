with open('src/content/packs/maintenance/maint-0X.ts', 'r') as f:
    content = f.read()

# 1. Add golfimbul canon duel entry
old_canon = '  canonDuels: {},'
new_canon = '''  canonDuels: {
    // Batch 50: Golfimbul only in The Hobbit (Battle of Greenfields), NOT in LotR — src l → h
    "bandobras-took|golfimbul": { note: "At the Battle of Greenfields, S.R. 1147, Bullroarer Bandobras Took routed an Orc-band in the Northfarthing and knocked Golfimbul's head clean off — it flew into a rabbit-hole, and the Shire has called the game golf ever since.", src: "h" },
  },'''

if old_canon in content:
    content = content.replace(old_canon, new_canon)
    print('golfimbul canon duel entry added')
else:
    print('golfimbul pattern not found')

# 2. Add numenor place entry after rhun entry in places array
old_places = '    // rhun: appears in LotR Appendices; NOT in Silmarillion — tag l,s → l\n    ["rhun", "Rhûn", "region", "l",\n      "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."]\n  ],'

new_places = '    // rhun: appears in LotR Appendices; NOT in Silmarillion — tag l,s → l\n    ["rhun", "Rhûn", "region", "l",\n      "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."]\n    // Batch 50: numenor appears in Silmarillion (Akallabêth) AND LotR Appendices — tag s → s,l\n    ["numenor", "Númenor", "island", "s,l",\n      "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron\'s counsel, sailed against the gods, and the sea folded over it. Only Elendil\'s family escaped."\n  ],'

if old_places in content:
    content = content.replace(old_places, new_places)
    print('numenor place entry added')
else:
    print('numenor pattern not found')

with open('src/content/packs/maintenance/maint-0X.ts', 'w') as f:
    f.write(content)

print('Done')