@echo off
echo ====================================
echo 模拟面试AI系统 - 启动脚本
echo ====================================
echo.

echo [1/4] 检查环境...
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

echo [2/4] 安装后端依赖...
cd backend
if not exist "node_modules" (
    call npm install
    if %errorlevel% neq 0 (
        echo 错误: 后端依赖安装失败
        pause
        exit /b 1
    )
) else (
    echo 后端依赖已安装，跳过
)
echo.

echo [3/4] 检查环境变量配置...
if not exist ".env" (
    echo 警告: 未找到 .env 文件
    echo 正在从 .env.example 创建 .env 文件...
    copy .env.example .env >nul
    echo 请编辑 backend\.env 文件，配置 OPENAI_API_KEY
    echo.
    pause
)
echo.

echo [4/4] 启动后端服务...
echo 后端服务将在 http://localhost:3001 启动
echo 按 Ctrl+C 停止服务
echo.
call npm run dev
