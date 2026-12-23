// Productos agotados: el registro (CL_OUT_OF_STOCK), el comando que lo cambia y todo lo
// que se publica a partir de él dicen lo mismo, y lo agotado no se puede pedir. El
// procedimiento está en docs/disponibilidad.md.
//
// Estas pruebas valen con cualquier estado real: corren también el día que falta algo,
// dentro del build de Cloudflare, y no pueden impedir que se publique.
import { strict as assert } from "node:assert";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { test } from "node:test";
import vm from "node:vm";

import { loadCatalog, projectRoot } from "../scripts/lib/catalog.mjs";
import { assertSince, resolveProduct, withOutOfStock } from "../scripts/lib/stock.mjs";

const catalog = loadCatalog();
const products = catalog.CL_PRODUCTS;
const read = (path, root = projectRoot) => readFileSync(resolve(root, path), "utf8");
const today = new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10);

/* ---------- el registro y sus utilidades ---------- */

test("el registro solo contiene productos reales y fechas válidas", () => {
  for (const [id, entry] of Object.entries(catalog.CL_OUT_OF_STOCK)) {
    assert.ok(products.some((p) => p.id === id), `«${id}» no es un producto del catálogo`);
    assert.deepEqual(Object.keys(entry), ["since"], `${id}: solo se anota desde cuándo falta`);
    assertSince(entry.since, today);
  }
});

test("escribir el registro es reversible y no toca nada más", () => {
  const source = withOutOfStock(read("js/products.js"), {});
  const marked = withOutOfStock(source, {
    "anti-stress": { since: "2026-12-22" },
    "sleep-vitamins": { since: "2026-12-20" }
  });
  assert.match(marked, /"anti-stress": Object\.freeze\(\{ since: "2026-12-22" \}\),\n/);
  assert.equal(withOutOfStock(marked, {}), source);
  assert.throws(() => withOutOfStock("const OTRA = 1;", {}), /CL_OUT_OF_STOCK/);
});

test("un producto se reconoce por su id o su nombre, y lo ambiguo se pregunta", () => {
  const id = (text) => resolveProduct(products, text).id;
  assert.equal(id("anti-stress"), "anti-stress");
  assert.equal(id("Anti Stress"), "anti-stress");
  assert.equal(id("vinagre"), "vinagre-de-manzana");
  assert.equal(id("Sleep Vitamins"), "sleep-vitamins");
  assert.throws(() => id("sexual booster"), /sexual-booster-women o sexual-booster-men/);
  assert.throws(() => id("multivitamínico"), /No hay ningún producto/);
  assert.throws(() => id(""), /Falta decir qué producto/);
});

test("la fecha es real y nunca futura", () => {
  assert.equal(assertSince("2026-12-22", "2026-12-22"), "2026-12-22");
  assert.throws(() => assertSince("2026-12-23", "2026-12-22"), /futura/);
  assert.throws(() => assertSince("2026-02-30", "2026-12-22"), /no es válida/);
  assert.throws(() => assertSince("22/12/2026", "2026-12-22"), /no es válida/);
});

/* ---------- lo publicado coincide con el registro ---------- */

function productLd(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(([, json]) => JSON.parse(json))
    .find((node) => [].concat(node["@type"]).includes("Product"));
}

