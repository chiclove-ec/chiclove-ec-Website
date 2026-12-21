import { strict as assert } from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

import { projectRoot } from "../scripts/lib/catalog.mjs";
import { loadSiteConfig } from "../scripts/lib/site-config.mjs";
import { SHARE_IMAGES } from "../scripts/lib/share-image.mjs";

/* La miniatura de Google en los resultados de la portada y la tienda. Google la elige
   entre las imágenes que la página propone; estas pruebas impiden que la propuesta se
   pierda, apunte a un archivo que no se publica o mienta sobre sus medidas. */

const read = (file) => readFileSync(resolve(projectRoot, file), "utf8");
const { base } = loadSiteConfig();

/** Etiquetas <img> visibles en el cuerpo, sin comentarios ni plantillas. */
const bodyImages = (html) =>
  html.slice(html.indexOf("<main")).replace(/<!--[\s\S]*?-->/g, "").match(/<img [^>]*>/g) ?? [];

/** Ancho y alto de un JPEG leyendo su marcador SOF, sin dependencias. */
function jpegSize(file) {
  const bytes = readFileSync(resolve(projectRoot, file));
  assert.equal(bytes.readUInt16BE(0), 0xffd8, file + " no es un JPEG");
  let offset = 2;
  while (offset < bytes.length) {
    const marker = bytes.readUInt16BE(offset);
    const length = bytes.readUInt16BE(offset + 2);
    if ((marker >= 0xffc0 && marker <= 0xffc3) || (marker >= 0xffc5 && marker <= 0xffcb)) {
      return { height: bytes.readUInt16BE(offset + 5), width: bytes.readUInt16BE(offset + 7) };
    }
    offset += 2 + length;
  }
  throw new Error(file + ": no se encontró el tamaño");
}

const jsonLd = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(([, json]) => {
      const data = JSON.parse(json);
      return data["@graph"] ?? [data];
    });

test("las imágenes de la colección existen, se publican y miden lo que declaran", () => {
  const build = read("scripts/build.mjs");
  for (const image of Object.values(SHARE_IMAGES)) {
    assert.ok(existsSync(resolve(projectRoot, image.path)), image.path + " no existe");
    assert.ok(build.includes('"' + image.path + '"'), image.path + " falta en la lista blanca del build");
    assert.deepEqual(jpegSize(image.path), { width: image.width, height: image.height }, image.path);
    // Google pide al menos 1200 px de ancho para la vista previa grande.
    assert.ok(image.width >= 1200, image.path + " es demasiado pequeña");
  }
  assert.equal(SHARE_IMAGES.square.width, SHARE_IMAGES.square.height, "la miniatura debe ser cuadrada");
});

for (const [file, pageUrl, primary] of [["index.html", base, "square"], ["tienda.html", base + "tienda", "wide"]]) {
  test(file + " propone la imagen de la colección a Google y a las redes", () => {
    const html = read(file);
    const wide = base + SHARE_IMAGES.wide.path;
    const square = base + SHARE_IMAGES.square.path;
    const main = base + SHARE_IMAGES[primary].path;

    const ogImages = [...html.matchAll(/<meta property="og:image" content="([^"]+)">/g)].map((m) => m[1]);
    assert.deepEqual(ogImages, [wide, square], "la tarjeta ancha va primero: es la que usan WhatsApp y Facebook");
    assert.ok(html.includes('<meta name="twitter:image" content="' + wide + '">'));
    assert.ok(html.includes('<meta name="thumbnail" content="' + main + '">'));
    assert.match(html, /<meta name="robots" content="[^"]*max-image-preview:large/);

    const page = jsonLd(html).find((node) => node["@id"] === pageUrl);
    assert.ok(page, file + " no publica su nodo de página");
    assert.equal(page.primaryImageOfPage?.url, main);
    assert.equal(page.primaryImageOfPage?.width, SHARE_IMAGES[primary].width);
    assert.deepEqual(page.image.map((image) => image.url), primary === "square" ? [square, wide] : [wide, square]);
    assert.equal(page.thumbnailUrl, main);
  });
}

test("la imagen propuesta a Google se ve en la página, no solo en los metadatos", () => {
  for (const [file, primary] of [["index.html", "square"], ["tienda.html", "wide"]]) {
    const image = SHARE_IMAGES[primary];
    const shown = bodyImages(read(file)).filter((tag) => tag.includes('src="' + image.path + '"'));
    assert.equal(shown.length, 1, file + " debe mostrar " + image.path);
    assert.match(shown[0], / alt="[^"]*siete frascos[^"]*"/);
    assert.ok(shown[0].includes('width="' + image.width + '" height="' + image.height + '"'));
  }
});

test("el sitemap de imágenes lista las dos para la portada y la tienda", () => {
  const sitemap = read("sitemap.xml");
  for (const path of ["", "tienda"]) {
    const entry = sitemap.match(new RegExp("<url><loc>" + base + path + "</loc>.*?</url>"))?.[0] ?? "";
    for (const image of Object.values(SHARE_IMAGES)) {
      assert.ok(entry.includes("<image:loc>" + base + image.path + "</image:loc>"), (path || "/") + " sin " + image.path);
    }
  }
});
