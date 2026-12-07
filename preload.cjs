const {contextBridge} = require('electron');
contextBridge.exposeInMainWorld('aesthetic', Object.freeze({platform: process.platform}));
