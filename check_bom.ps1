$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
# Check first 50 bytes
for ($j = 0; $j -lt 50; $j++) {
    $b = $bytes[$j]
    $c = [char]$b
    Write-Host ("Byte {0}: {1} char='{2}'" -f $j, $b, $c)
}