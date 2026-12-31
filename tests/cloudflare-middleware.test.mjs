// La función de Cloudflare Pages solo usa APIs web (Request/Response/Headers), así que se
// puede ejercitar en Node con un `env.ASSETS` y un `next()` simulados.
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { createPagesMiddleware } from "../scripts/lib/cloudflare-middleware.mjs";
import { loadSiteConfig } from "../scripts/lib/site-config.mjs";

const assets = {
  fetch: async (url) =>
    new Response("# markdown\n", {
      status: url.endsWith(".md") ? 200 : 404,
      headers: { "content-type": "text/plain" }
    })
};

const config = loadSiteConfig();
const onRequest = createPagesMiddleware(config);
const pagesOrigin = "https://" + config.cloudflare.projectName + ".pages.dev";

const call = (path, accept, { nextStatus = 200, method = "GET", origin = config.canonicalOrigin } = {}) =>
  onRequest({
    request: new Request(origin + path, {
      method,
      headers: accept ? { accept } : {}
    }),
    env: { ASSETS: assets },
    next: async () =>
      new Response(nextStatus === 404 ? "<!DOCTYPE html>404" : "<!DOCTYPE html>", {
        status: nextStatus,
        headers: { "content-type": "text/html; charset=utf-8" }
      })
  });

test("sirve el gemelo markdown cuando se negocia", async () => {
  const response = await call("/", "text/markdown");
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "text/markdown; charset=utf-8");
  assert.equal(response.headers.get("vary"), "Accept, Accept-Encoding");
  assert.match(response.headers.get("link"), /<\/index\.md>; rel="alternate"/);
  assert.match(await response.text(), /^# /);
});

test("el HTML negociado conserva su tipo y declara Vary", async () => {
  const response = await call("/tienda.html", "text/html");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/html/);
  assert.equal(response.headers.get("vary"), "Accept, Accept-Encoding");
});

test("responde 406 a un tipo no soportado", async () => {
  const response = await call("/about.html", "application/json");
  assert.equal(response.status, 406);
  assert.equal(response.headers.get("vary"), "Accept, Accept-Encoding");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.match(await response.text(), /406 Not Acceptable/);
});

test("el 404 se sirve en markdown si el agente lo pide", async () => {
  const response = await call("/no-existe", "text/markdown", { nextStatus: 404 });
  assert.equal(response.status, 404);
  assert.equal(response.headers.get("content-type"), "text/markdown; charset=utf-8");
});

test("el 404 normal se sirve en HTML", async () => {
  const response = await call("/no-existe", "text/html", { nextStatus: 404 });
  assert.equal(response.status, 404);
  assert.match(response.headers.get("content-type"), /text\/html/);
});

test("los recursos que no son páginas pasan sin tocar", async () => {
  const response = await call("/css/styles.css", "text/markdown");
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("vary"), null);
});

test("HEAD no devuelve cuerpo", async () => {
  const response = await call("/", "text/markdown", { method: "HEAD" });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "");
});

test("el host público de Pages redirige al dominio oficial conservando ruta y consulta", async () => {
  for (const method of ["GET", "HEAD"]) {
    for (const accept of ["text/html", "text/markdown"]) {
      for (const path of ["/", "/tienda?utm_source=brave&ref=a%26b", "/tienda.md",
        "/producto.html?id=anti-stress", "/robots.txt", "/sitemap.xml", "/css/styles.css",
        "/googlee70d0e2c8fe95f2c.html", "/no-existe", "//external.example/path"]) {
        const response = await call(path, accept, { method, origin: pagesOrigin });
        assert.equal(response.status, 301, path);
        assert.equal(response.headers.get("location"), config.canonicalOrigin + path);
        assert.equal(await response.text(), "");
      }
    }
  }
});

test("la redirección de dominio se resuelve antes de consultar archivos o negociar contenido", async () => {
  const unexpected = () => assert.fail("no debe consultar la copia de Pages");
  const response = await onRequest({
    request: new Request(pagesOrigin + "/tienda", { headers: { Accept: "application/json" } }),
    env: { ASSETS: { fetch: unexpected } },
    next: unexpected
  });
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("location"), config.canonicalOrigin + "/tienda");
});

test("las previews se pueden revisar pero no se indexan; el dominio oficial sigue indexable", async () => {
  const previewOrigin = pagesOrigin.replace("https://", "https://revision.");
  for (const path of ["/", "/tienda.md", "/css/styles.css"]) {
    const preview = await call(path, "text/markdown", { origin: previewOrigin });
    assert.equal(preview.status, 200);
    assert.equal(preview.headers.get("location"), null);
    assert.equal(preview.headers.get("x-robots-tag"), "noindex");
    const production = await call(path, "text/markdown");
    assert.equal(production.status, 200);
    assert.equal(production.headers.get("location"), null);
    assert.equal(production.headers.get("x-robots-tag"), null);
  }
});

test("el proxy no puede insertar medición automática en el HTML", async () => {
  for (const path of ["/", "/tienda", "/vinagre-de-manzana", "/no-existe"]) {
    const response = await call(path, "text/html", { nextStatus: path === "/no-existe" ? 404 : 200 });
    assert.match(response.headers.get("cache-control"), /\bno-transform\b/);
  }
});

test("un CSS o JS pedido con el token de otro despliegue no se guarda en caché", async () => {
  const immutable = "public, max-age=31536000, immutable";
  const middleware = createPagesMiddleware({ ...config, assetToken: "20261230-8" });
  const cacheOf = async (path) => (await middleware({
    request: new Request(config.canonicalOrigin + path),
    env: { ASSETS: assets },
    next: async () => new Response("", { headers: { "content-type": "text/javascript", "cache-control": immutable } })
  })).headers.get("cache-control");
  assert.equal(await cacheOf("/js/story.js?v=20261230-8"), immutable);
  assert.equal(await cacheOf("/js/story.js?v=20261230-9"), "no-store", "nodo viejo, token nuevo");
  assert.equal(await cacheOf("/css/styles.css?v=20261230-7"), "no-store", "nodo nuevo, token viejo");
  assert.equal(await cacheOf("/js/story.js"), "no-store", "sin token");
  assert.equal(await cacheOf("/assets/img/logo.webp"), immutable, "las imágenes no llevan token");
});

test("la función publicada recibe el token de asset-version.json", () => {
  const entry = readFileSync(new URL("../functions/_middleware.js", import.meta.url), "utf8");
  assert.match(entry, /import assetVersion from "\.\.\/asset-version\.json"/);
  assert.match(entry, /assetToken: assetVersion\.token/);
});
