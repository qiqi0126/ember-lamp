@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 雾港残灯 - Ember Lamp
if not exist "dist\index.html" (
  node node_modules\vite\bin\vite.js build
  if errorlevel 1 goto fail
)
node launch.mjs
if not errorlevel 1 exit /b 0
:fail
echo 游戏未启动，请检查上方错误提示。
pause
