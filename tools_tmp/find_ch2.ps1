$lines = Get-Content .tmp-books/loTR_full.txt
Write-Host "total lines: $($lines.Count)"
for ($i = 0; $i -lt $lines.Count; $i++) {
  if ($lines[$i] -match 'MANY MEETINGS|Council of Elrond|THE RING GOES SOUTH|Two Towers|Return of the King|BOOK ONE|BOOK TWO|BOOK THREE') {
    Write-Host "line $($i+1): $($lines[$i])"
  }
}
