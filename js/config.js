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

  // Redes sociales: déjalas en "" y el botón no se muestra
  redes: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },
};
