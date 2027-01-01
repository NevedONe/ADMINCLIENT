const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('launcher', {
  launch: (name, version) => ipcRenderer.invoke('launch', name, version),
  openWebsite: () => ipcRenderer.invoke('open-website'),
  skinGet: () => ipcRenderer.invoke('skin-get'),
  skinPick: () => ipcRenderer.invoke('skin-pick'),
  skinClear: () => ipcRenderer.invoke('skin-clear'),
  skinFetch: (name) => ipcRenderer.invoke('skin-fetch', name),
  onLog: (callback) => ipcRenderer.on('launcher-log', (_event, message) => callback(message)),
  onProgress: (callback) => ipcRenderer.on('launcher-progress', (_event, value) => callback(value)),
  onExit: (callback) => ipcRenderer.on('launcher-exit', (_event, code) => callback(code))
});
