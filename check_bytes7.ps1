$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$start = 118708
for ($j = 350; $j -lt 500; $j++) {
    $b = $bytes[$start + $j]
    $c = [char]$b
    Write-Host ("Offset {0}: byte={1} char='{2}'" -f $j, $b, $c)
}