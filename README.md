# Barbie Jane

## Arrancar
    npm install
    npm start

## Cambiar contenido
- Textos, rutinas, dietas, WhatsApp/Instagram/Telegram/email: `src/data/content.js`
- Textos de botones y biografía (EN/RU): `src/data/ui.js`
- Fotos y vídeos: copiar en `public/media/` y poner la ruta en content.js (`"media/foto.jpg"`)

## Subir a Netlify
    npm run build
Arrastra la carpeta `build` a Netlify. 

## Antes de publicar
Sustituir lo marcado como ejemplo: trayectoria, fecha de competición, rutinas, dietas, email y enlaces.

## Añadir contenido nuevo (todo en src/data/content.js)
- Fotos: copiar a `public/media/` (JPG, comprimidas, ~1600 px de lado largo) y poner `src: 'media/nombre.jpg'` en `gallery`, `portfolio`, `config.heroPhoto` y `config.aboutPhoto`.
- Vídeos: `.mp4` (H.264) en `public/media/` y `src: 'media/nombre.mp4'`, o enlace de YouTube en `youtube`. El primero de la lista se ve grande.
- Blog: añadir entradas a `posts` (fecha AAAA-MM-DD, título, resumen y párrafos en inglés y ruso).
- Colaboraciones: editar `collabTypes`; el media kit se activa poniendo su ruta en `config.mediaKit`.
- Las cuatro facetas (atleta, modelo, entrenadora online, blogger): `profiles`.
