// Render seluruh halaman dari data.js. Tanpa dependency, tanpa build.

const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");
const waNumber = () => STORE.wa.replace(/\D/g, "").replace(/^0/, "62");
const waLink = (msg) => `https://wa.me/${waNumber()}?text=${encodeURIComponent(msg)}`;
const byId = (id) => document.getElementById(id);

// Sprite ikon: satu <symbol> per ikon, dipakai lewat <use href="#i-...">.
function injectSprite() {
  const sprite = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  sprite.setAttribute("aria-hidden", "true");
  sprite.style.display = "none";
  for (const [key, inner] of Object.entries(ICONS)) {
    const sym = document.createElementNS("http://www.w3.org/2000/svg", "symbol");
    sym.id = "i-" + key;
    sym.setAttribute("viewBox", "0 0 24 24");
    sym.innerHTML = inner;
    sprite.appendChild(sym);
  }
  document.body.prepend(sprite);
}

const icon = (key, cls = "") =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"${cls ? ` class="${cls}"` : ""}><use href="#i-${key}"/></svg>`;

function renderWhy() {
  byId("whyGrid").innerHTML = WHY.map(
    (w) => `
    <div class="why-item">
      ${icon(w.icon)}
      <div><h3>${w.title}</h3><p>${w.text}</p></div>
    </div>`
  ).join("");
}

function renderCatalog() {
  const shortName = (name) => name.replace(/\s*\(.*\)$/, "");

  byId("catNav").innerHTML = CATALOG.map(
    (cat) => `<a href="#cat-${cat.key}">${shortName(cat.name)}</a>`
  ).join("");

  byId("catalogRoot").innerHTML = CATALOG.map(
    (cat) => `
    <div class="cat-block" id="cat-${cat.key}">
      <h3 class="cat-title">${icon(cat.icon)}${cat.name}</h3>
      <div class="cat-grid">
        ${cat.items
          .map(
            (p) => `
          <article class="product">
            <div class="product-top">
              <span class="product-icon">${icon(cat.icon)}</span>
              <span class="stock">Stok terbatas</span>
            </div>
            <h3>${p.name}</h3>
            <p class="spec">${p.spec}</p>
            <div class="product-bottom">
              <p class="price">${rupiah(p.price)}<small>mulai dari</small></p>
              <a class="ask" href="${waLink(
                `Halo ${STORE.name}, saya mau tanya ${p.name} (${p.spec}). Apakah stok tersedia?`
              )}" target="_blank" rel="noopener">
                Tanya${icon("whatsapp")}
              </a>
            </div>
          </article>`
          )
          .join("")}
      </div>
    </div>`
  ).join("");
}

function renderTiers() {
  byId("tierGrid").innerHTML = TIERS.map(
    (t) => `
    <article class="tier${t.popular ? " popular" : ""}">
      ${t.popular ? '<span class="tier-badge">Paling populer</span>' : ""}
      <h3>${t.name}</h3>
      <p class="tier-tag">${t.tagline}</p>
      <p class="tier-price">${rupiah(t.price)}<small> / paket</small></p>
      <ul>${t.parts.map((part) => `<li>${part}</li>`).join("")}</ul>
      <a class="btn ${t.popular ? "btn-wa" : "btn-ghost"} btn-block"
         href="${waLink(
           `Halo ${STORE.name}, saya tertarik paket rakit PC "${t.name}" (${rupiah(t.price)}). Boleh konsultasi?`
         )}" target="_blank" rel="noopener">
        ${icon("whatsapp")} Konsultasi tier ini
      </a>
    </article>`
  ).join("");
}

function renderServices() {
  byId("serviceList").innerHTML = SERVICES.map(
    (s) => `
    <li class="service">
      <div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
      </div>
      <p class="service-price">${rupiah(s.price)}<small>mulai dari</small></p>
    </li>`
  ).join("");
}

function bindWa() {
  const msg = `Halo ${STORE.name}, saya mau konsultasi soal rakit PC. Bisa dibantu?`;
  ["heroWa", "navWa", "contactWa", "waFloat"].forEach((id) => {
    byId(id).href = waLink(msg);
  });
}

function bindStoreInfo() {
  byId("storeAddress").textContent = STORE.address;
  byId("storeHours").textContent = STORE.hours;
  byId("storeHoursNote").textContent = STORE.hoursNote;
  byId("storePhone").textContent = STORE.wa;
  byId("storePhone").href = waLink(`Halo ${STORE.name}, saya mau bertanya.`);
  byId("mapsLink").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE.mapsQuery)}`;
  byId("heroMeta").innerHTML =
    `<span>${STORE.hours}</span><span>Manisrejo, Madiun</span><span>Konsultasi gratis</span>`;
  byId("year").textContent = new Date().getFullYear();
}

function bindForm() {
  const form = byId("serviceForm");
  const error = byId("formError");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    error.hidden = true;

    const data = new FormData(form);
    const name = (data.get("name") || "").trim();
    const wa = (data.get("wa") || "").trim();
    const device = data.get("device");
    const issue = (data.get("issue") || "").trim();

    if (!name || !wa || !device || !issue) {
      error.textContent = "Semua kolom wajib diisi.";
      error.hidden = false;
      return;
    }
    if (!/^[0-9+\-\s]{8,16}$/.test(wa)) {
      error.textContent = "Nomor WhatsApp tidak valid. Contoh: 08xxxxxxxxxx";
      error.hidden = false;
      return;
    }

    const msg =
      `Halo ${STORE.name}, saya mau ajukan servis.\n\n` +
      `Nama: ${name}\n` +
      `No. WA: ${wa}\n` +
      `Perangkat: ${device}\n` +
      `Keluhan: ${issue}`;
    window.open(waLink(msg), "_blank", "noopener");
  });
}

function bindNav() {
  const toggle = byId("navToggle");
  const nav = byId("mainNav");
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    nav.classList.toggle("open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
}

injectSprite();
renderWhy();
renderCatalog();
renderTiers();
renderServices();
bindWa();
bindStoreInfo();
bindForm();
bindNav();
