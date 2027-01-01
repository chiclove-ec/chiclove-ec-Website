// Del carrito al pedido enviado: lo que el plan `2026-11-08-checkout-y-confianza.md`
// comprobó que frenaba la compra no puede volver. Mensaje corto y sin formulario,
// botón que describe lo que pasa, aviso de privacidad que nunca tapa una acción de
// compra, plan B cuando WhatsApp no se abre y la empresa a la vista donde se decide.
import { strict as assert } from "node:assert";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import vm from "node:vm";

import { BRAND_FACTS } from "../scripts/lib/agent-knowledge.mjs";
import { loadCatalog, projectRoot } from "../scripts/lib/catalog.mjs";
import { withOutOfStock } from "../scripts/lib/stock.mjs";
import { loadPublicFiles } from "./public-files.mjs";

const read = (path) => readFileSync(resolve(projectRoot, path), "utf8");
// Con todo disponible: el carrito de prueba no puede depender de lo que falte hoy.
const productsSource = withOutOfStock(read("js/products.js"), {});
const mainSource = read("js/main.js");
const css = read("css/styles.css");
const catalog = loadCatalog();

const NOVEMBER = Date.parse("2026-11-10T12:00:00-05:00"); // promo −20 %, solo frascos sueltos
const JANUARY = Date.parse("2027-01-15T12:00:00-05:00"); // sin promo: packs con su precio

function clock(now) {
  return class FixedDate extends Date {
    constructor(...args) { super(...(args.length ? args : [now])); }
    static now() { return now; }
  };
}

// Carga products.js y main.js juntos, como en el navegador, con un DOM mínimo.
// `window` es el propio global, igual que en una página.
function storefront({ now = NOVEMBER, cart = [], clipboard, elements = {}, open } = {}) {
  const storage = new Map([["cl_cart_v1", JSON.stringify(cart)]]);
  const toasts = [];
  const context = vm.createContext({
    navigator: clipboard === undefined ? {} : { clipboard },
    localStorage: {
      getItem: (key) => (storage.has(key) ? storage.get(key) : null),
      setItem: (key, value) => storage.set(key, String(value)),
      removeItem: (key) => storage.delete(key)
    },
    document: {
      addEventListener() {},
      getElementById: (id) => elements[id] || null,
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => ({ setAttribute() {}, select() {}, remove() {} }),
      execCommand: () => false,
      body: { appendChild() {}, classList: { contains: () => false } }
    },
    setTimeout,
    clearTimeout
  });
  context.window = context;
  context.Date = clock(now);
  context.open = open || (() => null);
  vm.runInContext(productsSource, context);
  vm.runInContext(mainSource, context);
  context.toast = (message) => toasts.push(message);
  return { context, toasts };
}

const message = (cart, now) => storefront({ now, cart }).context.whatsappOrderMessage(cart);

/* ---------- el mensaje de WhatsApp ---------- */

test("el mensaje lleva el pedido, el total y una sola pregunta, sin formulario de datos", () => {
  assert.equal(
    message([{ id: "anti-stress", variant: "uno", qty: 1 }]),
    [
      "¡Hola! Quisiera hacer este pedido.",
      "",
      "1 frasco de *Anti-Stress Gummies*: $23.99 (promo −20%)",
      "",
      "*Total: $23.99* más envío, IVA incluido",
      "¿Me confirman la disponibilidad y cuánto costaría el envío?"
    ].join("\n")
  );
});

test("con varios productos y envío gratis, cada línea dice cantidad, precio vigente y descuento", () => {
  assert.equal(
    message([
      { id: "anti-stress", variant: "uno", qty: 2 },
      { id: "radiant-skin", variant: "uno", qty: 1 }
    ]),
    [
      "¡Hola! Quisiera hacer este pedido.",
      "",
      "2 frascos de *Anti-Stress Gummies*: $47.98 (promo −20%)",
      "1 frasco de *Radiant Skin Vitamins*: $23.99 (promo −20%)",
      "",
      "*Total: $71.97* con envío gratis, IVA incluido",
      "¿Me confirman si está disponible y cuándo llegaría?"
    ].join("\n")
  );
});

