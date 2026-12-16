// Drone Arena 3D — desktop shell
// Developed by software engineer Ismail MOUYAHADA
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

const CREDIT_FR = "Développé par l'ingénieur logiciel Ismail MOUYAHADA";
app.setName('Drone Arena 3D');
app.setAboutPanelOptions({
  applicationName: 'Drone Arena 3D',
  applicationVersion: app.getVersion(),
  copyright: '© 2026 Ismail MOUYAHADA',
  credits: CREDIT_FR,
  authors: ['Ismail MOUYAHADA'],
  website: 'https://github.com/ghostland-dev',
  iconPath: path.join(__dirname, 'build', 'icon.png')
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 800, minHeight: 500,
    title: 'Drone Arena 3D — ' + CREDIT_FR,
    backgroundColor: '#050a14',
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon.png'),
    show: false,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false }
  });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.on('page-title-updated', e => e.preventDefault());
  // Keep the game self-contained: links open in the user's browser, nothing navigates away.
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file://')) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); } });
  // F11 toggles full screen, F12 is disabled in the shipped game.
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  win.loadFile(path.join(__dirname, 'game', 'index.html'));
}

const isMac = process.platform === 'darwin';
Menu.setApplicationMenu(isMac ? Menu.buildFromTemplate([
  { label: 'Drone Arena 3D', submenu: [
    { role: 'about', label: 'À propos de Drone Arena 3D' }, { type: 'separator' },
    { role: 'togglefullscreen', label: 'Plein écran' }, { type: 'separator' },
    { role: 'hide' }, { role: 'quit', label: 'Quitter Drone Arena 3D' } ] },
  { role: 'windowMenu' }
]) : null);

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (!isMac) app.quit(); });
