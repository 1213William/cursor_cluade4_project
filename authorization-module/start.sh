#!/bin/bash

# 授权管理系统启动脚本

echo "🚀 启动授权管理系统..."

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 请先安装Node.js"
    exit 1
fi

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ 错误: 请先安装npm"
    exit 1
fi

# 安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖包..."
    npm install
fi

# 启动服务
echo "🌐 启动API服务器..."
echo "前端访问地址: http://localhost:8080"
echo "API服务地址: http://localhost:3000"
echo "按 Ctrl+C 停止服务"

# 同时启动API服务器和静态文件服务器
npm run dev &
API_PID=$!

sleep 2

npm run serve &
STATIC_PID=$!

# 等待用户中断
wait

# 清理进程
echo "🛑 正在停止服务..."
kill $API_PID 2>/dev/null
kill $STATIC_PID 2>/dev/null

echo "✅ 服务已停止"