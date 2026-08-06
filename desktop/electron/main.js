const { app, BrowserWindow } = require("electron");
const path = require("path");
const { spawn } = require("child_process");

let mainWindow;
let goProcess;

function startGoServer() {
    const isWindows = process.platform === "win32";

    goProcess = spawn(
        isWindows ? "go.exe" : "go",
        ["run", "."],
        {
            cwd: path.join(__dirname, "../../agent"),
            shell: true,
        }
    );

    goProcess.stdout.on("data", (data) => {
        console.log("[GO]", data.toString());
    });

    goProcess.stderr.on("data", (data) => {
        console.error("[GO ERROR]", data.toString());
    });

    goProcess.on("close", (code) => {
        console.log(`Go process exited with code ${code}`);
    });
}

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1500,
        height: 900,
        minWidth: 1200,
        minHeight: 700,
        title: "Sentinel",
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
        },
    });

    mainWindow.loadURL("http://localhost:5173");

    // Open DevTools only in development
    if (!app.isPackaged) {
        mainWindow.webContents.openDevTools();
    }
}

app.whenReady().then(() => {
    startGoServer();

    // Give the Go server a moment to start
    setTimeout(() => {
        createWindow();
    }, 1500);
});

app.on("window-all-closed", () => {
    if (goProcess) {
        goProcess.kill();
    }

    if (process.platform !== "darwin") {
        app.quit();
    }
});

app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});