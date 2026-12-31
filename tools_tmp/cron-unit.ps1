$unix = [long](Get-Date "2026-12-15 18:43:58 +00:00").ToUnixTimeSeconds()
$i = [int]($unix / 900) % 9
$UNITS = @("lotr-1","lotr-2","lotr-3","lotr-4","lotr-5","lotr-6","hobbit","silmarillion-a","silmarillion-b")
Write-Host "i=$i UNIT=$($UNITS[$i])"
