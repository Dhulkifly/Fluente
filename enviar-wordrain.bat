@echo off
cd /d "%~dp0"
if exist wordrain.yml move /y wordrain.yml .github\workflows\wordrain.yml
git add -A
git commit -m "WordRain"
git pull --no-rebase --no-edit origin main
git push
echo.
echo Pronto! O WordRain esta a ser compilado no GitHub.
timeout /t 8
