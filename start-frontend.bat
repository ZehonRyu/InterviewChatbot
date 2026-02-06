@echo off
echo ====================================
echo 模拟面试AI系统 - 启动脚本
echo ====================================
echo.

echo [1/3] 检查环境...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未检测到 Node.js，请先安装 Node.js
    pause
    exit /b 1
)
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未检测到 npm，请先安装 npm
    pause
    exit /b 1
)
echo Node.js 和 npm 已安装
echo.

echo [2/3] 安装前端依赖...
if not exist "node_modules" (
    call npm install
    if %errorlevel% neq 0 (
        echo 错误: 前端依赖安装失败
        pause
        exit /b 1
    )
) else (
    echo 前端依赖已安装，跳过
)
echo.

echo [3/3] 启动前端服务...
echo 前端服务将在 http://localhost:3000 启动
echo 按 Ctrl+C 停止服务
echo.
call npm start
