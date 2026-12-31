$lines = Get-Content .tmp-books/loTR_full.txt
# Many Meetings: lines 20259 to 21368 (before Council of Elrond at 21369)
$seg = $lines[20258..21368]
$seg | Set-Content tools_tmp/mm_full.txt -Encoding utf8
Write-Host "lines=$($seg.Count)"
