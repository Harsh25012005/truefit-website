@echo off
rem Saves the current emulator screen to website\screens-raw\<name>.png
rem Usage: capture.cmd home
if "%~1"=="" (
  echo Usage: capture.cmd ^<name^>
  exit /b 1
)
set "ADB=%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe"
set "OUT=%~dp0..\screens-raw"
if not exist "%OUT%" mkdir "%OUT%"
"%ADB%" shell screencap -p /sdcard/capture.png
"%ADB%" pull /sdcard/capture.png "%OUT%\%~1.png"
"%ADB%" shell rm /sdcard/capture.png
