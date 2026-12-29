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
  document.getElementById("mapa").src =
    `https://www.google.com/maps?q=${CONFIG.lat},${CONFIG.lng}&z=17&output=embed`;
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
