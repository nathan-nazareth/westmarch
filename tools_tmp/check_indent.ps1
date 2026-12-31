$lines = Get-Content -Path public/theme.css
for ($i=1231; $i -lt 1242; $i++) {
  $l = $lines[$i]
  $vis = $l -replace ' ', '<sp>' -replace "`t", '<tab>'
  Write-Output ('{0}: [{1}]' -f ($i+1), $vis)
}
