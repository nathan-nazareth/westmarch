$content = [System.IO.File]::ReadAllText('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts', [System.Text.Encoding]::UTF8)
$start = $content.IndexOf('["were-worms"')
$nextEntryStart = $content.IndexOf('  ["', $start + 1)
$entry = $content.Substring($start, $nextEntryStart - $start)
Write-Host "Entry length: $($entry.Length)"
Write-Host "Last 200 chars: $($entry.Substring($entry.Length - 200))"