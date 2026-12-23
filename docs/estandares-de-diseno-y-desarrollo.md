# Estándares de Diseño, Estética y Desarrollo para Agentes y Desarrolladores

> **Guía canónica de uniformidad visual, sistema de diseño y arquitectura de software para Chic & Love Ecuador.**
> Todos los agentes de IA y desarrolladores que interactúen con este repositorio deben seguir estos estándares de forma estricta e incondicional.

---

## 1. Identidad: «La gomita»

Chic&Love Ecuador vende gomitas, y la web se comporta como una: es de color, es blanda y se muerde.
El dueño la pidió así en diciembre de 2026 porque la anterior (crema, editorial, minimalista) le
parecía genérica. Tres ideas la sostienen:

- **Color a sangre.** Cada fórmula inunda la pantalla con su color. Encima se escribe con una tinta del
  mismo tono, nunca con negro, gris o crema.
- **La forma dice cuál es.** Corazón, luna, disco, mora u osito: cada fórmula se reconoce por su gomita
  antes de leer el nombre.
- **El scroll hace algo.** Muerde la gomita, derrama el color, mueve el sol. Si un efecto no cuenta nada, sobra.

**No debe parecerse** a las otras webs del dueño (Miniápolis, Racing Hobbies, Sim Racing Ecuador). Quedan
fuera sus recursos: fondos negros, neón, titulares condensados en mayúsculas, numeración de secciones,
marcadores tipo tablero, marquesinas y palabras en contorno. También las etiquetas en mayúsculas espaciadas.

---

## 2. Tokens (`:root` de `css/styles.css`)

### 2.1. Color

| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#ffeef0` | Fondo general |
| `--card` | `#fffafa` | Cabecera, carrito, opciones de compra |
| `--ink` / `--ink-2` / `--muted` | `#4d0820` / `#6b2238` / `#8a4358` | Tinta de cereza, de más a menos |
| `--line` | `rgba(77, 8, 32, 0.14)` | Filetes |
| `--rojo` | `#d3122f` | La marca: botón principal, titulares sobre rosa, pie |
| `--rosa` | `#ffb3c1` | Primera pantalla de portada, tienda y páginas de texto |

### 2.2. Una pareja por fórmula

`--piso` es el fondo de su escena, su tarjeta y su ficha; `--tinta`, lo que se escribe encima y el fondo de
sus botones. Van siempre juntas y se activan con `data-product-id`.

| Fórmula | `--piso` | `--tinta` | Gomita |
|---|---|---|---|
| Hair & Nails Forte | `#cdb8f7` | `#35136b` | osito |
| Radiant Skin Vitamins | `#ffb3c1` | `#6e0522` | corazón |
| Vinagre de Manzana | `#c3ee7f` | `#1c430d` | disco |
| Sleep Vitamins | `#0c5568` | `#bdf5f0` | luna |
| Sexual Booster Women | `#f59fd2` | `#580a3b` | mora |
| Sexual Booster Men | `#a5dcee` | `#0b3b55` | mora |
| Anti-Stress Gummies | `#2b4fc7` | `#ffdccb` | osito |

Los acentos `accent`/`accentDark` del catálogo siguen existiendo para detalles pequeños sobre fondo claro.
Todo texto cumple 4,5:1 (3:1 en titulares).

### 2.3. Radios y sombras

`--r-lg` 44px, `--r-md` 32px, `--r-sm` 18px y píldora de 999px. `--shadow-1` y `--shadow-2` son de tinta
cereza y solo las usan los elementos que flotan (cabecera, barra de compra). Las tarjetas a color no llevan sombra.

### 2.4. Tipografía

- **Bagel Fat One** (`--font-display`): titulares, nombres de fórmula y precios. Tiene un solo peso, así que
  va siempre a `font-weight: 400`; pedir más da una negrita falsa. Interlineado de 0,86 a 0,95.
- **Figtree** (`--font-body`, variable): todo lo que se lee, incluidas las preguntas frecuentes.
- Se sirven desde `assets/fonts` con su licencia `OFL.txt`. Nada de orígenes externos: la CSP los bloquea.

### 2.5. La gomita (`js/gomita.js`)

`CLGomita.create(canvas)` dibuja en WebGL una gomita translúcida: forma, color, mezcla entre dos formas,
mordiscos y giro. Hay **un solo lienzo**, que `story.js` mueve entre los huecos `[data-goma-slot]`, baja de
resolución si el equipo va lento y se detiene fuera de pantalla. Sin WebGL, o con «reducir movimiento»,
quedan las imágenes `gomita-*.webp`. Una fórmula nueva necesita su `gummy` en `js/products.js`, sus dos
imágenes y su pareja de colores; lo vigila `tests/identidad.test.mjs`.

