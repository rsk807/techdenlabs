# PowerShell script to start the Technical Hub server
$env:PATH = "$PSScriptRoot\.node\node-v20.15.0-win-x64;$env:PATH"
Write-Host "Launching Technical Hub Dev Server..." -ForegroundColor Cyan
npm run dev
