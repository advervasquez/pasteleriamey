/* =====================================================
   MENÚ DE PASTELES: pantalla (tarjetas y selector de tamaño)
   Los precios están en menu-data.js.
   Se carga DESPUÉS de config.js, main.js y menu-data.js.
   ===================================================== */
let tamanoActual = 10;

/* ===================================================== */

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const waLink = (texto) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;

const grid = document.getElementById("menuGrid");
const sizes = document.getElementById("sizes");

// Barra de tamaños
sizes.innerHTML = TAMANOS.map(
  (pz) => `<button type="button" class="size" data-pz="${pz}" aria-pressed="${pz === tamanoActual}">${pz}<small>pers.</small></button>`
).join("");

// Tarjetas (se crean una vez; luego solo se actualizan)
grid.innerHTML = MENU.map((p, i) => {
  const filas = p.precios
    .map(([pz, precio]) => `<li data-pz="${pz}"><span>${pz} pers.</span><strong>$${precio}</strong></li>`)
    .join("");
  return `
    <article class="cake" style="--i:${i}">
      <div class="cake__photo"><img src="${esc(p.img)}" alt="Foto de ${esc(p.nombre)}" loading="lazy"></div>
      <h3>${esc(p.nombre)}</h3>
      <p class="cake__note">${p.nota ? esc(p.nota) : "&nbsp;"}</p>
      <div class="cake__price">
        <span class="cake__size"></span>
        <strong class="cake__amount"></strong>
      </div>
      <a class="btn btn--small cake__order" href="#" target="_blank" rel="noopener">Pedir por WhatsApp</a>
      <details class="cake__all">
        <summary>Ver todos los tamaños</summary>
        <ul>${filas}</ul>
      </details>
    </article>`;
}).join("");

function actualizar() {
  grid.querySelectorAll(".cake").forEach((card, i) => {
    const p = MENU[i];
    // Si el pastel no tiene ese tamaño, se muestra el más cercano mayor
    const opcion = p.precios.find(([pz]) => pz >= tamanoActual) || p.precios[p.precios.length - 1];
    const [pz, precio] = opcion;
    const exacto = pz === tamanoActual;

    card.querySelector(".cake__size").textContent = exacto ? `Para ${pz} personas` : `Desde ${pz} personas`;
    card.querySelector(".cake__amount").textContent = `$${precio}`;
    card.querySelector(".cake__order").href = waLink(
      `${saludo()}, me gustaría pedir ${p.nombre} para ${pz} personas ($${precio}).`
    );
    card.querySelectorAll(".cake__all li").forEach((li) => li.classList.toggle("on", Number(li.dataset.pz) === pz));
  });
  sizes.querySelectorAll(".size").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.pz) === tamanoActual)));
}

sizes.addEventListener("click", (e) => {
  const b = e.target.closest(".size");
  if (!b) return;
  tamanoActual = Number(b.dataset.pz);
  actualizar();
});

actualizar();
