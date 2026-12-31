$f = 'C:/Users/Admin/development/westmarch/.tmp-books/silmarillion.txt'
$lines = Get-Content $f
for($i=4382; $i -lt 4470; $i++){
  Write-Output ('LINE ' + ($i+1) + ': ' + $lines[$i].Trim())
}
