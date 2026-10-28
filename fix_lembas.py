import re

with open('src/guide-dictionary.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the broken lembas entry and replace the whole thing
pattern = r'(\s*\["lembas", "Waybread of the Elves).*?("Quenya", "l,s"\],)'
match = re.search(pattern, content, re.DOTALL)
if match:
    print("Found broken entry")
    print(match.group(0)[:200])
else:
    print("Not found")

# The new entry as a single line with \n escapes
new_entry = '''  ["lembas", "Waybread of the Elves — thin, wafer-like cakes, pale cream or white, baked from the corn that grew in Yavanna's fields in Valinor, a grain that ripens without sun, watered only by the dew of Telperion. The Quenya name is *lembas*, from *lens* 'journey, way' + *bas* 'bread'; the Sindarin translation is the same sense.\\n\\n**The corn of Valinor** — In the Years of the Trees Yavanna planted fields of a grain that needed no sunlight, ripening in the silver dew of Telperion alone. This corn was the gift of the Valar to the Elves, and from it the Noldor learned the craft of *coimas* ('life-bread'), the name the Eldar of Aman used before the Exile. The dough was malted and baked in ovens of a make no mortal furnace can match; the wafers keep for months, never stale, never crumbling, never spoiling.\\n\\n**Two lines of the craft** — The secret passed down two lines that survived the Darkening of Valinor. First, the house of Fëanor: the Noldorin exiles carried the recipe east over the Grinding Ice, and it was preserved in the deep delvings of Nargothrond and Gondolin. Second, in Doriath the line of Melian the Maia: Melian, a Vala's daughter, taught the Sindar a version of the craft, and the Grey-elves of Beleriand baked *lembas* (the Sindarin form of the name) in the hidden fastness of Menegroth. When Doriath fell, the knowledge fled with the survivors to the Havens of Sirion, and thence to Eregion in the Second Age.\\n\\n**The Eregion chapter** — In SA 750 the Noldor of Eregion, led by Celebrimbor, welcomed the Dúnedain of Númenor as friends and teachers. The Elves shared a *lesser* recipe of *coimas* with the Men of Westernesse — a waybread that kept far longer than any mortal bread but lacked the full virtue of the true *lembas*, for the corn of Valinor could not grow in Middle-earth, and the light of the Two Trees was not in it. This lesser craft was lost when Sauron destroyed Eregion in SA 1697; the surviving smiths fled to Imladris, but the Dúnedain's version died with the fall of Númenor.\\n\\n**The Fellowship's portion** — In the winter of 3018–19, when the Company left Lothlórien, Galadriel gave each member a store of true *lembas* wrapped in leaves of mallorn and bound with silver thread — 'a queen's portion, far more than the customary traveller's ration' (*Fellowship*, 'Farewell to Lórien'). Haldir had told them that 'one small bite is enough to fill the stomach of a grown man'; the Elves themselves ate it sparingly, for it was made to sustain travellers in the wild, not for feasting.\\n\\n**The journey through Mordor** — It was this *lembas* that bore Frodo and Sam through the Emyn Muil, the Dead Marshes, and the ash of Mordor. Sam's careful husbanding of his share, rationing it to the last crumbs on the slopes of Orodruin, saved them both (*Two Towers*, 'Of Herbs and Stewed Rabbit'; *Return of the King*, 'Mount Doom'). The bread sustained not only the body but the will: 'The *lembas* had a virtue without which they would long ago have lain down to die... it fed the will, and it gave strength to endure' (*Return of the King*, 'The Land of Shadow').\\n\\n**Gollum's rejection** — When Frodo offered it to Gollum in the Emyn Muil, the creature could not swallow it: 'He sniffed at the leaf and his face changed: a spasm of disgust came over it, and he spat the leaf out again... *Lembas!* he hissed... as if the word were a curse' (*Two Towers*, 'The Taming of Sméagol'). Evil cannot abide food made in the light of Valinor; even the scent of it was anguish to him.\\n\\n**The Field of Cormallen** — After the Ring's unmaking, the remaining cakes were laid upon the caskets of the fallen as a final offering of the Elves' grace to those who had borne the burden (*Return of the King*, 'The Field of Cormallen'). No mortal hands have made true *lembas* since the Elves departed over the Sea; the corn of Yavanna's fields grows no longer in Middle-earth, and the light of the Trees is gone from the circles of the world.\\n\\n**Etymology & names** — Quenya *lembas* (*lens* + *bas*); Sindarin *lembas* (same); Common Speech 'waybread'. The Eldar of Aman called it *coimas* (*coi* 'life' + *mas* 'bread'); the name *lembas* came into use after the Exile when the Exiles spoke of the bread of the journey. In *Unfinished Tales* ('The History of Galadriel and Celeborn') it is noted that the Sindar of Doriath had their own word, *bassas*, but adopted the Quenya form from the Noldor.", "Quenya", "l,s"],'''

# Replace from the start of lembas to the end of that entry
content = re.sub(
    r'\s*\["lembas", "Waybread of the Elves.*?"Quenya", "l,s"\],',
    new_entry,
    content,
    flags=re.DOTALL
)

with open('src/guide-dictionary.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print("Fixed!")