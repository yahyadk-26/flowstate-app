const { app, BrowserWindow, ipcMain, shell, screen } = require('electron');
const path = require('path');
const fs = require('fs');
const { startBridgeServer, updateBridgeState, getBridgeState } = require('./bridge');

// === HIGH-PERFORMANCE STABLE HARDWARE ACCELERATION ===
// Use stable flags that leverage native DirectX 11 / DirectComposition on Windows
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('disable-gpu-shader-disk-cache');

let mainWindow;
let savedBounds = null;
let wasFullScreenBeforePip = false;

function createWindow() {
  const icoPath = path.join(__dirname, '../public/icon.ico');
  const pngPath = path.join(__dirname, '../public/icon.png');
  const iconFile = fs.existsSync(icoPath) ? icoPath : (fs.existsSync(pngPath) ? pngPath : undefined);

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 280,
    minHeight: 70,
    center: true,
    fullscreen: false,
    autoHideMenuBar: true,
    backgroundColor: '#030306',
    frame: false,
    icon: iconFile,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      backgroundThrottling: false,
    },
  });

  const distPath = path.join(__dirname, '../dist/index.html');
  const isDevMode = process.argv.includes('--dev') || process.env.NODE_ENV === 'development';

  if (isDevMode && !fs.existsSync(distPath)) {
    mainWindow.loadURL('http://localhost:5173');
  } else if (fs.existsSync(distPath)) {
    mainWindow.loadFile(distPath);
  } else {
    mainWindow.loadURL('http://localhost:5173');
  }

  // Handle IPC calls for window management
  ipcMain.on('window:minimize', () => {
    if (mainWindow) mainWindow.minimize();
  });

  ipcMain.on('window:toggle-fullscreen', () => {
    if (mainWindow) {
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
    }
  });

  ipcMain.on('window:close', () => {
    if (mainWindow) mainWindow.close();
  });

  // Always-On-Top Picture-in-Picture Mini HUD (Robust & Smooth)
  ipcMain.on('window:toggle-pip', (event, enable) => {
    if (!mainWindow) return;

    if (enable) {
      wasFullScreenBeforePip = mainWindow.isFullScreen();
      if (wasFullScreenBeforePip) {
        mainWindow.setFullScreen(false);
      }

      savedBounds = mainWindow.getBounds();
      const primaryDisplay = screen.getPrimaryDisplay();
      const { width: screenW } = primaryDisplay.workAreaSize;

      mainWindow.setMinimumSize(280, 70);
      mainWindow.setAlwaysOnTop(true, 'screen-saver');
      mainWindow.setBounds({
        x: Math.round(screenW - 445),
        y: 35,
        width: 425,
        height: 92
      });
    } else {
      mainWindow.setAlwaysOnTop(false);
      mainWindow.setMinimumSize(980, 650);

      if (wasFullScreenBeforePip) {
        mainWindow.setFullScreen(true);
      } else if (savedBounds) {
        mainWindow.setBounds(savedBounds);
      } else {
        mainWindow.setBounds({ width: 1280, height: 820 });
        mainWindow.center();
      }
    }
  });

  // Handle IPC calls for Focus Shield state
  ipcMain.on('shield:update', (event, data) => {
    updateBridgeState(data);
  });

  ipcMain.handle('shield:get-deflections', () => {
    return getBridgeState().deflectedCount;
  });

  // 1-Click Study Workspace Launcher
  ipcMain.on('workspace:launch', (event, urls) => {
    if (Array.isArray(urls)) {
      urls.forEach(url => {
        if (url && typeof url === 'string') {
          shell.openExternal(url);
        }
      });
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  startBridgeServer(5174);
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
