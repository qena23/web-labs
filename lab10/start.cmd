@echo off
cd /d "%~dp0"
if not exist node_modules\dayjs\package.json call npm.cmd ci --ignore-scripts --no-audit --no-fund
call npm.cmd start
pause
