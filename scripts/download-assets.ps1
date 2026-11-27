$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$imgDir = Join-Path $root 'public/images'
$fontDir = Join-Path $root 'public/fonts'
New-Item -ItemType Directory -Force -Path $imgDir, $fontDir | Out-Null

$images = @{
  'feature-1.png' = 'https://framerusercontent.com/images/DXp740hmEZjWjt5JwCK5aSfUjtc.png?width=320&height=320'
  'feature-2.png' = 'https://framerusercontent.com/images/3IHIu3eXUnXdEGV8iHO42RP04.png?width=160&height=160'
  'feature-3.png' = 'https://framerusercontent.com/images/PXmKilfoFmuOZ2R4rpBSXMTzks.png?width=160&height=160'
  'card-back.png' = 'https://framerusercontent.com/images/vXj48SV7uShQmksDuWsgHtO2Ms.png?scale-down-to=512&width=1700&height=1137'
  'card-middle.png' = 'https://framerusercontent.com/images/u164qHPnhcNhpN9xG5PMjReh9g.png?scale-down-to=512&width=1700&height=1137'
  'card-front.png' = 'https://framerusercontent.com/images/8KvViBeVn8aRRNYPJdj8h7Vceg.png?scale-down-to=512&width=1700&height=1137'
  'cta-phone.png' = 'https://framerusercontent.com/images/CihKCUR1JcvgYOHZgNcWljQAZM.png?scale-down-to=512&width=2112&height=1920'
  'favicon.png' = 'https://framerusercontent.com/images/8HmJfVEtFMbnOwY3zZ2gf20KNhU.png'
}

$fonts = @{
  'RethinkSans-Regular.ttf' = 'https://fonts.gstatic.com/s/rethinksans/v7/AMODz4SDuXOMCPfdoglY9JQuWHBGG0X45DmqkmFRCE4.ttf'
  'RethinkSans-Medium.ttf' = 'https://fonts.gstatic.com/s/rethinksans/v7/AMODz4SDuXOMCPfdoglY9JQuWHBGG0X45DmqklNRCE4.ttf'
  'RethinkSans-SemiBold.ttf' = 'https://fonts.gstatic.com/s/rethinksans/v7/AMODz4SDuXOMCPfdoglY9JQuWHBGG0X45Dmqkr9WCE4.ttf'
  'RethinkSans-Bold.ttf' = 'https://fonts.gstatic.com/s/rethinksans/v7/AMODz4SDuXOMCPfdoglY9JQuWHBGG0X45DmqkoZWCE4.ttf'
  'RethinkSans-ExtraBold.ttf' = 'https://fonts.gstatic.com/s/rethinksans/v7/AMODz4SDuXOMCPfdoglY9JQuWHBGG0X45DmqkuFWCE4.ttf'
}

foreach ($pair in $images.GetEnumerator()) {
  $dest = Join-Path $imgDir $pair.Key
  if (Test-Path $dest) { continue }
  Write-Host "Downloading $($pair.Key)"
  Invoke-WebRequest -Uri $pair.Value -OutFile $dest -UseBasicParsing
}
foreach ($pair in $fonts.GetEnumerator()) {
  $dest = Join-Path $fontDir $pair.Key
  if (Test-Path $dest) { continue }
  Write-Host "Downloading $($pair.Key)"
  Invoke-WebRequest -Uri $pair.Value -OutFile $dest -UseBasicParsing
}
Write-Host 'Assets ready.'
