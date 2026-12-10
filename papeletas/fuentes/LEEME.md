# Generador de papeletas (página /papeletas)

Todo está en `../index.html` (sin paso de compilación): los textos de ejemplo están en `EJEMPLO`, los colores y medidas al principio del script y el dibujo de cada papeleta en la función `papeleta()`. El mismo dibujo sirve para la vista previa (canvas) y para el PDF (jsPDF 2.5.1, copiado en la carpeta).

- Diseño basado en las papeletas del Sorteo de Navidad 2026 (RedMadre): celda 99 × 56 mm, 10 por A4, matriz de 22 mm.
- Fuentes Fira Sans (TTF en la carpeta) incrustadas en el PDF.
- `logo.png`: logo oficial del colegio (Corporativo), completo y con sus colores. `logo_redmadre.png`: para el ejemplo.
- Iconos y `og.jpg`: `node assets.js http://localhost:PUERTO/papeletas/ CARPETA` con la carpeta servida en local (usa Playwright y `icono.html`).
- `sw.js`: sube `papeletas-vN` en cada cambio.
