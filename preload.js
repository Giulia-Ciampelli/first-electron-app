console.log("Preload script loaded");

const { contextBridge, ipcRenderer } = require('electron');
const fs = require('fs');
const path = require('path');
let filePath = null;

ipcRenderer.invoke('get-user-data-path').then((userDataPath) => {
    filePath = path.join(userDataPath, 'data.json');
    console.log("File path:", filePath);
});

function waitForPath() {
    return new Promise((resolve) => {
        const check = () => {
            
            if (filePath) {
                return resolve();
            }
            
            setTimeout(check, 10);
        };
        
        check();
    });
}

contextBridge.exposeInMainWorld('api', {
    ready: waitForPath,

    loadItems: () => {
        try {

            if (!filePath) {
                return [];
            }

            if (!fs.existsSync(filePath)) {
                return [];
            }

            const data = fs.readFileSync(filePath, 'utf-8');
            return JSON.parse(data);
        }
        catch (err) {
            console.error('Errore caricamento file: ', err);
            return [];
        }
    },
    
    saveItems: (items) => {

        try {
            
            if (!filePath) {
                return;
            }
    
            fs.writeFileSync(filePath, JSON.stringify(items, null, 2));
        }
        catch (err) {
            console.error('Errore salvataggio file: ', err);
        }
    }
});