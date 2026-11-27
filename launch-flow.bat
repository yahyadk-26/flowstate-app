@echo off
title Launching FlowState...
cd /d "%~dp0"
if not exist "dist\index.html" (
    echo Building FlowState for first run...
    call npm run build
)
start "" npx electron .
exit