test("sin promo, los packs y el descuento por cantidad se nombran tal cual se cobran", () => {
  assert.equal(
    message([
      { id: "hair-nails-forte", variant: "pack3", qty: 1 },
      { id: "sleep-vitamins", variant: "uno", qty: 2 }
    ], JANUARY),
    [
      "¡Hola! Quisiera hacer este pedido.",
      "",
      "1 pack de 3 frascos de *Hair & Nails Forte*: $74.99",
      "2 frascos de *Sleep Vitamins*: $49.99 (descuento por pack)",
      "",
      "*Total: $124.98* con envío gratis, IVA incluido",
      "¿Me confirman si está disponible y cuándo llegaría?"
    ].join("\n")
  );
});

test("el mensaje nunca pide datos personales ni lleva emojis (regla 9)", () => {
  const carts = [
    [{ id: "anti-stress", variant: "uno", qty: 1 }],
    [{ id: "vinagre-de-manzana", variant: "uno", qty: 5 }, { id: "sexual-booster-men", variant: "uno", qty: 1 }]
  ];
  for (const now of [NOVEMBER, JANUARY]) {
    for (const cart of carts) {
      const text = message(cart, now);
      assert.doesNotMatch(text, /nombre:|tel[eé]fono|c[eé]dula|ruc|e-?mail|correo|direcci[oó]n|datos de entrega/i);
      assert.doesNotMatch(text, /\p{Extended_Pictographic}/u, "WhatsApp convierte los emojis de la URL en U+FFFD");
      assert.doesNotMatch(text, /\n\n\n/, "sin saltos dobles que alarguen el cuadro de texto");
      assert.match(text, /[?]$/, "la pregunta se puede enviar sin rellenar datos");
      assert.ok(!text.includes("·"), "sin separadores «·»: frases normales");
    }
  }
});

/* ---------- el botón y lo que pasa después ---------- */

test("el botón dice «Continuar en WhatsApp» en el carrito y en todos los textos publicados", () => {
  assert.match(mainSource, /"Continuar en WhatsApp"/);
  const sources = [...loadPublicFiles()].filter((file) => /\.(html|md|txt|json|js)$/.test(file));
  sources.push(
    "README.md",
    ...readdirSync(resolve(projectRoot, "scripts")).filter((f) => f.endsWith(".mjs")).map((f) => "scripts/" + f),
    ...readdirSync(resolve(projectRoot, "scripts/lib")).filter((f) => f.endsWith(".mjs")).map((f) => "scripts/lib/" + f)
  );
  for (const file of sources) {
    let text;
    try { text = read(file); } catch { continue; }
    assert.doesNotMatch(text, /finalizar (tu )?pedido/i, `${file} conserva «Finalizar pedido»`);
  }
});

test("el carrito explica los tres pasos con frases claras y sin «·»", () => {
  assert.match(mainSource, /Revisa y envía el mensaje en el chat/);
  assert.match(mainSource, /Pagas después por transferencia/);
  assert.match(mainSource, /var checkout = makeEl\("a", "btn btn-wa btn-wide"\)/);
  assert.doesNotMatch(mainSource, /no tiene costo|no se cobra/, "no debe sonar a envío gratis");
  assert.doesNotMatch(mainSource, /Antes de confirmar podrás revisar el total de tu compra\./);
  assert.ok(!mainSource.includes("·"), "main.js no usa «·» en ningún texto");
});

test("el segundo paso habla del costo de envío solo cuando lo hay", () => {
  const { context } = storefront();
  assert.equal(context.cartShippingStep(23.99), "Te confirmamos disponibilidad y costo de envío en horario laboral.");
  assert.equal(context.cartShippingStep(catalog.CL_FREE_SHIPPING), "Te confirmamos disponibilidad y entrega en horario laboral.");
});

