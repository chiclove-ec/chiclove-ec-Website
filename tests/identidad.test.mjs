import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadCatalog } from "../scripts/lib/catalog.mjs";

/* La identidad «La gomita»: cada fórmula se reconoce por la forma y el color de su gomita. */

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
  assert.ok(doses.length > 0, "la portada ya no muestra ninguna dosis: retira también esta prueba");
  for (const [, id, text] of doses) {
    assert.equal(text.trim(), byId.get(id)?.dose, id + ": la dosis de la portada no es la del catálogo");
  }
});

test("las tipografías son propias: se sirven desde el sitio y llevan su licencia", () => {
  const css = read("css/styles.css");
  const fonts = [...css.matchAll(/url\("?\.\.\/(assets\/fonts\/[^")?]+)/g)].map((m) => m[1]);
  assert.ok(fonts.length >= 2);
  for (const font of fonts) assert.ok(existsSync(resolve(root, font)), font + " no existe");
  assert.ok(existsSync(resolve(root, "assets/fonts/OFL.txt")), "la licencia OFL viaja con las fuentes");
  assert.ok(read("scripts/build.mjs").includes("assets/fonts/OFL.txt"));
});
