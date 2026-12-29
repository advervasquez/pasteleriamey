/* =====================================================
   DATOS DEL MENÚ DE PASTELES: edita aquí nombres, notas y precios
   Cada precio es [personas, precio en pesos].
   Lo usan menu.html (menu.js) y menu-pdf.html (el PDF).
   ===================================================== */
const MENU = [
  {
    nombre: "Pastel de Galleta",
    nota: "Crema pastelera o chocolate",
    img: "img/menu/pastel-de-galleta.jpg",
    precios: [[10, 320], [15, 380], [20, 450], [25, 495], [30, 550], [35, 590], [40, 650], [45, 700], [50, 760]],
  },
  {
    nombre: "Tres Leches",
    img: "img/menu/tres-leches.jpg",
    precios: [[5, 195], [10, 250], [20, 350], [30, 420], [40, 520], [50, 650]],
  },
  {
    nombre: "Crema Pastelera",
    img: "img/menu/crema-pastelera.jpg",
    precios: [[5, 200], [10, 250], [20, 360], [30, 440], [40, 550], [50, 680]],
  },
  {
    nombre: "Chocolate",
    img: "img/menu/chocolate.jpg",
    precios: [[5, 220], [10, 280], [20, 395], [30, 480], [40, 595], [50, 730]],
  },
  {
    nombre: "Queso de Bola",
    img: "img/menu/queso-de-bola.jpg",
    precios: [[5, 230], [10, 290], [20, 480], [30, 590], [40, 700], [50, 810]],
  },
  {
    nombre: "Cóctel de Frutas",
    img: "img/menu/coctel-de-frutas.jpg",
    precios: [[5, 230], [10, 290], [20, 480], [30, 590], [40, 700], [50, 820]],
  },
  {
    nombre: "Oreo",
    img: "img/menu/oreo.jpg",
    precios: [[5, 210], [10, 280], [20, 370], [30, 450], [40, 550], [50, 650]],
  },
  {
    nombre: "Moka",
    img: "img/menu/moka.jpg",
    precios: [[5, 200], [10, 270], [20, 350], [30, 440], [40, 530], [50, 640]],
  },
  {
    nombre: "Beso de Ángel",
    img: "img/menu/beso-de-angel.jpg",
    precios: [[5, 235], [10, 350], [20, 520], [30, 650], [40, 750], [50, 850]],
  },
  {
    nombre: "Chocoflan",
    img: "img/menu/chocoflan.jpg",
    precios: [[5, 220], [10, 285], [20, 410], [30, 520], [40, 650], [50, 820]],
  },
  {
    nombre: "Flan Napolitano",
    img: "img/menu/flan-napolitano.jpg",
    precios: [[5, 210], [10, 270], [20, 400], [30, 520], [40, 630], [50, 800]],
  },
  {
    nombre: "Choco Nuez",
    img: "img/menu/choco-nuez.jpg",
    precios: [[5, 230], [10, 290], [20, 480], [30, 590], [40, 700], [50, 820]],
  },
];

// Tamaños que aparecen en la barra de selección
const TAMANOS = [5, 10, 20, 30, 40, 50];
