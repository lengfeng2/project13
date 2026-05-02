const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  onShortcut: (callback) => {
    ipcRenderer.on('shortcut', (_event, action) => callback(action))
  },
  toggleMiniPlayer: () => {
    ipcRenderer.send('toggle-mini-player')
  },
  showMainWindow: () => {
    ipcRenderer.send('show-main-window')
  }
})
