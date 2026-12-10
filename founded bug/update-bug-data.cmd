@echo off
setlocal
cd /d "%~dp0"

rem Test interpreters, because Windows Store aliases can exist without Python.
py -3 -c "import sys; assert sys.version_info >= (3, 9)" >nul 2>nul
if not errorlevel 1 (
  py -3 update-bug-data.py %*
  goto finished
)
python -c "import sys; assert sys.version_info >= (3, 9)" >nul 2>nul
if not errorlevel 1 (
  python update-bug-data.py %*
  goto finished
)
set "SEDS_BUNDLED_PYTHON=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"
if exist "%SEDS_BUNDLED_PYTHON%" (
  "%SEDS_BUNDLED_PYTHON%" update-bug-data.py %*
  goto finished
)
echo Python 3.9 or later was not found. Install Python or run update-bug-data.py with your Python environment.
set "SEDS_EXIT_CODE=1"
goto done

:finished
set "SEDS_EXIT_CODE=%errorlevel%"
if not "%SEDS_EXIT_CODE%"=="0" echo Update failed. Previous valid data was retained if workbook validation failed.

:done
if not defined SEDS_NO_PAUSE pause
exit /b %SEDS_EXIT_CODE%
