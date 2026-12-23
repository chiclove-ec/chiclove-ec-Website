import { strict as assert } from "node:assert";
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

import { projectRoot } from "../scripts/lib/catalog.mjs";
import { webpSize } from "../scripts/lib/image-size.mjs";

/* width/height de cada <img> WebP deben tener la proporción del archivo real: con
   ellos el navegador reserva el hueco antes de descargar la imagen, y si no cuadran
   la página salta al cargar. Cada descriptor `NNNw` de un srcset debe ser el ancho
   real del archivo, o el navegador calcula mal qué copia descargar. */

const pages = readdirSync(projectRoot).filter((file) => file.endsWith(".html"));
const attr = (tag, name) => (tag.match(new RegExp("\\s" + name + '="([^"]*)"')) || [])[1];
// Ruta del archivo en el repositorio: sin la barra inicial; null si es de otro sitio.
const localFile = (src) => (!src || /^[a-z]+:/i.test(src) ? null : src.replace(/^\//, "").split(/[?#]/)[0]);
// Tarjetas de la tienda: la caja la fija el CSS (aspect-ratio 900 / 988 y
// object-fit: cover en .page-store/.page-product .pcard-img), no estos atributos,
// y su alto lo escribe también js/main.js. Quedan fuera de la proporción.
const cssSizedBox = (src) => /^assets\/img\/store-/.test(src);

test("width y height de cada imagen WebP tienen la proporción del archivo", () => {
  const wrong = [];
  for (const page of pages) {
    for (const [tag] of read(page).matchAll(/<img\b[^>]*>/g)) {
      const src = localFile(attr(tag, "src"));
      const width = Number(attr(tag, "width"));
      const height = Number(attr(tag, "height"));
      if (!src || !src.endsWith(".webp") || !width || !height || cssSizedBox(src)) continue;
      const real = webpSize(src);
      if (Math.abs(width / height - real.width / real.height) > 0.005) {
        wrong.push(page + ": " + src + " declara " + width + "x" + height + ", el archivo mide " + real.width + "x" + real.height);
      }
    }
  }
  assert.deepEqual(wrong, []);
});

test("cada descriptor de ancho de un srcset es el ancho real del archivo", () => {
  const wrong = [];
  for (const page of pages) {
    for (const [, list] of read(page).matchAll(/\s(?:srcset|imagesrcset)="([^"]+)"/g)) {
      for (const candidate of list.split(",")) {
        const [url, descriptor] = candidate.trim().split(/\s+/);
        const src = localFile(url);
        if (!src || !src.endsWith(".webp") || !/^\d+w$/.test(descriptor || "")) continue;
        const real = webpSize(src).width;
        if (Number.parseInt(descriptor, 10) !== real) wrong.push(page + ": " + src + " " + descriptor + ", el archivo mide " + real + "px de ancho");
      }
    }
  }
  assert.deepEqual(wrong, []);
});

function read(file) {
  return readFileSync(resolve(projectRoot, file), "utf8");
}