/* ---------- el aviso de privacidad no tapa la compra ---------- */

test("el aviso de privacidad se aparta mientras el carrito o el menú están abiertos", () => {
  assert.match(css, /body\.ui-locked \.cl-consent-banner\s*\{[^}]*display:\s*none/);
});

test("en las fichas móviles el aviso sube por encima de la barra fija de compra", () => {
  assert.match(css, /body\.pd-sticky-on \.cl-consent-banner\s*\{[^}]*bottom:/);
  assert.match(read("js/product-page.js"), /classList\.toggle\("pd-sticky-on", shouldShow\)/);
  assert.doesNotMatch(css, /is-buying .*cl-consent-banner/);
});

test("mientras el aviso está abierto, el final de la página sigue siendo legible", () => {
  assert.match(css, /body:has\(> \.cl-consent-banner\) \.footer\s*\{[^}]*padding-bottom:/);
});

/* ---------- plan B si WhatsApp no se abre ---------- */

function fallbackElements() {
  return {
    "cart-fallback": { hidden: true },
    "cart-fallback-link": { href: "" }
  };
}

test("tras pulsar el botón, el carrito ofrece reabrir el chat con el pedido", () => {
  for (const opened of [true, false]) {
    const elements = fallbackElements();
    const popup = { opener: {}, location: { replace(url) { this.url = url; } }, close() {} };
    const { context } = storefront({
      cart: [{ id: "anti-stress", variant: "uno", qty: 1 }],
      elements,
      open: () => (opened ? popup : null)
    });
    const link = {};
    let prevented = false;
    context.checkoutWhatsApp({ currentTarget: link, preventDefault() { prevented = true; } });
    assert.equal(prevented, opened, "si se bloquea la ventana se sigue el enlace directamente");
    assert.equal(link.href, elements["cart-fallback-link"].href);
    assert.equal(elements["cart-fallback"].hidden, false, opened ? "WhatsApp abierto" : "ventana bloqueada");
    const url = new URL(elements["cart-fallback-link"].href);
    assert.equal(url.hostname, "wa.me");
    assert.equal(url.searchParams.get("text"), context.whatsappOrderMessage(context.cartLoad()));
  }
});

test("«Copiar pedido» copia el mismo mensaje que se envía por WhatsApp", async () => {
  let copied = null;
  const cart = [{ id: "radiant-skin", variant: "uno", qty: 2 }];
  const { context, toasts } = storefront({ cart, clipboard: { writeText: async (text) => { copied = text; } } });
  context.copyOrderMessage();
  await new Promise((done) => setImmediate(done));
  assert.equal(copied, context.whatsappOrderMessage(cart));
  assert.match(toasts.at(-1), /copiado/i);
  assert.match(mainSource, /"¿No se abrió WhatsApp\? Escríbenos al "\);\s*fallbackText\.appendChild\(makeEl\("strong", "", clWhatsAppDisplay\(\)\)\)/,
    "el plan B dice a qué número escribir");
});

test("si no se puede copiar, el aviso da el número para escribir", async () => {
  const { context, toasts } = storefront({
    cart: [{ id: "radiant-skin", variant: "uno", qty: 1 }],
    clipboard: { writeText: async () => { throw new Error("denegado"); } }
  });
  context.copyOrderMessage();
  await new Promise((done) => setImmediate(done));
  assert.match(toasts.at(-1), /no se pudo copiar/i);
  assert.ok(toasts.at(-1).includes(catalog.clWhatsAppDisplay()));
});

test("los enlaces de ayuda del carrito son WhatsApp medidos con su contexto", () => {
  assert.match(mainSource, /"data-analytics-context", "cart_help"/);
  assert.match(mainSource, /"data-analytics-context", "cart_fallback"/);
  assert.match(mainSource, /"cart-copy-order"/, "el botón de copiar se mide como button_click");
});

