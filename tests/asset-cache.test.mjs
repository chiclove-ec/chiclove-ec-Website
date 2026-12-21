// `/css/*` y `/js/*` se sirven con caché inmutable de un año. Es seguro solo si cada
// página los pide con el token `?v=` vigente y ese token cambia cuando cambia el
// archivo. Estas pruebas vigilan las tres cosas: la cabecera en los dos hosts que la
// declaran, que ninguna referencia se quede sin token y que el contenido del CSS y
// el JS siga siendo el que el token identifica (asset-version.json).
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

import { projectRoot } from "../scripts/lib/catalog.mjs";
import {
  MANIFEST_FILE,
  assetHashes,
  ecuadorDate,
  nextToken,
  pageAssetReferences,
  readManifest,
  versionedAssets
} from "../scripts/lib/asset-version.mjs";
import { loadPublicFiles } from "./public-files.mjs";

const read = (file) => readFileSync(resolve(projectRoot, file), "utf8");
const IMMUTABLE = "public, max-age=31536000, immutable";

const publicFiles = loadPublicFiles();
const pages = [...new Set([...publicFiles].filter((file) => file.endsWith(".html")).concat("producto.html"))];

// `_headers` en bloques: ruta → { cabecera: valor }.
function headerRules() {
  const rules = new Map();
  let current = null;
  for (const line of read("_headers").split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (!/^\s/.test(line)) {
      current = line.trim();
      rules.set(current, {});
      continue;
    }
    const separator = line.indexOf(":");
    rules.get(current)[line.slice(0, separator).trim().toLowerCase()] = line.slice(separator + 1).trim();
  }
  return rules;
}

test("_headers sirve /css/* y /js/* con caché inmutable de un año", () => {
  const rules = headerRules();
  for (const path of ["/css/*", "/js/*"]) {
    assert.equal(rules.get(path)?.["cache-control"], IMMUTABLE, `${path} no es inmutable`);
  }
});

test("ninguna otra ruta de _headers es inmutable: sin token, una URL debe revalidarse", () => {
  for (const [path, headers] of headerRules()) {
    if (path === "/css/*" || path === "/js/*") continue;
    assert.doesNotMatch(headers["cache-control"] || "", /immutable/, `${path} no lleva token ?v=`);
  }
  // Las páginas, que llevan los tokens, siempre se revalidan.
  for (const path of ["/", "/*.html"]) {
    assert.equal(headerRules().get(path)?.["cache-control"], "public, max-age=0, must-revalidate");
  }
});

test("vercel.json declara la misma caché inmutable, y solo para CSS y JS", () => {
  const rules = JSON.parse(read("vercel.json")).headers;
  for (const rule of rules) {
    const cache = rule.headers.find((header) => header.key === "Cache-Control")?.value || "";
    if (rule.source === "/(js|css)/(.*)") {
      assert.equal(cache, IMMUTABLE, "vercel.json: /(js|css)/ no es inmutable");
    } else {
      assert.doesNotMatch(cache, /immutable/, `vercel.json: ${rule.source} no lleva token ?v=`);
    }
  }
  assert.ok(rules.some((rule) => rule.source === "/(js|css)/(.*)"), "vercel.json no declara la regla de CSS y JS");
});

test("toda página pide su CSS y su JS con el token vigente", () => {
  const { token } = readManifest();
  let references = 0;
  for (const page of pages) {
    for (const [path, version] of pageAssetReferences(read(page))) {
      references += 1;
      assert.equal(version, token, `${page} pide ${path} con ?v=${version ?? "(nada)"} en vez de ?v=${token}`);
      assert.ok(publicFiles.has(path), `${page} pide ${path}, que el build no publica`);
    }
  }
  assert.ok(references >= pages.length * 2, "las páginas deberían pedir al menos un CSS y un JS cada una");
});

test("el CSS y el JS no se piden entre sí sin token", () => {
  for (const file of versionedAssets()) {
    const unversioned = [...read(file).matchAll(/["'(\/]((?:css|js)\/[\w.-]+\.(?:css|js))(?!\?v=)/g)];
    assert.deepEqual(
      unversioned.map(([, path]) => path),
      [],
      `${file} pide CSS o JS propio sin ?v=, y esa URL quedaría en caché un año`
    );
  }
});

test("el CSS y el JS son los que identifica el token: si cambian, el token también", () => {
  const { token, sha256 } = readManifest();
  const current = assetHashes();
  assert.deepEqual(
    Object.keys(sha256).sort(),
    Object.keys(current),
    `${MANIFEST_FILE} no lista exactamente los archivos de css/ y js/: ejecuta npm run bump-assets`
  );
  for (const [file, hash] of Object.entries(current)) {
    assert.equal(
      hash,
      sha256[file],
      `${file} cambió desde ?v=${token}. Se sirve con caché inmutable de un año: ejecuta ` +
        "npm run bump-assets para subir el token en todas las páginas, o quien ya visitó " +
        "el sitio seguirá con la versión anterior"
    );
  }
});

test("el token siguiente nunca repite ni retrocede", () => {
  assert.equal(nextToken("20261205-4", "20261205"), "20261205-5");
  assert.equal(nextToken("20261205-4", "20261221"), "20261221-1");
  assert.equal(nextToken("20261205-4", "20261130"), "20261205-5");
  assert.throws(() => nextToken("v4", "20261221"), /token no válido/);
  // Medianoche en Ecuador (UTC-5) todavía es el día anterior.
  assert.equal(ecuadorDate(Date.parse("2026-12-22T04:59:00Z")), "20261221");
  assert.equal(ecuadorDate(Date.parse("2026-12-22T05:00:00Z")), "20261222");
});
