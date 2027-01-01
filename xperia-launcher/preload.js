const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('launcher', {
  launch: (name, version) => ipcRenderer.invoke('launch', name, version),
  openWebsite: () => ipcRenderer.invoke('open-website'),
  onLog: (callback) => ipcRenderer.on('launcher-log', (_event, message) => callback(message)),
  onProgress: (callback) => ipcRenderer.on('launcher-progress', (_event, value) => callback(value)),
  onExit: (callback) => ipcRenderer.on('launcher-exit', (_event, code) => callback(code))
});
