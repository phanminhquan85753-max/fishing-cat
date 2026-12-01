# 桌面钓鱼猫 🐾

Windows 桌面透明悬浮宠物，提供猫咪拖动互动、自动钓鱼、20 种鱼类图鉴和可调猫咪大小。

## 下载安装（普通用户）

到 [Releases](https://github.com/phanminhquan85753-max/fishing-cat/releases/latest) 下载 `FishingCat-Setup-x.x.x.exe`，双击安装即可，安装时可自选目录，并自动创建桌面和开始菜单快捷方式。

- 系统要求：Windows 10 / 11（64 位）
- 首次运行若提示“未知发布者”，点「更多信息」→「仍要运行」

## 开发运行

需要 Node.js 20 或更高版本：

```bash
npm install
npm start
```

## 制作 Windows 安装包

```bash
npm install
npm run dist
```

产物为 `release/FishingCat-Setup-<版本>.exe`（NSIS 安装包），应用图标取自 `build/icon.ico`。

在 Linux 上交叉打包 Windows 安装包需先安装 wine（`wine64` + `wine32`，并启用 i386 架构），建议设置镜像加速：

```bash
export ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
export ELECTRON_BUILDER_BINARIES_MIRROR="https://npmmirror.com/mirrors/electron-builder-binaries/"
npm run dist
```

## 使用

- 拖动猫咪可将它移动到窗口场景内的位置，位置会自动保存。
- 点击猫咪互动；“开始钓鱼”后，在鱼上钩时点击“快收竿”。
- 鱼类图鉴现有 20 种鱼类，收藏进度和钓鱼总数自动保存在本机。
- 点击顶部齿轮，可将猫咪大小调整为 60%–150%，也可恢复默认大小。
- 顶部按钮可打开图鉴、最小化或退出。

## 技术

Electron + 原生 HTML/CSS/JavaScript。窗口透明、无边框且始终置顶；Electron preload 使用 context isolation 暴露最小化和退出操作。

## 开源协议

MIT License
