$ErrorActionPreference='Stop'
$path = 'src/content/guide/hobbits-dwarves.ts'
$full = Resolve-Path $path
$raw = [System.IO.File]::ReadAllText($full)
$crlf = $raw.Contains("`r`n")
$lines = Get-Content -LiteralPath $full -Encoding UTF8
$i = -1
for ($k = 0; $k -lt $lines.Count; $k++) {
  if ($lines[$k] -match '^\s*"kili":\s*\["h",\s*$') { $i = $k; break }
}
if ($i -lt 0) { throw 'kili entry not found' }
if ($i + 2 -ge $lines.Count -or $lines[$i+2] -notmatch '\],\s*$') { throw 'unexpected entry shape at line ' + ($i+1) }
$hs = @'
  "kili": ["h,l",
    "The younger of Thorin's two nephews, son of his sister Dís — quick and cheerful, the company's finest bow, and the scout the Dwarves sent to watch the treeline before the dragon came (*The Hobbit*, Book I, chapter 1, 'An Unexpected Party'; Book II, chapter 19, 'The Last Battle').",
    "He was the company's eyes: quick, clever with the bow, the one the others followed when the Dwarves went out to look. At Ravenhill, when Thorin was hewn down, he and [[fili]] fell together over his body — the youngest of the twelve, gone before his beard had time to grey. The songs of Erebor in the years after the war named the three together; over [[thorin-oakenshield]]'s tomb the Arkenstone lay on the breast, and both young Dwarves were buried in the Mountain with the king (*The Hobbit*, Book II, chapter 19, 'The Last Battle')."],
'@
$new = $hs -split "`n"
while ($new.Count -gt 3 -and $new[$new.Count - 1] -eq '') { $new = @($new[0..($new.Count - 2)]) }
if ($new.Count -ne 3) { throw 'here-string split wrong' }
$lines[$i] = $new[0]
$lines[$i + 1] = $new[1]
$lines[$i + 2] = $new[2]
$sep = if ($crlf) { "`r`n" } else { "`n" }
$out = $lines -join $sep
if ($raw.EndsWith($sep)) { $out += $sep }
$enc = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($full, $out, $enc)
Write-Host "edited kili entry at line " + ($i + 1) + " (crlf=" + $crlf + ")"
