@echo off
rem Captures the app screens one by one, waiting for you to open each screen first.

echo.
echo [1 of 8] On the emulator, open the HOME tab.
pause
call "%~dp0capture.cmd" home

echo.
echo [2 of 8] Open the ORDERS tab.
pause
call "%~dp0capture.cmd" orders

echo.
echo [3 of 8] Tap one order to open its DETAILS, for example O-3.
pause
call "%~dp0capture.cmd" order-detail

echo.
echo [4 of 8] Go back and tap + to open the NEW ORDER screen.
pause
call "%~dp0capture.cmd" new-order

echo.
echo [5 of 8] Open a client's MEASUREMENTS.
pause
call "%~dp0capture.cmd" measurements

echo.
echo [6 of 8] Open NOTIFICATIONS.
pause
call "%~dp0capture.cmd" notifications

echo.
echo [7 of 8] Open STAFF.
pause
call "%~dp0capture.cmd" staff

echo.
echo [8 of 8] Open REVENUE or reports.
pause
call "%~dp0capture.cmd" revenue

echo.
echo Done. The screenshots are in website\screens-raw
