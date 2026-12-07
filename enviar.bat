@echo off
cd /d "%~dp0"
if exist build.yml (
  mkdir .github\workflows 2>nul
  move /y build.yml .github\workflows\build.yml
)
git init
git add .
git commit -m "Fluente APK"
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/Dhulkifly/Fluente.git
git pull origin main --allow-unrelated-histories --no-edit --no-rebase
git push -u origin main
echo.
echo Pronto! Abre https://github.com/Dhulkifly/Fluente/actions
pause
