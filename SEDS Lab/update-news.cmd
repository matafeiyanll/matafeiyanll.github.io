@echo off
setlocal
cd /d "%~dp0"
node -e "if(Number(process.versions.node.split('.')[0])<20)process.exit(1)" >nul 2>nul
if not errorlevel 1 (
  node scripts/update-news.mjs %*
  goto finished
)
set "SEDS_NEWS_NODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if exist "%SEDS_NEWS_NODE%" (
  "%SEDS_NEWS_NODE%" scripts/update-news.mjs %*
  goto finished
)
echo Node.js 20 or later was not found. Please install Node.js.
set "SEDS_EXIT_CODE=1"
goto done
:finished
set "SEDS_EXIT_CODE=%errorlevel%"
:done
if not defined SEDS_NO_PAUSE pause
exit /b %SEDS_EXIT_CODE%
