Write-Host "=== All files in .tmp-books/ ==="
Get-ChildItem .tmp-books -File | ForEach-Object { Write-Host ($_.Name + '  (' + $_.Length + ' bytes)') }
