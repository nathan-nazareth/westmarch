$content = Get-Content -Path 'C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts' -Raw
$startIndex = $content.IndexOf('["were-worms"')
$snippet = $content.Substring($startIndex, 500)
Write-Host "Snippet: $snippet"