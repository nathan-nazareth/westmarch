$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$idx = 118724 + 6386  # Position of closing quote of content string
for ($j = -5; $j -lt 30; $j++) {
    $b = $bytes[$idx + $j]
    $c = [char]$b
    Write-Host ("Offset {0}: byte={1} char='{2}'" -f $j, $b, $c)
}