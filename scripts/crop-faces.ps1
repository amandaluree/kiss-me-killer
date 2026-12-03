# Crops a square head-and-shoulders close-up from each portrait, for the small icons.
# NOTE: art/faces now holds the dedicated 256px suspect icons. Running this would overwrite them with crops.
#   powershell -ExecutionPolicy Bypass -File scripts\crop-faces.ps1
# Reads art/suspects/<id>-<g>.jpg and writes art/faces/<id>-<g>.jpg (320 x 320).
# Each entry is the face centre (x, y as a fraction of width / height) and the square's side (fraction of width).
# If you replace a portrait, adjust its line here and run the script again.
param([int] $Size = 320, [int] $Quality = 86, [string] $Sheet = '')
$faces = [ordered]@{
  'angel-f'   = 0.76, 0.10,  0.32
  'angel-m'   = 0.60, 0.29,  0.32
  'angel-nb'  = 0.45, 0.11,  0.26
  'rebel-f'   = 0.50, 0.18,  0.40
  'rebel-m'   = 0.50, 0.19,  0.40
  'rebel-nb'  = 0.47, 0.13,  0.34
  'clown-f'   = 0.50, 0.17,  0.38
  'clown-m'   = 0.74, 0.27,  0.28
  'clown-nb'  = 0.50, 0.13,  0.34
  'vampire-f' = 0.60, 0.12,  0.34
  'vampire-m' = 0.38, 0.11,  0.30
  'vampire-nb'= 0.50, 0.13,  0.38
  'fae-f'     = 0.49, 0.21,  0.32
  'fae-m'     = 0.21, 0.22,  0.26
  'fae-nb'    = 0.37, 0.26,  0.30
  'wolf-f'    = 0.50, 0.12,  0.40
  'wolf-m'    = 0.50, 0.22,  0.34
  'wolf-nb'   = 0.47, 0.15,  0.26
}
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot -Parent
$from = Join-Path $root 'art\suspects'; $to = Join-Path $root 'art\faces'
New-Item -ItemType Directory -Force $to | Out-Null
$codec = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$params = New-Object Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), ([long]$Quality)
$sheetBmp = $null
if ($Sheet) { $sheetBmp = New-Object Drawing.Bitmap (160 * 6), (160 * 3); $sg = [Drawing.Graphics]::FromImage($sheetBmp) }
$i = 0
foreach ($k in $faces.Keys) {
  $cx, $cy, $s = $faces[$k]
  $src = [Drawing.Image]::FromFile((Join-Path $from "$k.jpg"))
  $side = [int]($s * $src.Width)
  $x = [int][Math]::Max(0, [Math]::Min($src.Width - $side, $cx * $src.Width - $side / 2))
  $y = [int][Math]::Max(0, [Math]::Min($src.Height - $side, $cy * $src.Height - $side / 2))
  $bmp = New-Object Drawing.Bitmap $Size, $Size
  $g = [Drawing.Graphics]::FromImage($bmp); $g.InterpolationMode = 'HighQualityBicubic'
  $g.DrawImage($src, (New-Object Drawing.Rectangle 0, 0, $Size, $Size), (New-Object Drawing.Rectangle $x, $y, $side, $side), 'Pixel')
  $bmp.Save((Join-Path $to "$k.jpg"), $codec, $params)
  if ($sheetBmp) { $col = [Math]::Floor($i / 3); $row = $i % 3; $sg.DrawImage($bmp, $col * 160, $row * 160, 160, 160) }
  $g.Dispose(); $bmp.Dispose(); $src.Dispose(); $i++
}
if ($sheetBmp) { $sheetBmp.Save($Sheet, [Drawing.Imaging.ImageFormat]::Jpeg); $sg.Dispose(); $sheetBmp.Dispose() }
"$i faces -> $to"
