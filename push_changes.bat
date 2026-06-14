@echo off
:: push_changes.bat – commit and push all local changes to GitHub

rem Ensure we are in the repository rootcd "c:/Users/Narendra/OneDrive/Desktop/AI Food quality tester"

rem Stage all changes (new, modified, deleted)ngit add -A

rem Create a commit – ask user for a message if none provided
set /p COMMIT_MSG=Enter commit message: 
if "%COMMIT_MSG%"=="" set COMMIT_MSG=Update code

git commit -m "%COMMIT_MSG%"

rem Push to the remote 'origin' (default branch is master)
git push origin master

echo.
echo Push completed.
pause
