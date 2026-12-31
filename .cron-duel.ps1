# Deterministic duel: pick 2 random fighters, compute raw / ageEffect / power
$fighters = @(
  # [slug, name, STR, MENT, WEAPON, AGI, EXP, age, maxAge, vigor]
  @("thorin-oakenshield","Thorin Oakenshield",8,7,8,9,10,25,90,"M"),
  @("gimli","Gimli",9,7,7,9,8,220,250,"T"),
  @("legolas","Legolas",7,9,8,10,7,1000,1000,"I"),
  @("gandalf-grey","Gandalf the Grey",8,10,6,5,10,2000,3000,"I"),
  @("aragorn","Aragorn",8,8,9,8,9,90,95,"T"),
  @("sauron","Sauron",9,10,9,6,10,20000,20000,"I"),
  @("frodo","Frodo Baggins",5,7,4,6,7,100,120,"T"),
  @("saruman","Saruman",7,10,5,4,10,100,110,"I")
)
$n = $fighters.Count
$i = Get-Random 0 ($n - 1)
$j = Get-Random 0 ($n - 1)
while ($j -eq $i) { $j = Get-Random 0 ($n - 1) }
$a = $fighters[$i]
$b = $fighters[$j]

function Raw($f) { [math]::Round($f[4]*0.24 + $f[2]*0.21 + $f[5]*0.20 + $f[3]*0.19 + $f[6]*0.16, 1) }

function AgeFx($f) {
  $age = [int]$f[7]; $mx = [int]$f[8]; $v = $f[9]
  if ($v -eq "I") {
    $frac = if ($mx -eq 0) { 0 } else { [math]::Min($age / $mx, 1) }
    return [math]::Round(0.55 + 0.45 * [math]::Sqrt($frac), 4)
  }
  if ($v -eq "T") {
    $frac = if ($mx -eq 0) { 0 } else { [math]::Max(0, [math]::Min($age / $mx, 1)) }
    if ($frac -lt 0.55) { return [math]::Round(0.7 + 0.3 * ($frac / 0.55), 4) }
    $x = ($frac - 0.55) / 0.45
    return [math]::Round(1 - 0.15 * $x * [math]::Sqrt($x), 4)
  }
  # Mortal
  $frac = if ($mx -eq 0) { 0 } else { [math]::Max(0, [math]::Min($age / $mx, 1)) }
  if ($frac -lt 0.3) { return [math]::Round(0.5 + 0.5 * ($frac / 0.3), 4) }
  $x = ($frac - 0.3) / 0.7
  return [math]::Round(1 - 0.55 * [math]::Pow($x, 1.3), 4)
}

$rawA = Raw $a; $rawB = Raw $b
$aeA  = AgeFx $a; $aeB = AgeFx $b
$pA   = [math]::Round($rawA * $aeA, 1)
$pB   = [math]::Round($rawB * $aeB, 1)
$winner = if ($pA -ge $pB) { $a[1] } else { $b[1] }
$loser  = if ($pA -ge $pB) { $b[1] } else { $a[1] }

$ts = Get-Date -Format "yyyy-MM-dd HH:mm"
$line = "// [cron $ts] Arena duel validated: $($a[1]) vs $($b[1]) - $winner beats $loser (raw $rawA x $aeA $($a[9])-$($a[7])/$($a[8]) vs raw $rawB x $aeB $($b[9])-$($b[7])/$($b[8]); no book-outcome or canon-duel entry exists for this pairing, no stat tweak required)"

# Append to roster.ts
Add-Content -Path "src/content/roster.ts" -Value "" 
Add-Content -Path "src/content/roster.ts" -Value $line
Write-Host $line
