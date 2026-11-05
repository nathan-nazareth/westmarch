$content = Get-Content -Path 'C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts' -Raw
$newEntry = Get-Content -Path 'C:\Users\Admin\development\westmarch\new_wereworms_entry.txt' -Raw

$startIndex = $content.IndexOf('["were-worms"')
if ($startIndex -eq -1) { Write-Host 'Entry not found'; exit 1 }
Write-Host "Found at index: $startIndex"

# Find the next entry start
$nextEntryStart = $content.IndexOf('  ["', $startIndex + 1)
if ($nextEntryStart -eq -1) { Write-Host 'Could not find next entry'; exit 1 }
Write-Host "Next entry start: $nextEntryStart"

$oldEntry = $content.Substring($startIndex, $nextEntryStart - $startIndex)
Write-Host "Old entry length: $($oldEntry.Length)"

$newContent = $content.Substring(0, $startIndex) + $newEntry + "`n" + $content.Substring($nextEntryStart)

Set-Content -Path 'C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts' -Value $newContent -Encoding UTF8
Write-Host "File updated successfully"
Write-Host "New entry length: $($newEntry.Length)"