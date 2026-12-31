import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

import { loadCatalog, projectRoot } from "../scripts/lib/catalog.mjs";

const read = (file) => readFileSync(resolve(projectRoot, file), "utf8");

test("la portada identifica claramente la tienda de vitaminas y sus productos", () => {
  const html = read("index.html");

  assert.match(html, /<title>Chic&amp;Love Ecuador — Gomitas de vitaminas y complementos<\/title>/);
  assert.match(
    html,
    /<meta name="description" content="Tienda oficial de Chic&amp;Love Ecuador\. Gomitas de vitaminas y complementos[^"]+">/
  );
  assert.match(
    html,
    /<meta property="og:description" content="Complementos alimenticios en formato gummy para cabello, piel, sueño, digestión, energía y calma\. Compra en la tienda oficial de Chic&amp;Love Ecuador\.">/
  );
  assert.match(
    html,
    /<meta property="og:image" content="https:\/\/chiclove-ec\.com\/assets\/img\/share-coleccion-wide\.jpg">/
  );
  assert.match(
    html,
    /<meta name="twitter:image" content="https:\/\/chiclove-ec\.com\/assets\/img\/share-coleccion-wide\.jpg">/
  );
  assert.match(html, /"image":"https:\/\/chiclove-ec\.com\/assets\/img\/share-coleccion-square\.jpg"/);
  assert.match(html, /<meta property="og:image:alt" content="Los siete frascos de gomitas de vitaminas Chic&amp;Love">/);
  assert.match(html, /<h1>Chic&amp;Love <span class="accent-word">Ecuador<\/span><\/h1>/);
  assert.match(html, /<span class="eyebrow">Vitaminas y complementos en gummies<\/span>/);
  assert.match(html, /<p class="hero-sub">Siete fórmulas en gomitas para cabello y uñas/);
  assert.doesNotMatch(html, /productos de moda y estilo|nueva colección de productos de moda/i);
});

test("el catálogo y las fichas usan términos de búsqueda descriptivos", () => {
  const store = read("tienda.html");
  assert.match(store, /<h1>Gomitas de vitaminas y complementos en Ecuador<\/h1>/);
  assert.match(store, /<p>[^<]*Quito, Guayaquil, Cuenca[^<]*Ecuador\.<\/p>/);

  const terms = new Map([
    ["hair-nails-forte", "gomitas de biotina"],
    ["radiant-skin", "gomitas de colágeno"],
    ["vinagre-de-manzana", "gomitas de vinagre de manzana"],
    ["sleep-vitamins", "gomitas de melatonina"],
    ["sexual-booster-women", "gomitas de maca"],
    ["sexual-booster-men", "gomitas de maca"],
    ["anti-stress", "gomitas de ashwagandha"]
  ]);
  // Quien busca «chic and love hair and nails» quiere la ficha: el título nombra la fórmula.
  const names = new Map([
    ["hair-nails-forte", "hair &amp; nails forte"], ["radiant-skin", "radiant skin"],
    ["vinagre-de-manzana", "vinagre de manzana"], ["sleep-vitamins", "sleep vitamins"],
    ["sexual-booster-women", "sexual booster women"], ["sexual-booster-men", "sexual booster men"],
    ["anti-stress", "anti-stress"]
  ]);
  for (const [page, term] of terms) {
    const html = read(page + ".html");
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title?.toLowerCase().includes(term), page + " necesita un título descriptivo");
    assert.ok(title.toLowerCase().includes(names.get(page)), page + ": el título no nombra la fórmula");
    assert.ok(title.replace(/&amp;/g, "&").length <= 60, page + ": Google cortaría el título");
    assert.ok(html.includes('id="pd-kw">Gomitas de '), page + ": el H1 pierde la búsqueda genérica");
    assert.ok(html.includes('<meta property="og:title" id="pd-og-title" content="' + title + '">'));
    assert.match(html, /<h2 class="eyebrow" id="as-title">Ingredientes de las gomitas<\/h2>/);
  }
});

test("la portada prioriza solo la imagen hero del primer render", () => {
  const html = read("index.html");
  const preloads = [...html.matchAll(/<link rel="preload" as="image"[^>]*>/g)].map(([tag]) => tag);
  assert.equal(preloads.length, 1, "la portada no debe precargar imágenes de tarjetas o secciones inferiores");
  assert.match(
    preloads[0],
    /href="assets\/img\/gomita-radiant-skin\.webp"[^>]*fetchpriority="high"/
  );
});

test("los resultados de Google dan precio y envío para elegir este enlace", async () => {
  const { loadCatalog } = await import("../scripts/lib/catalog.mjs");
  const catalog = loadCatalog();
  const shipping = catalog.clFreeShippingLabel();
  const unescape = (text) => text.replace(/&amp;/g, "&");

  const home = read("index.html").match(/<meta name="description" content="([^"]+)">/)[1];
  assert.ok(home.endsWith("Envío gratis desde " + shipping + "."), "la portada no anuncia el envío gratis del catálogo");

  for (const p of catalog.CL_PRODUCTS) {
    const html = read(p.id + ".html");
    const desc = unescape(html.match(/<meta name="description" id="pd-description" content="([^"]+)">/)[1]);
    const price = "$" + catalog.clSinglePrice(p).toFixed(2);
    assert.ok(desc.includes(price + " con IVA."), p.id + ": sin precio vigente");
    assert.ok(desc.includes(catalog.clInStock(p)
      ? "Tienda oficial en Ecuador, envío gratis desde " + shipping + "."
      : "Agotado por ahora: te avisamos."), p.id + ": sin envío o sin avisar de que está agotado");
    assert.ok(desc.length <= 165, p.id + ": descripción demasiado larga para el resultado (" + desc.length + ")");
  }
});

