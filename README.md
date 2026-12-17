# UT3 - Panel meteorológico

Aplicación web modular para consultar Meteoclimatic y guardar lecturas en SQLite.

## Ejecutar
Instalar Node.js 22. Abrir la carpeta que contiene package.json en Visual Studio Code y ejecutar:

```sh
npm install
npm start
```
Abrir http://localhost:3000. La base meteo.db se crea automáticamente. La estación por defecto es la del enunciado; si no está disponible, configurar otra estación activa mediante la variable ESTACION (PowerShell: `$env:ESTACION='CODIGO'`).

## Pruebas
`npm run check` y `npm test`. Los tests usan XML de ejemplo y SQLite en memoria, sin conexión externa. La lluvia se calcula como máximo registrado, no como suma de lecturas acumulativas. Las temperaturas media y extremas se calculan sobre lecturas guardadas.

## GitHub
Crear un repositorio vacío en GitHub. Desde esta carpeta:

```sh
git init
git add .
git commit -m "Practica UT3 Meteoclimatic"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
git push -u origin main
```
Consultar Actions y entregar la URL del repositorio cuando la ejecución esté en verde.
