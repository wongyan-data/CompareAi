@echo off
chcp 65001 >nul
title PriceAI 一键启动服务与采集
echo ===================================================
echo             PriceAI 一键服务与采集启动工具           
echo ===================================================
echo.

:: 1. 启动网页开发服务器 (Next.js)
echo 正在后台启动 Next.js 网页服务器 (端口 3000)...
start "PriceAI Web Server" cmd /k "npm run dev"

:: 2. 等待几秒钟，确保 Web 接口能成功响应采集脚本
echo 等待 Web 服务器就绪中...
timeout /t 5 >nul

:: 3. 运行数据全量采集
echo.
echo ===================================================
echo 正在全自动抓取最新价格并写入您的 Supabase 数据库...
echo ===================================================
echo.

echo [1/2] 正在采集卡网商户价格信息...
call npm run collect:prices -- --all --post

echo.
echo [2/2] 正在采集 API 中转站价格与倍率...
call npm run collect:api-transit -- --all --post

echo.
echo ===================================================
echo 所有数据抓取及同步工作已全部完成！
echo.
echo 网页服务仍在后台稳定运行中，您现在可以直接在浏览器打开：
echo 👉 http://localhost:3000
echo ===================================================
echo.
pause