/* ---------- la empresa a la vista ---------- */

test("la línea de quién vende da datos comprobables de CL_LEGAL, sin «·» ni relleno", () => {
  const line = catalog.clSellerLine();
  for (const fact of [catalog.CL_LEGAL.companyShort, catalog.CL_LEGAL.ruc, String(catalog.CL_LEGAL.founded)]) {
    assert.ok(line.includes(fact), `falta ${fact}`);
  }
  assert.ok(!line.includes("·"));
  assert.doesNotMatch(line, /devoluci/);
  assert.match(mainSource, /clSellerLine\(\)/, "el carrito la pinta desde el catálogo");
});

test("el año de fundación coincide con los hechos de marca de la capa para agentes", () => {
  // Fuente: laboratorioslira.com/conocenos («Se constituyó en septiembre de 1977»).
  assert.equal(catalog.CL_LEGAL.founded, BRAND_FACTS.distributorFounded);
});

test("el cliente puede comprobar el WhatsApp en la web del laboratorio", () => {
  // laboratorioslira.com/chic-and-love publica el mismo número como «Contacto Ventas Directas».
  const url = new URL(catalog.CL_LEGAL.whatsappVerifyUrl);
  assert.equal(url.protocol, "https:");
  assert.equal(url.hostname.replace(/^www\./, ""), "laboratorioslira.com");
  assert.equal(catalog.clSellerVerifyText(), "Comprueba nuestro WhatsApp en laboratorioslira.com");
  assert.match(mainSource, /CL_LEGAL\.whatsappVerifyUrl/, "el carrito enlaza la verificación");
  assert.match(mainSource, /"data-analytics-context", "seller_verify"/);
});

test("cada ficha muestra quién vende y dónde comprobarlo, también sin JavaScript", () => {
  const esc = (text) => text.replace(/&/g, "&amp;");
  const line = '<span data-seller-line>' + esc(catalog.clSellerLine()) + "</span>";
  const link = '<a href="' + catalog.CL_LEGAL.whatsappVerifyUrl + '" target="_blank" rel="noopener noreferrer" ' +
    'data-seller-verify data-analytics-context="seller_verify">' + esc(catalog.clSellerVerifyText()) + "</a>";
  const pages = ["producto.html", ...catalog.CL_PRODUCTS.map((p) => p.id + ".html")];
  for (const page of pages) {
    assert.ok(read(page).includes('<p class="pd-seller">' + line + " " + link + "</p>"), `${page} sin la línea del vendedor`);
  }
});

test("ninguna ficha promete «Entrega rápida» sin un plazo que la respalde", () => {
  const pages = ["producto.html", ...catalog.CL_PRODUCTS.map((p) => p.id + ".html")];
  for (const page of pages) {
    const html = read(page);
    assert.doesNotMatch(html, /Entrega rápida/, page);
    assert.match(html, /<strong>Envío a todo el Ecuador<\/strong><span data-free-shipping-short>/, page);
  }
});

/* ---------- el botón principal de la ficha cabe en el móvil ---------- */

test("«Añadir al carrito» no se recorta en el móvil: etiqueta corta y nunca más estrecho que su texto", () => {
  // Con overflow: hidden (el brillo del botón), min-width: auto vale 0 y el botón se
  // encogía por debajo de su texto: a 320 px se leía «adir al carrito — $23.».
  const button = '<button class="btn btn-accent" id="pd-add" type="button">' +
    '<span class="pd-add-long">Añadir al carrito</span><span class="pd-add-short">Añadir</span> ' +
    '<span id="pd-add-price" aria-live="polite">';
  for (const page of ["producto.html", ...catalog.CL_PRODUCTS.map((p) => p.id + ".html")]) {
    assert.ok(read(page).includes(button), `${page}: botón «Añadir» sin etiqueta corta`);
  }
  assert.match(css, /\.pd-buy \.btn \{[^}]*min-width: max-content/);
  assert.match(css, /\.pd-add-short \{ display: none; \}/);
  assert.match(css, /@media \(max-width: 459px\) \{[^}]*\.pd-add-long \{ display: none; \}[^}]*\.pd-add-short \{ display: inline; \}/);
});

