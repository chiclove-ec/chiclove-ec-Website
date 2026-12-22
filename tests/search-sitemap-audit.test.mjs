import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { auditedSitemapLocations } from "../scripts/lib/search-sitemap-audit.mjs";
import { loadSiteConfig } from "../scripts/lib/site-config.mjs";
import { GUIDE_PATHS, PRODUCT_PATHS } from "../scripts/lib/search-routes.mjs";

const { canonicalOrigin: origin, contentModified } = loadSiteConfig();
const xml = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
const audit = (source) => auditedSitemapLocations(source, origin, contentModified);
const product = origin + PRODUCT_PATHS["anti-stress"];

test("el sitemap generado contiene todas las fichas, sin confundir imágenes con páginas", () => {
  const locations = audit(xml);
  assert.equal(locations.length, Object.keys(PRODUCT_PATHS).length + GUIDE_PATHS.length + 7);
  assert.ok(locations.every((url) => !url.includes("/assets/")));
});

test("una URL inesperada no reemplaza silenciosamente a un producto", () => {
  assert.throws(() => audit(xml.replace(product, origin + "/otra-pagina")), /URL inesperada/);
  assert.throws(() => audit(xml.replace(product, "URL inválida")), /URL inesperada/);
});

test("el diagnóstico identifica productos ausentes o URLs repetidas", () => {
  const entries = [...xml.matchAll(/<url>[\s\S]*?<\/url>/g)];
  const entry = entries.find(([item]) => item.includes("<loc>" + product + "</loc>"))[0];
  assert.throws(() => audit(xml.replace(entry, "")), /faltan URL canónicas.*anti-stress/);
  assert.throws(() => audit(xml.replace(entry, entry + entry)), /URL repetida.*anti-stress/);
});

test("no acepta un subtotal correcto de fechas si una página tiene dos y otra ninguna", () => {
  const stamp = "<lastmod>" + contentModified + "</lastmod>";
  assert.throws(() => audit(xml.replace(stamp, "").replace(stamp, stamp + stamp)), /cada entrada debe declarar una fecha/);
});
