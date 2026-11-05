$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
# Check around offset 15 (where the content string starts)
for ($j = 13; $j -lt 30; $j++) {
    $b = $bytes[118708 + $j]
    $c = [char]$b
    Write-Host ("Offset {0}: byte={1} char='{2}'" -f $j, $b, $c)
}