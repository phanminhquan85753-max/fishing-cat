const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktopCat', {
  close: () => ipcRenderer.send('window:close'),
  minimize: () => ipcRenderer.send('window:minimize')
});
