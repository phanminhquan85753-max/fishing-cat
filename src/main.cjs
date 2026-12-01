const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
let window;
function createWindow() {
  window = new BrowserWindow({
    width: 580, height: 470, minWidth: 580, maxWidth: 580, minHeight: 470, maxHeight: 470,
    show: false, frame: false, transparent: true, backgroundColor: '#00000000', resizable: false,
    maximizable: false, fullscreenable: false, alwaysOnTop: true, hasShadow: false,
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  window.loadFile(path.join(__dirname, 'index.html'));
  window.once('ready-to-show', () => { window.show(); window.setAlwaysOnTop(true, 'floating'); });
  window.on('closed', () => { window = null; });
}
app.whenReady().then(createWindow);
ipcMain.on('window:close', () => app.quit());
ipcMain.on('window:minimize', () => window?.minimize());
app.on('window-all-closed', () => app.quit());
