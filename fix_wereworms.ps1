$content = Get-Content -Path 'C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts' -Raw
$startIndex = $content.IndexOf('["were-worms"')
if ($startIndex -eq -1) { Write-Host 'Entry not found'; exit 1 }
Write-Host "Found at index: $startIndex"

# Find the end of the entry
$bracketCount = 0
$inString = $false
$escapeNext = $false
$endIndex = -1

for ($i = $startIndex; $i -lt $content.Length; $i++) {
    $char = $content[$i]
    
    if ($escapeNext) { $escapeNext = $false; continue }
    if ($char -eq '\') { $escapeNext = $true; continue }
    if ($char -eq '"' -and !$escapeNext) { $inString = !$inString; continue }
    
    if (!$inString) {
        if ($char -eq '[') { $bracketCount++ }
        elseif ($char -eq ']') { 
            $bracketCount--
            if ($bracketCount -eq 0) { $endIndex = $i; break }
        }
    }
}

Write-Host "End index: $endIndex"
if ($endIndex -eq -1) { Write-Host 'Could not find end of entry'; exit 1 }

$afterEntry = $content.Substring($endIndex)
$nextEntryEnd = $afterEntry.IndexOf('], "Westron", "h"],')
if ($nextEntryEnd -eq -1) { Write-Host 'Could not find entry end marker'; exit 1 }

$fullEndIndex = $endIndex + $nextEntryEnd + '], "Westron", "h"],'.Length
Write-Host "Full end index: $fullEndIndex"

$oldEntry = $content.Substring($startIndex, $fullEndIndex - $startIndex)
Write-Host "Old entry length: $($oldEntry.Length)"