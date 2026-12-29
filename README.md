# Pastelería Mey

Sitio estático (HTML, CSS y JS puros, sin build).

## Qué editar y dónde

| Quiero cambiar | Archivo |
|---|---|
| WhatsApp, mensaje, dirección, horario, mapa, reseña, redes | `js/config.js` |
| Pasteles, precios y notas (sitio y PDF) | `js/menu-data.js` |
| Fotos del menú | `img/menu/` (mismo nombre de archivo) |
| Textos de la portada | `index.html` |
| Colores y tipografías | variables `:root` al inicio de `css/style.css` |

## Regenerar el PDF del menú

Después de cambiar precios en `js/menu-data.js`, ejecuta desde esta carpeta:

```bash
"/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD/menu-pasteleria-mey.pdf" "file://$PWD/menu-pdf.html"
```

También sirve abrir `menu-pdf.html` en el navegador y usar Imprimir > Guardar como PDF (A4, sin encabezados).

## Ver en local

`python3 -m http.server 8000` y abrir http://localhost:8000

## Publicar

Cloudflare Pages: framework preset "None", build command vacío, output directory `/`.
