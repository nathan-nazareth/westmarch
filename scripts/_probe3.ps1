$lines = Get-Content .tmp-books/loTR_full.txt
$targets = @('The Passage of the Marshes','Black Gate is Closed','Of Herbs and Stewed Rabbit','Window on the West','Forbidden Pool','Cross-Roads','Stairs of Cirith','Shelob''s Lair','Choices of Master Samwise')
for ($i = 0; $i -lt $lines.Count; $i++) {
  $l = $lines[$i].Trim()
  foreach ($t in $targets) {
    if ($l -like ("*$t*")) { Write-Output ("$($i+1) : $l") ; break }
  }
}
