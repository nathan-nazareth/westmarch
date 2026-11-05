$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$start = 118708
# Find where the entry ends (the closing bracket)
$bracketCount = 0
$inString = $false
$escaped = $false
for ($j = 0; $j -lt 7000; $j++) {
    $b = $bytes[$start + $j]
    
    if ($escaped) { $escaped = $false; continue }
    if ($b -eq 0x5C) { $escaped = $true; continue }
    if ($b -eq 0x22) { $inString = !$inString; continue }
    
    if (!$inString) {
        if ($b -eq 0x5B) { $bracketCount++ }
        elseif ($b -eq 0x5D) { 
            $bracketCount--
            if ($bracketCount -eq 0) {
                Write-Host "Entry ends at offset $j"
                break
            }
        }
    }
}

# Print around that area
for ($k = $j - 50; $k -le $j + 10; $k++) {
    $b = $bytes[$start + $k]
    $c = [char]$b
    Write-Host ("Offset {0}: byte={1} char='{2}'" -f $k, $b, $c)
}