function assertPublished(root, soldOut) {
  const data = JSON.parse(read("catalog.json", root));
  for (const p of products) {
    const out = soldOut.includes(p.id);
    const page = read(p.id + ".html", root);
    const label = `${p.id} (${out ? "agotado" : "disponible"})`;

    // Google exige que lo declarado coincida con lo que ve el cliente en la ficha.
    assert.equal(productLd(page).offers.availability, "https://schema.org/" + (out ? "OutOfStock" : "InStock"), label);
    assert.equal(page.includes('<div class="pd-buy" hidden>'), out, `${label}: compra de la ficha`);
    assert.equal(/id="pd-sticky-add" type="button" hidden>/.test(page), out, `${label}: compra de la barra fija`);
    assert.equal(page.includes('id="pd-stock">'), out, `${label}: aviso de la ficha`);
    assert.equal(page.includes('<p class="pd-buy-label">Agotado por ahora</p>'), out, `${label}: titular`);
    for (const id of ["pd-restock", "pd-sticky-restock"]) {
      const [link] = page.match(new RegExp('<a [^>]*id="' + id + '"[^>]*>'));
      assert.equal(/ hidden/.test(link), !out, `${label}: #${id}`);
      if (out) {
        assert.ok(link.includes('href="https://wa.me/' + catalog.CL_WHATSAPP + "?text="), `${label}: #${id} sin enlace`);
        assert.ok(link.includes(encodeURIComponent(p.name)), `${label}: #${id} no nombra el producto`);
      }
    }

    for (const file of ["index.html", "tienda.html"]) {
      const [card] = read(file, root).match(new RegExp('<article class="pcard[^>]*data-product-id="' + p.id + '">.*?</article>'));
      assert.equal(card.includes("is-soldout"), out, `${label}: tarjeta de ${file}`);
      assert.equal(card.includes(">Avísame</a>"), out, `${label}: botón de ${file}`);
      if (out) {
        assert.ok(!card.includes("pcard-promo-tag") && !/Ahorras? /.test(card), `${label}: anuncia una rebaja`);
        assert.ok(card.includes('href="https://wa.me/'), `${label}: «Avísame» sin enlace en ${file}`);
      }
    }

    const entry = data.products.find((item) => item.id === p.id);
    assert.equal(entry.inStock, !out, `${label}: catalog.json`);
    assert.equal(entry.availabilitySchema, productLd(page).offers.availability, `${label}: catalog.json`);
    assert.equal(read(p.id + ".md", root).includes("**Disponibilidad:** Agotado por ahora"), out, `${label}: markdown`);
    const [line] = read("llms.txt", root).match(new RegExp("^- \\[[^\\]]+\\]\\([^)]*/" + p.id + "\\.md\\).*$", "m"));
    assert.equal(line.includes("Agotado por ahora."), out, `${label}: llms.txt`);
  }
}

test("web, datos para Google y archivos para agentes dicen lo que dice el registro", () => {
  assertPublished(projectRoot, Object.keys(catalog.CL_OUT_OF_STOCK));
});

