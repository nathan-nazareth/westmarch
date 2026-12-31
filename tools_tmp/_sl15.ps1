$f = 'C:/Users/Admin/development/westmarch/.tmp-books/silmarillion.txt'
$lines = Get-Content $f
for($i=0; $i -lt $lines.Count; $i++){
  if($lines[$i] -match 'THE RETURN OF THE NOLDOR|BEILERAND AND ITS REALMS|THE NOLDOR IN BELERIAND|BERELIAND AND ITS REALMS'){
    Write-Output ('LINE ' + ($i+1) + ': ' + $lines[$i].Trim())
  }
}
