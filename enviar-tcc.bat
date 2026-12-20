@echo off
cd /d "%~dp0"
if exist tcc.yml move /y tcc.yml .github\workflows\tcc.yml
git add -A
git commit -m "TCC Cheias"
git pull --no-rebase --no-edit origin main
git push
echo.
echo Pronto! A app do TCC esta a ser compilada no GitHub.
timeout /t 8
