$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$start = 118708 + 16  # Content string start AFTER the opening quote
for ($j = 0; $j -lt 7000; $j++) {
    $b = $bytes[$start + $j]
    if ($b -eq 0x0A -or $b -eq 0x0D) {
        Write-Host ("Newline at offset {0}: byte=0x{1:X2}" -f $j, $b)
    }
}