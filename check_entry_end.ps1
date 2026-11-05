$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$start = 118708
$nextEntryStart = 0
for ($i = $start + 1; $i -lt $bytes.Length - 10; $i++) {
    if ($bytes[$i] -eq 0x0A -and $bytes[$i+1] -eq 0x20 -and $bytes[$i+2] -eq 0x20 -and $bytes[$i+3] -eq 0x5B -and $bytes[$i+4] -eq 0x22) {
        $nextEntryStart = $i + 1
        break
    }
}
Write-Host "Next entry starts at: $nextEntryStart"

$entryBytes = $bytes[$start..($nextEntryStart - 1)]
Write-Host "Entry bytes length: $($entryBytes.Length)"

# Check for the closing
for ($j = $entryBytes.Length - 50; $j -lt $entryBytes.Length; $j++) {
    $b = $entryBytes[$j]
    $c = [char]$b
    Write-Host ("Offset {0}: byte={1} char='{2}'" -f $j, $b, $c)
}