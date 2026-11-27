@echo off
title Push FlowState to GitHub
color 0A
echo ====================================================
echo   Pushing FlowState to GitHub: yahyadk-26/flowstate-app
echo ====================================================
echo.
cd /d "C:\Users\yahya\.gemini\antigravity\scratch\flow-app"
git push -u origin main
echo.
if %ERRORLEVEL% EQU 0 (
    echo ====================================================
    echo   SUCCESS! Your code is now live on GitHub.
    echo ====================================================
) else (
    echo.
    echo Failed to push. If a login window appeared, please complete it and run this script again.
)
echo.
pause
