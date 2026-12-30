// La portada no puede saltar al cargar. Hasta diciembre de 2026 su composición fijada la
// activaba story.js, el último script, y el titular, la gomita y los botones se movían
// a la vista del cliente (CLS de 0,6 en móvil; lo aceptable es 0,1).
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

import { projectRoot } from "../scripts/lib/catalog.mjs";

const read = (path) => readFileSync(resolve(projectRoot, path), "utf8");
const css = read("css/styles.css");

test("la composición de la portada se decide en el <head>, antes de pintar", () => {
  assert.match(read("js/frame-guard.js"), /prefers-reduced-motion: reduce[\s\S]*classList\.add\("with-motion"\)/);
  const head = read("index.html").split("</head>")[0];
  assert.match(head, /<script src="js\/frame-guard\.js\?v=[^"]+"><\/script>/, "sin defer ni async");
  assert.match(css, /\.with-motion \.bocado \.bo-pin/);
  assert.doesNotMatch(css, /\.bocado(\.is-live|:not\(\.is-live\))/, "is-live llega tarde: usa .with-motion");
});

test("el alto de la cabecera tiene un valor inicial en la hoja de estilos", () => {
  assert.match(css, /:root \{[^}]*--site-top-h: 117px;/);
  assert.match(css, /@media \(max-width: 720px\) \{ :root \{ --site-top-h: 98px; \} \}/);
});

test("la cabecera de Inicio mantiene las mismas acciones que la de Tienda", () => {
  function actions(page) {
    const block = read(page).match(/<div class="nav-actions">([\s\S]*?)<\/div>/)[1];
    return [...block.matchAll(/<(?:a|button)\b[^>]*>/g)].map(([tag]) => tag.match(/aria-label="([^"]+)"/)?.[1]);
  }
  assert.deepEqual(actions("index.html"), actions("tienda.html"));
});
