with open('src/content/packs/maintenance/maint-0X.ts', 'r') as f:
    content = f.read()

# Fix mount-gundabad entry (has [[ instead of [)
content = content.replace(
    '[["mount-gundabad", "Mount Gundabad", "mountain", "h",',
    '["mount-gundabad", "Mount Gundabad", "mountain", "h,l",'
)

# Add numenor place entry after rhun entry
old_places_end = '''    // rhun: appears in LotR Appendices; NOT in Silmarillion — tag l,s → l
    ["rhun", "Rhûn", "region", "l",
      "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."]
  ],'''

new_places_end = '''    // rhun: appears in LotR Appendices; NOT in Silmarillion — tag l,s → l
    ["rhun", "Rhûn", "region", "l",
      "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."],
    // Batch 50: numenor appears in Silmarillion (Akallabêth) AND LotR Appendices — tag s → s,l
    ["numenor", "Númenor", "island", "s,l",
      "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron's counsel, sailed against the gods, and the sea folded over it. Only Elendil's family escaped."]
  ],'''

content = content.replace(old_places_end, new_places_end)

# Add canon duel entry
old_canon = '  canonDuels: {},'
new_canon = '''  canonDuels: {
    // Batch 50: Golfimbul only in The Hobbit (Battle of Greenfields), NOT in LotR — src l → h
    "bandobras-took|golfimbul": { note: "At the Battle of Greenfields, S.R. 1147, Bullroarer Bandobras Took routed an Orc-band in the Northfarthing and knocked Golfimbul's head clean off — it flew into a rabbit-hole, and the Shire has called the game golf ever since.", src: "h" },
  },'''

content = content.replace(old_canon, new_canon)

with open('src/content/packs/maintenance/maint-0X.ts', 'w') as f:
    f.write(content)

print('Changes applied!')