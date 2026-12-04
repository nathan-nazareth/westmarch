$ErrorActionPreference = 'Stop'
$raw = Get-Content 'src/content/roster.ts' -Raw
# Extract lines that begin a roster row: ["Name", ...
$lines = $raw -split "`r?`n"
$rows = @()
foreach ($l in $lines) {
  if ($l -match '^\s*\[\"' -and $l -match '\d+,\s*\d+,\s*\d+,\s*\d+,\s*\d+,\s*\d+') { $rows += $l }
}
$pool = @($rows | Where-Object { $_ -notmatch 'Tom Bombadil' })
if ($pool.Count -lt 2) { throw "pool too small: $($pool.Count)" }
$rnd = New-Object Random
$i1 = $rnd.Next(0, $pool.Count)
do { $i2 = $rnd.Next(0, $pool.Count) } while ($i2 -eq $i1)

function Get-Fighter($row) {
  $name = if ($row -match '^\s*\[\"([^\"]+)"') { $Matches[1] } else { '?rawrow' }
  $nums = @([regex]::Matches($row, '(?<!\d)\d+(?:\.\d+)?(?!\d)') | ForEach-Object { [double]$_.Value })
  $str = $nums[0]; $ment = $nums[1]; $wpn = $nums[2]; $agi = $nums[3]; $expv = $nums[4]; $age = $nums[5]
  $vig = 'M'
  $maxAge = $age
  if ($row -match ',\s*\[(\d+)\s*,\s*"([IMT])"\s*\]') { $maxAge = [double]$Matches[1]; $vig = $Matches[2] }
  $rawScore = $wpn * 0.24 + $str * 0.21 + $expv * 0.20 + $ment * 0.19 + $agi * 0.16
  if ($vig -eq 'I') {
    $frac = $age / $maxAge
    $mult = 0.55 + 0.45 * [Math]::Sqrt($frac)
  } elseif ($vig -eq 'T') {
    $frac = [Math]::Min(1.0, [Math]::Max(0.0, $age / $maxAge))
    if ($frac -lt 0.55) { $mult = 0.7 + 0.3 * ($frac / 0.55) }
    else { $mult = 1 - 0.15 * [Math]::Pow(($frac - 0.55) / 0.45, 1.5) }
  } else {
    $frac = [Math]::Min(1.0, [Math]::Max(0.0, $age / $maxAge))
    if ($frac -lt 0.3) { $mult = 0.5 + 0.5 * ($frac / 0.3) }
    else { $mult = 1 - 0.55 * [Math]::Pow(($frac - 0.3) / 0.7, 1.3) }
  }
  $power = [Math]::Round($rawScore * $mult * 10) / 10
  [pscustomobject]@{ Name = $name; Raw = [Math]::Round($rawScore * 10) / 10; AgeEffect = [Math]::Round($mult * 100) / 100; Power = $power; Vigor = $vig }
}

$A = Get-Fighter $pool[$i1]
$B = Get-Fighter $pool[$i2]
$winner = if ($A.Power -ge $B.Power) { $A.Name } else { $B.Name }
$loser = if ($A.Power -ge $B.Power) { $B.Name } else { $A.Name }
$result = [pscustomobject]@{ A = $A; B = $B; Winner = $winner; Loser = $loser }
$json = $result | ConvertTo-Json -Depth 4
$json | Out-File 'arena-duel-latest.json' -Encoding utf8
Write-Host $json

$pair = [regex]::Escape($winner) + '|' + [regex]::Escape($loser)
Write-Host "--- book-outcomes lines mentioning pair ---"
$bo = Get-Content 'src/content/book-outcomes.ts' -Raw -split "`r?`n"
foreach ($l in $bo) { if ($l -match $pair) { Write-Host "BO: $l" } }
Write-Host "--- canon-duels lines mentioning pair ---"
$cd = Get-Content 'src/content/canon-duels.ts' -Raw -split "`r?`n"
foreach ($l in $cd) { if ($l -match $pair) { Write-Host "CD: $l" } }
Write-Host '--- check complete ---'
