@echo off
cd /d "%~dp0"
move /y build.yml .github\workflows\build.yml
git add -A
git commit -m "Corrigir compilacao"
git push
echo.
echo Pronto! A compilacao recomecou no GitHub.
timeout /t 8
