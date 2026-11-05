$bytes = [System.IO.File]::ReadAllBytes('C:\Users\Admin\development\westmarch\src\content\guide\dictionary.ts')
$start = 118708
# Find the closing quote of the first string
$inString = $false
$escaped = $false
for ($j = 0; $j -lt 500; $j++) {
    $b = $bytes[$start + $j]
    if ($b -eq 0x5C) { # backslash
        $escaped = !$escaped
    } elseif ($b -eq 0x22 -and !$escaped) { # quote
        $inString = !$inString
        if (!$inString) {
            Write-Host "First string ends at offset $j"
            break
        }
    } else {
        $escaped = $false
    }
}

# Now check from there
for ($j = 200; $j -lt 300; $j++) {
    $b = $bytes[$start + $j]
    $c = [char]$b
    Write-Host ("Offset {0}: byte={1} char='{2}'" -f $j, $b, $c)
}