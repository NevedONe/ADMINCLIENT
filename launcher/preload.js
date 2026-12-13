const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('admin', {
  launch: (name, version, mode) => ipcRenderer.invoke('launch', name, version, mode),
  msLogin: () => ipcRenderer.invoke('ms-login'),
  msLogout: () => ipcRenderer.invoke('ms-logout'),
  getSession: () => ipcRenderer.invoke('get-session'),
  openUrl: (url) => ipcRenderer.invoke('open-url', url),
  modsSources: () => ipcRenderer.invoke('mods-sources'),
  modsSearch: (source, query, version) => ipcRenderer.invoke('mods-search', source, query, version),
  modsInstall: (source, id, version) => ipcRenderer.invoke('mods-install', source, id, version),
  modsInstalled: () => ipcRenderer.invoke('mods-installed'),
  modsRemove: (file) => ipcRenderer.invoke('mods-remove', file),
  onLog: (cb) => ipcRenderer.on('launcher-log', (_e, line) => cb(line)),
  onProgress: (cb) => ipcRenderer.on('launcher-progress', (_e, p) => cb(p)),
  onExit: (cb) => ipcRenderer.on('launcher-exit', (_e, code) => cb(code))
});
