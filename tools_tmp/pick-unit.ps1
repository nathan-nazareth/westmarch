$s = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
$i = [int]([math]::Floor($s / 900)) % 9
$UNITS = @('lotr-1','lotr-2','lotr-3','lotr-4','lotr-5','lotr-6','hobbit','silmarillion-a','silmarillion-b')
Write-Output "epoch=$s"
Write-Output "i=$i unit=$($UNITS[$i])"
