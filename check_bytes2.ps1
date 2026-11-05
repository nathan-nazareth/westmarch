$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$start = 118708
for ($j = 60; $j -lt 100; $j++) {
    $b = $bytes[$start + $j]
    Write-Host "Offset $j: byte=$b char='$([char]$b)'"
}