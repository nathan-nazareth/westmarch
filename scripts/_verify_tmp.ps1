$t = Get-Content .tmp-books/loTR_full.txt -Raw
$s = 1551995; $e = 1611662
$seg = $t.Substring($s, $e - $s)
function Ctx($w, $n = 150){
  $i = 0; $count = 0
  while(($i = $seg.IndexOf($w, $i)) -ge 0){
    $count++
    if($count -le 6){
      Write-Output ('[' + $i + ' ' + $w + '] ' + ($seg.Substring([math]::Max(0,$i-80), $n).Trim() -replace "`n",' '))
    }
    $i += $w.Length
  }
  if($count -eq 0){ Write-Output ('NO MATCH: ' + $w) }
  else { Write-Output ('TOTAL ' + $w + ' = ' + $count) }
}
Write-Output '==== king age / counsellor ===='
Ctx 'old'
Ctx 'Thjoden'
Ctx 'counsel'
Write-Output '==== Saruman / white / land claim ===='
Ctx 'Saruman'
Ctx 'White'
Ctx 'lordship'
Write-Output '==== quarrel / debate / White Hand ===='
Ctx 'quarrel'
Ctx 'debate'
Ctx 'White Hand'
Write-Output '==== song / lament / where the horse ===='
Ctx 'sang'
Ctx 'Where is the horse'
Ctx 'where the horn'
