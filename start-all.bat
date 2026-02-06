@echo off
echo ====================================
echo 模拟面试AI系统 - 一键启动脚本
echo ====================================
echo.

echo [1/2] 正在启动后端服务...
start "后端服务" cmd /k "cd /d %~dp0backend && npm run dev"

echo 等待后端服务启动...
timeout /t 5 /nobreak >nul

echo.
echo [2/2] 正在启动前端服务...
start "前端服务" cmd /k "cd /d %~dp0 && npm start"

echo.
echo ====================================
echo 启动完成！
echo ====================================
echo.
echo 后端服务: http://localhost:3004
echo 前端服务: http://localhost:3000
echo.
echo 请在浏览器中访问: http://localhost:3000
echo.
echo 按任意键关闭此窗口（前后端服务将继续运行）...
pause >nul
