import { strict as assert } from "node:assert";
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

import { loadCatalog, projectRoot } from "../scripts/lib/catalog.mjs";

/* Lo que una persona necesita para usar la tienda con teclado, lector de pantalla o la
   página ampliada, comprobado en el HTML y el CSS que se publican. El recorrido con un
   navegador de verdad está en la skill `verify`. */

const read = (file) => readFileSync(resolve(projectRoot, file), "utf8");
const css = read("css/styles.css").replace(/\/\*[\s\S]*?\*\//g, "");
const pages = readdirSync(projectRoot).filter((file) => file.endsWith(".html") && !file.startsWith("google"));
/* El HTML sin lo que no se ve. Recorre el texto de principio a fin: un bloque que empieza se
   salta hasta su cierre, y uno sin cerrar es un fallo de la página. */
const HIDDEN = [["<!--", "-->"], ["<script", "</script>"], ["<style", "</style>"], ["<template", "</template>"]];
function clean(html) {
  let out = "";
  for (let at = 0; at < html.length;) {
    const block = HIDDEN.find(([open]) => html.startsWith(open, at));
    const next = block ? html.indexOf(block[1], at) : html.indexOf("<", at + 1);
    assert.ok(!block || next > at, "bloque sin cerrar: " + html.slice(at, at + 60));
    if (!block) out += html.slice(at, next < 0 ? html.length : next);
    at = next < 0 ? html.length : next + (block ? block[1].length : 0);
  }
  return out;
}
const text = (html) => html.replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/g, " $1 ").replace(/<[^>]+>/g, " ").replace(/&\w+;/g, " ").trim();
const attr = (tag, name) => (tag.match(new RegExp("\\s" + name + '="([^"]*)"')) || [])[1];

test("cada página declara español, un título y deja ampliar", () => {
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /<html lang="es-EC"/, page);
    assert.equal((html.match(/<title>/g) || []).length, 1, page);
    const viewport = html.match(/<meta name="viewport" content="([^"]+)"/)[1];
    assert.doesNotMatch(viewport, /user-scalable|maximum-scale/, page + ": impide ampliar");
  }
});

test("el primer enlace salta al contenido y su destino existe", () => {
  for (const page of pages) {
    const html = clean(read(page));
    // El 404 empieza directamente por su contenido: no hay menú que saltar.
    if (page === "404.html" && !/<(?:header|nav)\b/.test(html.split("<main")[0])) continue;
    const first = html.match(/<a\b[^>]*>/)[0];
    assert.match(first, /class="skip-link"/, page);
    assert.match(html, new RegExp('<main\\b[^>]*\\bid="' + attr(first, "href").slice(1) + '"'), page);
  }
});

test("un solo H1 y ningún nivel de título saltado", () => {
  for (const page of pages) {
    const levels = [...clean(read(page)).split(/<main\b/)[1].split("</main>")[0].matchAll(/<h([1-6])\b/g)].map(([, n]) => Number(n));
    assert.equal(levels.filter((n) => n === 1).length, 1, page);
    levels.reduce((before, now) => {
      assert.ok(now <= before + 1, page + ": de H" + before + " a H" + now);
      return now;
    }, 0);
  }
});

test("todo enlace, botón e imagen tiene nombre, y ningún id se repite", () => {
  for (const page of pages) {
    const html = clean(read(page));
    for (const [tag, kind, open, body] of html.matchAll(/<(a|button)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
      // La plantilla recibe sus contactos del generador y, en `?id=`, de main.js.
      if (page === "producto.html" && /data-(?:whatsapp|instagram)-link/.test(open)) continue;
      assert.ok(attr(open, "aria-label") || attr(open, "aria-labelledby") || text(body), page + ": " + kind + " sin nombre " + tag.slice(0, 90));
    }
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) assert.notEqual(attr(tag, "alt"), undefined, page + ": imagen sin alt " + tag.slice(0, 90));
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
    assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], page + ": id repetido");
    // Las secciones de la plantilla llegan vacías: su título lo pone el generador.
    if (page !== "producto.html") for (const [, list] of html.matchAll(/\saria-(?:labelledby|describedby)="([^"]+)"/g)) {
      for (const id of list.split(/\s+/)) assert.ok(ids.includes(id), page + ": apunta a #" + id + ", que no existe");
    }
    assert.doesNotMatch(html, /\stabindex="[1-9]/, page + ": altera el orden del teclado");
  }
});

/* ---------- Contraste (WCAG 1.4.3) ---------- */
const rgb = (hex) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, part) => a.map((v, i) => v * part + b[i] * (1 - part));
const light = (c) => c.map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);
const token = (name) => rgb(css.match(new RegExp("--" + name + ":\\s*(#[0-9a-f]{6})", "i"))[1]);

test("los textos se leen sobre el fondo crema y el blanco de las tarjetas", () => {
  for (const ink of ["ink", "ink-2", "muted"]) {
    for (const paper of ["paper", "card"]) assert.ok(contrast(token(ink), token(paper)) >= 4.5, "--" + ink + " sobre --" + paper);
  }
});

test("el color de cada fórmula se lee como texto y como botón", () => {
  for (const { id } of loadCatalog().CL_PRODUCTS) {
    const rule = css.match(new RegExp('\\[data-product-id="' + id + '"\\]\\s*\\{([^}]+)\\}'))[1];
    const dark = rgb(rule.match(/--a-dark:\s*(#[0-9a-f]{6})/i)[1]);
    const soft = rgb(rule.match(/--soft:\s*(#[0-9a-f]{6})/i)[1]);
    const white = [255, 255, 255];
    assert.ok(contrast(white, dark) >= 4.5, id + ": blanco sobre su color");
    // Los rótulos pequeños llevan el color con un 10 % de tinta.
    const label = mix(dark, [17, 17, 17], 0.9);
    for (const [name, back] of [["--paper", token("paper")], ["--soft", soft]]) assert.ok(contrast(label, back) >= 4.5, id + ": rótulo sobre " + name);
  }
});

test("el foco del teclado se ve y la barra de compra no lo tapa", () => {
  assert.match(css, /:focus-visible\s*\{[^}]*outline:\s*[2-9]px solid/);
  for (const [, selector, body] of css.matchAll(/([^{}]*:focus-visible[^{}]*)\{([^{}]*)\}/g)) {
    if (selector.includes(":focus:not(:focus-visible)")) continue; // el clic del ratón, sin aro
    assert.doesNotMatch(body, /outline:\s*(?:0|none)/, selector.trim() + " quita el foco");
  }
  const room = css.match(/@media \(max-width: 1024px\) \{\s*html \{ scroll-padding-bottom: (\d+)px; \}/);
  assert.ok(room && Number(room[1]) >= 90, "falta el hueco para la barra fija de compra");
});

test("con «reducir movimiento» hay una versión quieta", () => {
  assert.ok((css.match(/@media \(prefers-reduced-motion: reduce\)/g) || []).length >= 1);
  assert.match(read("js/story.js"), /prefers-reduced-motion: reduce/);
});