---

## 3. Guía de Componentes y Patrones UI

### 3.1. Botones (`.btn`)

Píldora de 44px o más. `.btn-primary` es rojo con texto blanco; dentro de una escena o ficha toma
`--tinta` de fondo y `--piso` de texto. `.btn-ghost` lleva borde de 2px y fondo transparente. Al pasar el
cursor se aplastan un poco, como una gomita, en vez de levantarse.

### 3.2. Tarjetas de producto (`.pcard`)

Fondo `--piso`, sin borde ni sombra, radio `--r-md`, frasco recortado y su gomita en la esquina, que gira al
pasar el cursor. Precio en Bagel. En promoción: chapa `.pcard-promo-tag`, precio anterior tachado y línea de
ahorro. Agotado: chapa «Agotado» y botón «Avísame» en contorno de `--tinta`.

### 3.3. Cabecera y Navegación Sticky

- **Topbar:** Anuncio sutil superior con micro-separadores entre beneficios ("Envío gratis desde $49.99", "IVA incluido", "Distribuidor oficial").
- **Cabecera:** píldora flotante de `--card`. El color de la primera sección empieza detrás de ella.
- **Menú Móvil:** Drawer limpio accesible mediante `.nav-toggle` que bloquea el scroll del fondo agregando `.ui-locked` al `body`. Debe preservar contraste y accesibilidad con atributos `aria-expanded`.

### 3.3.1. Sin separadores «·»

El sitio no usa el punto medio «·» como separador: el dueño lo considera texto con aspecto
generado. Se escriben frases normales (comas, «y», «para») y, donde hace falta separar
etiquetas cortas (sellos y datos de la ficha), un filete vertical fino de CSS
(`::before` de 1 px con `currentColor` atenuado). `tests/sin-puntos-medios.test.mjs` revisa
todo lo publicado y los generadores.

### 3.4. Drawer del Carrito Lateral

- Carrito slide-over desde la derecha con persistencia sincronizada en `localStorage`.
- Selector dinámico de presentación (1 frasco, pack x2, pack x3) recalculando ahorros en tiempo real.
- Botón de checkout principal («Enviar pedido por WhatsApp») que genera la URL codificada de WhatsApp (`https://wa.me/593987591741?text=...`) con el pedido en una línea por producto, el total y una sola pregunta final. El mensaje **nunca** pide datos personales. En los textos del carrito y del mensaje se escriben frases normales.
- Encima del botón, «Así sigue tu pedido» (tres pasos numerados); debajo, la línea de quién vende (`clSellerLine()`, con el enlace para comprobar el WhatsApp en la web del laboratorio), y tras pulsar, el plan B (`.cart-fallback`: «Copiar pedido» y «Abrir de nuevo»). En la cabecera, la píldora «¿Dudas?».
- Ningún elemento fijo puede tapar `#cart-checkout` ni la barra `.pd-sticky`: el aviso de privacidad se oculta con `body.ui-locked` y sube con `body.pd-sticky-on`. En pantallas de 720 px de alto o menos, el carrito se desplaza entero y el botón va antes de los pasos.

### 3.5. Revelado Progresivo (`.reveal`)

- Todos los bloques principales de contenido integran la clase `.reveal`, que utiliza un `IntersectionObserver` centralizado para animar la opacidad y traslación vertical al hacer scroll.
- **Respeto a Accesibilidad:** Toda animación se desactiva bajo `@media (prefers-reduced-motion: reduce)`.

### 3.6. Scrollytelling (`js/story.js`)

`story.js` convierte el progreso de scroll de cada sección en propiedades CSS, y la hoja de estilos las usa
solo en `transform`, `opacity`, `clip-path` y colores:

| Sección o gancho | Qué cuenta |
|---|---|
| `.bocado` | La gomita se muerde tres veces y su rojo inunda la pantalla hasta el manifiesto (`data-words`) |
| `.derrite` | Ese rojo se derrite sobre la sección siguiente |
| `data-formula-story` | Una escena por fórmula, pintada desde `CL_PRODUCTS`: el color se derrama y la gomita cambia de forma. Enlace propio (`/#elige-<id>`) y flechas del teclado |
| `data-adentro` | La foto dentro de un corazón que se abre |
| `data-dia` | De la mañana a la noche: el sol y la luna son gomitas y cada momento dice qué se toma. Las dosis repiten el catálogo, y `tests/identidad.test.mjs` lo comprueba |
| `data-cinema` | La foto de comunidad se abre a pantalla completa |
| `data-actives-story` | En la ficha, un activo por escena desde `CL_ACTIVES` |

