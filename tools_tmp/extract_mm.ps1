$t = Get-Content .tmp-books/fot.txt -Raw
$i = $t.IndexOf('MANY MEETINGS')
$j = $t.IndexOf('THE COUNCIL OF ELROND')
if ($i -ge 0) { $seg = $t.Substring($i, $j - $i) | Out-String; $seg | Set-Content tools_tmp/mm_full.txt -Encoding utf8; Write-Output ("chars=" + $seg.Length) }
else { Write-Output "marker not found" }
