// Sube el token de cache-busting `?v=AAAAMMDD-N` en todas las páginas y anota en
// asset-version.json la huella del CSS y el JS que ese token identifica.
//
//   npm run bump-assets
//
// Ejecútalo después de tocar css/styles.css o cualquier js/*.js. `/css/*` y `/js/*` se
// sirven con caché inmutable de un año: sin token nuevo, quien ya visitó el sitio
// seguiría con la versión anterior. Si nada cambió desde el último token, no toca nada.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { projectRoot } from "./lib/catalog.mjs";
import { MANIFEST_FILE, assetHashes, ecuadorDate, nextToken, readManifest } from "./lib/asset-version.mjs";

const manifest = readManifest();
const hashes = assetHashes();
const unchanged =
  JSON.stringify(Object.entries(hashes)) === JSON.stringify(Object.entries(manifest.sha256 || {}).sort());

if (unchanged && !process.argv.includes("--force")) {
  console.log(`CSS y JS sin cambios desde ?v=${manifest.token}: no hay nada que subir.`);
  process.exit(0);
}

const previous = manifest.token;
const token = nextToken(previous, ecuadorDate());

// Las páginas que piden CSS o JS: todas las .html publicadas y la plantilla producto.html,
// de la que `npm run gen` saca las fichas (por eso el token nuevo sobrevive a regenerar).
const buildSource = readFileSync(resolve(projectRoot, "scripts/build.mjs"), "utf8");
const pages = [...new Set([...buildSource.matchAll(/"([^"/]+\.html)"/g)].map(([, file]) => file))];

// readManifest() ya garantiza la forma AAAAMMDD-N; se escapa igualmente todo carácter especial.
const escapeRegExp = (text) => text.replace(/[\\^$.*+?()[\]{}|-]/g, "\\$&");
const reference = new RegExp(`(\\.(?:css|js)\\?v=)${escapeRegExp(previous)}(?=["&#])`, "g");
let touched = 0;
for (const page of pages) {
  const file = resolve(projectRoot, page);
  const html = readFileSync(file, "utf8");
  const updated = html.replace(reference, `$1${token}`);
  if (updated !== html) {
    writeFileSync(file, updated);
    touched += 1;
  }
}

const next = { ...manifest, token, sha256: hashes };
writeFileSync(resolve(projectRoot, MANIFEST_FILE), JSON.stringify(next, null, 2) + "\n");
console.log(`?v=${previous} → ?v=${token} en ${touched} páginas; ${MANIFEST_FILE} al día.`);
