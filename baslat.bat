@echo off
chcp 65001 >nul
title Yarinin Mimarlari - Yerel Sunucu
echo ========================================================
echo   Yarinin Mimarlari Yerel Gelistirme Sunucusu
echo ========================================================
echo.
echo Tarayici aciliyor...
start http://localhost:8000/editor/
echo Sunucu calisiyor (Durdurmak icin bu pencereyi kapatabilirsiniz).
echo.
python server.py 8000
pause
