$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$start = 118708 + 16  # Content string start AFTER the opening quote
$inString = $true
$escaped = $false
$pos = 0

# Find the closing quote of the content string
while ($pos -lt 7000) {
    $b = $bytes[$start + $pos]
    
    if ($escaped) { $escaped = $false; $pos++; continue }
    if ($b -eq 0x5C) { $escaped = $true; $pos++; continue }
    if ($b -eq 0x22) { 
        $inString = !$inString
        if (!$inString) { break }
    }
    $pos++
}

$contentEnd = $pos
Write-Host "Content string ends at offset: $contentEnd"

# Now replace all literal newlines (0x0A) with escaped newlines (0x5C 0x6E)
$contentBytes = $bytes[$start..($start + $contentEnd - 1)]
$newContentBytes = @()
foreach ($b in $contentBytes) {
    if ($b -eq 0x0A) {
        $newContentBytes += 0x5C  # backslash
        $newContentBytes += 0x6E  # n
    } elseif ($b -eq 0x0D) {
        # Skip carriage returns (they come before 0x0A)
        continue
    } else {
        $newContentBytes += $b
    }
}

# Also escape any unescaped double quotes inside the string
# We need to be more careful here

Write-Host "Original content length: $($contentBytes.Length)"
Write-Host "New content length: $($newContentBytes.Length)"

# Rebuild the file
$beforeContent = $bytes[0..($start - 1)]
$afterContent = $bytes[($start + $contentEnd)..$bytes.Length]

$newFileBytes = $beforeContent + $newContentBytes + $afterContent

[System.IO.File]::WriteAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts', $newFileBytes)
Write-Host "File updated successfully"