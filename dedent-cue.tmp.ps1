$f = 'public/theme.css'
$lines = Get-Content $f
for ($i = 50; $i -le 54; $i++) {
  if ($lines[$i] -match '^  ') { $lines[$i] = $lines[$i].Substring(2) }
}
Set-Content -Path $f -Value $lines
