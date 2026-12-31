$t = Get-Content .tmp-books/loTR_full.txt -Raw
$i = $t.IndexOf('MANY MEETINGS')
Write-Host "MANY MEETINGS at index: $i"
if ($i -ge 0) {
  $j = $t.IndexOf('THE COUNCIL OF ELROND', $i)
  Write-Host "COUNCIL at: $j"
  $seg = $t.Substring($i, $j - $i)
  $seg | Set-Content tools_tmp/mm_full.txt -Encoding utf8
  Write-Host "chars=$($seg.Length)"
}
