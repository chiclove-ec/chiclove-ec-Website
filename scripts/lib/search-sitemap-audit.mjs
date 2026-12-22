import { strict as assert } from "node:assert";
import { GUIDE_PATHS, PRODUCT_PATHS } from "./search-routes.mjs";

const corePaths = ["/", "/tienda", "/nosotros", "/about", "/contact", "/privacy", "/terms"];

export function auditedSitemapLocations(xml, origin, contentModified) {
  const expected = new Set([...corePaths, ...GUIDE_PATHS, ...Object.values(PRODUCT_PATHS)].map((path) => origin + path));
  const locations = [];
  for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const urls = [...entry.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)];
    assert.equal(urls.length, 1, "cada entrada <url> debe tener una sola etiqueta <loc>");
    const url = urls[0][1];
    assert.ok(expected.has(url), "URL inesperada o no canónica en sitemap: " + url);
    assert.ok(!locations.includes(url), "URL repetida en sitemap: " + url);
    const dates = [...entry.matchAll(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/g)];
    assert.equal(dates.length, 1, "cada entrada debe declarar una fecha: " + url);
    assert.equal(dates[0][1], contentModified, "fecha distinta de la versión publicada: " + url);
    locations.push(url);
  }
  const missing = [...expected].filter((url) => !locations.includes(url));
  assert.equal(missing.length, 0, "faltan URL canónicas en sitemap: " + missing.join(", "));
  return locations;
}
