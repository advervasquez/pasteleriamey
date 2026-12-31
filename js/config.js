/* =====================================================
   CONFIGURACIÓN: edita aquí los datos del negocio
   ===================================================== */
const CONFIG = {
  // WhatsApp con código de país, solo dígitos (México: 52 + 10 dígitos)
  whatsapp: "529995900742",
  // Se antepone "Buenos días/tardes/noches" según la hora del visitante
  mensajeWhatsapp: "me gustaría hacer un pedido.",

  // Dirección y horario (se muestran en la sección Ubicación)
  direccion: "Pastelería Mey, Yucatán, México",
  horario: "Lunes a sábado, 8:00 a 20:00<br><small>Atención en línea en este horario. La atención presencial puede variar.</small>",

  // Coordenadas tomadas del enlace de Google Maps
  lat: 20.9147422,
  lng: -89.607185,
  mapsUrl: "https://maps.app.goo.gl/uUnFCoTNA4AcCcZu7",
  // Enlace directo para escribir reseña en Google
  resenaUrl: "https://g.page/r/CTI-MWGONdGfEBI/review",
  // Segundos en la página antes de mostrar el aviso de reseña
  resenaSegundos: 120,

  // Carrusel de la sección Nosotros. Las fotos van en img/nosotros/
  // Agrega una línea por foto, en el orden en que deben aparecer.
  fotosNosotros: [
    { src: "img/nosotros/01-lucia.jpg", alt: "Pastel rosa infantil con arcoíris, estrellas y personajes" },
    { src: "img/nosotros/02-ale-karely.jpg", alt: "Pastel de Lilo y Stitch con palmeras y flores tropicales" },
    { src: "img/nosotros/03-lia.jpg", alt: "Pastel rosa de dos pisos con abejitas y panales" },
    { src: "img/nosotros/04-dinosaurios.jpg", alt: "Pastel de dinosaurios con pasto de betún y hojas verdes" },
    { src: "img/nosotros/05-flan-fresas.jpg", alt: "Flan con fresas y crema, con letrero de Feliz cumpleaños" },
    { src: "img/nosotros/06-pedro.jpg", alt: "Pastel rectangular de chocolate con tierra de galleta y tractores de juguete" },
    { src: "img/nosotros/07-harry-potter.jpg", alt: "Pastel rosa de Harry Potter con snitch dorada" },
    { src: "img/nosotros/08-sophie.jpg", alt: "Pastel blanco de Snoopy con rosas de betún" },
    { src: "img/nosotros/09-hulk-sami.jpg", alt: "Pastel verde de Hulk" },
    { src: "img/nosotros/10-ozlem.jpg", alt: "Pastel de Rosita Fresita de dos pisos con moño rojo" },
  ],
  // Segundos entre fotos (0 = no avanza solo)
  carruselSegundos: 5,

  // Redes sociales: déjalas en "" y el botón no se muestra
  redes: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },
};
