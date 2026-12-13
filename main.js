/* =========================================================
   SLEAP · Comportamiento de cada página
   Cada función se activa según <body data-page="...">.
   ========================================================= */
document.addEventListener("sleap:ready", () => {
  const S = window.SLEAP, C = window.SLEAP_CONFIG, D = window.SLEAP_DATA;
  const { $, $$, esc, fmt, icon, message, byId, catName, minPrice, productCard, cart } = S;
  const params = new URLSearchParams(location.search);
  const page = document.body.dataset.page;
  const stars = () => `<div class="stars" role="img" aria-label="5 de 5 estrellas">${icon("star").repeat(5)}</div>`;

  /* ---------- Home ---------- */
  function home() {
    $("#cats").innerHTML = D.categorias.slice(0, 4).map(c =>
      `<a class="cat" href="categoria.html?cat=${c.id}"><div class="ph" data-label="Foto de categoría">${c.imagen ? `<img src="${esc(c.imagen)}" alt="" loading="lazy">` : ""}</div><h3 class="t-tarjeta">${esc(c.nombre)}</h3></a>`).join("");
    $("#best").innerHTML = D.productos.filter(p => p.destacado).slice(0, 4).map(productCard).join("");
    $("#brands").innerHTML = D.marcas.map(m => `<a class="t-menu" href="categoria.html">${esc(m.toUpperCase())}</a>`).join("");
    $("#reviews").innerHTML = D.resenas.map(r => `<figure class="review">${stars()}<blockquote style="margin:0">${esc(r.texto)}</blockquote><figcaption class="t-peq">${esc(r.autor)}</figcaption></figure>`).join("");
    $("#faq").insertAdjacentHTML("beforeend", D.faq.map((f, i) => S.accordion(f.p, `<p>${esc(f.r)}</p>`, false, "faq" + i)).join(""));
    S.initAcc($("#faq"));
    $("#newsletter-form").addEventListener("submit", e => {
      e.preventDefault(); const f = e.target, email = f.email, out = $("#newsletter-msg");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) { email.setAttribute("aria-invalid", "true"); out.innerHTML = message("error", "Revisa tu correo", "Escríbelo con este formato: nombre@dominio.es"); return; }
      if (!f.consent.checked) { out.innerHTML = message("aviso", "Falta tu consentimiento", "Marca la casilla para poder enviarte comunicaciones."); return; }
      email.removeAttribute("aria-invalid"); out.innerHTML = message("ok", "Suscripción confirmada", "Gracias. Te hemos enviado tu descuento de bienvenida. (Maqueta: no se envía nada.)"); f.reset();
    });
  }

  /* ---------- Categoría ---------- */
  function categoria() {
    const cat = params.get("cat"), PAGE = 9; let shown = PAGE;
    const base = cat ? D.productos.filter(p => p.categoria === cat) : D.productos;
    const title = cat ? catName(cat) || "Tienda" : "Tienda";
    document.title = `${title} · SLEAP`; $("#cat-title").textContent = title; $("#cat-crumb").textContent = title;
    const groups = [
      { id: "medida", nombre: "Medida", vals: p => Object.keys(p.medidas) },
      { id: "material", nombre: "Material", vals: p => [p.material] },
      { id: "color", nombre: "Color", vals: p => p.colores, color: true },
      { id: "marca", nombre: "Marca", vals: p => [p.marca] },
      { id: "precio", nombre: "Precio", vals: p => [minPrice(p) < 50 ? "Hasta 50 €" : minPrice(p) <= 100 ? "50 € – 100 €" : "Más de 100 €"], fixed: ["Hasta 50 €", "50 € – 100 €", "Más de 100 €"] }
    ];
    const sel = Object.fromEntries(groups.map(g => [g.id, new Set()]));
    $("#filters-groups").innerHTML = groups.map(g => {
      const vals = g.fixed || [...new Set(base.flatMap(g.vals))].sort((a, b) => a.localeCompare(b, "es", { numeric: true }));
      if (!vals.length) return "";
      const body = g.color
        ? `<div class="swatches">${vals.map(v => `<button class="swatch" style="--sw:var(--color-${v})" aria-pressed="false" aria-label="${esc(D.COLORES[v])}" data-g="${g.id}" data-v="${esc(v)}"></button>`).join("")}</div>`
        : vals.map(v => `<label class="check"><input type="checkbox" data-g="${g.id}" data-v="${esc(v)}"><span>${esc(v)}</span></label>`).join("");
      return `<div class="filter-group"><fieldset><legend class="t-menu">${g.nombre}</legend>${body}</fieldset></div>`;
    }).join("");
    const sorters = { novedades: () => 0, "precio-asc": (a, b) => minPrice(a) - minPrice(b), "precio-desc": (a, b) => minPrice(b) - minPrice(a), nombre: (a, b) => a.nombre.localeCompare(b.nombre, "es") };
    function render() {
      let list = base.filter(p => groups.every(g => !sel[g.id].size || g.vals(p).some(v => sel[g.id].has(v))));
      list = list.slice().sort(sorters[$("#sort").value]);
      $("#grid").innerHTML = list.length ? list.slice(0, shown).map(productCard).join("") : "";
      $("#empty").innerHTML = list.length ? "" : `<div class="no-results"><p class="t-tarjeta">No hay productos con estos filtros</p><p>Quita algún filtro para ver más resultados.</p><button class="btn btn--secondary" id="reset">Quitar filtros</button></div>`;
      $("#count").textContent = `${list.length} ${list.length === 1 ? "producto" : "productos"}`;
      $("#shown").textContent = list.length ? `Mostrando ${Math.min(shown, list.length)} de ${list.length} productos` : "";
      $("#more").hidden = shown >= list.length;
      const act = groups.flatMap(g => [...sel[g.id]].map(v => ({ g: g.id, v })));
      $("#active").innerHTML = act.length ? `<span class="t-peq">Filtros activos:</span>` + act.map(a => `<button class="tag" data-rm-g="${a.g}" data-rm-v="${esc(a.v)}" aria-label="Quitar filtro ${esc(D.COLORES[a.v] || a.v)}">${esc(D.COLORES[a.v] || a.v)} ×</button>`).join("") : "";
    }
    const sync = () => $$("[data-g]").forEach(el => { const on = sel[el.dataset.g].has(el.dataset.v); if (el.type === "checkbox") el.checked = on; else el.setAttribute("aria-pressed", on); });
    const toggle = (g, v) => { sel[g].has(v) ? sel[g].delete(v) : sel[g].add(v); shown = PAGE; sync(); render(); };
    $("#filters-groups").addEventListener("click", e => { const b = e.target.closest("button.swatch"); if (b) toggle(b.dataset.g, b.dataset.v); });
    $("#filters-groups").addEventListener("change", e => { if (e.target.dataset.g) toggle(e.target.dataset.g, e.target.dataset.v); });
    $("#active").addEventListener("click", e => { const b = e.target.closest("[data-rm-g]"); if (b) toggle(b.dataset.rmG, b.dataset.rmV); });
    $("#empty").addEventListener("click", e => { if (e.target.id === "reset") { Object.values(sel).forEach(s => s.clear()); sync(); render(); } });
    $("#sort").addEventListener("change", render);
    $("#more").addEventListener("click", () => { shown += PAGE; render(); });
    const ft = $("#filters-toggle"); ft.addEventListener("click", () => { const o = $("#filters").classList.toggle("is-open"); ft.setAttribute("aria-expanded", o); });
    render();
  }

  /* ---------- Producto ---------- */
  function producto() {
    const p = byId(params.get("id")), root = $("#pdp");
    if (!p) { root.innerHTML = `<div style="grid-column:1/-1">${message("error", "No encontramos este producto", "Puede que el enlace sea antiguo.")}<p style="margin-top:24px"><a class="btn btn--secondary" href="categoria.html">Ver la tienda</a></p></div>`; return; }
    document.title = `${p.nombre} · SLEAP`;
    $("#crumb-cat").innerHTML = `<a href="categoria.html?cat=${p.categoria}">${esc(catName(p.categoria))}</a>`; $("#crumb-prod").textContent = p.nombre;
    const sizes = Object.keys(p.medidas); let size = sizes[Math.min(2, sizes.length - 1)], color = p.colores[0];
    const tag = p.agotado ? "agotado" : p.tag;
    root.innerHTML = `
      <div class="pdp__gallery">
        <div class="ph ph--main" data-label="Foto principal del producto">${S.img(p, 0)}</div>
        <div class="pdp__gallery-row"><div class="ph" style="--ph:var(--color-topo)" data-label="Detalle del tejido">${S.img(p, 1, p.nombre + " (detalle)")}</div><div class="ph" style="--ph:var(--color-oliva)" data-label="Foto de ambiente">${S.img(p, 2, p.nombre + " (ambiente)")}</div></div>
      </div>
      <div class="pdp__info is-sticky">
        <div class="pdp__tags">${tag ? `<span class="tag tag--${tag}">${S.TAGS[tag]}</span>` : ""}</div>
        <div><span class="t-menu">${esc(p.marca)}</span><h1 class="t-seccion">${esc(p.nombre)}</h1></div>
        <p class="t-precio" id="price"></p>
        <ul class="facts t-fuerte"><li>${esc(p.composicion)}</li><li>${esc(p.hilos)}</li><li>Lavable a ${esc(p.lavado)}</li></ul>
        <ul class="benefits"><li>${icon("check")}Tacto suave desde el primer uso</li><li>${icon("check")}Más suave con cada lavado</li><li>${icon("check")}Pensado para dormir mejor</li></ul>
        <div><span class="t-menu pdp__label">Elige medida</span><div class="chips" id="sizes">${sizes.map(s => `<button class="chip" aria-pressed="${s === size}" data-size="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>
        <div><span class="t-menu pdp__label" id="color-label"></span><div class="swatches" id="colors">${p.colores.map(c => `<button class="swatch" style="--sw:var(--color-${c})" aria-pressed="${c === color}" aria-label="${esc(D.COLORES[c])}" data-color="${c}"></button>`).join("")}</div></div>
        <p class="delivery">${esc(S.deliveryText())}</p>
        <button class="btn btn--primary btn--block" id="add"></button>
        <p class="t-peq">Paga en 3 plazos sin intereses con Klarna.</p>
        <div class="trust-box t-peq"><div><b class="t-fuerte">Envío gratis</b><small>desde ${fmt(C.envioGratisDesde)}</small></div><div><b class="t-fuerte">Devolución</b><small>${C.diasDevolucion} días</small></div><div><b class="t-fuerte">Pago seguro</b><small>Tarjeta y Bizum</small></div><div><b class="t-fuerte">Calidad</b><small>Selección cuidada</small></div></div>
        <div>${S.accordion("Descripción", `<p>${esc(p.descripcion)}</p>`, true)}${S.accordion("Composición", `<p>${esc(p.composicion)}. ${esc(p.hilos)}.</p>`)}${S.accordion("Medidas", `<p>Consulta la <a class="link" href="guia-medidas.html">guía de medidas</a> para elegir bien.</p>`)}${S.accordion("Cuidados y lavado", `<p>Lavar a ${esc(p.lavado)} con colores similares. Secar al aire o en secadora a baja temperatura.</p>`)}${S.accordion("Envíos y devoluciones", `<p>Envío gratis desde ${fmt(C.envioGratisDesde)}. Tienes ${C.diasDevolucion} días para devolver tu pedido.</p>`)}</div>
      </div>`;
    const paint = () => {
      const price = p.medidas[size];
      $("#price").innerHTML = `${S.was(p, price)}${fmt(price)}`;
      $("#color-label").textContent = `Color: ${D.COLORES[color]}`;
      const b = $("#add"); b.disabled = !!p.agotado; b.textContent = p.agotado ? "Agotado" : `Añadir a la cesta · ${fmt(price)}`;
    };
    $("#sizes").addEventListener("click", e => { const b = e.target.closest("[data-size]"); if (!b) return; size = b.dataset.size; $$("#sizes .chip").forEach(c => c.setAttribute("aria-pressed", c === b)); paint(); });
    $("#colors").addEventListener("click", e => { const b = e.target.closest("[data-color]"); if (!b) return; color = b.dataset.color; $$("#colors .swatch").forEach(c => c.setAttribute("aria-pressed", c === b)); paint(); });
    $("#add").addEventListener("click", () => { cart.add({ id: p.id, medida: size, color }); S.open("cart-drawer"); });
    S.initAcc(root); paint();
    const rel = D.productos.filter(x => x.id !== p.id && x.categoria !== p.categoria).slice(0, 4);
    $("#related").innerHTML = rel.map(productCard).join("");
  }

  /* ---------- Crea tu set ---------- */
  function crearSet() {
    const BEDS = ["90 cm", "135 cm", "150 cm", "180 cm"]; let bed = "150 cm";
    const opts = c => D.productos.filter(p => p.categoria === c && !p.agotado);
    const sel = (id, label, list) => `<div class="field"><label for="${id}">${label}</label><select class="select" id="${id}">${list.map(p => `<option value="${p.id}">${esc(p.nombre)}</option>`).join("")}</select></div>`;
    $("#set-sizes").innerHTML = BEDS.map(s => `<button class="chip" aria-pressed="${s === bed}" data-size="${s}">${s}</button>`).join("");
    $("#set-sabanas").innerHTML = sel("p-sabanas", "Sábanas", opts("sabanas").filter(p => !/bajera/i.test(p.nombre)));
    $("#set-funda").innerHTML = sel("p-funda", "Funda nórdica", opts("fundas-nordicas"));
    const alm = opts("almohadas");
    $("#set-almohadas").innerHTML = sel("p-almohada", "Almohadas", alm) + `<div class="field"><label for="q-almohada">Cantidad</label><select class="select" id="q-almohada"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></div>`;
    const lines = () => [
      { id: $("#p-sabanas").value, medida: bed, qty: 1 },
      { id: $("#p-funda").value, medida: bed, qty: 1 },
      { id: $("#p-almohada").value, medida: "90 cm", qty: Number($("#q-almohada").value) }
    ].filter(l => byId(l.id) && byId(l.id).medidas[l.medida]);
    function summary() {
      const L = lines(), sub = L.reduce((s, l) => s + byId(l.id).medidas[l.medida] * l.qty, 0), d = sub * C.descuentoSet;
      $("#set-summary").innerHTML = `<dl>${L.map(l => `<div><dt>${esc(byId(l.id).nombre)}${l.qty > 1 ? ` × ${l.qty}` : ""}<br><span class="t-peq">${esc(l.medida)}</span></dt><dd>${fmt(byId(l.id).medidas[l.medida] * l.qty)}</dd></div>`).join("")}
        <div><dt>Descuento del set (${Math.round(C.descuentoSet * 100)} %)</dt><dd>−${fmt(d)}</dd></div><div class="total t-fuerte"><dt>Total</dt><dd>${fmt(sub - d)}</dd></div></dl>`;
      $("#set-add").disabled = !L.length;
    }
    $("#set-sizes").addEventListener("click", e => { const b = e.target.closest("[data-size]"); if (!b) return; bed = b.dataset.size; $$("#set-sizes .chip").forEach(c => c.setAttribute("aria-pressed", c === b)); summary(); });
    $$("select").forEach(s => s.addEventListener("change", summary));
    $("#set-add").addEventListener("click", () => { lines().forEach(l => cart.add({ id: l.id, medida: l.medida, color: byId(l.id).colores[0], qty: l.qty, desc: C.descuentoSet })); S.open("cart-drawer"); });
    summary();
  }

  /* ---------- Checkout (maqueta) ---------- */
  function checkout() {
    const items = cart.items(), form = $("#checkout-form");
    const iva = t => t - t / (1 + C.ivaPorcentaje / 100);
    function aside() {
      const sub = cart.subtotal(), ship = cart.shipping(), total = sub + ship;
      $("#co-aside").innerHTML = `<h2 class="t-tarjeta">Resumen</h2>` + (cart.items().length ? cart.items().map(it => { const p = byId(it.id); return `<div class="sum-line"><span>${esc(p.nombre)}<br><span class="t-peq">${esc(it.medida)} · ${esc(D.COLORES[it.color])} · × ${it.qty}</span></span><span>${fmt(cart.price(it) * it.qty)}</span></div>`; }).join("") : `<p>Tu cesta está vacía.</p>`) +
        `<div class="sum-line"><span>Subtotal</span><span>${fmt(sub)}</span></div><div class="sum-line"><span>Envío</span><span>${ship ? fmt(ship) : "Gratis"}</span></div><div class="sum-line t-fuerte"><span>Total</span><span>${fmt(total)}</span></div><p class="t-peq">Incluye ${fmt(iva(total))} de IVA (${C.ivaPorcentaje} %).</p>`;
    }
    aside();
    if (!items.length) { $("#co-empty").innerHTML = message("aviso", "Tu cesta está vacía", "Añade algún producto para probar el proceso de compra."); }
    const required = { nombre: "Escribe tu nombre", apellidos: "Escribe tus apellidos", email: "Escribe un correo válido (nombre@dominio.es)", direccion: "Escribe tu dirección", cp: "El código postal tiene 5 números", ciudad: "Escribe tu ciudad" };
    form.addEventListener("submit", e => {
      e.preventDefault(); let bad = null;
      Object.entries(required).forEach(([k, m]) => {
        const el = form.elements[k], v = el.value.trim(); let ok = !!v;
        if (k === "email") ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v); if (k === "cp") ok = /^\d{5}$/.test(v);
        el.setAttribute("aria-invalid", !ok); $(`#err-${k}`).textContent = ok ? "" : m; if (!ok && !bad) bad = el;
      });
      const out = $("#co-msg");
      if (bad) { bad.focus(); out.innerHTML = message("error", "Revisa los campos marcados", "Hay datos que faltan o no son correctos."); return; }
      if (!cart.items().length) { out.innerHTML = message("aviso", "Tu cesta está vacía", "Añade algún producto antes de pagar."); return; }
      out.innerHTML = message("ok", "Pedido de prueba confirmado", "Esto es una maqueta: no se ha enviado ni cobrado nada. En la tienda real este paso lo gestiona Shopify.");
      cart.clear(); aside(); form.reset();
    });
  }

  /* ---------- Legales y contacto (plantilla) ---------- */
  function legal() {
    const T = {
      "aviso-legal": "Aviso legal", privacidad: "Política de privacidad", cookies: "Política de cookies", condiciones: "Condiciones de venta",
      envios: "Envíos", devoluciones: "Devoluciones", contacto: "Contacto", cuenta: "Mi cuenta"
    };
    const key = T[params.get("p")] ? params.get("p") : "aviso-legal", title = T[key];
    document.title = `${title} · SLEAP`; $("#doc-title").textContent = title; $("#doc-crumb").textContent = title;
    const legalKeys = ["aviso-legal", "privacidad", "cookies", "condiciones"];
    $("#doc-body").innerHTML = key === "cuenta"
      ? message("aviso", "Área de cliente pendiente", "Las cuentas de cliente las gestionará Shopify (pedidos, direcciones y favoritos).")
      : message("aviso", "Texto pendiente de redactar", legalKeys.includes(key) ? "Este documento debe redactarlo o revisarlo un profesional (datos de la empresa, RGPD, cookies reales usadas…). No publiques la web sin él." : "Completa esta página con la información real del negocio.") +
        `<h2 class="t-tarjeta">${key === "contacto" ? "Cómo contactar" : "Qué debe incluir"}</h2><p>${{
          "aviso-legal": "Identificación del titular (nombre o razón social, NIF, domicilio, correo), condiciones de uso del sitio y propiedad intelectual.",
          privacidad: "Responsable del tratamiento, finalidades, base legal, plazos de conservación, destinatarios y derechos de las personas (acceso, rectificación, supresión…).",
          cookies: "Lista de cookies que usa la web, su finalidad y cómo aceptarlas o rechazarlas. Necesita un banner de consentimiento antes de activar analítica o publicidad.",
          condiciones: "Proceso de compra, precios con IVA, formas de pago, entrega, garantía legal y derecho de desistimiento de 14 días.",
          envios: `Zonas (Península, Baleares, Canarias), plazos, costes y umbral de envío gratis (ahora ${fmt(C.envioGratisDesde)} como ejemplo).`,
          devoluciones: `Plazo de ${C.diasDevolucion} días, cómo solicitarlas, estado del producto, reembolso y quién paga el transporte.`,
          contacto: "Correo, teléfono o formulario, horario de atención y plazo de respuesta."
        }[key]}</p>`;
  }

  ({ home, categoria, producto, "crea-tu-set": crearSet, checkout, legal }[page] || (() => {}))();
  S.initAcc();
});
