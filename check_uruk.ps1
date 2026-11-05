$content = [System.IO.File]::ReadAllText('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts', [System.Text.Encoding]::UTF8)
$start = $content.IndexOf('["Uruk-hai"')
$snippet = $content.Substring($start, 500)
Write-Host "Snippet: $snippet"