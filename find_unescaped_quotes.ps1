$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$start = 118708 + 16  # Content string start AFTER the opening quote
$inString = $true
$escaped = $false
$pos = 0
$quotePositions = @()

while ($pos -lt 7000) {
    $b = $bytes[$start + $pos]
    
    if ($escaped) { $escaped = $false; $pos++; continue }
    if ($b -eq 0x5C) { $escaped = $true; $pos++; continue }
    if ($b -eq 0x22) { 
        $inString = !$inString
        $quotePositions += $pos
        Write-Host ("Quote at offset {0}, inString={1}" -f $pos, $inString)
        if (!$inString) { break }
    }
    $pos++
}

Write-Host "All quote positions: $($quotePositions -join ', ')"