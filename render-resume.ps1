$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
node build.cjs
if ($LASTEXITCODE -ne 0) { throw 'Build failed' }
$edge = Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'
if (!(Test-Path $edge)) { throw 'Microsoft Edge was not found' }
$asset = (Resolve-Path assets).Path
$url = ([uri](Join-Path $asset 'resume-source.html')).AbsoluteUri
$base = Join-Path $env:LOCALAPPDATA 'Temp\opencode'
New-Item -ItemType Directory -Path $base -Force | Out-Null
$temp = Join-Path $base ([guid]::NewGuid().ToString())
New-Item -ItemType Directory -Path $temp | Out-Null
try {
    $pdf = Join-Path $temp 'resume.pdf'
    $png = Join-Path $temp 'resume.png'
    $common = @('--headless=new','--disable-gpu','--no-first-run','--force-device-scale-factor=1',('--user-data-dir="' + $temp + '\browser"'))
    Start-Process -FilePath $edge -ArgumentList ($common + @('--no-pdf-header-footer',('--print-to-pdf="' + $pdf + '"'),$url)) -Wait -WindowStyle Hidden
    Start-Process -FilePath $edge -ArgumentList ($common + @('--hide-scrollbars','--window-size=794,1123',('--screenshot="' + $png + '"'),$url)) -Wait -WindowStyle Hidden
    if (!(Test-Path $pdf) -or !(Test-Path $png)) { throw 'Resume export failed' }
    Copy-Item -LiteralPath $pdf -Destination (Join-Path $asset 'resume.pdf') -Force
    Add-Type -AssemblyName System.Drawing
    $bitmap = [System.Drawing.Image]::FromFile($png)
    try { $bitmap.Save((Join-Path $asset 'resume.jpg'),[System.Drawing.Imaging.ImageFormat]::Jpeg) }
    finally { $bitmap.Dispose() }
} finally { Remove-Item -LiteralPath $temp -Recurse -Force }
