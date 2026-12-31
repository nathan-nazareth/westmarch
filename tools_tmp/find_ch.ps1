$lines = Get-Content .tmp-books/loTR_full.txt
Write-Host "total lines: $($lines.Count)"
# Show lines around chapter markers
for ($i = 0; $i -lt $lines.Count; $i++) {
  if ($lines[$i] -match 'MANY MEETINGS|COUNCIL OF ELROND|THE RING GOES SOUTH|CHAPTER\s*\d+') {
    Write-Host "line $($i+1): $($lines[$i])"
  }
}
