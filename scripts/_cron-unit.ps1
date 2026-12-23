$units=@('lotr-1','lotr-2','lotr-3','lotr-4','lotr-5','lotr-6','hobbit','silmarillion-a','silmarillion-b')
$secs=[DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
$q=[int]($secs/900)
$i=$q%9
Write-Output ('secs='+$secs+' q='+$q+' i='+$i+' UNIT='+$units[$i])
