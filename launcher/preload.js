const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('admin', {
  launch: (name, version) => ipcRenderer.invoke('launch', name, version),
  onLog: (cb) => ipcRenderer.on('launcher-log', (_e, line) => cb(line)),
  onProgress: (cb) => ipcRenderer.on('launcher-progress', (_e, p) => cb(p)),
  onExit: (cb) => ipcRenderer.on('launcher-exit', (_e, code) => cb(code))
});
