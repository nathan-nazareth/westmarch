$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
# Find the Uruk-hai entry
for ($i = 0; $i -lt $bytes.Length - 20; $i++) {
    if ($bytes[$i] -eq 0x5B -and $bytes[$i+1] -eq 0x22 -and $bytes[$i+2] -eq 0x55 -and $bytes[$i+3] -eq 0x72 -and $bytes[$i+4] -eq 0x75 -and $bytes[$i+5] -eq 0x6B -and $bytes[$i+6] -eq 0x2D -and $bytes[$i+7] -eq 0x68 -and $bytes[$i+8] -eq 0x61 -and $bytes[$i+9] -eq 0x69) {
        Write-Host "Uruk-hai found at byte: $i"
        for ($j = 0; $j -lt 200; $j++) {
            $b = $bytes[$i + $j]
            $c = [char]$b
            Write-Host ("Byte {0}: 0x{1:X2} char='{2}'" -f $j, $b, $c)
        }
        break
    }
}