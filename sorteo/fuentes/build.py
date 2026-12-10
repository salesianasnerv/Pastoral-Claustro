# Genera sorteo.html (autónomo, logo incrustado) a partir de sorteo.src.html + logo.png
import base64, pathlib
h = pathlib.Path(__file__).parent
b = base64.b64encode((h/'logo.png').read_bytes()).decode()
(h/'sorteo.html').write_text((h/'sorteo.src.html').read_text().replace('{{LOGO}}', 'data:image/png;base64,'+b))
