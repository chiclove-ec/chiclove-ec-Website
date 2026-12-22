import { strict as assert } from "node:assert";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

import { loadCatalog, projectRoot } from "../scripts/lib/catalog.mjs";
import { loadSiteConfig } from "../scripts/lib/site-config.mjs";
import { frontPhoto, frontPhotoSmall } from "../scripts/lib/product-photos.mjs";

/* La foto frontal de cada frasco: la que se ve en la ficha, la que Google puede usar de
   miniatura y la que aparece al compartir el enlace por WhatsApp. */

const catalog = loadCatalog();
const { base } = loadSiteConfig();
const read = (file) => readFileSync(resolve(projectRoot, file), "utf8");
const RATIOS = ["square", "standard", "wide"];

/** Medidas reales de un JPG, leídas de su cabecera SOF. */
function jpegSize(path) {
  const data = readFileSync(resolve(projectRoot, path));
  let offset = 2;
  while (offset < data.length) {
    const marker = data[offset + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: data.readUInt16BE(offset + 5), width: data.readUInt16BE(offset + 7) };
    }
    offset += 2 + data.readUInt16BE(offset + 2);
  }
  throw new Error(path + ": JPG sin medidas");
}

test("cada fórmula tiene su foto frontal en las tres proporciones que pide Google", () => {
  for (const product of catalog.CL_PRODUCTS) {
    for (const ratio of RATIOS) {
      const photo = frontPhoto(product, ratio);
      assert.deepEqual(jpegSize(photo.path), { width: photo.width, height: photo.height }, photo.path);
      assert.ok(statSync(resolve(projectRoot, photo.path)).size < 300_000, photo.path + " pesa demasiado para una vista previa");
    }
  }
});

test("la foto que la ficha propone a Google se ve en la página", () => {
  for (const product of catalog.CL_PRODUCTS) {
    const html = read(product.id + ".html");
    const { path } = frontPhoto(product, "standard");
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    assert.ok(main.includes('<img src="' + path + '" srcset="' + frontPhotoSmall(product) + " 640w, "), product.id + ": no enseña su foto frontal");
    const page = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .map((match) => JSON.parse(match[1])).find((node) => node["@type"] === "WebPage");
    assert.equal(page.primaryImageOfPage.url, base + path, product.id);
  }
});

test("al compartir una ficha se ve su propio frasco", () => {
  for (const product of catalog.CL_PRODUCTS) {
    const html = read(product.id + ".html");
    const wide = base + frontPhoto(product, "wide").path;
    assert.ok(html.includes('<meta property="og:image" id="pd-og-image" content="' + wide + '">'), product.id);
    assert.ok(html.includes('<meta name="twitter:image" id="pd-tw-image" content="' + wide + '">'), product.id);
    assert.equal(html.match(/property="og:image:width"/g)?.length, 1, product.id);
  }
});
