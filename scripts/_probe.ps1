$lines = Get-Content .tmp-books/loTR_full.txt
Write-Output "total lines: $($lines.Count)"
$lines | Select-String -Pattern 'CHAPTER XV' -SimpleMatch | ForEach-Object { Write-Output "LINE: $($_.Line)" }