test("los precios se escriben siempre con punto, igual que en el carrito", () => {
  for (const file of ["index.html", "tienda.html", "producto.html", "terms.html", "anti-stress.html", "melatonina-en-gomitas.html", "llms.txt", "llms-full.txt"]) {
    assert.doesNotMatch(readFileSync(resolve(projectRoot, file), "utf8"), /\$\d+,\d{2}/, file);
  }
});

test("la portada lleva escrito el mismo precio que las fichas, sin esperar a JavaScript", () => {
  const html = read("index.html");
  const { CL_PRODUCTS, clActivePromo, clCurrentSingleMinimum, clMoney, clSinglePrice } = loadCatalog();
  assert.doesNotMatch(html, /Consulta (?:el )?precios?/);
  assert.ok(html.includes("<strong data-single-start>Desde " + clMoney(clCurrentSingleMinimum()) + "</strong>"));
  const [, id, shown] = html.match(/data-editorial-product="([^"]+)">[\s\S]*?data-editorial-price>([\s\S]*?)<\/small>/);
  const product = CL_PRODUCTS.find((item) => item.id === id);
  assert.ok(shown.includes(clMoney(clSinglePrice(product))));
  assert.equal(shown.includes("<del>"), Boolean(clActivePromo(product)));
});

test("la primera imagen de la tienda se puede cargar antes de calcular el diseño", () => {
  const cards = [...read("tienda.html").matchAll(/<a class="pcard-img"[^>]*>(<img [^>]+>)/g)];
  assert.equal(cards.length, loadCatalog().CL_PRODUCTS.length);
  assert.match(cards[0][1], /fetchpriority="high"/);
  assert.doesNotMatch(cards[0][1], /loading="lazy"/);
  for (const [, image] of cards.slice(1)) assert.match(image, /loading="lazy"/);
});

test("la tienda muestra el precio de cada frasco y su duración en el HTML inicial", () => {
  const catalog = loadCatalog();
  const store = read("tienda.html");
  const table = store.match(/<table class="store-prices"[\s\S]*?<\/table>/)?.[0];
  assert.ok(table && store.includes('id="precios"') && store.includes('href="#precios"'));
  const rows = [...table.matchAll(/<tr><th scope="row"><a href="([^"]+)">([^<]+)<\/a><small>([^<]+)<\/small><\/th><td>([^<]+)<\/td><td data-bottle-price="([^"]+)">([^<]+)<\/td><\/tr>/g)];
  assert.equal(rows.length, catalog.CL_PRODUCTS.length);
  for (const p of catalog.CL_PRODUCTS) {
    const row = rows.find((r) => r[1] === p.id);
    assert.ok(row, p.id);
    const { min, max } = catalog.clBottleDuration(p);
    assert.equal(row[2].replaceAll("&amp;", "&"), p.name);
    assert.equal(row[3], p.flavor);
    assert.equal(row[4], (min === max ? min : min + "–" + max) + " días");
    assert.equal(row[5], p.id);
    assert.equal(row[6], catalog.clInStock(p) ? catalog.clMoney(catalog.clSinglePrice(p)) : "Agotado");
    const html = read(p.id + ".html");
    assert.ok(html.includes('href="tienda#precios"'));
    assert.ok(html.match(/id="pd-description" content="([^"]*)"/)[1].includes(catalog.CL_SERVINGS + " unidades"));
  }
});

test("el importe en la descripción de tienda y los canales oficiales coincide con el catálogo", () => {
  const catalog = loadCatalog();
  const store = read("tienda.html");
  const desc = store.match(/<meta name="description" content="([^"]+)">/)[1];
  const available = catalog.CL_PRODUCTS.filter(catalog.clInStock);
  if (available.length) {
    const minimum = Math.min(...available.map((p) => catalog.clSinglePrice(p)));
    assert.ok(desc.includes(catalog.clMoney(minimum) + " con IVA"));
  }
  assert.ok(desc.includes("Envío gratis desde " + catalog.clFreeShippingLabel()));
  assert.ok(store.includes('<meta property="og:description" content="' + desc + '">'));
  assert.ok(store.includes('<strong data-catalog-offer>' + catalog.clCatalogOfferText() + '</strong>'));
  for (const file of ["about.html", "contact.html"]) {
    const page = read(file);
    assert.ok(page.includes('data-single-start>Desde ' + catalog.clMoney(catalog.clCurrentSingleMinimum())));
    assert.ok(page.includes('data-free-shipping-short>Envío gratis en compras desde ' + catalog.clFreeShippingLabel()));
    assert.ok(page.includes('href="tienda#precios"'));
  }
});
