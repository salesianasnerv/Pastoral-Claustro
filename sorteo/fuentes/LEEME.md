# Sorteo (página /sorteo)

- `sorteo.src.html`: la página editable (textos, colores, modos). El logo va como `{{LOGO}}`.
- `logo.png`: logo oficial del colegio (Corporativo, colores originales, completo).
- `build.py`: genera `../index.html` con el logo incrustado → `python3 build.py && cp sorteo.html ../index.html`.

Funciona sin internet una vez cargada (sólo la fuente Fira Sans viene de Google Fonts). Los ajustes y el historial se guardan en el navegador donde se usa.

## App (PWA) e imagen para compartir
- `manifest.json`, `sw.js` (sube `sorteo-vN` en cada cambio) e iconos `icon-*.png` están en la carpeta del sorteo.
- Iconos y `og.jpg` (miniatura al compartir, 1200×630) se generan con `node assets.js CARPETA_SALIDA` (Playwright) a partir de `icono.html` y de la propia página; después `icon-192/180` se reducen desde `icon-512`.
