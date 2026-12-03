const { app, BrowserWindow, ipcMain, dialog, shell } = require("electron");
const path = require("path");
const fs = require("fs");
const os = require("os");
const { execFile } = require("child_process");

let ffmpegPath = null;
try {
  ffmpegPath = require("ffmpeg-static");
  if (ffmpegPath) ffmpegPath = ffmpegPath.replace("app.asar", "app.asar.unpacked");
} catch (e) {
  ffmpegPath = null;
}

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1000,
    minHeight: 640,
    backgroundColor: "#12161f",
    title: "Studio Harian",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      autoplayPolicy: "no-user-gesture-required",
    },
  });
  win.loadFile(path.join(__dirname, "renderer", "index.html"));
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });
  win.on("closed", () => { win = null; });
}

function cleanName(name, fallback) {
  const n = String(name || fallback).replace(/[\\/:*?"<>|]+/g, "-").slice(0, 120);
  return n || fallback;
}

ipcMain.handle("save-file", async (_e, name, data) => {
  const ext = path.extname(String(name || "")).slice(1).toLowerCase();
  const res = await dialog.showSaveDialog(win, {
    defaultPath: cleanName(name, "berkas"),
    filters: ext ? [{ name: ext.toUpperCase(), extensions: [ext] }] : [],
  });
  if (res.canceled || !res.filePath) return { ok: false, canceled: true };
  fs.writeFileSync(res.filePath, Buffer.from(data));
  return { ok: true, path: res.filePath };
});

ipcMain.handle("save-mp4", async (_e, name, data) => {
  if (!ffmpegPath || !fs.existsSync(ffmpegPath)) return { ok: false, error: "ffmpeg tidak ditemukan" };
  const res = await dialog.showSaveDialog(win, {
    defaultPath: cleanName(name, "video.mp4"),
    filters: [{ name: "MP4", extensions: ["mp4"] }],
  });
  if (res.canceled || !res.filePath) return { ok: false, canceled: true };
  const tmp = path.join(os.tmpdir(), "studio-harian-" + Date.now() + ".webm");
  fs.writeFileSync(tmp, Buffer.from(data));
  const args = ["-y", "-i", tmp, "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", res.filePath];
  return new Promise((resolve) => {
    execFile(ffmpegPath, args, { maxBuffer: 1024 * 1024 * 64 }, (err) => {
      try { fs.unlinkSync(tmp); } catch (e) {}
      if (err) resolve({ ok: false, error: String(err.message || err).slice(0, 160) });
      else resolve({ ok: true, path: res.filePath });
    });
  });
});

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
