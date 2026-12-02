# Renders the brand SVGs to PNG with headless Chrome: .\brand\render.ps1
$ErrorActionPreference = 'Continue'  # Chrome prints progress on stderr
$chrome = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
$brand = $PSScriptRoot
$root = Split-Path $brand -Parent
$res = Join-Path $root 'android\app\src\main\res'
$tmp = Join-Path $env:TEMP 'mp-render-profile'

function Render($svg, $out, $w, $h) {
  New-Item -ItemType Directory -Force (Split-Path $out -Parent) | Out-Null
  $url = 'file:///' + ((Join-Path $brand $svg) -replace '\\', '/')
  # Chrome mis-renders tiny windows, so render a large window and scale it with the device scale factor.
  $base = [Math]::Max(512, $w)
  $scale = [string]::Format([Globalization.CultureInfo]::InvariantCulture, '{0:0.######}', $w / $base)
  $bh = [int][Math]::Round($h * $base / $w)
  Remove-Item $out -ErrorAction SilentlyContinue
  & $chrome --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$tmp" --force-device-scale-factor=$scale `
    --default-background-color=00000000 --window-size="$base,$bh" --screenshot="$out" $url 2>&1 | Out-Null
  if (-not (Test-Path $out)) { throw "render failed: $out" }
  Write-Output ("{0,-60} {1}x{2}" -f $out.Replace($root + '\', ''), $w, $h)
}

# Google Play listing
Render 'icon-full.svg'       (Join-Path $root 'store\icon-512.png') 512 512
Render 'feature-graphic.svg' (Join-Path $root 'store\feature-graphic-1024x500.png') 1024 500

# Web app (PWA)
Render 'logo-6.svg'    (Join-Path $root 'icons\icon-192.png') 192 192
Render 'logo-6.svg'    (Join-Path $root 'icons\icon-512.png') 512 512
Render 'icon-full.svg' (Join-Path $root 'icons\maskable-512.png') 512 512

# Android adaptive-icon foreground (108dp at each density)
$sizes = @{ 'mdpi' = 108; 'hdpi' = 162; 'xhdpi' = 216; 'xxhdpi' = 324; 'xxxhdpi' = 432 }
foreach ($d in $sizes.Keys) {
  Render 'icon-fg.svg' (Join-Path $res "mipmap-$d\ic_launcher_foreground.png") $sizes[$d] $sizes[$d]
}
