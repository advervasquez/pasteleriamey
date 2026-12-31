/* =====================================================
   COMPORTAMIENTO DEL SITIO
   Los datos del negocio están en config.js (se carga antes).
   ===================================================== */

/* ---------- WhatsApp ---------- */

// Saludo según la hora del visitante. Lo usan main.js y menu.js
function saludo() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "Buenos días";
  if (h >= 12 && h < 19) return "Buenas tardes";
  return "Buenas noches";
}

// Un enlace puede traer su propio mensaje en data-wa-text
document.querySelectorAll("[data-wa]").forEach((a) => {
  const texto = a.dataset.waText || `${saludo()}, ${CONFIG.mensajeWhatsapp}`;
  a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;
});

/* ---------- Ubicación (solo existe en la portada) ---------- */

if (document.getElementById("direccion")) {
  document.getElementById("direccion").textContent = CONFIG.direccion;
  document.getElementById("horario").innerHTML = CONFIG.horario;
  document.getElementById("mapsLink").href = CONFIG.mapsUrl;

  // El mapa y la dirección solo se muestran (y el mapa solo se carga) si el usuario lo pide.
  const verBtn = document.getElementById("verUbicacion");
  const detalle = document.getElementById("ubicacionDetalle");
  const dirItem = document.getElementById("direccionItem");
  const mapsLink = document.getElementById("mapsLink");
  verBtn.addEventListener("click", () => {
    const abrir = detalle.hidden;
    detalle.hidden = !abrir;
    dirItem.hidden = !abrir;
    mapsLink.hidden = !abrir;
    verBtn.setAttribute("aria-expanded", String(abrir));
    verBtn.textContent = abrir ? "Ocultar ubicación" : "Ver ubicación";
    const mapa = document.getElementById("mapa");
    if (abrir && !mapa.src) {
      mapa.src = `https://www.google.com/maps?q=${CONFIG.lat},${CONFIG.lng}&z=17&output=embed`;
    }
    document.querySelector(".location").classList.toggle("location--open", abrir);
  });
}

/* ---------- Carrusel de Nosotros (solo en la portada) ---------- */
// Las fotos se definen en CONFIG.fotosNosotros. Se desliza con el dedo, flechas, puntos o teclado.

const carrusel = document.getElementById("carruselNosotros");
if (carrusel && CONFIG.fotosNosotros && CONFIG.fotosNosotros.length > 1) {
  const track = carrusel.querySelector(".carousel__track");
  const prev = carrusel.querySelector(".carousel__btn--prev");
  const next = carrusel.querySelector(".carousel__btn--next");
  const dotsBox = carrusel.querySelector(".carousel__dots");
  const fotos = CONFIG.fotosNosotros;

  track.innerHTML = "";
  fotos.forEach((f, i) => {
    const img = document.createElement("img");
    img.src = f.src;
    img.alt = f.alt || "";
    img.loading = i === 0 ? "eager" : "lazy";
    track.appendChild(img);
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel__dot";
    dot.setAttribute("aria-label", `Ver foto ${i + 1} de ${fotos.length}`);
    dot.addEventListener("click", () => ir(i));
    dotsBox.appendChild(dot);
  });
  prev.hidden = next.hidden = dotsBox.hidden = false;
  const dots = [...dotsBox.children];

  const actual = () => (track.clientWidth ? Math.round(track.scrollLeft / track.clientWidth) : 0);
  const ir = (i) => {
    const n = (i + fotos.length) % fotos.length;
    track.scrollTo({ left: n * track.clientWidth, behavior: "smooth" });
  };
  const marcar = () => {
    const i = actual();
    dots.forEach((d, j) => d.setAttribute("aria-current", j === i ? "true" : "false"));
  };
  marcar();
  track.addEventListener("scroll", () => requestAnimationFrame(marcar), { passive: true });
  prev.addEventListener("click", () => ir(actual() - 1));
  next.addEventListener("click", () => ir(actual() + 1));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); ir(actual() - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); ir(actual() + 1); }
  });

  // Avance automático. Se pausa:
  // - con el cursor encima (solo mouse; en celular un toque no cuenta como "encima")
  // - mientras se usa con teclado
  // - mientras se toca, y unos segundos después de soltarlo
  // - si la pestaña no está visible
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (CONFIG.carruselSegundos > 0 && !quieto) {
    let hover = false;
    let teclado = false;
    let tocandoHasta = 0;
    carrusel.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hover = true; });
    carrusel.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hover = false; });
    carrusel.addEventListener("focusin", (e) => { teclado = e.target.matches(":focus-visible"); });
    carrusel.addEventListener("focusout", () => { teclado = false; });
    carrusel.addEventListener("touchstart", () => { tocandoHasta = Infinity; }, { passive: true });
    const soltar = () => { tocandoHasta = Date.now() + CONFIG.carruselSegundos * 1000; };
    carrusel.addEventListener("touchend", soltar, { passive: true });
    carrusel.addEventListener("touchcancel", soltar, { passive: true });
    setInterval(() => {
      if (hover || teclado || Date.now() < tocandoHasta || document.hidden) return;
      ir(actual() + 1);
    }, CONFIG.carruselSegundos * 1000);
  }
}

/* ---------- Aviso de reseña (solo en la portada) ---------- */
// Aparece tras CONFIG.resenaSegundos y se puede cerrar. Si se cierra, no vuelve en esa visita.

const toast = document.getElementById("reviewToast");
if (toast) {
  document.getElementById("resenaLink").href = CONFIG.resenaUrl;
  let cerrado = false;
  try { cerrado = sessionStorage.getItem("resenaCerrada") === "1"; } catch (e) {}
  if (!cerrado) {
    const timer = setTimeout(() => {
      toast.hidden = false;
      requestAnimationFrame(() => toast.classList.add("is-visible"));
    }, CONFIG.resenaSegundos * 1000);
    document.getElementById("reviewClose").addEventListener("click", () => {
      clearTimeout(timer);
      toast.classList.remove("is-visible");
      try { sessionStorage.setItem("resenaCerrada", "1"); } catch (e) {}
      setTimeout(() => (toast.hidden = true), 400);
    });
  }
}

/* ---------- Redes sociales ---------- */
document.querySelectorAll("[data-social]").forEach((a) => {
  const url = CONFIG.redes[a.dataset.social];
  if (url) a.href = url;
  else a.parentElement.classList.add("vacio");
});
const social = document.querySelector(".social");
if (social && !social.querySelector("li:not(.vacio)")) social.hidden = true;

/* ---------- Página en general ---------- */

// Año del pie de página
document.getElementById("year").textContent = new Date().getFullYear();

// Header con fondo al hacer scroll
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Menú móvil
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const toggleMenu = (abrir) => {
  nav.classList.toggle("open", abrir);
  burger.setAttribute("aria-expanded", String(abrir));
};
burger.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

// Animaciones al hacer scroll (con escalonado dentro de cada grupo)
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => {
    const hermanos = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.setProperty("--delay", `${hermanos.indexOf(el) * 0.1}s`);
    obs.observe(el);
  });
} else {
  items.forEach((el) => el.classList.add("visible"));
}
