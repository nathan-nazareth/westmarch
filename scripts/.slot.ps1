$i = [math]::Floor((Get-Date -AsUTC).UnixEpochSeconds / 900) % 9
$units = @('lotr-1','lotr-2','lotr-3','lotr-4','lotr-5','lotr-6','hobbit','silmarillion-a','silmarillion-b')
"slot=$i unit=$($units[$i])"
