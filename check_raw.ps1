$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
# Check the full structure around the entry
for ($j = 0; $j -lt 30; $j++) {
    $b = $bytes[118708 + $j]
    Write-Host ("Byte {0}: 0x{1:X2} char='{2}'" -f $j, $b, [char]$b)
}