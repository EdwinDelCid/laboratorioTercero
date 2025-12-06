const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

const favPath = path.join(__dirname, "favoritos.json");

function crearVentana(pagina) {
    return new BrowserWindow({
        width: 900,
        height: 700,
        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        }
    }).loadFile(pagina);
}

app.whenReady().then(() => crearVentana("index.html"));

ipcMain.handle("obtener-favoritos", () => {
    try {
        const data = fs.readFileSync(favPath, "utf8");
        return JSON.parse(data);
    } catch (e) {
        return [];
    }
});

ipcMain.handle("guardar-favorito", (ev, receta) => {
    let favs = [];
    try {
        favs = JSON.parse(fs.readFileSync(favPath, "utf8"));
    } catch {}

    if (!favs.some(f => f.idMeal === receta.idMeal)) {
        favs.push(receta);
        fs.writeFileSync(favPath, JSON.stringify(favs, null, 2));
    }
    return true;
});

ipcMain.handle("borrar-favorito", (ev, id) => {
    let favs = JSON.parse(fs.readFileSync(favPath, "utf8"));
    favs = favs.filter(f => f.idMeal !== id);
    fs.writeFileSync(favPath, JSON.stringify(favs, null, 2));
    return true;
});
