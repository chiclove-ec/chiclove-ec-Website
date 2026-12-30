// Auditoría pública de solo lectura. Ejecutar DESPUÉS de publicar; no consulta
// Search Console ni confirma que Google haya elegido un nombre o indexado una URL.
import { strict as assert } from "node:assert";
import { REGIONAL_ALIASES, loadSiteConfig } from "./lib/site-config.mjs";
import { PRODUCT_PATHS, VERIFICATION_FILES } from "./lib/search-routes.mjs";
import { auditedSitemapLocations } from "./lib/search-sitemap-audit.mjs";

const { canonicalOrigin: origin, brandName, contentModified, cloudflare } = loadSiteConfig();
const googlebot = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const results = [];
const get = (path, options = {}) => fetch(new URL(path, origin), {
  redirect: "manual",
  signal: AbortSignal.timeout(20000),
  ...options,
  headers: { Accept: "text/html", "User-Agent": googlebot, ...options.headers }
});
async function check(label, action) {
  try {
    await action();
    results.push({ check: label, ok: true });
  } catch (error) {
    results.push({ check: label, ok: false, error: error.message });
  }
}
const blocks = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map(([, raw]) => JSON.parse(raw));
const ofType = (data, type) => data.flatMap((block) => block["@graph"] ?? [block])
  .filter((node) => [].concat(node["@type"]).includes(type));
const noBlockingHeader = (response) => assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex|none/i);
const encodedBrand = brandName.replaceAll("&", "&amp;");
let locations = [];

await check("Sitemap público: solo URLs canónicas y fecha publicada", async () => {
  const response = await get("/sitemap.xml");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /xml/);
  locations = auditedSitemapLocations(await response.text(), origin, contentModified);
});

await check("Robots permite Googlebot y declara el sitemap", async () => {
  const response = await get("/robots.txt");
  assert.equal(response.status, 200);
  const robots = await response.text();
  assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
  assert.match(robots, /User-agent: Googlebot\s+Allow: \/(?:\s|$)/);
  assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/m);
});

// En lotes pequeños para no bombardear el origen con peticiones simultáneas.
for (let index = 0; index < locations.length; index += 3) {
  await Promise.all(locations.slice(index, index + 3).map((url) => check(new URL(url).pathname, async () => {
    const response = await get(url);
    assert.equal(response.status, 200, "Googlebot debe recibir HTML sin redirección");
    assert.match(response.headers.get("content-type") ?? "", /text\/html/);
    noBlockingHeader(response);
    const html = await response.text();
    assert.doesNotMatch(html, /<meta\s+name="(?:robots|googlebot)"[^>]*content="[^"]*(?:noindex|none)/i);
    const canonicals = [...html.matchAll(/<link rel="canonical"[^>]*href="([^"]+)"[^>]*>/g)];
    assert.equal(canonicals.length, 1);
    assert.equal(canonicals[0][1], url);
    assert.ok(html.includes('<meta property="og:site_name" content="' + encodedBrand + '">'));
    assert.ok(html.match(/<title>([^<]+)<\/title>/)?.[1].includes(encodedBrand));
    if (new URL(url).pathname === "/") {
      assert.ok(html.includes('<meta name="google-site-verification"'));
      const heading = html.match(/<h1>([^<]*)<span class="accent-word">([^<]*)<\/span><\/h1>/);
      assert.ok(heading, "falta el encabezado principal de la portada");
      assert.equal(heading[1] + heading[2], encodedBrand);
      const data = blocks(html);
      const websites = ofType(data, "WebSite");
      assert.equal(websites.length, 1);
      const [site] = websites;
      assert.equal(data[0], site, "WebSite debe publicarse por separado antes del catálogo");
      assert.equal(site.name, brandName);
      assert.equal(site.url, url);
      assert.equal(site["@id"], url + "#website");
      assert.deepEqual(site.alternateName, REGIONAL_ALIASES);
      const [org] = ofType(data, "Organization");
      assert.equal(org.name, brandName);
      assert.equal(site.publisher["@id"], org["@id"]);
      const [page] = ofType(data, "WebPage");
      assert.equal(page.isPartOf["@id"], site["@id"]);
      assert.equal(page.name, brandName);
      assert.ok(page.description.includes(brandName), "la descripción debe nombrar la tienda completa");
      assert.equal(ofType(data, "FAQPage").length, 1, "se esperaba un único FAQ de portada");
    }
    if (Object.values(PRODUCT_PATHS).includes(new URL(url).pathname)) {
      assert.equal(ofType(blocks(html), "Product").length, 1);
    }
  })));
}

for (const [id, canonical] of Object.entries(PRODUCT_PATHS)) {
  await check("Producto heredado: " + id, async () => {
    const response = await get("/producto.html?id=" + id);
    assert.equal(response.status, 301);
    assert.equal(new URL(response.headers.get("location"), origin).href, origin + canonical);
  });
}
for (const [path, expected] of Object.entries(VERIFICATION_FILES)) {
  await check("Verificación Search Console: " + path, async () => {
    const response = await get(path);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), expected);
  });
}
for (const path of ["/ruta-inexistente-auditoria-google", "/producto?id=no-existe"]) {
  await check("404 real: " + path, async () => {
    const response = await get(path);
    assert.equal(response.status, 404);
    assert.match(response.headers.get("x-robots-tag") ?? "", /noindex/);
  });
}
for (const [path, canonical] of [["/index.md", "/"], ["/tienda.md", "/tienda"]]) {
  await check("Markdown consolidado: " + path, async () => {
    const response = await get(path, { headers: { Accept: "text/markdown" } });
    assert.equal(response.status, 200);
    assert.ok(response.headers.get("link")?.includes(`<${origin + canonical}>; rel="canonical"`));
  });
}
for (const url of [origin.replace("https:", "http:") + "/", origin.replace("https://", "https://www.") + "/"]) {
  await check("Origen alternativo: " + url, async () => {
    const response = await get(url);
    assert.ok([301, 308].includes(response.status));
    assert.equal(new URL(response.headers.get("location"), url).href, origin + "/");
  });
}

const pagesOrigin = "https://" + cloudflare.projectName + ".pages.dev";
for (const path of ["/", "/tienda?utm_source=brave", "/tienda.md", "/robots.txt"]) {
  await check("Copia de Pages consolidada: " + path, async () => {
    const response = await get(pagesOrigin + path);
    assert.equal(response.status, 301);
    assert.equal(response.headers.get("location"), origin + path);
  });
}

console.log(JSON.stringify({ checkedAt: new Date().toISOString(), origin, brandName, results }, null, 2));
const failures = results.filter((result) => !result.ok);
console.log(`${results.length - failures.length}/${results.length} comprobaciones públicas correctas.`);
if (failures.length) process.exitCode = 1;
