$content = [System.IO.File]::ReadAllText('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts', [System.Text.Encoding]::UTF8)
$start = $content.IndexOf('["were-worms"')
$nextEntryStart = $content.IndexOf('  ["', $start + 1)

# Read the new entry from a file to avoid escaping issues
$entry = [System.IO.File]::ReadAllText('C:\Users\Admin\development\westmarch\new_wereworms_entry.txt', [System.Text.Encoding]::UTF8)

$newContent = $content.Substring(0, $start) + $entry + "`n" + $content.Substring($nextEntryStart)

[System.IO.File]::WriteAllText('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts', $newContent, [System.Text.Encoding]::UTF8)
Write-Host "File updated successfully"
Write-Host "Entry length: $($entry.Length)"