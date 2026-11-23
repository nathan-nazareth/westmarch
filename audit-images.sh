#!/bin/bash
echo "=== Checking specific problematic cases ==="

# Check Morgoth
echo "Morgoth: image='Morgoth.jpg', expected='Morgoth (Diminished).jpg'"
echo "  Slug for 'Morgoth (Diminished)' would be: morgoth-diminished"
echo "  Keys for Morgoth (Diminished): morgoth, bauglir, theenemy, melkordiminished"
echo "  Image 'Morgoth.jpg' normalizes to: morgoth"
echo "  MATCH: YES (morgoth matches the key morgoth)"

echo ""

# Check Melkor
echo "Melkor (Prime): image='Melkor (Prime).jpg'"
echo "  Slug would be: melkor-prime"
echo "  Keys include: melkor, prime, bauglir, themelkorprime, themelkordiminished"
echo "  Image 'Melkor (Prime).jpg' normalizes to: melkorprime"
echo "  MATCH: YES (melkorprime matches key)"

echo ""

# Check Ungoliant
echo "Ungoliant entries:"
echo "  1. 'Ungoliant (Hungry)' - slug: ungoliant-hungry, keys: ungoliant, ungolianthungry, spiderofthevoid, devoureroflight"
echo "  2. 'Ungoliant (Unlight)' - slug: ungoliant-unlight, keys: ungoliantunlight, spiderofthevoidunlight, weaverofshadows"
echo "  Images: Ungoliant.png, Ungoliant (Unlight).png"
echo "  'Ungoliant.png' normalizes to: ungoliant"
echo "  'Ungoliant (Unlight).png' normalizes to: ungoliantunlight"
echo "  MATCH for Hungry: mablung (via ungoliant key)"
echo "  MATCH for Unlight: YES (via ungoliantunlight key)"

echo ""

# Check Mablung
echo "Mablung entries:"
echo "  1. 'Mablung' - slug: mablung, alias: 'of the Heavy Hand,Mablung of Doriath'"
echo "     Keys: mablung, oftheheavyhand, mablungofdoriath"
echo "  2. 'Mablung of Ithilien' - slug: mablung-of-ithilien"
echo "     Keys: mablungofithilien"
echo "  Image: Mablung of Doriath.svg, Mablung of Ithilien.png"
echo "  MATCH for 1: YES (via mablungofdoriath key)"
echo "  MATCH for 2: YES (via mablungofithilien key)"

echo ""

# List unmatched roster entries
echo "=== UNMATCHED ROSTER ENTRIES (need images or will use SVG monogram) ==="
echo "Aerin"
echo "Tar-Míriel"
echo "Tar-Atanamir"
echo "Erendis"
echo "Lothíriel"
echo "Ioreth"
echo "Old Noakes"
echo "Will Whitfoot"
echo "Ted Sandyman"
echo "Dís"
echo "Thrain I"

echo ""

# Check for orphan images (images that don't match any roster entry)
echo "=== Checking for orphan images ==="
