$WshShell = New-Object -ComObject WScript.Shell
$DesktopPath = [System.Environment]::GetFolderPath([System.Environment+SpecialFolder]::Desktop)
$ShortcutPath = Join-Path -Path $DesktopPath -ChildPath "FlowState.lnk"

$TargetBatch = "C:\Users\yahya\.gemini\antigravity\scratch\flow-app\launch-flow.bat"
$WorkingDirectory = "C:\Users\yahya\.gemini\antigravity\scratch\flow-app"

$Shortcut = $WshShell.CreateShortcut($ShortcutPath)
$Shortcut.TargetPath = $TargetBatch
$Shortcut.WorkingDirectory = $WorkingDirectory
$Shortcut.Description = "FlowState - Fullscreen Ambient Focus Workspace"
$Shortcut.WindowStyle = 7 # Minimized cmd window
$Shortcut.Save()

Write-Host "Created FlowState shortcut on Desktop: $ShortcutPath"
