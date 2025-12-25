const { app, BrowserWindow, ipcMain, screen } = require("electron");
const path = require("path");

let snowWindow;
let controlWindow;

app.whenReady().then(() => {
  const display = screen.getPrimaryDisplay();

  
  snowWindow = new BrowserWindow({
    x: display.bounds.x,
    y: display.bounds.y,
    width: display.bounds.width,
    height: display.bounds.height,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    resizable: false,
    skipTaskbar: true,
    focusable: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js")
    }
  });

  snowWindow.setIgnoreMouseEvents(true);
  snowWindow.loadFile("snow.html");

  
  controlWindow = new BrowserWindow({
    width: 260,
    height: 220,
    resizable: false,
    alwaysOnTop: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js")
    }
  });

  controlWindow.loadFile("control.html");

    controlWindow.on("closed", () => {
    app.quit();
  });
});



ipcMain.on("snow-control", (e, data) => {
  snowWindow.webContents.send("snow-update", data);
});

ipcMain.on("exit-app", () => {
  app.quit();
});
app.on("before-quit", () => {
  if (snowWindow) {
    snowWindow.destroy();
    snowWindow = null;
  }
});
