$units = @('lotr-1','lotr-2','lotr-3','lotr-4','lotr-5','lotr-6','hobbit','silmarillion-a','silmarillion-b')
$i = [int]([math]::Floor([DateTimeOffset]::Now.ToUnixTimeSeconds() / 900)) % 9
Write-Output ('UNIT=' + $units[$i] + ' i=' + $i)
