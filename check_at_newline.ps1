$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$start = 118708 + 16  # Content string start AFTER the opening quote
for ($j = 660; $j -lt 690; $j++) {
    $b = $bytes[$start + $j]
    $c = [char]$b
    Write-Host ("Offset {0}: byte=0x{1:X2} char='{2}'" -f $j, $b, $c)
}