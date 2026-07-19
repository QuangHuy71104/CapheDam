param(
  [string]$AssetDir = (Join-Path $PSScriptRoot "..\public\images\menu\generated"),
  [long]$Quality = 88
)

Add-Type -AssemblyName System.Drawing

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object MimeType -eq "image/jpeg"
$encoderParameters = [System.Drawing.Imaging.EncoderParameters]::new(1)
$encoderParameters.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new(
  [System.Drawing.Imaging.Encoder]::Quality,
  $Quality
)
$pngFiles = Get-ChildItem -LiteralPath $AssetDir -Filter "*.png" -File

try {
  foreach ($file in $pngFiles) {
    $image = [System.Drawing.Image]::FromFile($file.FullName)
    try {
      $target = [System.IO.Path]::ChangeExtension($file.FullName, ".jpg")
      $image.Save($target, $codec, $encoderParameters)
    }
    finally {
      $image.Dispose()
    }
  }
}
finally {
  $encoderParameters.Dispose()
}

$jpgFiles = Get-ChildItem -LiteralPath $AssetDir -Filter "*.jpg" -File
$missingConversions = $pngFiles | Where-Object {
  -not (Test-Path -LiteralPath ([System.IO.Path]::ChangeExtension($_.FullName, ".jpg")))
}
if ($missingConversions.Count -gt 0) {
  throw "JPEG conversion incomplete: $($missingConversions.Count) target files missing"
}

$totalBytes = ($jpgFiles | Measure-Object Length -Sum).Sum
Write-Output "Created $($jpgFiles.Count) JPEG files ($([math]::Round($totalBytes / 1MB, 1)) MB)"
