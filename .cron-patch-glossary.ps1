# One-shot patch: memoize the glossary route's JSON view in src/api/router.ts
$ErrorActionPreference = 'Stop'
$p = 'src/api/router.ts'

$bytes = [IO.File]::ReadAllBytes($p)
$hasBom = ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF)
$enc = New-Object System.Text.UTF8Encoding($hasBom)
$t = [IO.File]::ReadAllText($p, $enc)

$a = 'const json = (data: unknown, status = 200, headers?: Record<string, string>): ApiResult =>'
$b = 'return json(glossary().map(({ text, ...e }) => e), 200, cache);'
if (([regex]::Matches($t, [regex]::Escape($a))).Count -ne 1) { throw 'anchor A not unique' }
if (([regex]::Matches($t, [regex]::Escape($b))).Count -ne 1) { throw 'anchor B not unique' }

$nl = if ($t.Contains("`r`n")) { "`r`n" } else { "`n" }

$decl = @(
  '// The glossary route JSON view - the canon entries minus the internal text',
  '  // field - is a pure projection of a static list, so it is built once and',
  '  // the same array answers every poll instead of re-spreading every entry',
  '  // into a fresh object on each request. The adapter only serializes the',
  '  // array, so the emitted body is byte-identical, and a replaced canon list',
  '  // rebuilds the view from its new identity.',
  '  let glossaryJsonSource: unknown = null;',
  '  let glossaryJsonView: unknown[] | null = null;'
) -join $nl

$use = @(
  'const glossarySource = glossary();',
  '        if (glossaryJsonSource !== glossarySource) {',
  '          glossaryJsonSource = glossarySource;',
  '          glossaryJsonView = glossarySource.map(({ text, ...e }: any) => e);',
  '        }',
  '        return json(glossaryJsonView, 200, cache);'
) -join $nl

$t = $t.Replace($a, $decl + $nl + $a)
$t = $t.Replace($b, $use)
[IO.File]::WriteAllText($p, $t, $enc)
Write-Output 'patched'
