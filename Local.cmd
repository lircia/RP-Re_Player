@echo off
setlocal
pushd "%~dp0" || exit /b 1
set "IP=192.168.0.104"

where node.exe >nul 2>&1 || goto :missing
where npm.cmd >nul 2>&1 || goto :missing

if not exist "node_modules\.bin\astro.cmd" goto :install
if not exist "node_modules\wrangler\bin\wrangler.js" goto :install
if not exist "node_modules\@astrojs\cloudflare\package.json" goto :install
if not exist "node_modules\@lucide\astro\package.json" goto :install
if not exist "node_modules\ebml\package.json" goto :install
if not exist "node_modules\jassub\package.json" goto :install
if not exist "node_modules\movi-player\package.json" goto :install
if not exist "node_modules\playsvideo\package.json" goto :install
goto :run

:install
echo Installing required Local dependencies...
call npm.cmd ci --omit=dev --no-audit --no-fund
if errorlevel 1 goto :failed

:run
echo Starting RP Local at http://%IP%:12067
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\stop-local.ps1"
if errorlevel 1 goto :failed

powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\clean-dist.ps1"
if errorlevel 1 goto :failed

call npm.cmd run build:local
if errorlevel 1 goto :failed

node scripts\local.mjs "%IP%"
if errorlevel 1 goto :failed
popd
exit /b 0

:missing
echo Install Node.js 24 LTS and make sure node.exe and npm.cmd are on PATH.
goto :failed

:failed
echo.
echo Re Player Local failed to start.
popd
pause
exit /b 1
