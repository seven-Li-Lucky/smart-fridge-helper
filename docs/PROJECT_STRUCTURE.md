# 项目结构说明（已分类整理）

## 1) 页面入口
- `index.html`：首页入口（保持在根目录，便于直接打开）
- `pages/recipes.html`：菜谱页

## 2) 样式文件
- `assets/css/style.css`：首页与通用样式
- `assets/css/recipes.css`：菜谱页样式

## 3) 脚本文件
- `assets/js/script.js`：主业务逻辑（库存、推荐、localStorage 等）
- `assets/js/recipes-page.js`：菜谱页增强逻辑

## 4) 工具脚本
- `tools/start-local-link.ps1`：本地静态服务脚本
- `tools/cloudflared.exe`：公网隧道工具
- `tools/cleanup-root-logs.ps1`：将根目录 `.log` 归档到 `runtime/logs/`
- `启动网页分享.bat`：一键启动入口（已适配新目录）

## 5) 运行产物
- `runtime/logs/`：历史日志文件
- `runtime/archive/`：临时归档目录

## 6) 仍在根目录的日志
以下日志文件可能被正在运行的进程占用，因此暂时无法移动：
- `cloudflared-8090-err.log`
- `cloudflared-8090-out.log`
- `local-server-8090-err.log`
- `local-server-8090-out.log`
- `pinggy-err.log`
- `pinggy-out.log`

停止相关进程后可手动移动到 `runtime/logs/`，或运行：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\tools\cleanup-root-logs.ps1
```
