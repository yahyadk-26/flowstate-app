@echo off
title FlowState - Build Portable EXE for USB
color 0B
echo.
echo  ============================================
echo   FlowState - Building Portable EXE for USB
echo  ============================================
echo.
echo  This will create a single .exe you can drop
echo  onto any USB and run on any Windows PC.
echo.
echo  Building Vite + Electron bundle...
echo.
call npm run dist
echo.
if %ERRORLEVEL% NEQ 0 (
  color 0C
  echo  BUILD FAILED. Check errors above.
  pause
  exit /b 1
)
echo.
echo  ============================================
echo   SUCCESS!
echo  ============================================
echo.
echo  Your portable exe is at:
echo  release\FlowState-Portable.exe
echo.
echo  Copy that ONE FILE to your USB drive.
echo  Double-click it on any Windows 10/11 PC.
echo  No installation needed!
echo.
pause
