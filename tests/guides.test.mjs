import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

import { loadCatalog, projectRoot } from "../scripts/lib/catalog.mjs";
import { GUIDES, GUIDES_HUB, guideForProduct } from "../scripts/lib/guides.mjs";
import { loadPublicFiles } from "./public-files.mjs";

const read = (file) => readFileSync(resolve(projectRoot, file), "utf8");
const catalog = loadCatalog();
const slugs = [GUIDES_HUB.slug, ...GUIDES.map((guide) => guide.slug)];

test("cada guía se publica, se enlaza y está en el sitemap", () => {
  const published = loadPublicFiles();
  const sitemap = read("sitemap.xml");
  const hub = read(GUIDES_HUB.slug + ".html");
  const home = read("index.html");
  for (const slug of slugs) {
    assert.ok(published.has(slug + ".html"), slug + ": falta en publicFiles");
    assert.ok(published.has(slug + ".md"), slug + ": falta su markdown");
    assert.match(sitemap, new RegExp("<loc>https://chiclove-ec\\.com/" + slug + "</loc>"));
  }
  for (const guide of GUIDES) {
    assert.ok(hub.includes('href="' + guide.slug + '"'), guide.slug + ": sin enlace desde /guias");
    assert.ok(home.includes('href="' + guide.slug + '"'), guide.slug + ": sin enlace desde la portada");
  }
});

test("cada ficha enlaza su guía y muestra sus preguntas", () => {
  for (const product of catalog.CL_PRODUCTS) {
    const html = read(product.id + ".html");
    assert.ok(html.includes('href="' + guideForProduct(product.id).slug + '"'), product.id + ": sin guía");
    assert.ok(html.includes('id="pd-faq-title"'), product.id + ": sin preguntas");
    assert.match(html, /<span class="pd-h1-kw" id="pd-kw">Gomitas de [^<]+<\/span>/);
  }
});

test("las guías citan fuentes, no prometen curas y no escriben precios a mano", () => {
  const source = read("scripts/lib/guides.mjs");
  assert.doesNotMatch(source, /\$\s?\d/, "un precio escrito a mano quedaría viejo");
  for (const guide of GUIDES) {
    assert.ok(guide.sources.length >= 2, guide.slug + ": sin fuentes suficientes");
    assert.ok(guide.sources.every(([name, url]) => name && url.startsWith("https://")), guide.slug);
    const html = read(guide.slug + ".html");
    assert.ok(guide.title.length <= 60, guide.slug + ": título demasiado largo");
    assert.ok(guide.description.length <= 165, guide.slug + ": descripción demasiado larga");
    assert.match(html, /<article class="doc">/);
    assert.doesNotMatch(html.replace(/<[^>]+>/g, " "), /(?<!\b(?:no|ni) )\b(?:cura|curan|elimina la ansiedad|garantiza(?:do|mos)? resultados)\b/i);
    assert.equal(html.match(/<h1>/g).length, 1, guide.slug + ": un solo H1");
  }
});

test("guías y preguntas de la ficha avisan de lo que está agotado, y solo de eso", () => {
  for (const product of catalog.CL_PRODUCTS) {
    const soldOut = !catalog.clInStock(product);
    const faq = read(product.id + ".html").match(/<div class="wrap" id="pd-faq">([\s\S]*?)<\/section>/)[1];
    assert.equal(faq.includes("Agotado por ahora"), soldOut, product.id + ": preguntas de la ficha");
    const line = read(guideForProduct(product.id).slug + ".md").split("\n").find((text) => text.startsWith("- [" + product.name + "]"));
    assert.ok(line, product.id + ": sin línea en su guía");
    assert.equal(line.includes("Agotado por ahora"), soldOut, product.id + ": su guía");
  }
});
