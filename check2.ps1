$content = [System.IO.File]::ReadAllText('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts', [System.Text.Encoding]::UTF8)
$start = $content.IndexOf('["were-worms"')
$snippet = $content.Substring($start, 500)
for ($i = 0; $i -lt $snippet.Length; $i++) {
    $c = $snippet[$i]
    $code = [int]$c
    if ($code -gt 127 -or $code -lt 32) {
        Write-Host ("Position {0}: Char='{1}' Code={2}" -f $i, $c, $code)
    }
}