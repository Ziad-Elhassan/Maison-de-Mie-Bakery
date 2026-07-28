Add-Type -AssemblyName System.Drawing

function Compress-Image($inPath, $outPath, $maxWidth, $quality) {
    $img = [System.Drawing.Image]::FromFile($inPath)
    $ratio = $maxWidth / $img.Width
    if ($ratio -gt 1) { $ratio = 1 }
    $newW = [int]($img.Width * $ratio)
    $newH = [int]($img.Height * $ratio)

    $bmp = New-Object System.Drawing.Bitmap($newW, $newH)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($img, 0, 0, $newW, $newH)
    $g.Dispose()
    $img.Dispose()

    $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [int64]$quality)
    $bmp.Save($outPath, $jpegCodec, $encParams)
    $bmp.Dispose()
}

$dir = 'E:\كورسات\برمجة\مشاريع\Bakery\src\assets\products\'
Compress-Image "$($dir)brioche.png" "$($dir)brioche.jpg" 900 78
Compress-Image "$($dir)rye.png" "$($dir)rye.jpg" 900 78
Compress-Image "$($dir)baguette.png" "$($dir)baguette.jpg" 900 78
Compress-Image "$($dir)croissant.png" "$($dir)croissant.jpg" 900 78

Remove-Item "$($dir)brioche.png" -Force
Remove-Item "$($dir)rye.png" -Force
Remove-Item "$($dir)baguette.png" -Force
Remove-Item "$($dir)croissant.png" -Force

Write-Output "COMPRESSED"
