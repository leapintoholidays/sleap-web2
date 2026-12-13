/* =========================================================
   SLEAP · Configuración
   Valores de negocio que se usan en toda la web.
   ⚠ Los marcados con "PENDIENTE" son ejemplos: confírmalos antes de publicar.
   ========================================================= */
window.SLEAP_CONFIG = {
  nombre: "SLEAP",
  moneda: "EUR",
  ivaPorcentaje: 21,

  envioGratisDesde: 50,      // PENDIENTE: umbral de envío gratis (€)
  costeEnvio: 4.95,          // PENDIENTE: coste de envío por debajo del umbral (€)
  descuentoSet: 0.10,        // PENDIENTE: descuento al comprar un set (0.10 = 10 %)
  diasDevolucion: 14,        // Desistimiento legal mínimo en la UE
  entrega: { diasMin: 1, diasMax: 2 },   // PENDIENTE: plazo en días laborables (Península)

  /* Textos de la barra de anuncios (rotan solos; se pueden quitar o añadir) */
  anuncios: [
    "Envío gratis desde 50 € · Entrega en 24/48 h",
    "Devoluciones fáciles durante 14 días",
    "Pago seguro con tarjeta, Bizum y Apple Pay"
  ],

  /* Menú principal */
  menu: [
    { texto: "Inicio", href: "index.html" },
    { texto: "Tienda", href: "categoria.html" },
    { texto: "Marcas", href: "categoria.html" },          // PENDIENTE: página de marcas
    { texto: "Crea tu set", href: "crea-tu-set.html" },
    { texto: "Contacto", href: "legal.html?p=contacto" }
  ]
};
