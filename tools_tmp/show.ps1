param([int]$start, [int]$end, [string]$file = '.tmp-books\loTR_full.txt')
$lines = Get-Content $file
$lines[($start - 1)..($end - 1)]
