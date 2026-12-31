param([string]$Text, [string]$StartText, [string[]]$EndMarkers, [string]$Out)
$p = Get-Content ".tmp-books/$Text" -Raw
$start = [regex]::Matches($p, [regex]::Escape($StartText))[0].Index
$end = $p.Length
foreach($m in $EndMarkers){
  $mm = [regex]::Matches($p, [regex]::Escape($m)) | Where-Object { $_.Index -gt $start } | Select-Object -First 1
  if($mm){ $end = [Math]::Min($end, $mm.Index) }
}
$region = $p.Substring($start, $end - $start)
$region | Out-File ".tmp-books/$Out" -Encoding utf8
Write-Host "region: $start .. $end  length $($region.Length)"
