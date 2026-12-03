# Render exports/transit-telangana.pptx with Microsoft PowerPoint: PDF (exports/transit-telangana.pdf)
# and one PNG per slide (exports/pptx-render-tg/). Works on a short temp copy (PowerPoint rejects long paths).
param([string]$Pptx = "exports/transit-telangana.pptx")
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$tmp = Join-Path $env:TEMP "tgr"
New-Item -ItemType Directory -Force $tmp | Out-Null
Get-ChildItem $tmp | Remove-Item -Force -Recurse
Copy-Item (Join-Path $root $Pptx) (Join-Path $tmp "deck.pptx")
$png = Join-Path $root "exports/pptx-render-tg"
New-Item -ItemType Directory -Force $png | Out-Null
Get-ChildItem $png -Filter *.png | Remove-Item -Force
$app = New-Object -ComObject PowerPoint.Application
try {
  $p = $app.Presentations.Open((Join-Path $tmp "deck.pptx"), -1, 0, 0)
  "slides=" + $p.Slides.Count
  $p.SaveAs((Join-Path $tmp "deck.pdf"), 32)
  foreach ($s in $p.Slides) { $s.Export((Join-Path $tmp ("{0:D2}.png" -f $s.SlideIndex)), "PNG", 1600, 900) }
  $p.Close()
} finally { $app.Quit() }
Copy-Item (Join-Path $tmp "deck.pdf") (Join-Path $root "exports/transit-telangana.pdf") -Force
Get-ChildItem $tmp -Filter *.png | Copy-Item -Destination $png
"pdf=exports/transit-telangana.pdf"
# Submission copies (tracked in git)
Copy-Item (Join-Path $root "exports/transit-telangana.pptx") (Join-Path $root "docs/telangana-proposal.pptx") -Force
Copy-Item (Join-Path $root "exports/transit-telangana.pdf") (Join-Path $root "docs/telangana-proposal.pdf") -Force
"copied=docs/telangana-proposal.pptx, docs/telangana-proposal.pdf"
