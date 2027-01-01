import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { loadCatalog } from "../scripts/lib/catalog.mjs";

/* Los colores de siempre más las gomitas: lo que el dueño pidió conservar en diciembre de 2026. */

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const read = (path) => readFileSync(resolve(root, path), "utf8");
const { CL_PRODUCTS } = loadCatalog();

test("cada fórmula tiene su gomita: forma conocida, color e imágenes que existen y se publican", () => {
  const engine = read("js/gomita.js");
  const build = read("scripts/build.mjs");
  for (const p of CL_PRODUCTS) {
    assert.ok(p.gummy, p.id + " no tiene gomita");
    assert.ok(engine.includes(p.gummy.shape), p.id + ": forma desconocida para js/gomita.js: " + p.gummy.shape);
    assert.match(p.gummy.tint, /^#[0-9a-f]{6}$/i, p.id + ": color mal escrito");
    for (const image of [p.gummy.image, p.gummy.imageSmall]) {
      assert.ok(existsSync(resolve(root, image)), image + " no existe");
      assert.ok(build.includes(image), image + " no está en la lista blanca del build");
    }
  }
});

test("el recorrido del día repite la dosis del catálogo, palabra por palabra", () => {
  const byId = new Map(CL_PRODUCTS.map((p) => [p.id, p]));
  const doses = [...read("index.html").matchAll(/data-dose="([^"]+)"[^>]*>([^<]+)</g)];
  assert.deepEqual(doses.map(([, id]) => id).sort(), [...byId.keys()].sort());
  const section = read("index.html").split("data-dia")[1].split("</section>")[0];
  assert.doesNotMatch(section, /loading="lazy"|inert|hidden|reveal/);
  assert.doesNotMatch(read("css/styles.css"), /\.dia\.is-live/);
  for (const [, id, text] of doses) {
    assert.equal(text.trim(), byId.get(id)?.dose, id + ": la dosis de la portada no es la del catálogo");
  }
});

test("las tarjetas muestran cada gomita en la misma esquina inferior derecha", () => {
  const css = read("css/styles.css");
  const rules = css.match(/[^{}]*\.pcard-img::after\s*\{[^}]*\}/g) ?? [];
  assert.ok(rules.some(rule => /content:\s*""/.test(rule) && rule.includes("var(--gomita)")), "falta la gomita en las tarjetas");
  assert.ok(rules.some(rule => rule.includes(".page-store") && /right:\s*\d/.test(rule) && /bottom:\s*\d/.test(rule)));
  for (const rule of rules) {
    assert.doesNotMatch(rule, /content:\s*(?:none|normal)|display:\s*none/);
    assert.doesNotMatch(rule, /\[data-product-id=/, "la posición de la gomita debe ser común a todas las fórmulas");
  }
  for (const p of CL_PRODUCTS) {
    assert.ok(css.includes(`[data-product-id="${p.id}"] { --gomita: url("../${p.gummy.imageSmall}")`), p.id + " no tiene su gomita en las tarjetas");
  }
});

test("la paleta y las secciones de siempre siguen en su sitio", () => {
  const css = read("css/styles.css");
  for (const token of ["--paper: #f7f4ef", "--card: #fffdfb", "--ink: #111112"]) assert.ok(css.includes(token), "falta " + token);
  const home = read("index.html");
  for (const hook of ["data-manifesto", "data-formula-story", "data-benefits", 'id="ritual"', "data-stack-card", "data-dia", "data-cinema", 'id="faq"']) {
    assert.ok(home.includes(hook), "la portada perdió " + hook);
  }
});

test("sin documentos de respaldo no se publican sellos ni enlaces a ellos", () => {
  const files = ["index.html", "tienda.html", "nosotros.html", "catalog.json", "llms-full.txt",
    ...CL_PRODUCTS.map(product => product.id + ".html")];
  for (const file of files) {
    assert.doesNotMatch(read(file), /#certificaciones|cert-\w+\.webp|FDA Registered|NSF International|BRCGS|IFS Food|BPM, BPA/i, file);
  }
});

/* Sin tarjeta gráfica, el primer cuadro de la gomita congelaba la portada más de un segundo. */
test("sin tarjeta gráfica queda la gomita fija y no se dibuja en 3D", () => {
  const create = (renderer) => {
    const window = {};
    vm.runInNewContext(read("js/gomita.js"), { window });
    const answers = {
      getExtension: { UNMASKED_RENDERER_WEBGL: 1 },
      getParameter: renderer,
      getShaderPrecisionFormat: { precision: 23 },
      getProgramParameter: true
    };
    const gl = new Proxy({}, { get: (_, name) => () => answers[name] ?? 0 });
    return window.CLGomita.create({ getContext: () => gl, addEventListener() {} });
  };
  for (const name of [
    "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)))",
    "llvmpipe (LLVM 15.0.7, 256 bits)",
    "ANGLE (Microsoft, Microsoft Basic Render Driver Direct3D11)"
  ]) assert.equal(create(name), null, name);
  for (const name of ["Apple GPU", "ANGLE (Qualcomm, Adreno (TM) 618, OpenGL ES 3.2)", "Mali-G57 MC2", "ANGLE (Intel, Intel(R) UHD Graphics 620)"]) {
    assert.ok(create(name), name);
  }
});

test("«Tu frasco, día a día»: la rejilla cuadra con la pauta y no anuncia ningún precio", () => {
  const { CL_PRODUCTS, CL_SERVINGS } = loadCatalog();
  for (const product of CL_PRODUCTS) {
    const html = read(product.id + ".html");
    const section = html.match(/<section class="section pd-supply"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, product.id);
    assert.match(section, /data-supply hidden/, "sin JavaScript no ocupa espacio");
    assert.match(section, /href="#pd-variants"/);
    const [low, high = low] = [].concat(product.perDay);
    for (let dose = low; dose <= high; dose++) assert.equal(CL_SERVINGS % dose, 0, `${product.id}: ${dose} al día no da días enteros`);
  }
  const story = read("js/story.js");
  const scene = story.slice(story.indexOf("function initSupplyStory"), story.indexOf("function initStickyFilters"));
  assert.doesNotMatch(scene, /clMoney|price/i);
});
