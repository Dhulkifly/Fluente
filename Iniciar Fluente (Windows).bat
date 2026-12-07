@echo off
title Fluente - Ingles B1 a C2
cd /d "%~dp0"
where py >nul 2>nul && (py server.py & goto :eof)
where python >nul 2>nul && (python server.py & goto :eof)
echo.
echo  O Python nao esta instalado.
echo  Instala em https://www.python.org/downloads/  (marca "Add Python to PATH")
echo  e depois volta a abrir este ficheiro.
echo.
pause
