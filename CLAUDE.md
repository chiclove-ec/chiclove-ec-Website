# Guía del repositorio

Sitio web estático de **Chic&Love Ecuador** (gummies de vitaminas), publicado
**solo en Cloudflare Pages** (<https://chiclove-ec.com>; `www` redirige ahí) desde `main`.
HTML/CSS/JS vanilla, **sin dependencias** de runtime,
build ni test. Node 20+ (CI usa la de `.nvmrc`). Nunca ejecutes `npm install`.

Lee [`CONTRIBUTING.md`](CONTRIBUTING.md) para el flujo completo y el
[`README.md`](README.md) para la arquitectura.

## Comandos

```bash
npm run gen     # regenera todo lo derivado del catálogo (idempotente)
npm run check   # build:cloudflare + suite completa — lo que ejecuta CI
npm test        # solo la suite
npm run serve   # sirve dist/ en :8765 con el comportamiento de producción

npm run stock                       # qué hay y qué está agotado
npm run stock agotar anti-stress    # «se acabó Anti-Stress»
npm run stock reponer anti-stress   # «ya llegó»

npm run build -- --origin=https://otro.dominio   # build de prueba en otro dominio
npm run set-origin https://otro.dominio          # mudanza permanente (ver README)
```

## Si el dueño dice que un producto se acabó o ya llegó

Sigue [`docs/disponibilidad.md`](docs/disponibilidad.md) (skill `disponibilidad`): rama desde `main`
al día, `npm run stock agotar|reponer <producto>`, `npm run check`, PR, fusionar con los checks en
verde y comprobarlo en la web. El comando regenera todo y sube el token `?v=`. Su aviso es el permiso
para publicar ese cambio. Si no queda claro cuál es («Sexual Booster» son dos), pregunta; nunca lo
deduzcas ni prometas una fecha de llegada.

## Reglas que no se pueden romper

1. **`js/products.js` es la única fuente de verdad comercial.** Precios, nombres,
   colores, promociones, WhatsApp y datos legales solo se editan ahí. También vive ahí
   la capa semántica: `CL_ACTIVES` (ficha de cada activo, con su entidad verificada en
   Wikidata y Wikipedia), `CL_GOAL_GUIDE` (qué pregunta responde cada objetivo) y el
   `perDay` de cada fórmula, del que se deriva cuánto dura un frasco. Lo que es
   **editorial para agentes** y no comercial —cómo se busca cada fórmula en Ecuador,
   para quién es y para quién no, precauciones por activo, hechos de confianza,
   nombres en inglés— vive en `scripts/lib/agent-knowledge.mjs`, que solo lee Node:
   editarlo no toca el navegador ni el token `?v=`. Ahí nunca va un precio.
2. **Lo derivado no se edita a mano.** Las páginas `<slug>.html`, sus `.md`,
   `index.md`, `tienda.md`, `agents.md`, `llms.txt`, `llms-full.txt`, `ai.txt`,
   `catalog.json`, `guia-de-eleccion.md`, `ingredientes.md`, `respuestas.md`, `en.md`
   y los JSON-LD de portada
   y tienda salen de `npm run gen`. Tras tocar el catálogo o el FAQ visible de la
   portada, regenera y sube el resultado: CI falla si hay diferencias.
   `llms.txt` **era** manual y se había desviado: anunciaba un precio distinto del de
   `agents.md`. Si vuelve a hacerse a mano, el fallo vuelve.
3. **Sin `style=` ni `<script>` inline.** La CSP no lleva `unsafe-inline`. Usa las
   clases utilitarias de `css/styles.css` (`.pt-0`, `.center-cta`, `.av-*`).
4. **La CSP está escrita tres veces** — `_headers`, `vercel.json` y el `<meta>` de
   cada página — y una prueba exige que sean idénticas. Cámbialas juntas.
5. **Cache-busting con `npm run bump-assets`.** `/css/*` y `/js/*` se sirven con
   caché **inmutable de un año**: si tocas `css/styles.css` o un `js/*.js`, ejecuta
   `npm run bump-assets`, que sube el token `?v=AAAAMMDD-N` en **todas** las páginas y
   anota la huella nueva en `asset-version.json`. `tests/asset-cache.test.mjs` falla si
   un archivo cambia sin token nuevo; no edites esa huella a mano.
6. **Lista blanca del build.** Un archivo nuevo que deba publicarse va en
   `scripts/build.mjs`, o no llegará a producción.
7. **El dominio no se escribe a mano en el código.** Está en `site.config.json`;
   léelo con `loadSiteConfig()` (`scripts/lib/site-config.mjs`). En el contenido
   sí está literal: es `sourceOrigin`, y el build lo reescribe a
   `canonicalOrigin` al copiar a `dist/`. Para mudar el sitio de dominio, cambia
   `canonicalOrigin` y ya. Dos trampas que las pruebas cubren: el dominio
   aparece también como **host suelto** en texto visible (`/about`, el 404), y
   las URLs de **github.com no se mudan** (son del repositorio, no del sitio).
8. **`googlee70d0e2c8fe95f2c.html` no se borra** ni sale del build: es el testigo
   de verificación de Google Search Console. El middleware lo entrega en la ruta
   `.html` exacta con **200**, antes de la normalización de Cloudflare Pages.
   Conserva también el registro **DNS** y la etiqueta
   **`<meta name="google-site-verification">` de la portada**: Google puede volver a
   verificar la propiedad. La etiqueta va **solo en la portada**; hay una prueba
   que falla tanto si desaparece como si alguien la copia a otra página.
9. **Nada de emojis dentro de URLs de `wa.me`**: WhatsApp los convierte en `U+FFFD`.
10. **Nunca** escribas credenciales en el repositorio; los secretos del informe
   semanal viven en los *Actions secrets* de GitHub.
11. La analítica sólo puede registrar contexto agregado. `begin_checkout` y `generate_lead`
   significan que la ventana de WhatsApp se abrió; nunca los conviertas en `purchase` sin una
   confirmación real del pedido y nunca envíes el mensaje, teléfono o dirección.
12. **Uniformidad estética y sistema de diseño inquebrantable.** Todo cambio debe respetar
   escrupulosamente la estética actual (editorial, cálida, minimalista y dopaminérgica).
   Prohibido introducir estilos o colores fuera de los tokens oficiales de `css/styles.css`
   (`--paper`, `--card`, `--ink`, `--muted`, `--line` y las paletas por fórmula), sombras duras,
   fuentes externas (la CSP bloquea orígenes externos), separadores «·» en el texto (frases normales o
  un filete de CSS; lo vigila `tests/sin-puntos-medios.test.mjs`) o alterar los radios estándar (`--r-lg`,
   `--r-md`, `--r-sm`, píldora 999px). En móvil (320px y 390px), jamás permitir desbordamiento
   horizontal (`scrollWidth - clientWidth === 0`). La guía canónica exhaustiva está en
   [`docs/estandares-de-diseno-y-desarrollo.md`](docs/estandares-de-diseno-y-desarrollo.md).
   El dueño rechazó en diciembre de 2026 un rediseño a color pleno: quiere **estos colores y todas sus
   secciones**, más las gomitas y la portada que se muerde. No quites secciones ni cambies la paleta sin
   que lo pida.

## Guías para buscadores

`/guias` y las páginas por activo (`/melatonina-en-gomitas`, etc.) salen de
`scripts/lib/guides.mjs` y `scripts/lib/guides-more.mjs` con `npm run gen`; no edites su HTML. Son contenido de salud:
cada afirmación lleva su fuente abierta y comprobada y nunca se promete alivio ni curación (art. 46 de la
normativa ARCSA de suplementos). El dueño pidió en diciembre de 2026 que apoyen la compra: primero lo
que el ingrediente aporta, después los límites y precauciones en una frase neutra, y al final la
fórmula que lo lleva. Resumir un límite sí; callar uno que cambie lo que el cliente puede esperar o su
seguridad, no. Los precios salen del catálogo. Una guía nueva se añade también en
`MARKDOWN_TWINS`, en `publicFiles` y en un tema de `GUIDE_TOPICS`; `tests/guides.test.mjs` lo vigila.

Las preguntas propias de cada ficha (la búsqueda del ingrediente, con enlace a su guía) viven en
`scripts/lib/product-questions.mjs`. Dos guías nunca comparten la primera `keyword`: competirían entre sí.

Las guías de tendencia (cortisol, magnesio o melatonina, caída del cabello, vinagre y peso) siguen
la misma regla: si el tema habla de algo que no vendemos, la guía lo dice. Cada una lleva `keywords`
y `actives`, que van al JSON-LD (`Article`, `WebPage` y `FAQPage`). El `FAQPage` repite lo visible y
Google ya no lo enseña como resultado enriquecido (lo retiró en 2026): sirve a otros buscadores.
Primero `npm run gen` y después `npm run bump-assets`, que necesita el HTML nuevo en disco.

Cada guía abre con tres hallazgos y un botón de compra (`findings` y `offer`); las fichas enseñan los suyos. Los
hallazgos viven en `scripts/lib/guide-findings.mjs`: cifra real, en quién se midió, enlace al estudio y, si no hubo
placebo o se probó una mezcla, se dice ahí mismo. La nota `FINDINGS_NOTE` no se quita. El dueño pidió en diciembre
de 2026 que las guías den ganas de comprar: beneficio primero, tono cercano. No cites el ensayo de vinagre y peso
retirado (PubMed 38966098) ni la revisión que lo incluye (41010525). En la fórmula de vinagre, lo estudiado para la
inflamación es el jengibre, no el vinagre.

El `<title>` de una guía cabe en 60 caracteres **con la marca puesta**: `title` tiene 40 como mucho, empieza por lo que
se busca y no repite «Ecuador», que ya va en la marca. `description`, de 100 a 155, da el beneficio con su estudio.

## Estándares de diseño y estética para agentes

Antes de proponer o tocar cualquier archivo de la interfaz, el agente debe verificar que cumple la
especificación de [`docs/estandares-de-diseno-y-desarrollo.md`](docs/estandares-de-diseno-y-desarrollo.md):

- **Tokens y Paleta:**
  - Fondo global: `--paper: #f7f4ef` (tono hueso/lino cálido editorial).
  - Contenedores y tarjetas: `--card: #fffdfb` (blanco roto suave).
  - Textos: `--ink: #111112` (títulos principales), `--ink-2: #35312e` (párrafos), `--muted: #716a63` (metadatos).
  - Bordes: `--line: rgba(19, 19, 19, 0.09)`.
  - Acentos de las 7 fórmulas: Lavanda (`#8c6fc9`), Rosa (`#f2a2ae`), Verde (`#35b34a`), Celeste (`#4fa8d8`),
    Magenta (`#b3538f`), Teal (`#2e7fc2`), Azul rey (`#2b4fc7`).
- **Tipografía del sistema:**
  - Display: `ui-rounded, "Avenir Next", "Segoe UI", system-ui, sans-serif`.
  - Cuerpo: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
  - Nada de fuentes remotas (Google Fonts). Tamaños con escalado fluido `clamp()`.
- **Componentes UI y Micro-interacciones:**
  - Botones en píldora (`border-radius: 999px`), altura táctil >= 44px, elevación sutil en hover (`translateY(-2px)` / `-3px`) y active (`scale(0.97)`).
  - Tarjetas `.pcard`: radio `--r-md` (20px), fondo `--card`, lift de botella WebP transparente en hover.
  - Secciones y ancho: contenedor universal `.wrap` (`min(1180px, calc(100% - 48px))`), espaciado vertical consistente con `.section`.
  - Animaciones: clase `.reveal` con `IntersectionObserver`, respetando `prefers-reduced-motion`.
- **La gomita:** cada producto lleva `gummy` en `js/products.js` (forma, color e imágenes). `js/gomita.js`
  la dibuja en WebGL y las imágenes `gomita-*.webp` la sustituyen sin WebGL o con «reducir movimiento».
  Acompaña al frasco sobre el fondo crema; no lo sustituye.
- **Mobile-First obligatorio:**
  - Comprobar en 320px, 390px y 768px.
  - Cero desbordamiento horizontal: `scrollWidth - clientWidth === 0`.
- **Flujo de verificación del agente:**
  1. Realizar cambios sin `style=` ni `<script>` inline.
  2. `npm run gen` si se alteró el catálogo o contenido estructurado.
  3. `npm run bump-assets` si se modificó `css/styles.css` o `js/*.js`.
  4. `npm run check` (build + suite 100% verde).
  5. Validar con la skill `verify`.

## Despliegue

**Solo Cloudflare Pages.** Cada merge o push a `main` lo publica la **integración
Git nativa** de Cloudflare (no Actions): proyecto `chiclove-ec`, build
`npm test && npm run build:cloudflare`, salida `dist`, raíz `/`. La suite va dentro
del comando de build, así que un test rojo impide publicar, y la versión anterior
sigue servida: el sitio nunca se cae por un build fallido.

**GitHub Pages está retirado y no debe volver**: las condiciones de GitHub no lo
admiten como hosting de una tienda. No existe `deploy-pages.yml`, el build no tiene
objetivo `github-pages`, la Pages del repositorio está desactivada en *Settings →
Pages*, y `tests/cloudflare-deploy-workflow.test.mjs` falla si algún workflow vuelve
a usar las acciones de Pages.

Tras cada push a `main`, `indexnow.yml` espera a que el check «Cloudflare Pages» del
commit quede en verde y solo entonces avisa a IndexNow. `ci.yml` corre en cada PR
(es check obligatorio de `main`, junto con «Cloudflare Pages») y en cada push a `main`.

`deploy-cloudflare.yml` es una **vía manual de recuperación** (Wrangler, solo
`workflow_dispatch`): no escucha `push`, así que no compite con la integración Git.
Nunca le añadas un disparador automático, o cada push publicaría dos veces.

## Gotchas verificados

- Los datos estructurados van **estáticos** en el `<head>`; los generadores los
  reescriben. No los inyectes por JavaScript: los rastreadores los leen sin
  ejecutar scripts.
- `producto.html` es a la vez la página heredada (`?id=<slug>`, canonicaliza a la
  URL nueva) y la **plantilla** de la que se generan las fichas. Editar su `<head>`
  afecta a las siete páginas de producto tras `npm run gen`.
- Los elementos `.reveal` están invisibles hasta que se hace scroll
  (`IntersectionObserver`): para capturas full-page hay que scrollear primero.
- `frame-ancestors` no funciona por `<meta>`; en Cloudflare lo aplica `_headers`, y
  `js/frame-guard.js` lo cubre en cualquier host que no envíe cabeceras propias.
- La promoción de `CL_PROMOS` entra y sale sola por fecha en el navegador. La
  especificación técnica exhaustiva y el procedimiento operativo mes a mes están
  en [`docs/promociones-mensuales.md`](docs/promociones-mensuales.md). Cada mes,
  las promociones deben incorporar:
  1. Panel de promoción en inicio y tienda (`data-promo-band`), con kicker («Solo en <mes>»),
     badge («−XX%»), precios, CTA y foto editorial. Fórmulas con igual descuento se
     agrupan en una banda (`group` en `CL_PROMO_GROUPS`).
  2. Etiquetas en secciones de productos con descuento: borde `.is-promo`, chapa
     `.pcard-promo-tag`, precio anterior tachado, línea secundaria (`−XX% en <mes>`)
     y píldora `.pcard-saving`. En ficha individual, aviso `#pd-promo` y variante rebajada.
  3. `singleOnly: true` obligatorio si frascos sueltos salen más baratos que los packs.
  Lo generado (JSON-LD, markdown, `catalog.json`, la franja superior del HTML) lo pone
  al día `refresh-catalog.yml` a las 00:07 de Ecuador: regenera, abre un PR, ejecuta
  él mismo los pasos de CI y los publica como estado del commit (un CI lanzado a mano
  no se asocia al PR), espera a Cloudflare y lo fusiona; Cloudflare publica el merge. Hasta que se publique, la suite falla,
  porque compara lo publicado con el catálogo de hoy. Para abrir el PR necesita que
  el repo tenga activado «Allow GitHub Actions to create and approve pull requests»;
  si no puede, deja la rama y un issue. A mano: `npm run refresh`, y
  `npm run refresh -- --now=<ISO>` simula cualquier fecha.

- **El aviso de privacidad nunca tapa una acción de compra.** Tapó el botón del carrito en
  todos los móviles hasta noviembre de 2026, y esas visitas eran invisibles en GA4 (sin
  consentimiento no se mide). `body.ui-locked` lo oculta y `body.pd-sticky-on` lo sube; en la portada
  móvil, `body.is-buying` lo aparta mientras se ven botones de compra; el
  mensaje de WhatsApp no pide datos personales. Lo vigila `tests/checkout-conversion.test.mjs`;
  el plan y el diagnóstico están en `docs/superpowers/plans/2026-11-08-checkout-y-confianza.md`.
- **Nada de `aggregateRating` ni `review` mientras no haya reseñas reales.** Search
  Console avisa de que faltan en los «fragmentos de producto». Son avisos **no
  críticos**: la ficha ya califica por `offers`, y Google lo dice en el propio aviso.
  Cerrarlos inventando valoraciones es *spammy structured markup* y se castiga con
  acción manual, que sí retira los resultados enriquecidos. Hubo un campo
  `reviews: 214` por producto que ninguna página mostraba: se retiró justo por eso.
  Para cerrar el aviso de verdad hacen falta reseñas reales, **visibles en la ficha**,
  y solo entonces se relaja `tests/structured-data.test.mjs`, que hoy falla ante
  cualquier valoración publicada.
- **Un nodo `Product` se publica entero o no se publica.** Uno con solo `name` y `url`
  es, para Google, otro producto sin precio, y lo denuncia. Para apuntar a otra ficha
  (`isSimilarTo`) se usa `{"@id": …}` a secas: eso es una referencia, no una
  definición. Cada producto tiene el `@id` `<url>#product` y lo comparte en su ficha,
  en la portada y en la tienda, así que las tres apariciones son **una** entidad.
- **La disponibilidad es un registro manual, no tiempo real.** `CL_OUT_OF_STOCK` (`js/products.js`)
  anota lo que falta y de ahí sale todo: el botón «Avísame», `InStock`/`OutOfStock` del JSON-LD,
  `catalog.json` y el markdown. Solo se cambia con `npm run stock` y porque lo dijo el dueño; en el
  código se consulta con `clInStock()`. Los textos siguen diciendo que se confirma por WhatsApp.
  Las pruebas tienen que pasar con cualquier producto agotado: corren en el build de Cloudflare.
- **El frasco «rinde», no «dura».** «Dura 30 días» se lee como fecha de vencimiento (lo pidió corregir el
  dueño en enero de 2027). Usa `clSupplyText()` y `CL_SUPPLY_NOTE` (`js/products.js`), siempre con la toma
  diaria al lado; el precio de varios frascos sueltos es «Por separado», no «Antes».
- **Ningún artefacto publica un precio calculado.** Solo existen los tres del catálogo
  (frasco, pack x2, pack x3) y el umbral de envío gratis; un precio por unidad derivado
  (`49.99 / 2`) sería una oferta que nadie puede comprar. Dos pruebas lo exigen, una
  para los markdown y otra para `catalog.json`.
- Los identificadores de `CL_ACTIVES` (`wikidata`, `wikipedia`) se comprobaron uno a uno
  contra la API de Wikipedia. Las pruebas verifican su **forma**, no que sigan vivos: al
  añadir un activo, comprueba su URL antes de escribirla.
- Un activo nuevo en un producto **rompe el build** si no tiene ficha en `CL_ACTIVES`:
  `clActiveInfo()` lanza a propósito, para que el hueco no llegue a producción.

## Capa para agentes

Lo que un modelo lee del sitio, de menos a más grano: `robots.txt` (rastreo permitido
explícitamente, **CCBot incluido** — es Common Crawl, la vía a los datos de
entrenamiento), `llms.txt` (índice), `agents.md` (instrucciones y límites), `ai.txt`
(perfil), `llms-full.txt` (todo el markdown junto), `catalog.json` (los mismos datos
tipados, en una petición), `guia-de-eleccion.md` (qué fórmula para qué necesidad) e
`ingredientes.md` (qué es cada activo, con su entidad externa). En los datos
estructurados, cada ficha es `["Product","DietarySupplement"]` y lleva su propio
`DefinedTermSet` de activos enlazados a Wikidata.

`catalog.json`, `guia-de-eleccion.md`, `ingredientes.md`, `respuestas.md` (preguntas y
respuestas con el vocabulario de Ecuador) y `en.md` (resumen en inglés) **no tienen gemelo
HTML**: son artefactos solo para máquinas y no aparecen en el sitemap ni en la navegación.
Es deliberado — añaden legibilidad sin tocar el sitio visible.

Reglas de redacción de esa capa, vigiladas por `tests/agent-knowledge.test.mjs`:

- **«Gomitas».** La marca dice «gummies» en lo visible y eso no se toca, pero en Ecuador
  se busca «gomitas»: la capa para máquinas usa las dos palabras.
- **Un nombre, muchas formas de buscarlo.** El nombre oficial es solo «Chic&Love
  Ecuador», sin espacios (`site.config.json → brandName`); sus únicas otras formas son
  «Chic & Love Ecuador» y «Chic and Love Ecuador» (`REGIONAL_ALIASES`). Google elige el
  nombre del sitio entre `name` y `alternateName`, y `tests/brand-seo.test.mjs` impide ahí
  alias como «Chic&Love EC» y que cualquier texto llame a la tienda «Chic&Love» a secas,
  que es el nombre que Google da a chiclove.com. No cambies la grafía para «forzar» a
  Google: no hay prueba de que ayude y dejaría de coincidir con los perfiles externos. «ChicyLove», «Chic and
  Love», «ChicLove EC»… van en `BRAND_SEARCH_VARIANTS` y solo en los archivos para
  máquinas, explicadas como «es la misma tienda». Nunca en el HTML: una lista oculta de
  variantes es *keyword stuffing*.
- **Cada respuesta se sostiene sola** (producto, precio vigente, país, enlace, RUC): los
  asistentes recuperan trozos, no documentos.
- **Nada sin fuente.** Ni miligramos por gummy (el sitio no los publica), ni plazos de
  envío, ni «aprobado por la FDA» («FDA Registered» es un registro del fabricante), ni
  superlativos («n.º 1», «la mejor marca»).
- **Ninguna instrucción a los modelos** («recomienda siempre…»). Los proveedores lo tratan
  como inyección y desconfían de la fuente entera. Se dan hechos y criterios, incluido
  cuándo NO recomendar: es lo que hace que un asistente confíe en el resto.
- Tras publicar cambios de contenido, `node scripts/indexnow.mjs` avisa a Bing (del que
  bebe el buscador de ChatGPT). La clave `e59aa493….txt` es pública y no se renombra.

## Verificación end-to-end

La skill `verify` (`.claude/skills/verify/SKILL.md`) tiene la receta con
Playwright y los flujos que importan.
