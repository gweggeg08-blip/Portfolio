$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
node build.cjs
if ($LASTEXITCODE -ne 0) { throw 'Build failed' }
$edge = Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'
if (!(Test-Path $edge)) { throw 'Microsoft Edge was not found' }
$root = (Get-Location).Path
$outDir = Join-Path $root 'assets\presentation'
New-Item -ItemType Directory -Path $outDir -Force | Out-Null
$base = Join-Path $env:LOCALAPPDATA 'Temp\opencode'
New-Item -ItemType Directory -Path $base -Force | Out-Null
Add-Type -AssemblyName System.Drawing
foreach ($page in 'index','resume','education','career','achievements') {
    $temp = Join-Path $base ([guid]::NewGuid().ToString())
    New-Item -ItemType Directory -Path $temp | Out-Null
    try {
        $png = Join-Path $temp "$page.png"
        $url = ([uri](Join-Path $root "$page.html")).AbsoluteUri
        $common = @('--headless=new','--disable-gpu','--no-first-run','--hide-scrollbars','--force-device-scale-factor=1',('--user-data-dir="' + $temp + '\browser"'))
        Start-Process -FilePath $edge -ArgumentList ($common + @('--window-size=1280,800','--virtual-time-budget=3000',('--screenshot="' + $png + '"'),$url)) -Wait -WindowStyle Hidden
        if (!(Test-Path $png)) { throw "Screenshot failed: $page" }
        $image = [System.Drawing.Image]::FromFile($png)
        try { $image.Save((Join-Path $outDir "$page.jpg"), [System.Drawing.Imaging.ImageFormat]::Jpeg) }
        finally { $image.Dispose() }
    } finally { Remove-Item -LiteralPath $temp -Recurse -Force -ErrorAction SilentlyContinue }
}
$portrait = Join-Path $root 'assets\portrait.jpg'
if (Test-Path $portrait) {
    $src = [System.Drawing.Image]::FromFile($portrait)
    $square = New-Object System.Drawing.Bitmap 680, 680
    $bmp = New-Object System.Drawing.Bitmap 680, 680, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    try {
        $sg = [System.Drawing.Graphics]::FromImage($square)
        try { $sg.DrawImage($src, (New-Object System.Drawing.Rectangle 0, 0, 680, 680), (New-Object System.Drawing.Rectangle 75, 75, 874, 874), [System.Drawing.GraphicsUnit]::Pixel) }
        finally { $sg.Dispose() }
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        try {
            $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
            $g.Clear([System.Drawing.Color]::Transparent)
            $path = New-Object System.Drawing.Drawing2D.GraphicsPath
            $path.AddEllipse(0, 0, 680, 680)
            $brush = New-Object System.Drawing.TextureBrush($square, (New-Object System.Drawing.Rectangle 0, 0, 680, 680))
            $g.FillPath($brush, $path)
            $brush.Dispose()
            $path.Dispose()
        } finally { $g.Dispose() }
        $bmp.Save((Join-Path $outDir 'portrait-round.png'), [System.Drawing.Imaging.ImageFormat]::Png)
    } finally { $bmp.Dispose(); $square.Dispose(); $src.Dispose() }
}
