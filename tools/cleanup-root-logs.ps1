# This script moves root-level .log files into runtime/logs.
# It keeps the project root cleaner without touching source files.

param(
    # Project root defaults to parent folder of this script folder.
    [string]$RootPath = (Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) "..")
)

# Normalize path to absolute form.
$RootPath = [System.IO.Path]::GetFullPath($RootPath)

# Define the target logs directory.
$TargetLogDirectory = Join-Path $RootPath "runtime\logs"

# Ensure target directory exists.
if (-not (Test-Path -LiteralPath $TargetLogDirectory)) {
    New-Item -ItemType Directory -Force -Path $TargetLogDirectory | Out-Null
}

function Move-RootLogFiles {
    param(
        [string]$ProjectRoot,
        [string]$LogDirectory
    )

    # Only pick .log files in root, not recursive.
    $rootLogFiles = Get-ChildItem -LiteralPath $ProjectRoot -File -Filter "*.log" -ErrorAction SilentlyContinue

    if (-not $rootLogFiles -or $rootLogFiles.Count -eq 0) {
        Write-Host "No root-level .log files to move."
        return
    }

    # Track moved and locked files for summary output.
    $movedFileNames = @()
    $lockedFileNames = @()

    foreach ($logFile in $rootLogFiles) {
        try {
            Move-Item -LiteralPath $logFile.FullName -Destination $LogDirectory -Force -ErrorAction Stop
            $movedFileNames += $logFile.Name
        }
        catch {
            $lockedFileNames += $logFile.Name
        }
    }

    if ($movedFileNames.Count -gt 0) {
        Write-Host "Moved files:"
        $movedFileNames | ForEach-Object { Write-Host "  - $_" }
    }

    if ($lockedFileNames.Count -gt 0) {
        Write-Host "Locked files (not moved):"
        $lockedFileNames | ForEach-Object { Write-Host "  - $_" }
    }
}

Move-RootLogFiles -ProjectRoot $RootPath -LogDirectory $TargetLogDirectory

