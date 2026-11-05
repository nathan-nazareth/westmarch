$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$idx = 118708
for ($j = 0; $j -lt 30; $j++) {
    $b = $bytes[$idx + $j]
    $c = [char]$b
    Write-Host ("Byte {0}: {1} char='{2}'" -f $j, $b, $c)
}