$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$start = 0
for ($i = 0; $i -lt $bytes.Length - 20; $i++) {
    if ($bytes[$i] -eq 0x5B -and $bytes[$i+1] -eq 0x22 -and $bytes[$i+2] -eq 0x77 -and $bytes[$i+3] -eq 0x65 -and $bytes[$i+4] -eq 0x72 -and $bytes[$i+5] -eq 0x65 -and $bytes[$i+6] -eq 0x2D -and $bytes[$i+7] -eq 0x77 -and $bytes[$i+8] -eq 0x6F -and $bytes[$i+9] -eq 0x72 -and $bytes[$i+10] -eq 0x6D -and $bytes[$i+11] -eq 0x73) {
        $start = $i
        break
    }
}
Write-Host "Found at byte: $start"
for ($j = 0; $j -lt 300; $j++) {
    $b = $bytes[$start + $j]
    Write-Host -NoNewline "$([char]$b)"
}
Write-Host ""