test("el comando marca y repone de principio a fin, y reponer lo deja como estaba", () => {
  const root = mkdtempSync(join(tmpdir(), "cl-stock-"));
  try {
    const skip = new Set([".git", "dist", "node_modules", "assets"]);
    cpSync(projectRoot, root, { recursive: true, filter: (path) => path === projectRoot || !skip.has(basename(path)) });
    symlinkSync(resolve(projectRoot, "assets"), join(root, "assets"));
    const stock = (...args) =>
      execFileSync(process.execPath, ["scripts/stock.mjs", ...args], { cwd: root, encoding: "utf8" });

    // Se parte de todo disponible, falte lo que falte hoy en la tienda.
    stock("reponer", "todos");
    assertPublished(root, []);
    // Ni el token ni la fecha de edición cuentan: `stock` los adelanta al día de hoy, y comparar la fecha
    // hacía fallar la suite (y el build de Cloudflare) cualquier día posterior a la última edición.
    const comparable = () =>
      read("anti-stress.html", root).replace(/\?v=[\d-]+/g, "").replace(/"dateModified":"[^"]+"/g, "");
    const before = comparable();
    const token = JSON.parse(read("asset-version.json", root)).token;

    assert.match(stock("agotar", "Anti-Stress", "vinagre"), /AÚN NO PUBLICADO/);
    assertPublished(root, ["anti-stress", "vinagre-de-manzana"]);
    assert.match(stock(), /AGOTADO\s+anti-stress/);
    assert.match(stock("agotar", "anti-stress"), /Nada que cambiar/);
    // js/products.js se sirve con caché de un año: sin token nuevo nadie vería el cambio.
    assert.notEqual(JSON.parse(read("asset-version.json", root)).token, token);
    assert.equal(JSON.parse(read("site.config.json", root)).contentModified >= today, true);

    const wrong = spawnSync(process.execPath, ["scripts/stock.mjs", "agotar", "sexual booster"], { cwd: root, encoding: "utf8" });
    assert.equal(wrong.status, 1);
    assert.match(wrong.stderr, /Pregunta cuál/);
    assert.equal(spawnSync(process.execPath, ["scripts/stock.mjs", "agotar", "todos"], { cwd: root }).status, 1);

    stock("reponer", "anti-stress", "vinagre-de-manzana");
    assertPublished(root, []);
    assert.equal(comparable(), before);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

/* ---------- el carrito ---------- */

function storefront(soldOut, cart = []) {
  const storage = new Map([["cl_cart_v1", JSON.stringify(cart)]]);
  const toasts = [];
  const context = vm.createContext({
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, String(value)),
      removeItem: (key) => storage.delete(key)
    },
    document: { addEventListener() {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
    setTimeout, clearTimeout
  });
  context.window = context;
  const entries = Object.fromEntries(soldOut.map((id) => [id, { since: "2026-12-22" }]));
  vm.runInContext(withOutOfStock(read("js/products.js"), entries), context);
  vm.runInContext(read("js/main.js"), context);
  context.toast = (message) => toasts.push(message);
  context.openCart = () => {};
  return { context, toasts, saved: () => JSON.parse(storage.get("cl_cart_v1")) };
}

test("un producto agotado no se puede añadir al carrito", () => {
  const { context, toasts, saved } = storefront(["anti-stress"]);
  context.cartAdd("anti-stress", "uno", 1);
  assert.deepEqual(saved(), []);
  assert.deepEqual(toasts, ["Anti-Stress Gummies está agotado por ahora"]);
  context.cartAdd("sleep-vitamins", "uno", 1);
  assert.equal(saved().length, 1);
});

test("lo que se agotó con el carrito guardado sale del pedido y se dice cuál fue", () => {
  const { context, saved } = storefront(["anti-stress"], [
    { id: "anti-stress", variant: "pack", qty: 1 },
    { id: "sleep-vitamins", variant: "uno", qty: 2 }
  ]);
  const items = context.cartLoad();
  assert.equal(items.map((item) => item.id).join(), "sleep-vitamins");
  assert.ok(!context.whatsappOrderMessage(items).includes("Anti-Stress"));
  assert.equal(saved().length, 1);
  context.cartLoad();
  assert.equal([...context.cartSoldOut].join(), "Anti-Stress Gummies");
});

test("lo agotado no se anuncia en las bandas de promoción", () => {
  const { context } = storefront(["anti-stress"]);
  const during = Date.parse("2026-12-15T12:00:00-05:00");
  assert.equal(context.clPromotedProducts(during).length, products.length - 1);
  assert.equal(storefront(products.map((p) => p.id)).context.clPromoBands(during).length, 0);
});

test("el mensaje para pedir aviso nombra el producto y no lleva emojis ni datos personales", () => {
  for (const p of products) {
    assert.equal(catalog.clRestockMessage(p), "Hola Chic&Love, ¿me avisan cuando vuelva a haber " + p.name + "?");
  }
});

test("la barra fija del móvil también aparece con el producto agotado", () => {
  // .pd-buy oculto mide 0: si la barra lo tomara como referencia, no saldría nunca.
  assert.match(read("js/product-page.js"), /buyBox = inStock \? document\.querySelector\("\.pd-buy"\) : document\.getElementById\("pd-restock"\)/);
});

/* ---------- la documentación que encuentra un agente ---------- */

test("cualquier entrada al repositorio lleva al procedimiento", () => {
  for (const file of ["CLAUDE.md", "README.md", "CONTRIBUTING.md", ".claude/skills/disponibilidad/SKILL.md", "js/products.js"]) {
    const text = read(file);
    assert.ok(text.includes("docs/disponibilidad.md"), `${file} no enlaza docs/disponibilidad.md`);
    assert.ok(text.includes("npm run stock"), `${file} no menciona el comando`);
  }
  const guide = read("docs/disponibilidad.md");
  for (const p of products) assert.ok(guide.includes("`" + p.id + "`"), `docs/disponibilidad.md no lista ${p.id}`);
});
