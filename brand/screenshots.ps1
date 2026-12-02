# Takes Play Store phone screenshots (1080x1920, 9:16) of the running local preview.
# Needs the preview server: node tools/serve.js 8780
# Usage: .\brand\screenshots.ps1 [outDir]
param([string]$Out = (Join-Path (Split-Path $PSScriptRoot -Parent) '..\MisPapeles-PlayStore\4-Screenshots'))
$ErrorActionPreference = 'Continue'
$chrome = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
$tmp = Join-Path $env:TEMP 'mp-shots-profile'
New-Item -ItemType Directory -Force $Out | Out-Null
$Out = (Resolve-Path $Out).Path

$shots = @(
  @('01-home-ar',      'ar', '#/'),
  @('02-renovar-ar',   'ar', '#/t/reg2026'),
  @('03-noticias-ar',  'ar', '#/noticias'),
  @('04-cartas-ar',    'ar', '#/cartas'),
  @('05-tasas-ar',     'ar', '#/tasas'),
  @('06-ccse-ar',      'ar', '#/ccse'),
  @('07-home-es',      'es', '#/'),
  @('08-noticias-es',  'es', '#/noticias')
)
foreach ($s in $shots) {
  $file = Join-Path $Out ($s[0] + '.png')
  Remove-Item $file -ErrorAction SilentlyContinue
  $url = "http://localhost:8780/index.html?demo=$($s[1])$($s[2])"
  & $chrome --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$tmp" --force-device-scale-factor=2 `
    --window-size=540,960 --virtual-time-budget=4000 --screenshot="$file" $url 2>&1 | Out-Null
  if (Test-Path $file) { Write-Output "ok  $($s[0])" } else { Write-Output "FAIL $($s[0])" }
}
