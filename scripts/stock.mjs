// Marca un producto como agotado o repuesto y deja listo todo lo que se publica.
//
//   npm run stock                                  # qué hay y qué falta
//   npm run stock agotar anti-stress               # se acabó
//   npm run stock reponer anti-stress              # ya llegó
//   npm run stock agotar vinagre "Sleep Vitamins"  # varios, por id o por nombre
//   npm run stock agotar anti-stress desde=2026-12-20
//   npm run stock reponer todos
//
// Cambia CL_OUT_OF_STOCK en js/products.js, adelanta `contentModified`, sube el token
// `?v=` y regenera las páginas, los datos para Google y los archivos para agentes. No
// publica: el resto del procedimiento (comprobar, PR, fusionar, verificar) está en
// docs/disponibilidad.md.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { loadCatalog, projectRoot } from "./lib/catalog.mjs";
import { CONFIG_FILE, assertContentModified } from "./lib/site-config.mjs";
import { assertSince, resolveProduct, withOutOfStock } from "./lib/stock.mjs";

// Día de calendario en Ecuador (UTC-5, sin horario de verano).
const today = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);

function status(catalog) {
  return catalog.CL_PRODUCTS.map((p) => {
    const entry = catalog.CL_OUT_OF_STOCK[p.id];
    return "  " + (entry ? "AGOTADO    " : "disponible ") + p.id.padEnd(22) + p.name +
      (entry ? " (desde " + entry.since + ")" : "");
  }).join("\n");
}

function run(argv) {
  const catalog = loadCatalog();
  const [action, ...rest] = argv;
  if (!action || action === "estado") {
    console.log(status(catalog) + "\n\nPara cambiarlo: npm run stock agotar <producto>  |  npm run stock reponer <producto>");
    return;
  }
  if (action !== "agotar" && action !== "reponer") {
    throw new Error("Acción desconocida «" + action + "». Usa: estado, agotar o reponer.");
  }

  const dates = rest.filter((arg) => /^(--)?desde=/.test(arg));
  const names = rest.filter((arg) => !dates.includes(arg));
  const since = assertSince(dates.length ? dates[0].split("=")[1] : today, today);
  // «todos» solo para reponer: dejar la tienda entera sin venta se pide producto a producto.
  const products = action === "reponer" && names.length === 1 && names[0].toLowerCase() === "todos"
    ? catalog.CL_PRODUCTS
    : (names.length ? names : [""]).map((name) => resolveProduct(catalog.CL_PRODUCTS, name));

  const next = { ...catalog.CL_OUT_OF_STOCK };
  for (const p of products) {
    if (action === "reponer") delete next[p.id];
    // Volver a marcarlo no borra desde cuándo falta, salvo que se dé la fecha.
    else if (!next[p.id] || dates.length) next[p.id] = { since };
  }
  // En el orden del catálogo, para que el resultado no dependa del orden de los avisos.
  const ordered = Object.fromEntries(
    catalog.CL_PRODUCTS.filter((p) => next[p.id]).map((p) => [p.id, next[p.id]])
  );

  const file = resolve(projectRoot, "js/products.js");
  const source = readFileSync(file, "utf8");
  const updated = withOutOfStock(source, ordered);
  if (updated === source) {
    console.log("Nada que cambiar: ya estaba así.\n\n" + status(catalog));
    return;
  }
  writeFileSync(file, updated);

  const configFile = resolve(projectRoot, CONFIG_FILE);
  const config = JSON.parse(readFileSync(configFile, "utf8"));
  if (assertContentModified(config.contentModified) < today) {
    config.contentModified = today;
    writeFileSync(configFile, JSON.stringify(config, null, 2) + "\n");
  }
  // El token va antes: las fichas se generan de producto.html, que ya debe llevarlo.
  for (const script of ["scripts/bump-assets.mjs", "scripts/gen-products.mjs", "scripts/gen-jsonld.mjs"]) {
    execFileSync(process.execPath, [resolve(projectRoot, script)], {
      cwd: projectRoot,
      stdio: ["ignore", "ignore", "inherit"]
    });
  }

  console.log(
    status(loadCatalog()) +
      "\n\nListo en esta copia, pero AÚN NO PUBLICADO. Falta:\n" +
      "  1. npm run check\n" +
      "  2. Rama, commit con todo lo cambiado, pull request y fusionar cuando los checks estén en verde\n" +
      "  3. Comprobarlo en la web\n" +
      "Paso a paso en docs/disponibilidad.md."
  );
}

try {
  run(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
