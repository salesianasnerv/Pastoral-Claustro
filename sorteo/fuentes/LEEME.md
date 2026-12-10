# Sorteo (página /sorteo)

- `sorteo.src.html`: la página editable (textos, colores, modos). El logo va como `{{LOGO}}`.
- `logo.png`: logo oficial del colegio (Corporativo, colores originales, completo).
- `build.py`: genera `../index.html` con el logo incrustado → `python3 build.py && cp sorteo.html ../index.html`.

Funciona sin internet una vez cargada (sólo la fuente Fira Sans viene de Google Fonts). Los ajustes y el historial se guardan en el navegador donde se usa.
