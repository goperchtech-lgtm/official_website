# Push this project to: git@github.com:goperchtech-lgtm/official_website.git
# Requires: Git for Windows (https://git-scm.com/download/win)
# First time: set your name/email once:
#   git config --global user.name "Your Name"
#   git config --global user.email "you@example.com"
# Auth: SSH key added to GitHub (https://github.com/settings/keys)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$gitCandidates = @(
    "git",
    "$env:ProgramFiles\Git\bin\git.exe",
    "$env:ProgramFiles\Git\cmd\git.exe",
    "${env:ProgramFiles(x86)}\Git\bin\git.exe"
)

$git = $null
foreach ($c in $gitCandidates) {
    if ($c -eq "git") {
        try {
            $null = Get-Command git -ErrorAction Stop
            $git = "git"
            break
        } catch { }
    } elseif (Test-Path $c) {
        $git = $c
        break
    }
}

if (-not $git) {
    Write-Host "Git was not found. Install Git, then run this script again:" -ForegroundColor Yellow
    Write-Host "  https://git-scm.com/download/win" -ForegroundColor Cyan
    exit 1
}

$origin = "git@github.com:goperchtech-lgtm/official_website.git"

if (-not (Test-Path ".git")) {
    & $git init
}

& $git add -A
& $git status
$pending = & $git status --porcelain
if ($pending) {
    & $git commit -m "Initial commit: Goperch official website"
}

& $git branch -M main
& $git remote remove origin 2>$null
& $git remote add origin $origin
Write-Host "Pushing to $origin ..." -ForegroundColor Green
& $git push -u origin main
