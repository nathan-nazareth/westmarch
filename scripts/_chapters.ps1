$pattern = 'CHAPTER XV|CHAPTER XVI|CHAPTER XVII|CHAPTER XVIII|CHAPTER XIX|CHAPTER XX|CHAPTER XXI|CHAPTER XXII|CHAPTER XXIII|CHAPTER XXIV|CHAPTER XXV'
Select-String -Path .tmp-books/loTR_full.txt -Pattern $pattern | ForEach-Object { Write-Output ($_.LineNumber.ToString() + ': ' + $_.Line.Trim()) }
