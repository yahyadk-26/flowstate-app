const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  minimize: () => ipcRenderer.send('window:minimize'),
  toggleFullscreen: () => ipcRenderer.send('window:toggle-fullscreen'),
  togglePip: (enable) => ipcRenderer.send('window:toggle-pip', enable),
  close: () => ipcRenderer.send('window:close'),
  updateShield: (data) => ipcRenderer.send('shield:update', data),
  getDeflections: () => ipcRenderer.invoke('shield:get-deflections'),
  launchWorkspace: (urls) => ipcRenderer.send('workspace:launch', urls),
  isElectron: true,
});
