const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("desktopAPI", {
  platform: process.platform,
  saveFile: (name, data) => ipcRenderer.invoke("save-file", name, data),
  saveMp4: (name, data) => ipcRenderer.invoke("save-mp4", name, data),
});
