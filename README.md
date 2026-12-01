# 桌面钓鱼猫 🐾

Windows 桌面透明悬浮宠物，提供猫咪拖动互动、自动钓鱼、20 种鱼类图鉴和可调猫咪大小。

## 开发运行
需要 Node.js 20 或更高版本：

```bash
npm install
npm start
```

## 制作 Windows 安装包
在 Windows 电脑或 Windows CI 环境中运行：

```bash
npm install
npm run dist
```

安装程序位于 `release/` 目录，可选择安装目录，并创建桌面和开始菜单快捷方式。

## 使用
- 拖动猫咪可将它移动到窗口场景内的位置，位置会自动保存。
- 点击猫咪互动；“开始钓鱼”后，在鱼上钩时点击“快收竿”。
- 鱼类图鉴现有 20 种鱼类，收藏进度和钓鱼总数自动保存在本机。
- 点击顶部齿轮，可将猫咪大小调整为 60%–150%，也可恢复默认大小。
- 顶部按钮可打开图鉴、最小化或退出。

## 技术
Electron + 原生 HTML/CSS/JavaScript。窗口透明、无边框且始终置顶；Electron preload 使用 context isolation 暴露最小化和退出操作。
