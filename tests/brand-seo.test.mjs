import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

import { loadCatalog, projectRoot } from "../scripts/lib/catalog.mjs";
import { loadSiteConfig } from "../scripts/lib/site-config.mjs";
import { plainText } from "../scripts/lib/plain-text.mjs";

const SEARCH_NAME = "Chic&Love Ecuador";
const SHORT_BRAND_ALIAS = /\bchic\s*(?:(?:&|and|y)\s*)?love\s+ec\b/i;
const catalog = loadCatalog();
const read = (file) => readFileSync(resolve(projectRoot, file), "utf8");
const htmlPages = [
  "index.html",
  "tienda.html",
  "nosotros.html",
  "about.html",
  "contact.html",
  "privacy.html",
  "terms.html",
  ...catalog.CL_PRODUCTS.map((product) => product.id + ".html")
];

function jsonLd(file) {
  return [...read(file).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(([, json]) => JSON.parse(json))
    .flatMap((data) => (data["@graph"] ? data["@graph"] : [data]));
}

const nodesOfType = (file, type) =>
  jsonLd(file).filter((node) => [].concat(node["@type"] ?? []).includes(type));

test("la identidad SEO usa exactamente Chic&Love Ecuador", () => {
  const home = read("index.html");

  assert.match(home, /<title>Chic&amp;Love Ecuador — Gomitas de vitaminas y complementos<\/title>/);
  assert.match(home, /<meta property="og:site_name" content="Chic&amp;Love Ecuador">/);
  assert.match(home, /<meta property="og:title" content="Chic&amp;Love Ecuador — Gomitas de vitaminas y complementos">/);

  const organization = nodesOfType("index.html", "Organization")[0];
  const website = nodesOfType("index.html", "WebSite")[0];
  assert.equal(loadSiteConfig().brandName, SEARCH_NAME);
  assert.equal(organization.name, SEARCH_NAME);
  assert.equal(website.name, SEARCH_NAME);
  assert.doesNotMatch(organization.alternateName.join(" "), SHORT_BRAND_ALIAS);
});

test("la portada identifica el sitio antes del catálogo con un único WebSite autónomo", () => {
  const head = read("index.html").split("</head>")[0];
  const first = head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(first, "falta la identidad en el head estático");
  const site = JSON.parse(first[1]);
  assert.equal(site["@context"], "https://schema.org");
  assert.equal(site["@type"], "WebSite");
  assert.equal(site.name, SEARCH_NAME);
  const page = nodesOfType("index.html", "WebPage")[0];
  assert.equal(page.isPartOf["@id"], site["@id"]);
  assert.equal(page.name, site.name);
  assert.equal(page.url, site.url);
  assert.ok(page.description.includes(site.name));
});

test("Google recibe un solo WebSite canónico y alternativas de la tienda ecuatoriana", () => {
  const websites = nodesOfType("index.html", "WebSite");
  assert.equal(websites.length, 1, "no crear un segundo WebSite para indicar el nombre");
  const website = websites[0];
  const base = loadSiteConfig().base;
  assert.equal(website.url, base);
  assert.equal(website["@id"], base + "#website");
  assert.equal(website.publisher["@id"], base + "#organization");
  assert.deepEqual(website.alternateName, ["Chic & Love Ecuador", "Chic and Love Ecuador"]);
  assert.ok(website.alternateName.every((name) => name.endsWith(" Ecuador")));
  // La misma forma debe existir en el contenido visible, además de en el JSON-LD.
  const body = read("index.html").split("</head>")[1];
  assert.match(body, /<p class="manifesto-sign">Chic&amp;Love Ecuador<\/p>/);
  assert.match(body, /alt="Chic&amp;Love Ecuador"/);
  assert.match(body, /<summary>¿Cómo sé que estoy en la tienda oficial de Chic&amp;Love Ecuador\?<\/summary>/);
  assert.doesNotMatch(plainText(body), SHORT_BRAND_ALIAS);
  assert.doesNotMatch(read("index.md"), SHORT_BRAND_ALIAS);
  assert.doesNotMatch(JSON.stringify(nodesOfType("index.html", "FAQPage")), SHORT_BRAND_ALIAS);
});

test("todas las páginas publican el nombre oficial en Open Graph y Organization", () => {
  for (const page of htmlPages) {
    const html = read(page);
    assert.match(html, /<meta property="og:site_name" content="Chic&amp;Love Ecuador">/, page);
    assert.match(html, /<title>[^<]*Chic&amp;Love Ecuador[^<]*<\/title>/, `${page}: título sin nombre oficial completo`);
    for (const organization of nodesOfType(page, "Organization")) {
      assert.equal(organization.name, SEARCH_NAME, `${page}: Organization.name`);
      assert.doesNotMatch([].concat(organization.alternateName ?? []).join(" "), SHORT_BRAND_ALIAS, page);
    }
  }
});

test("la tienda no se presenta con el nombre de la marca global", () => {
  // Diferenciar la tienda de la marca global, cuya web es otra.
  const GLOBAL_BRAND = /^chic\s*(?:&|and|y)?\s*love$/i;
  // Recorre también los nodos anidados: about.html publica la Organization como mainEntity.
  const organizations = (value) =>
    !value || typeof value !== "object"
      ? []
      : [
          ...([].concat(value["@type"] ?? []).includes("Organization") ? [value] : []),
          ...Object.values(value).flatMap(organizations)
        ];
  for (const page of htmlPages) {
    for (const organization of organizations(jsonLd(page))) {
      const names = [].concat(organization.alternateName ?? []);
      assert.ok(names.every((name) => !GLOBAL_BRAND.test(name.trim())), `${page}: ${names.join(", ")}`);
      assert.ok(names.every((name) => name.endsWith(" Ecuador")), `${page}: alias sin Ecuador`);
    }
  }
});

test("el catálogo para máquinas no ofrece ChicLove EC como nombre de marca", () => {
  const data = JSON.parse(read("catalog.json"));
  assert.equal(data.brand.storefront, SEARCH_NAME);
  assert.ok(!data.brand.alternateNames.includes("Chic&Love EC"));
  // «Chic&Love EC» sí puede aparecer como FORMA DE BÚSQUEDA (brand.searchVariants): es como
  // la escribe la gente. Lo que no puede es ser un NOMBRE, que es lo que Google usa para
  // elegir el título del sitio. Se comprueba todo el JSON salvo esas listas de búsqueda.
  const { searchVariants, searchVariantsNote, categoryQueries, ...brand } = data.brand;
  assert.ok(searchVariants.includes("Chic&Love EC"), "faltan las formas de búsqueda con EC");
  assert.ok(searchVariants.includes("Chic Love EC"), "falta la consulta con espacios y EC");
  assert.doesNotMatch(JSON.stringify({ ...data, brand }), SHORT_BRAND_ALIAS);
});

test("el propio dominio nunca llama a la tienda solo «Chic&Love»", () => {
  // Google elige el nombre del sitio con el WebSite y con el texto de la portada. «Chic&Love» a
  // secas es la marca de los productos y el nombre que Google da a chiclove.com: la marca se
  // puede citar, pero la TIENDA se llama Chic&Love Ecuador en cualquier texto que la nombre.
  // Sobrevivía en el aviso sin JavaScript de todas las páginas y en la respuesta del FAQ.
  const STORE_AS_BARE_BRAND = /tienda(?: oficial)?(?: de)? Chic&amp;Love(?! Ecuador)/i;
  for (const page of [...htmlPages, "404.html", "producto.html"]) {
    // Solo el texto escapado del HTML: el JSON-LD escribe «&» y no entra en este patrón.
    assert.doesNotMatch(read(page).split("</head>")[1], STORE_AS_BARE_BRAND, page);
  }

  // agents.md da los mismos nombres que el WebSite; la marca a secas solo como forma de búsqueda.
  const website = nodesOfType("index.html", "WebSite")[0];
  const nameLine = read("agents.md").split("\n").find((line) => line.startsWith("- **Nombre:**"));
  assert.equal(
    nameLine,
    "- **Nombre:** " + SEARCH_NAME + " (también " +
      website.alternateName.map((name) => "«" + name + "»").join(", ") + ")."
  );
});
