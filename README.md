# SLEAP · Plantilla web

Plantilla de la tienda online **SLEAP** (ropa de cama y toallas) en HTML, CSS y JavaScript puros, sin dependencias ni proceso de compilación. Es la traducción a código del prototipo de Figma y sirve para **ver y retocar el diseño** en GitHub antes de montar la tienda real en Shopify.

> **Es una maqueta.** Los productos, precios, marcas y reseñas son datos de ejemplo, y la compra no cobra nada. Lo que sigue pendiente está al final de este documento.

## Cómo verla

**En tu ordenador**

```bash
cd sleap-web
python3 -m http.server 8000     # o: npx serve
```

Abre <http://localhost:8000>. (Con doble clic en `index.html` casi todo funciona, pero algunos navegadores bloquean cosas desde `file://`; usa el servidor local.)

**En GitHub (GitHub Pages)**

1. Crea un repositorio nuevo en GitHub y sube **el contenido** de esta carpeta (que `index.html` quede en la raíz).
2. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Elige la rama `main` y la carpeta `/ (root)` → **Save**.
4. En uno o dos minutos la web estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

Todas las rutas son relativas, así que funciona dentro de una subcarpeta de GitHub Pages. Cada cambio que subas (commit) se publica solo.

## Estructura

```
index.html          Home
categoria.html      Listado con filtros y orden (?cat=sabanas)
producto.html       Ficha de producto (?id=sabanas-percal-algodon)
crea-tu-set.html    Constructor de sets con descuento
checkout.html       Maqueta del proceso de compra (validación de formulario)
guia-medidas.html   Guía de medidas y materiales
legal.html          Plantilla de páginas legales y contacto (?p=privacidad)
404.html            Página de error
css/tokens.css      Colores, espaciados, radios, tipografías (= variables de Figma)
css/styles.css      Estilos de todos los componentes y páginas
js/config.js        Valores de negocio (envío gratis, descuento del set, plazos, menú)
js/data.js          Catálogo de ejemplo, categorías, marcas, FAQ, reseñas
js/layout.js        Cabecera, pie, cesta, buscador, menú móvil (se inyectan en todas las páginas)
js/main.js          Comportamiento de cada página
assets/fonts        Fraunces y DM Sans, alojadas en la propia web (sin Google Fonts)
assets/logo         Logo e icono en SVG (marino y hueso) y favicon
assets/img          Aquí van tus fotos
```

## Qué editar para cambiar cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Colores, radios, espaciados | `css/tokens.css` |
| Envío gratis, descuento del set, plazo de entrega, textos de la barra superior, menú | `js/config.js` |
| Productos, precios, categorías, marcas, preguntas frecuentes | `js/data.js` |
| Cabecera o pie de página | `js/layout.js` |
| Textos de la home | `index.html` |
| Aspecto de un componente (botón, tarjeta, etiqueta…) | `css/styles.css` |

### Poner fotos
- **Producto:** en `js/data.js`, rellena `imagenes` con rutas: la primera es la foto principal, la segunda el detalle del tejido (la que aparece al pasar el cursor) y la tercera la de ambiente. Ejemplo: `imagenes: ["assets/img/sabanas-1.jpg", "assets/img/sabanas-2.jpg"]`.
- **Categoría:** añade `imagen: "assets/img/categoria-sabanas.jpg"` a la categoría en `js/data.js`.
- **Hero:** en `index.html`, a la sección `class="hero"` añade `style="--hero-img:url('assets/img/hero.jpg')"`.
- **Bloque editorial:** sustituye el `<div class="ph" …>` por un `<div class="ph"><img src="assets/img/editorial.jpg" alt="Descripción"></div>`.
- Formato recomendado: tarjetas 4:5, hero 16:9 horizontal. Sube las fotos en JPG o WebP optimizadas (menos de 300 KB cada una).

## De Figma a código

| Figma | Código |
|---|---|
| Variables de color / espaciado / radios | `css/tokens.css` (`--color-marino`, `--espacio-24`, `--radio-md`…) |
| Estilos de texto (Titular/Hero, Cuerpo, Menú y etiquetas…) | clases `.t-hero`, `.t-seccion`, `.t-tarjeta`, `.t-cuerpo`, `.t-menu`… |
| Botón (Principal / Secundario) | `.btn--primary`, `.btn--secondary` |
| Etiqueta | `.tag--novedad`, `--oferta`, `--agotado`, `--exclusivo` |
| Selector de medida / color | `.chip`, `.swatch` |
| Mensaje de sistema (error, aviso, confirmación) | `.msg--error`, `.msg--aviso`, `.msg--ok` |
| Acordeón | `.acc` (se activa solo) |
| Tarjeta de producto (con hover de segunda imagen) | `.card` |
| Barra de anuncios, cabecera transparente/sólida | `.announce`, `.site-header` (`data-style`) |
| Cajón de carrito | `#cart-drawer` |
| Home, Categoría, Ficha (escritorio y móvil) | `index.html`, `categoria.html`, `producto.html` (responsive con CSS) |

## Qué funciona ya

- Cabecera que pasa de transparente a sólida al hacer scroll, barra de anuncios rotativa, menú móvil y buscador.
- Categorías con filtros (medida, material, color, marca, precio), orden y «Cargar más».
- Ficha con selector de medida y color (el precio cambia), plazo de entrega calculado con la fecha de hoy y acordeones.
- Cesta en cajón lateral con envío gratis, cantidades y guardado en el navegador (`localStorage`).
- Constructor «Crea tu set» con descuento.
- Checkout de prueba con validación y mensajes de sistema.
- Accesibilidad básica: enlace «Saltar al contenido», foco visible, etiquetas en los campos, movimiento reducido respetado.

## Pendiente antes de publicar

- **Fotografía real** y **marcas/proveedores reales** (ahora «Marca 01…» y bloques de color).
- **Textos legales** (aviso legal, privacidad, cookies, condiciones): `legal.html` solo indica qué debe contener; deben redactarlos o revisarlos profesionales.
- **Banner de cookies** y analítica con consentimiento (no incluidos).
- **Valores de ejemplo a confirmar** en `js/config.js`: envío gratis desde 50 €, coste de envío, descuento del set (10 %), plazo 24/48 h.
- **Pago, cuentas de cliente y pedidos reales:** los gestionará Shopify. El checkout de esta plantilla no envía ni cobra nada.
- **Página de marcas**, versión de tablet revisada en dispositivo real, SEO por página (descripciones, datos estructurados de producto) y prueba de lectura del logo (¿se lee «SLEAP»?).
- Reseñas reales y verificadas (las actuales son texto de ejemplo).

## Siguiente paso: Shopify

Esta plantilla está pensada para trasladarse a un tema de Shopify (Liquid): `tokens.css` y `styles.css` se reutilizan tal cual, y cada bloque HTML se convierte en una sección del tema. Los datos de `data.js` pasan a ser productos, colecciones y variantes de Shopify.
