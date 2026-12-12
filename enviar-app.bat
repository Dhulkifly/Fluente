@echo off
cd /d "%~dp0"
if exist fluenteapp.yml move /y fluenteapp.yml .github\workflows\fluenteapp.yml
git add -A
git commit -m "Fluente app unica"
git pull --no-rebase --no-edit origin main
git push
echo.
echo Pronto! A app unica esta a ser compilada no GitHub.
timeout /t 8
