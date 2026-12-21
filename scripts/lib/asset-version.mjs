// El token `?v=AAAAMMDD-N` con el que cada página pide su CSS y su JS, y la huella
// del contenido que ese token identifica.
//
// `/css/*` y `/js/*` se sirven con `Cache-Control: immutable` y un año de vida
// (`_headers`, `vercel.json`): el navegador no vuelve a preguntar por ellos. Eso solo
// es seguro si el token cambia cada vez que cambia el archivo, porque si no, quien ya
// visitó el sitio seguiría con el CSS o el JS viejo (y con los precios viejos de
// js/products.js) hasta un año. `asset-version.json` guarda el token vigente y el
// SHA-256 de cada archivo; `tests/asset-cache.test.mjs` falla en cuanto un archivo
// deja de coincidir con su huella, y `npm run bump-assets` sube el token en todas las
// páginas y anota las huellas nuevas en un solo paso.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

import { projectRoot } from "./catalog.mjs";

export const MANIFEST_FILE = "asset-version.json";

// Las carpetas que se publican con caché inmutable. Se recorren enteras, no por la
// lista blanca del build: cualquier archivo que viva aquí recibe la misma cabecera.
export const VERSIONED_DIRS = Object.freeze(["css", "js"]);

const TOKEN_PATTERN = /^(\d{8})-(\d+)$/;

export function versionedAssets(root = projectRoot) {
  return VERSIONED_DIRS.flatMap((dir) =>
    readdirSync(resolve(root, dir), { withFileTypes: true })
      .filter((entry) => entry.isFile() && !entry.name.startsWith("."))
      .map((entry) => dir + "/" + entry.name)
  ).sort();
}

// Los finales de línea se normalizan: un checkout con CRLF no es un cambio de contenido.
export function hashAsset(file, root = projectRoot) {
  const bytes = readFileSync(resolve(root, file));
  const text = bytes.toString("utf8");
  const normalized = text.includes("\r\n") ? Buffer.from(text.replace(/\r\n/g, "\n"), "utf8") : bytes;
  return createHash("sha256").update(normalized).digest("hex");
}

export function assetHashes(root = projectRoot) {
  return Object.fromEntries(versionedAssets(root).map((file) => [file, hashAsset(file, root)]));
}

export function readManifest(root = projectRoot) {
  const manifest = JSON.parse(readFileSync(resolve(root, MANIFEST_FILE), "utf8"));
  if (!TOKEN_PATTERN.test(manifest.token || "")) {
    throw new Error(`${MANIFEST_FILE}: el token «${manifest.token}» no tiene la forma AAAAMMDD-N`);
  }
  return manifest;
}

// Día de calendario en Ecuador (UTC-5, sin horario de verano), como AAAAMMDD.
export function ecuadorDate(now = Date.now()) {
  return new Date(now - 5 * 3600 * 1000).toISOString().slice(0, 10).replaceAll("-", "");
}

// El token siguiente nunca repite ni retrocede: si el reloj marca un día anterior al
// del token vigente, se sigue numerando sobre el día del token.
export function nextToken(current, today) {
  const match = TOKEN_PATTERN.exec(current);
  if (!match) throw new Error(`token no válido: ${current}`);
  if (!/^\d{8}$/.test(today)) throw new Error(`fecha no válida: ${today}`);
  const [, day, counter] = match;
  return today > day ? `${today}-1` : `${day}-${Number(counter) + 1}`;
}

// Referencias de una página a /css o /js propios: [ruta sin query, token o null].
export function pageAssetReferences(html) {
  return [...html.matchAll(/(?:href|src)="\/?((?:css|js)\/[^"?#]+)(?:\?v=([^"&#]*))?[^"]*"/g)].map(
    ([, path, token]) => [path, token ?? null]
  );
}
