const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
    obtenerFavoritos: () => ipcRenderer.invoke("obtener-favoritos"),
    guardarFavorito: (r) => ipcRenderer.invoke("guardar-favorito", r),
    borrarFavorito: (id) => ipcRenderer.invoke("borrar-favorito", id)
});
