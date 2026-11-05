$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$start = 118708 + 15  # Start of content string
$inString = $true
$escaped = $false
for ($j = 0; $j -lt 7000; $j++) {
    $b = $bytes[$start + $j]
    
    if ($escaped) { $escaped = $false; continue }
    if ($b -eq 0x5C) { $escaped = $true; continue }
    if ($b -eq 0x22) { 
        $inString = !$inString
        Write-Host ("Quote at offset {0}, inString={1}" -f $j, $inString)
        if (!$inString) { break }
    }
}