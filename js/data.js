/* =========================================================
   SLEAP · Datos de ejemplo (catálogo, categorías, marcas…)
   Cuando conectes Shopify, esto se sustituye por los datos de la tienda.
   Para añadir fotos: pon la ruta en `imagenes` (ver README).
   ========================================================= */
(function () {
  const COLORES = { hueso: "Hueso", arena: "Arena", oliva: "Oliva", marino: "Marino", topo: "Topo" };
  const MED_CAMA = (a, b, c, d) => ({ "90 cm": a, "135 cm": b, "150 cm": c, "180 cm": d });

  /* Para poner foto a una categoría: añade imagen: "assets/img/categoria-sabanas.jpg" */
  const categorias = [
    { id: "sabanas", nombre: "Sábanas" },
    { id: "fundas-nordicas", nombre: "Fundas nórdicas" },
    { id: "toallas", nombre: "Toallas" },
    { id: "mantas", nombre: "Mantas y colchas" },
    { id: "almohadas", nombre: "Almohadas" },
    { id: "accesorios", nombre: "Accesorios" }
  ];

  /* tag: novedad | oferta | exclusivo   ·   agotado: true   ·   precioAntes: precio tachado (solo oferta) */
  const productos = [
    { id: "sabanas-percal-algodon", nombre: "Juego de sábanas percal de algodón", marca: "Marca 01", categoria: "sabanas", material: "Algodón percal", colores: ["arena", "hueso", "oliva", "marino"], medidas: MED_CAMA(49.9, 54.9, 59.9, 69.9), tag: "novedad", destacado: true, composicion: "100 % algodón", hilos: "Percal 180 hilos", lavado: "40 °C", descripcion: "Sábanas de percal de algodón: frescas, ligeras y con un tacto suave desde el primer uso. Incluye bajera, encimera y fundas de almohada." },
    { id: "sabanas-lino-lavado", nombre: "Sábanas de lino lavado", marca: "Marca 02", categoria: "sabanas", material: "Lino lavado", colores: ["arena", "oliva"], medidas: MED_CAMA(89.9, 99.9, 109.9, 129.9), tag: "oferta", precioAntes: 1.15, destacado: true, composicion: "100 % lino", hilos: "Lino lavado", lavado: "40 °C", descripcion: "Lino lavado a la piedra: más suave con cada lavado y con la caída natural del tejido." },
    { id: "sabanas-saten-algodon", nombre: "Juego de sábanas satén de algodón", marca: "Marca 03", categoria: "sabanas", material: "Satén de algodón", colores: ["hueso", "marino"], medidas: MED_CAMA(64.9, 69.9, 79.9, 94.9), composicion: "100 % algodón", hilos: "Satén 300 hilos", lavado: "40 °C", descripcion: "Satén de algodón de tacto sedoso y ligero brillo." },
    { id: "bajera-ajustable-algodon", nombre: "Bajera ajustable de algodón", marca: "Marca 01", categoria: "sabanas", material: "Algodón percal", colores: ["hueso", "arena", "marino"], medidas: MED_CAMA(24.9, 27.9, 29.9, 34.9), composicion: "100 % algodón", hilos: "Percal 180 hilos", lavado: "40 °C", descripcion: "Bajera con goma perimetral para colchones de hasta 30 cm." },
    { id: "sabanas-percal-estampadas", nombre: "Sábanas percal estampadas", marca: "Marca 02", categoria: "sabanas", material: "Algodón percal", colores: ["arena", "topo"], medidas: MED_CAMA(54.9, 59.9, 64.9, 74.9), tag: "novedad", composicion: "100 % algodón", hilos: "Percal 180 hilos", lavado: "40 °C", descripcion: "Estampado de líneas suaves en tonos tierra." },
    { id: "sabanas-termicas-franela", nombre: "Juego de sábanas térmicas", marca: "Marca 03", categoria: "sabanas", material: "Franela de algodón", colores: ["hueso", "topo"], medidas: MED_CAMA(59.9, 64.9, 69.9, 79.9), composicion: "100 % algodón", hilos: "Franela", lavado: "40 °C", descripcion: "Franela cepillada para las noches de invierno." },
    { id: "funda-nordica-algodon", nombre: "Funda nórdica de algodón", marca: "Marca 01", categoria: "fundas-nordicas", material: "Algodón percal", colores: ["hueso", "arena", "oliva"], medidas: MED_CAMA(59.9, 69.9, 79.9, 89.9), destacado: true, tag: "exclusivo", composicion: "100 % algodón", hilos: "Percal 180 hilos", lavado: "40 °C", descripcion: "Funda nórdica con cierre de botones ocultos e incluye fundas de almohada." },
    { id: "funda-nordica-lino", nombre: "Funda nórdica de lino lavado", marca: "Marca 02", categoria: "fundas-nordicas", material: "Lino lavado", colores: ["arena", "oliva", "topo"], medidas: MED_CAMA(89.9, 99.9, 109.9, 119.9), tag: "oferta", precioAntes: 1.15, destacado: true, composicion: "100 % lino", hilos: "Lino lavado", lavado: "40 °C", descripcion: "Funda nórdica de lino lavado con acabado arrugado natural." },
    { id: "toalla-bano-algodon", nombre: "Toalla de baño de algodón", marca: "Marca 03", categoria: "toallas", material: "Algodón rizo", colores: ["hueso", "arena", "oliva", "marino"], medidas: { "Mano": 9.9, "Baño": 14.9, "Sábana de baño": 24.9 }, destacado: true, composicion: "100 % algodón", hilos: "Rizo 500 g/m²", lavado: "60 °C", descripcion: "Algodón rizo de alto gramaje: absorbente y de secado rápido." },
    { id: "toalla-lino", nombre: "Toalla de lino", marca: "Marca 02", categoria: "toallas", material: "Lino", colores: ["arena", "topo"], medidas: { "Mano": 14.9, "Baño": 22.9 }, agotado: true, composicion: "100 % lino", hilos: "Lino", lavado: "40 °C", descripcion: "Toalla de lino, ligera y de secado muy rápido." },
    { id: "manta-punto-grueso", nombre: "Manta de punto grueso", marca: "Marca 01", categoria: "mantas", material: "Punto grueso", colores: ["hueso", "arena", "oliva"], medidas: { "130 × 170 cm": 59.9, "150 × 200 cm": 79.9 }, tag: "novedad", destacado: true, composicion: "100 % algodón", hilos: "Punto grueso", lavado: "30 °C", descripcion: "Manta de punto grueso para el sofá o a los pies de la cama." },
    { id: "almohada-fibra", nombre: "Almohada de fibra", marca: "Marca 03", categoria: "almohadas", material: "Fibra", colores: ["hueso"], medidas: { "70 cm": 24.9, "90 cm": 29.9, "105 cm": 34.9 }, composicion: "Funda 100 % algodón, relleno de fibra", hilos: "Fibra hueca", lavado: "40 °C", descripcion: "Almohada de firmeza media, apta para lavadora." },
    { id: "cubrecolchon-algodon", nombre: "Cubrecolchón", marca: "Marca 01", categoria: "accesorios", material: "Algodón percal", colores: ["hueso"], medidas: MED_CAMA(29.9, 39.9, 44.9, 54.9), composicion: "100 % algodón", hilos: "Percal", lavado: "40 °C", descripcion: "Protege el colchón y facilita la limpieza." }
  ];

  /* Los 'precioAntes' se guardan como factor (1.15 = un 15 % más caro que el precio actual) */
  productos.forEach(p => { p.imagenes = p.imagenes || []; });

  const marcas = ["Marca 01", "Marca 02", "Marca 03", "Marca 04", "Marca 05"];

  const faq = [
    { p: "¿Cuánto tarda en llegar mi pedido?", r: "En la Península, entre 24 y 48 horas laborables desde que se confirma el pedido. Para Baleares y Canarias el plazo es mayor; se indica en el checkout. (Textos pendientes de confirmar.)" },
    { p: "¿Puedo devolver un producto?", r: "Sí. Dispones de 14 días desde que recibes el pedido para devolverlo. Los detalles estarán en la página de devoluciones. (Texto pendiente de confirmar.)" },
    { p: "¿Qué medida de cama necesito?", r: "Consulta la guía de medidas: te indicamos qué sábana, bajera y funda nórdica corresponde a cada cama." }
  ];

  const resenas = [
    { autor: "Cliente verificado", texto: "Texto de ejemplo: aquí aparecerán opiniones reales de clientes verificados." },
    { autor: "Cliente verificado", texto: "Texto de ejemplo: aquí aparecerán opiniones reales de clientes verificados." },
    { autor: "Cliente verificado", texto: "Texto de ejemplo: aquí aparecerán opiniones reales de clientes verificados." }
  ];

  window.SLEAP_DATA = { COLORES, categorias, productos, marcas, faq, resenas };
})();