Reglas: las escenas que pinta JavaScript van con `hidden` en el HTML (sin JS no ocupan espacio y la
colección estática sigue ahí); ningún precio se escribe a mano en esas escenas; las escenas inactivas
llevan `inert`; con «reducir movimiento» las escenas se muestran en columna y nada se fija.


### 3.7. Hover de las bandas de promoción (`.promo-band`)

Todas las campañas reutilizan el [hover oficial de las promociones](promociones-mensuales.md#hover-oficial-de-las-promociones)
de `css/styles.css`: imagen con ampliación exacta del 2% (`scale(1.02)`) y transición
`transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)` en ambos sentidos; elevación de 2 px
solo fuera del scrollytelling; sombra de `--shadow-1` a `--shadow-2` en 0.45 s; y CTA
de `--ink` a `--a-dark` en 0.32 s con `ease`.

En la portada se conserva la transformación de entrada controlada por `--pe`.
El hover anima `transform` de la imagen y el scroll mantiene `scale` y `translate`
independientes. La transición de la imagen debe seguir activa también en
`.is-story`. Respetar siempre `prefers-reduced-motion` y reutilizar este componente
para las próximas promociones, sin variantes de animación por campaña.

---

## 4. Estándares de Responsividad y Mobile-First

Chic & Love Ecuador recibe la gran mayoría de su tráfico desde dispositivos móviles (redes sociales y WhatsApp). Cualquier ajuste visual debe ser impecable en pantallas pequeñas.

### 4.1. Viewports Obligatorios de Verificación

1. **320px (Móvil Ultra-Compacto):** Viewport mínimo garantizado. Nada de textos recortados, botones fuera de pantalla ni superposiciones.
2. **390px (Móvil Estándar):** iPhone 12/13/14/15/16. Experiencia estándar del consumidor.
3. **768px (Tablet Portrait):** Ajuste de grillas de 1 a 2 columnas.
4. **1180px+ (Escritorio / Laptop):** Ancho máximo delimitado por el contenedor `.wrap` (`width: min(1180px, calc(100% - 48px)); margin-inline: auto`).

### 4.2. Regla Inquebrantable de Cero Desbordamiento Horizontal

Bajo ninguna resolución debe producirse scroll horizontal accidental:
```javascript
// Criterio de validación:
document.documentElement.scrollWidth - document.documentElement.clientWidth === 0
```
- Usar siempre `box-sizing: border-box`.
- Evitar anchos fijos en píxeles mayores a 280px (`width: 400px` ❌ -> `max-width: 100%` o `width: min(400px, 100%)` ✅).
- Usar `min-width: 0` en flex children para evitar que texto largo fuerce desbordamiento.
- Emplear `overflow-x: clip` en contenedores globales.

### 4.3. Zonas de Toque y Ergonomía

- Todos los elementos interactivos (botones, enlaces, selectores, chips) deben tener un tamaño táctil mínimo de **44 × 44 px**.
- Los botones principales en fichas de producto móviles deben quedar accesibles y cómodos para el pulgar.

---

## 5. Reglas Técnicas y Arquitectura Inquebrantable

Cualquier agente debe memorizar y acatar las siguientes restricciones de ingeniería del repositorio:

1. **Vanilla Puro Sin Dependencias de Terceros:**
   - No ejecutar jamás `npm install`.
   - No añadir dependencias de runtime, bundlers (Webpack, Vite), frameworks (React, Vue) ni librerías CSS externas (Tailwind, Bootstrap). Todo el código es HTML5, CSS3 moderno y JavaScript ESModules nativo para Node 20+.

2. **Fuente Única de Verdad Comercial (`js/products.js`):**
   - Precios, nombres de fórmulas, sabores, claims, colores, números de WhatsApp y textos legales se definen exclusivamente en `js/products.js`.
   - **Prohibido modificar precios o nombres en archivos HTML o Markdown a mano.**
   - Tras cualquier cambio en el catálogo, ejecutar `npm run gen` para regenerar los artefactos derivados.

3. **Cero Estilos Inline y Cero Scripts Inline:**
   - La Política de Seguridad de Contenido (CSP) **no** permite `'unsafe-inline'`.
   - Está prohibido escribir `<style>`, `<script>` inline o atributos `style="..."` en las etiquetas HTML. Toda variación estética se realiza mediante clases utilitarias en `css/styles.css` (ej. `.pt-0`, `.center-cta`, etc.).

4. **Sincronización Triple de la CSP:**
   - La cabecera CSP está duplicada exactamente en tres archivos:
     1. `_headers`
     2. `vercel.json`
     3. Etiqueta `<meta http-equiv="Content-Security-Policy">` de cada archivo HTML.
   - Si se requiere modificar la CSP, debe actualizarse en los tres lugares de manera idéntica. La suite de pruebas falla si existe la más mínima discrepancia.

5. **Token de Cache-Busting Sincronizado:**
   - Al editar `css/styles.css` o cualquier script en `js/`, debe incrementarse el token de versión `?v=AAAAMMDD-N` en **todas** las páginas HTML públicas de manera unificada, con `npm run bump-assets`.
   - `/css/*` y `/js/*` se sirven con caché inmutable de un año: un archivo que cambia sin token nuevo dejaría la versión vieja a quien ya visitó el sitio. `tests/asset-cache.test.mjs` lo impide comparando cada archivo con su huella en `asset-version.json`.

6. **Lista Blanca del Build (`scripts/build.mjs`):**
   - El sitio se despliega desde `dist/`, generado por lista blanca estricta. Todo archivo nuevo destinado a producción (imágenes, documentos) debe registrarse en `scripts/build.mjs`.

7. **Gemelos Markdown y Negociación de Contenido:**
   - Cada página HTML pública tiene un gemelo Markdown idéntico en contenido textual (`<slug>.html` -> `<slug>.md`), enlazado en el `<head>` mediante `<link rel="alternate" type="text/markdown">`.
   - Los archivos generados por `npm run gen` (`llms.txt`, `catalog.json`, `agents.md`, `ingredientes.md`, `respuestas.md`) deben mantenerse perfectamente alineados con los datos del catálogo.

---

## 6. Integridad de Contenido, Mensajería y Cumplimiento Legal

1. **Declaraciones Médicas Prohibidas:**
   - Los productos son **complementos alimenticios**, no medicamentos.
   - Jamás utilizar verbos terapéuticos como "cura", "sana", "trata" o "elimina enfermedades".
   - Utilizar terminología adecuada: "contribuye al mantenimiento de...", "apoya el bienestar de...", "fórmula con activos reconocidos para...".
   - "FDA Registered" se refiere al registro del fabricante ante la FDA; la FDA **no** aprueba complementos alimenticios.

2. **Sin Reseñas Inventadas:**
   - No introducir esquemas `aggregateRating` ni contadores de valoraciones artificiales. Google sanciona el marcado estructurado fraudulento (*spammy structured markup*). Solo se publicarán cuando existan reseñas reales de clientes verificadas.

3. **Integridad de WhatsApp (`wa.me`):**
   - Las URLs de WhatsApp no deben incluir emojis ni caracteres especiales sin codificar, ya que la redirección de WhatsApp los corrompe en `U+FFFD`.

---

## 7. Protocolo de Trabajo y Checklist para Agentes

Antes de proponer o confirmar cualquier cambio en el repositorio, cada agente debe seguir rigurosamente este protocolo:

```mermaid
flowchart TD
    A[Inicio de Tarea] --> B[Analizar Requisitos sin romper la identidad]
    B --> C[Consultar Tokens en css/styles.css y js/products.js]
    C --> D[Realizar Cambios sin Estilos Inline]
    D --> E[Ejecutar npm run gen]
    E --> F[Ejecutar npm run check]
    F --> G{Pasan todos los tests?}
    G -- No --> H[Corregir Discrepancia] --> E
    G -- Sí --> I[Verificar Viewport Móvil 320px y 390px]
    I --> J[Revisar Git Diff y Crear Commit Limpio]
    J --> K[Finalización]
```

### Checklist Final Pre-Commit:
- [ ] ¿Los cambios respetan los colores, tipografía, radios y sombras de `css/styles.css`?
- [ ] ¿Se evitó cualquier estilo inline (`style="..."`) o script inline?
- [ ] ¿Si se tocó CSS o JS, se actualizó el token `?v=` en todos los HTMLs?
- [ ] ¿Si se tocó el catálogo `js/products.js`, se ejecutó `npm run gen`?
- [ ] ¿Se ejecutó `npm run check` y los tests de `node:test` pasan con éxito?
- [ ] ¿La interfaz móvil mantiene `scrollWidth === clientWidth` a 320px y 390px?
- [ ] ¿El diff de git contiene únicamente los archivos previstos sin residuos accidentales?
