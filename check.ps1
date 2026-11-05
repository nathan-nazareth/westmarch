$content = [System.IO.File]::ReadAllText('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts', [System.Text.Encoding]::UTF8)
$start = $content.IndexOf('["were-worms"')
$snippet = $content.Substring($start, 200)
Write-Host "Snippet: $snippet"