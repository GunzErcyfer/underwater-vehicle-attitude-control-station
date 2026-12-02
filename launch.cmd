@echo off
setlocal
chcp 65001 >nul
set "PYTHONUTF8=1"
set "APP=%~dp0control_station.py"
if not exist "%APP%" goto source_error

set "LOCAL_PYTHON=%LOCALAPPDATA%\Programs\Python\Python314\python.exe"
if exist "%LOCAL_PYTHON%" (
    "%LOCAL_PYTHON%" "%APP%" --install-deps %*
    goto result
)

py -3 -c "import sys; sys.exit(sys.version_info < (3, 10))" >nul 2>&1
if not errorlevel 1 (
    py -3 "%APP%" --install-deps %*
    goto result
)

python -c "import sys; sys.exit(sys.version_info < (3, 10))" >nul 2>&1
if not errorlevel 1 (
    python "%APP%" --install-deps %*
    goto result
)

echo Python 3.10 or later is required. Install Python and try again.
goto failed

:result
if not errorlevel 1 exit /b 0
echo Startup failed. See the error above.
goto failed

:source_error
echo Keep launch.cmd and control_station.py in the same folder.

:failed
pause
exit /b 1
