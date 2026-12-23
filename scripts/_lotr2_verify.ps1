$lines = Get-Content .tmp-books/loTR_full.txt
# 0-based: ch14 = lines[20258..21368], ch15 = lines[21368..23024], ch16 = lines[23024..24210]
$ch14 = ($lines[20258..21368]) -join "`n"
$ch15 = ($lines[21368..23024]) -join "`n"
$ch16 = ($lines[23024..24210]) -join "`n"
Set-Content .tmp-books/v2_ch14.txt $ch14 -NoNewline
Set-Content .tmp-books/v2_ch15.txt $ch15 -NoNewline
Set-Content .tmp-books/v2_ch16.txt $ch16 -NoNewline
Write-Output ("ch14_len=" + $ch14.Length + " ch15_len=" + $ch15.Length + " ch16_len=" + $ch16.Length)
Write-Output ("ch14_head: " + $ch14.Substring(0,100))
Write-Output ("ch15_head: " + $ch15.Substring(0,100))
Write-Output ("ch16_head: " + $ch16.Substring(0,100))