test("el carrito conserva la compra en esta página si el navegador bloquea el almacenamiento", () => {
  for (const blockRead of [true, false]) {
    const { context } = storefront();
    const denied = () => { throw new Error("Almacenamiento bloqueado"); };
    if (blockRead) context.localStorage.getItem = denied;
    context.localStorage.setItem = denied;
    const order = [{ id: "vinagre-de-manzana", variant: "uno", qty: 2 }];
    context.cartSave(order);
    const cart = context.cartLoad();
    assert.equal(cart.length, 1);
    assert.match(context.whatsappOrderMessage(cart), /2 frascos de \*Vinagre de Manzana\*/);
    cart[0].qty = 7;
    assert.equal(context.cartLoad()[0].qty, 2);
    context.cartSave([]);
    assert.equal(context.cartLoad().length, 0);
  }
});

test("con un frasco, el carrito ofrece el segundo al precio de pack del catálogo", () => {
  const node = (tag, className, text) => ({
    text: text || "", kids: [], style: { setProperty() {} }, dataset: {}, addEventListener() {},
    append(...kids) { this.kids.push(...kids); }
  });
  const words = (item) => [item.text, ...item.kids.map(words)].join(" ");
  const offer = (cart, now) => {
    const { context } = storefront({ now, cart });
    context.makeEl = node;
    return context.cartPairOffer(cart);
  };
  for (const product of catalog.CL_PRODUCTS) {
    const one = { id: product.id, variant: "uno", qty: 1 };
    const text = words(offer([one], JANUARY));
    assert.ok(text.includes(`$${product.pricePack.toFixed(2)}`), product.id);
    assert.equal(/envío gratis/i.test(text), product.pricePack >= catalog.CL_FREE_SHIPPING, product.id);
    assert.equal(offer([{ ...one, qty: 2 }], JANUARY), null);
    assert.equal(offer([{ ...one, variant: "pack" }], JANUARY), null);
  }
  const [a, b] = catalog.CL_PRODUCTS.map(({ id }) => ({ id, variant: "uno", qty: 1 }));
  assert.equal(offer([a, b], JANUARY), null, "con dos fórmulas no se ofrece un pack");
  assert.equal(offer([{ id: "radiant-skin", variant: "uno", qty: 1 }], NOVEMBER), null, "sin packs no hay oferta");
});

test("el carrito vacío lleva a cada fórmula y sus gomitas solo se piden al abrirlo", () => {
  assert.match(mainSource, /classList\.add\("open"\);\n  fillEmptyCart\(\);/);
  assert.match(mainSource, /contains\("open"\)\) fillEmptyCart\(\)/);
  assert.equal(mainSource.match(/fillEmptyCart\(\)/g).length, 3);
});

test("la gomita de las guías acompaña con precio del catálogo y se aparta de las tarjetas de compra", () => {
  const story = read("js/story.js");
  const dock = story.slice(story.indexOf("function initGuideDock"), story.indexOf("/* ---------- arranque"));
  assert.match(dock, /clInStock\(product\)/, "no se ofrece una fórmula agotada");
  assert.match(dock, /clSinglePrice\(product\)/, "el precio sale del catálogo");
  assert.match(dock, /!offerInView/, "no compite con una tarjeta de compra a la vista");
  assert.match(dock, /dock\.inert = !visible/, "oculta, no recibe el foco");
  assert.match(dock, /classList\.toggle\("pd-sticky-on", visible\)/, "el aviso de privacidad sube por encima");
  assert.match(dock, /if \(reduceMotion\) return;/);
});
