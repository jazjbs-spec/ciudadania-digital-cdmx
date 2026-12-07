# Ciudadano Digital CDMX

Sitio estático (HTML + CSS + JS). No requiere servidor ni instalación.

## Publicar en GitHub Pages
1. Crea un repositorio y sube TODO el contenido de esta carpeta (index.html en la raíz).
2. Settings → Pages → Source: "Deploy from a branch" → rama `main` → carpeta `/ (root)`.
3. En unos minutos queda en `https://TU-USUARIO.github.io/TU-REPO/`.

## Editar créditos
Abre `config.js` y cambia `integrantes`, `profesor` e `institucion`.

## Guardar las encuestas sin login
Por defecto cada resultado se guarda en el navegador de quien responde (localStorage) y se puede descargar como CSV.
Para juntar las respuestas de TODOS en una sola hoja de Google (sin que nadie inicie sesión):
1. Crea una Hoja de cálculo de Google. En la fila 1 escribe: fecha | encuesta | alias | puntaje | nivel | respuestas
2. Extensiones → Apps Script. Pega:

```js
function doPost(e){
  var d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([d.fecha,d.encuesta,d.alias,d.puntaje,d.nivel,(d.respuestas||[]).join(' | ')]);
  return ContentService.createTextOutput('ok');
}
```
3. Implementar → Nueva implementación → Tipo: Aplicación web → Ejecutar como: Yo → Acceso: Cualquier persona → Implementar. Copia la URL.
4. Pega la URL en `config.js` → `endpoint`.
