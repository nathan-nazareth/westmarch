$lines = Get-Content .tmp-books/loTR_full.txt
$idx = 0
foreach ($l in $lines) {
  $idx++
  if ($l -match 'The Taming of Sm') { Write-Output "$idx : $l" }
}
