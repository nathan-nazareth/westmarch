import re

# Read the file
with open('src/content/roster.ts', 'r') as f:
    content = f.read()

# Fix 1: Add 'ungoliant' to Ungoliant (Unlight) aliases
# The aliases field is the second quoted string in the line
old_ungoliant = '["Ungoliant (Unlight)", "Ungoliant the Unlight,Ungoliant Unlight,spider of the void unlight,weaver of shadows", "Spirit", "Angband", 90, 84, 93, 84, 100, 35000, "Spider of the void in her unlight form, a weaver of shadow and hunger; fled from the Balrogs at Lammoth."]'
new_ungoliant = '["Ungoliant (Unlight)", "Ungoliant the Unlight,Ungoliant Unlight,spider of the void unlight,weaver of shadows,ungoliant", "Spirit", "Angband", 90, 84, 93, 84, 100, 35000, "Spider of the void in her unlight form, a weaver of shadow and hunger; fled from the Balrogs at Lammoth."]'
content = content.replace(old_ungoliant, new_ungoliant)

# Fix 2: Add 'Finduilas' to Finduilas of Dol Amroth aliases
old_finduilas = '["Finduilas of Dol Amroth", "Denethor\'s wife", "Man", "Gondor", 25, 76, 10, 40, 18, 36, "Denethor\'s wife of Dol Amroth; a flower of the seaward vales set on a barren rock."]'
new_finduilas = '["Finduilas of Dol Amroth", "Denethor\'s wife,Finduilas", "Man", "Gondor", 25, 76, 10, 40, 18, 36, "Denethor\'s wife of Dol Amroth; a flower of the seaward vales set on a barren rock."]'
content = content.replace(old_finduilas, new_finduilas)

# Fix 3: Add 'Mablung' to Mablung of Ithilien aliases (verify it's empty)
old_mablung = '["Mablung of Ithilien", "", "Man", "Gondor", 74, 72, 80, 80, 62, 35, "Ranger of Ithilien; watched the South Road."]'
new_mablung = '["Mablung of Ithilien", "Mablung", "Man", "Gondor", 74, 72, 80, 80, 62, 35, "Ranger of Ithilien; watched the South Road."]'
content = content.replace(old_mablung, new_mablung)

with open('src/content/roster.ts', 'w') as f:
    f.write(content)

print("Done")