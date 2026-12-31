# Avances: Pastelería Mey

Bitácora de lo construido hasta ahora. Sitio estático de una pastelería, pensado para subirse a GitHub y publicarse con Cloudflare Pages.

## Decisiones

- **Repo aparte** del dashboard (`dulce-antojo-mey`), solo en local. Aún no se hace commit ni push; primero se revisan versiones en local hasta llegar a la buena.
- **Stack:** HTML, CSS y JavaScript puros, sin build. Cloudflare Pages: framework preset "None", build command vacío, output directory `/`.
- **Estilo:** minimalista y moderno, rosa pastel con café suave. Tipografías Cormorant Garamond (títulos, hace de logo) e Inter (texto), cargadas desde Google Fonts.
- **Idioma:** español.

## Estructura

```
dulce-antojo-mey/
├── index.html        # portada, nosotros, productos, ubicación, contacto
├── css/style.css     # estilos y animaciones
├── menu.html         # menú de pasteles con precios
├── menu-pdf.html     # versión imprimible del menú
├── menu-pasteleria-mey.pdf  # PDF generado
├── js/config.js      # datos del negocio (CONFIG)
├── js/main.js        # comportamiento del sitio
├── js/menu-data.js   # lista MENU (precios)
├── js/menu.js        # tarjetas y selector del menú
├── img/inicio/       # fotos y SVG de la portada
├── img/nosotros/     # fotos del carrusel de Nosotros
├── img/menu/         # fotos de cada pastel del menú
├── img/marca/        # favicon e ícono del logo
├── recursos/         # originales y archivos que el sitio no usa
├── README.md
└── AVANCES.md
```

## Qué incluye la versión 1

- Cabecera fija con menú (hamburguesa en móvil) y botón de WhatsApp.
- Portada con eslogan "Hecho a mano, pensado para celebrar." y manchas de color flotando.
- Sección Nosotros con texto propuesto.
- Productos: Pasteles, Cupcakes, Galletas y Postres, en tarjetas que se levantan al pasar el cursor.
- Ubicación con mapa incrustado, horario y botón "Abrir en Google Maps".
- Contacto con botón de WhatsApp y redes sociales.
- Botón flotante de WhatsApp con pulso.
- Aviso flotante para dejar reseña en Google, tras 2 minutos en la portada.
- Pie de página con el año automático.

## Menú de pasteles (`menu.html`)

- Barra fija para elegir "¿Para cuántas personas?" (5, 10, 20, 30, 40, 50). Todos los pasteles muestran su precio para ese tamaño.
- Cada tarjeta tiene un botón que abre WhatsApp con el pedido escrito, y un desplegable "Elegir otro tamaño" donde se puede seleccionar cualquier tamaño de ese pastel. Al elegirlo cambian el precio y el mensaje de WhatsApp. La barra superior reinicia lo elegido en todas las tarjetas.
- Precios, notas y tamaños se editan en `js/menu-data.js` (lista `MENU`). El PDF (`menu-pasteleria-mey.pdf`) se regenera con `menu-pdf.html`; ver README.
- Las fotos son recortes de `recursos/menu-de-pasteles.jpeg` (en `img/menu/`). Pendiente reemplazarlas por las originales con el mismo nombre.
- Nombre del negocio: **Pastelería Mey**. La carpeta del proyecto aún se llama `dulce-antojo-mey`.

## Animaciones y accesibilidad

- Aparición al hacer scroll con `IntersectionObserver`, escalonada dentro de cada grupo.
- Header que se difumina al bajar, transiciones CSS en botones y tarjetas.
- Con `prefers-reduced-motion` se desactivan las animaciones.
- Diseño responsive, con prioridad en móvil.

## Dónde se editan los datos

Todo está en `js/config.js`:

| Dato | Estado |
|---|---|
| WhatsApp | `529995900742` (52 + 10 dígitos). |
| Mensaje de WhatsApp | Saludo automático (días, tardes, noches) + `mensajeWhatsapp`. |
| Reseña de Google | `resenaUrl` y `resenaSegundos` (aviso flotante en la portada, 120 s). |
| Dirección | Provisional ("Pastelería Mey, Yucatán, México"). Falta la calle completa. |
| Horario | Lunes a sábado, 8:00 a 20:00. En línea en ese horario; presencial puede variar. Domingo no se muestra. |
| Mapa | Coordenadas `20.9147422, -89.607185`, tomadas del enlace de Google Maps. |
| Redes (Instagram, Facebook, TikTok) | Vacías. El botón aparece solo cuando se agrega la URL. |

## Pendientes

- Dar la dirección completa (calle y número). El WhatsApp y el horario ya están.
- Agregar las redes sociales cuando estén disponibles.
- Revisar y ajustar textos y diseño con la versión en local.
- Decidir si se alojan las tipografías en el repo para quitar la dependencia de Google Fonts.
- Cuando esté aprobada: primer commit, crear repo en GitHub y conectar con Cloudflare Pages.

## Ver en local

```bash
cd "/Users/leyveradairvasquezvelasco/Documents/Otros repos/dulce-antojo-mey"
python3 -m http.server 8000
```

Abrir http://localhost:8000
