/* =========================================================
   SLEAP · Estructura común
   Inyecta barra de anuncios, cabecera, pie, cesta, menú móvil y buscador
   en todas las páginas, y expone utilidades en window.SLEAP.
   Para cambiar la cabecera o el pie, edita SOLO este archivo.
   ========================================================= */
(function () {
  const C = window.SLEAP_CONFIG;
  const D = window.SLEAP_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = new Intl.NumberFormat("es-ES", { style: "currency", currency: C.moneda });
  const fmt = n => money.format(n);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Iconos (trazo 1,5 px, extremos redondeados) ---------- */
  const PATHS = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
    bag: '<path d="M5 9h14l-1.2 10.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 9z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    ret: '<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2"/>',
    star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" stroke="none"/>',
    e_error: '<circle cx="12" cy="12" r="11" fill="currentColor" stroke="none"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#F3EFE6" stroke-width="2"/>',
    e_aviso: '<path d="M12 1.5L23.5 22H0.5z" fill="currentColor" stroke="none"/><path d="M12 9v6M12 18v.2" stroke="#F3EFE6" stroke-width="2"/>',
    e_ok: '<circle cx="12" cy="12" r="11" fill="currentColor" stroke="none"/><path d="M7 12.5l3.5 3.5L17 9" stroke="#F3EFE6" stroke-width="2"/>'
  };
  const icon = (n, cls = "") => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${PATHS[n]}</svg>`;
  const message = (tipo, titulo, texto) =>
    `<div class="msg msg--${tipo}" role="${tipo === "ok" ? "status" : "alert"}">${icon("e_" + tipo)}<div><p class="msg__title">${esc(titulo)}</p>${texto ? `<p class="t-peq">${esc(texto)}</p>` : ""}</div></div>`;

  /* ---------- Producto: utilidades ---------- */
  const byId = id => D.productos.find(p => p.id === id);
  const catName = id => (D.categorias.find(c => c.id === id) || {}).nombre || "";
  const minPrice = p => Math.min(...Object.values(p.medidas));
  const TAGS = { novedad: "Novedad", oferta: "Oferta", exclusivo: "Exclusivo", agotado: "Agotado" };
  const img = (p, i, alt) => (p.imagenes && p.imagenes[i]) ? `<img src="${esc(p.imagenes[i])}" alt="${esc(alt || p.nombre)}" loading="lazy">` : "";
  const was = (p, price) => p.precioAntes ? `<s>${fmt(Math.ceil(price * p.precioAntes / 10) * 10 - 0.1)}</s>` : "";

  function productCard(p) {
    const tag = p.agotado ? "agotado" : p.tag;
    return `<a class="card" href="producto.html?id=${p.id}">
      <div class="card__media">
        ${tag ? `<span class="tag tag--${tag} card__tag">${TAGS[tag]}</span>` : ""}
        <div class="ph" data-label="Foto de producto">${img(p, 0)}</div>
        <div class="ph ph--alt" data-label="Detalle del tejido">${img(p, 1, p.nombre + " (detalle)")}</div>
      </div>
      <div>
        <span class="t-menu card__brand">${esc(p.marca)}</span>
        <span class="t-fuerte">${esc(p.nombre)}</span>
        <span class="t-precio card__price">${was(p, minPrice(p))}Desde ${fmt(minPrice(p))}</span>
      </div></a>`;
  }

  /* Plazo de entrega estimado (días laborables) */
  function addBusinessDays(n) {
    const d = new Date();
    while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) n--; }
    return d;
  }
  const dayFmt = d => d.toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" }).replace(/[.,]/g, "");
  const deliveryText = () => `Pídelo ahora y recíbelo entre el ${dayFmt(addBusinessDays(C.entrega.diasMin))} y el ${dayFmt(addBusinessDays(C.entrega.diasMax))}`;

  /* ---------- Acordeones ---------- */
  function initAcc(root = document) {
    $$(".acc", root).forEach(acc => {
      if (acc.dataset.ready) return; acc.dataset.ready = "1";
      const btn = $(".acc__btn", acc), panel = $(".acc__panel > div", acc), sign = $(".acc__sign", acc);
      const set = open => {
        acc.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open);
        panel.toggleAttribute("inert", !open); if (sign) sign.textContent = open ? "–" : "+";
      };
      set(acc.classList.contains("is-open"));
      btn.addEventListener("click", () => set(!acc.classList.contains("is-open")));
    });
  }
  const accordion = (titulo, html, open = false, id = "acc" + Math.random().toString(36).slice(2, 7)) =>
    `<div class="acc${open ? " is-open" : ""}"><h3><button class="acc__btn t-menu" aria-controls="${id}" aria-expanded="${open}"><span>${esc(titulo)}</span><span class="acc__sign" aria-hidden="true">+</span></button></h3><div class="acc__panel" id="${id}"><div>${html}</div></div></div>`;

  /* ---------- Cesta (localStorage) ---------- */
  const KEY = "sleap-cesta-v1";
  const cart = {
    items() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } },
    save(items) { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* modo privado */ } cart.render(); },
    price(it) { const p = byId(it.id); return p ? p.medidas[it.medida] * (1 - (it.desc || 0)) : 0; },
    add(item) {
      const items = cart.items(), key = [item.id, item.medida, item.color, item.desc || 0].join("|");
      const found = items.find(i => i.key === key);
      if (found) found.qty += item.qty || 1; else items.push({ ...item, key, qty: item.qty || 1 });
      cart.save(items);
    },
    setQty(key, qty) { cart.save(cart.items().map(i => i.key === key ? { ...i, qty } : i).filter(i => i.qty > 0)); },
    clear() { cart.save([]); },
    count() { return cart.items().reduce((n, i) => n + i.qty, 0); },
    subtotal() { return cart.items().reduce((s, i) => s + cart.price(i) * i.qty, 0); },
    shipping() { const s = cart.subtotal(); return s === 0 || s >= C.envioGratisDesde ? 0 : C.costeEnvio; },
    freeShippingText() {
      const rest = C.envioGratisDesde - cart.subtotal();
      return rest > 0 ? `Te faltan ${fmt(rest)} para el envío gratis` : "Tienes envío gratis";
    },
    render() {
      const n = cart.count();
      $$(".js-cart-count").forEach(b => { b.textContent = n; b.hidden = n === 0; });
      const body = $("#cart-body"), foot = $("#cart-foot"); if (!body) return;
      const items = cart.items();
      $("#cart-title").textContent = `Tu cesta (${n})`;
      if (!items.length) {
        body.innerHTML = `<div class="empty"><p class="t-tarjeta">Tu cesta está vacía</p><p>Elige tus sábanas, toallas o mantas y vuelve aquí para pagar.</p></div>`;
        foot.innerHTML = `<a class="btn btn--primary btn--block" href="categoria.html">Seguir comprando</a>`;
        return;
      }
      const pct = Math.min(100, (cart.subtotal() / C.envioGratisDesde) * 100);
      body.innerHTML = `<div><p>${cart.freeShippingText()}</p><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><span style="width:${pct}%"></span></div></div>` +
        items.map(it => { const p = byId(it.id); if (!p) return ""; return `<div class="cart-line">
          <div class="ph" data-label="">${img(p, 0)}</div>
          <div>
            <div class="cart-line__top"><div><span class="t-menu">${esc(p.marca)}</span><p class="t-fuerte">${esc(p.nombre)}</p><p class="t-peq">${esc(it.medida)} · ${esc(D.COLORES[it.color] || it.color)}${it.desc ? " · Set" : ""}</p></div><p class="t-precio">${fmt(cart.price(it) * it.qty)}</p></div>
            <div class="qty"><button aria-label="Quitar una unidad" data-q="-1" data-k="${esc(it.key)}">−</button><span>${it.qty}</span><button aria-label="Añadir una unidad" data-q="1" data-k="${esc(it.key)}">+</button></div>
            <button class="link t-peq" style="background:none;border:0;margin-left:12px" data-q="0" data-k="${esc(it.key)}">Quitar</button>
          </div></div>`; }).join("");
      foot.innerHTML = `<div class="sum-line t-fuerte"><span>Subtotal</span><span>${fmt(cart.subtotal())}</span></div>
        <p class="t-peq">Impuestos incluidos. El envío se calcula en el siguiente paso.</p>
        <a class="btn btn--primary btn--block" href="checkout.html">Finalizar compra</a>
        <button class="btn btn--secondary btn--block" data-close>Seguir comprando</button>`;
    }
  };

  /* ---------- Cajones ---------- */
  let lastFocus = null;
  function open(id) {
    const el = document.getElementById(id); if (!el) return;
    closeAll(true); lastFocus = document.activeElement;
    el.classList.add("is-open"); $("#scrim").classList.add("is-open"); document.body.classList.add("no-scroll");
    el.setAttribute("aria-hidden", "false");
    const f = $("button, a, input", el); if (f) setTimeout(() => f.focus(), 50);
  }
  function closeAll(keepFocus) {
    $$(".drawer.is-open, .search.is-open").forEach(e => { e.classList.remove("is-open"); e.setAttribute("aria-hidden", "true"); });
    $("#scrim").classList.remove("is-open"); document.body.classList.remove("no-scroll");
    if (!keepFocus && lastFocus) lastFocus.focus();
  }

  /* ---------- Plantilla común ---------- */
  function build() {
    const page = location.pathname.split("/").pop() || "index.html";
    const style = document.body.dataset.header === "transparent" ? "transparent" : "solid";
    let marked = false;
    const nav = C.menu.map(m => { const cur = !marked && m.href.split("?")[0].split("#")[0] === page; if (cur) marked = true; return `<li><a class="t-menu" href="${m.href}"${cur ? ' aria-current="page"' : ""}>${esc(m.texto)}</a></li>`; }).join("");
    const navM = C.menu.map(m => `<a href="${m.href}">${esc(m.texto)}</a>`).join("");

    document.body.insertAdjacentHTML("afterbegin", `
      <a class="skip-link t-menu" href="#contenido">Saltar al contenido</a>
      <div class="announce t-menu" role="region" aria-label="Anuncios">
        <button class="announce__btn" aria-label="Anuncio anterior" data-ann="-1">‹</button>
        <p class="announce__msg" aria-live="polite"></p>
        <button class="announce__btn" aria-label="Anuncio siguiente" data-ann="1">›</button>
      </div>
      <header class="site-header" data-style="${style}">
        <div class="site-header__inner">
          <button class="icon-btn menu-toggle" aria-label="Abrir menú" data-open="menu-drawer">${icon("menu")}</button>
          <nav class="site-nav" aria-label="Principal"><ul>${nav}</ul></nav>
          <a class="site-logo" href="index.html" aria-label="SLEAP, ir al inicio">
            <img class="logo--marino" src="assets/logo/sleap-logo-marino.svg" alt="SLEAP" width="149" height="30">
            <img class="logo--hueso" src="assets/logo/sleap-logo-hueso.svg" alt="" width="149" height="30">
          </a>
          <div class="site-actions">
            <button class="icon-btn" aria-label="Buscar" data-open="search">${icon("search")}</button>
            <a class="icon-btn account-link" aria-label="Mi cuenta" href="legal.html?p=cuenta">${icon("user")}</a>
            <button class="icon-btn" aria-label="Abrir cesta" data-open="cart-drawer">${icon("bag")}<span class="badge js-cart-count" hidden>0</span></button>
          </div>
        </div>
      </header>`);

    document.body.insertAdjacentHTML("beforeend", `
      <footer class="site-footer">
        <div class="site-footer__grid">
          <div><img src="assets/logo/sleap-logo-hueso.svg" alt="SLEAP" width="149" height="30"><p style="max-width:300px">Ropa de cama y toallas para descansar mejor.</p></div>
          <div><h2 class="t-menu">Tienda</h2><ul class="t-peq">${D.categorias.slice(0, 4).map(c => `<li><a href="categoria.html?cat=${c.id}">${c.nombre}</a></li>`).join("")}<li><a href="categoria.html">Marcas</a></li></ul></div>
          <div><h2 class="t-menu">Ayuda</h2><ul class="t-peq"><li><a href="legal.html?p=envios">Envíos</a></li><li><a href="legal.html?p=devoluciones">Devoluciones</a></li><li><a href="guia-medidas.html">Guía de medidas</a></li><li><a href="index.html#preguntas">Preguntas frecuentes</a></li><li><a href="legal.html?p=contacto">Contacto</a></li></ul></div>
          <div><h2 class="t-menu">Legal</h2><ul class="t-peq"><li><a href="legal.html?p=aviso-legal">Aviso legal</a></li><li><a href="legal.html?p=privacidad">Privacidad</a></li><li><a href="legal.html?p=cookies">Cookies</a></li><li><a href="legal.html?p=condiciones">Condiciones de venta</a></li></ul></div>
        </div>
        <div class="site-footer__bottom t-peq"><span>© ${new Date().getFullYear()} SLEAP</span><span>Visa · Mastercard · Bizum · Apple Pay · Google Pay · Klarna</span></div>
      </footer>
      <div class="scrim" id="scrim"></div>
      <aside class="drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true">
        <div class="drawer__head"><h2 class="t-tarjeta" id="cart-title">Tu cesta (0)</h2><button class="icon-btn" aria-label="Cerrar cesta" data-close>${icon("close")}</button></div>
        <div class="drawer__body" id="cart-body"></div><div class="drawer__foot" id="cart-foot"></div>
      </aside>
      <aside class="drawer drawer--left" id="menu-drawer" role="dialog" aria-modal="true" aria-label="Menú" aria-hidden="true">
        <div class="drawer__head"><span class="t-menu">Menú</span><button class="icon-btn" aria-label="Cerrar menú" data-close>${icon("close")}</button></div>
        <nav class="menu-links" aria-label="Menú móvil">${navM}</nav>
      </aside>
      <div class="search" id="search" role="dialog" aria-modal="true" aria-label="Buscar" aria-hidden="true">
        <div class="search__row"><input class="input" id="search-input" type="search" placeholder="Busca sábanas, toallas, marcas…" aria-label="Buscar"><button class="icon-btn" aria-label="Cerrar búsqueda" data-close>${icon("close")}</button></div>
        <div class="search__results" id="search-results"></div>
      </div>`);

    /* Barra de anuncios */
    let a = 0; const msg = $(".announce__msg"), show = () => { msg.textContent = C.anuncios[a]; }; show();
    $$("[data-ann]").forEach(b => b.addEventListener("click", () => { a = (a + Number(b.dataset.ann) + C.anuncios.length) % C.anuncios.length; show(); }));
    if (!reduceMotion && C.anuncios.length > 1) setInterval(() => { a = (a + 1) % C.anuncios.length; show(); }, 6000);

    /* Cabecera transparente → sólida al hacer scroll */
    const header = $(".site-header");
    if (style === "transparent") {
      const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > $(".announce").offsetHeight);
      onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* Cajones y buscador */
    document.addEventListener("click", e => {
      const o = e.target.closest("[data-open]"); if (o) { open(o.dataset.open); if (o.dataset.open === "search") setTimeout(() => $("#search-input").focus(), 100); }
      if (e.target.closest("[data-close]") || e.target.id === "scrim") closeAll();
      const q = e.target.closest("[data-q]");
      if (q) { const it = cart.items().find(i => i.key === q.dataset.k); if (it) cart.setQty(it.key, q.dataset.q === "0" ? 0 : it.qty + Number(q.dataset.q)); }
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });
    $("#search-input").addEventListener("input", e => {
      const t = e.target.value.trim().toLowerCase(), out = $("#search-results");
      if (t.length < 2) { out.innerHTML = ""; return; }
      const r = D.productos.filter(p => (p.nombre + " " + p.marca + " " + p.material + " " + catName(p.categoria)).toLowerCase().includes(t)).slice(0, 8);
      out.innerHTML = r.length ? r.map(p => `<a href="producto.html?id=${p.id}"><span class="t-fuerte">${esc(p.nombre)}</span><span>${fmt(minPrice(p))}</span></a>`).join("") : `<p>No hay resultados para «${esc(e.target.value)}». Prueba con otra palabra, por ejemplo «lino» o «toalla».</p>`;
    });
    cart.render();
  }

  window.SLEAP = { $, $$, esc, fmt, icon, message, byId, catName, minPrice, productCard, was, img, TAGS, deliveryText, initAcc, accordion, cart, open, closeAll, reduceMotion };
  document.addEventListener("DOMContentLoaded", () => { build(); document.dispatchEvent(new Event("sleap:ready")); });
})();
