const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        resizable: true,
        backgroundColor: '#f6f8f9',
        title: 'Lista della spesa v1.0.0',
        icon: path.join(__dirname, 'assets', 'img', 'basket-shopping-solid.ico'),
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: false,
            preload: path.join(__dirname, 'preload.js')
        }
    });
    win.loadFile('index.html');

    //TODO: togli quando non serve più
    win.setMenuBarVisibility(true);
}

// passa path al preload
ipcMain.handle('get-user-data-path', () => {
    return app.getPath('userData');
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});