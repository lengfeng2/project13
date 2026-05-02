const { app, BrowserWindow, globalShortcut, ipcMain } = require('electron')
const path = require('path')

let mainWindow
let miniWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    frame: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, '../public/icon.png')
  })

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:3000')
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  registerShortcuts()
}

function createMiniWindow() {
  miniWindow = new BrowserWindow({
    width: 300,
    height: 120,
    frame: false,
    resizable: false,
    alwaysOnTop: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  if (process.env.NODE_ENV === 'development') {
    miniWindow.loadURL('http://localhost:3000#/player/mini')
  } else {
    miniWindow.loadFile(path.join(__dirname, '../dist/index.html'), {
      hash: '/player/mini'
    })
  }
}

function registerShortcuts() {
  globalShortcut.register('MediaPlayPause', () => {
    mainWindow.webContents.send('shortcut', 'playPause')
  })

  globalShortcut.register('MediaNextTrack', () => {
    mainWindow.webContents.send('shortcut', 'next')
  })

  globalShortcut.register('MediaPreviousTrack', () => {
    mainWindow.webContents.send('shortcut', 'prev')
  })

  globalShortcut.register('Ctrl+Alt+Up', () => {
    mainWindow.webContents.send('shortcut', 'volumeUp')
  })

  globalShortcut.register('Ctrl+Alt+Down', () => {
    mainWindow.webContents.send('shortcut', 'volumeDown')
  })

  globalShortcut.register('Ctrl+Alt+M', () => {
    mainWindow.webContents.send('shortcut', 'toggleMute')
  })
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('will-quit', () => {
  globalShortcut.unregisterAll()
})

ipcMain.on('toggle-mini-player', () => {
  if (miniWindow && !miniWindow.isDestroyed()) {
    if (miniWindow.isVisible()) {
      miniWindow.hide()
      mainWindow.show()
    } else {
      miniWindow.show()
      mainWindow.hide()
    }
  } else {
    createMiniWindow()
    mainWindow.hide()
  }
})

ipcMain.on('show-main-window', () => {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.show()
  }
  if (miniWindow && !miniWindow.isDestroyed()) {
    miniWindow.hide()
  }
})
