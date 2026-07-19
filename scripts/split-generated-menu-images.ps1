param(
  [string]$SourceDir = "C:\Users\ACER\.codex\generated_images\019f75c1-7d27-7b93-b08b-60d220311430",
  [string]$OutputDir = (Join-Path $PSScriptRoot "..\public\images\menu\generated")
)

Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null
$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object MimeType -eq "image/jpeg"
$jpegParameters = [System.Drawing.Imaging.EncoderParameters]::new(1)
$jpegParameters.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new(
  [System.Drawing.Imaging.Encoder]::Quality,
  88L
)

$pairs = [ordered]@{
  "ca_phe_sua" = "exec-ed5c0ee3-64a0-48b3-833d-d96f7587d440.png"
  "ca_phe_sua_tuoi" = "exec-8b5f96a0-0274-4404-96a2-bc6ee53e9c86.png"
  "sua_tuoi_ca_phe" = "exec-52f9c971-0ab8-45b3-9c20-1a0e77ef1215.png"
  "bac_xiu" = "exec-701042df-a7ba-47ad-abb8-a00bc0fbc042.png"
  "ca_phe_baileys" = "exec-106ff3d3-2ffc-4af5-81dd-d4826bd01dd2.png"
  "ca_phe_midori" = "exec-9b59aba0-2f14-4c45-950a-89dc7656a3dd.png"
  "ca_phe_tiramisu" = "exec-699d46d5-bd1e-4d5e-aab0-eeadc12bf555.png"
  "tac_xi_muoi" = "exec-85c644a7-9696-440f-bbc6-c62dc03f0d14.png"
  "chanh_day" = "exec-60ea391c-529e-41a8-b6bc-d2b844e4c90e.png"
  "cacao_sua_ca_phe" = "exec-5b6f4b58-d907-4476-9983-e49ce29b328e.png"
  "yakult" = "exec-1e139d2d-9ba4-4100-9544-bbc2fda83b3d.png"
  "lipton_tac" = "exec-0a2d02d4-3807-4e6e-bb7a-d3a45e64e964.png"
  "lipton_sua" = "exec-312ad0b0-eccc-4f97-b4f1-1e2efe890572.png"
  "lipton_xi_muoi" = "exec-50be8c4d-d628-4e88-a444-66131dc47e57.png"
  "lipton_mat_ong" = "exec-506f57fb-2f58-4268-b460-d7cb09bdce7b.png"
  "lipton_midori" = "exec-637023fb-2130-4398-beee-832115cf1a02.png"
  "cam_vat" = "exec-e0e78f82-1c5f-423e-8486-f8a5ad4080f2.png"
  "cam_sua" = "exec-29afbc3a-93ce-43ae-a443-2ac8ee04526b.png"
  "cam_mat_ong" = "exec-c7f18900-4902-4366-9fc1-b3f11df4d3f9.png"
  "cam_xi_muoi" = "exec-430f4856-2627-417e-a28a-8c19d63c59de.png"
  "cam_midori" = "exec-3c7aa64d-5599-4635-8f83-c4dfe993a72a.png"
}

foreach ($entry in $pairs.GetEnumerator()) {
  $sourcePath = Join-Path $SourceDir $entry.Value
  $source = [System.Drawing.Bitmap]::FromFile($sourcePath)
  try {
    $source.Save(
      (Join-Path $OutputDir "$($entry.Key)-pair.jpg"),
      $jpegCodec,
      $jpegParameters
    )
    $halfWidth = [Math]::Floor($source.Width / 2)
    $mCenter = [Math]::Floor($source.Width * 0.3)
    $lCenter = [Math]::Floor($source.Width * 0.7)
    $mStart = [Math]::Max(0, [Math]::Min($source.Width - $halfWidth, $mCenter - [Math]::Floor($halfWidth / 2)))
    $lStart = [Math]::Max(0, [Math]::Min($source.Width - $halfWidth, $lCenter - [Math]::Floor($halfWidth / 2)))
    $leftRect = [System.Drawing.Rectangle]::new($mStart, 0, $halfWidth, $source.Height)
    $rightRect = [System.Drawing.Rectangle]::new($lStart, 0, $halfWidth, $source.Height)
    $left = $source.Clone($leftRect, $source.PixelFormat)
    $right = $source.Clone($rightRect, $source.PixelFormat)
    try {
      $left.Save((Join-Path $OutputDir "$($entry.Key)-m-12oz.png"), [System.Drawing.Imaging.ImageFormat]::Png)
      $right.Save((Join-Path $OutputDir "$($entry.Key)-l-16oz.png"), [System.Drawing.Imaging.ImageFormat]::Png)
    }
    finally {
      $left.Dispose()
      $right.Dispose()
    }
  }
  finally {
    $source.Dispose()
  }
}

$singles = [ordered]@{
  "ca_phe_da-m-12oz.png" = "exec-88a174e5-846f-473b-b2b4-cd56c15d8589.png"
  "ca_phe_da-l-16oz.png" = "exec-d1e73a4a-cac6-4082-9f8b-4833e43756ef.png"
  "sua_bap-chai.png" = "exec-aafb1104-de8d-4dcd-b0d4-2e880c86d46d.png"
  "tra_da.png" = "exec-17b08512-43b4-401d-ad18-fe5172706896.png"
  "ca_phe_goi-250g.png" = "exec-379b5688-a8ee-402c-bfa2-6114bf1ec3e8.png"
  "ca_phe_goi-500g.png" = "exec-5a108ee9-febe-4cad-b7cb-3279c624b9d9.png"
}

foreach ($entry in $singles.GetEnumerator()) {
  Copy-Item -LiteralPath (Join-Path $SourceDir $entry.Value) -Destination (Join-Path $OutputDir $entry.Key) -Force
}

$jpegParameters.Dispose()
Write-Output "Created $($pairs.Count * 3 + $singles.Count) menu images in $OutputDir"
