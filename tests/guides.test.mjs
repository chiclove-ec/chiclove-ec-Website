import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

import { loadCatalog, projectRoot } from "../scripts/lib/catalog.mjs";
import { FINDINGS, FINDINGS_NOTE, findingsForProduct } from "../scripts/lib/guide-findings.mjs";
import { GUIDES, GUIDES_HUB, GUIDE_TOPICS, guideForProduct, relatedGuides } from "../scripts/lib/guides.mjs";
import { plainText } from "../scripts/lib/plain-text.mjs";
import { loadPublicFiles } from "./public-files.mjs";

const read = (file) => readFileSync(resolve(projectRoot, file), "utf8");
const catalog = loadCatalog();
const slugs = [GUIDES_HUB.slug, ...GUIDES.map((guide) => guide.slug)];

test("cada guía se publica, se enlaza y está en el sitemap", () => {
  const published = loadPublicFiles();
  const sitemap = read("sitemap.xml");
  const hub = read(GUIDES_HUB.slug + ".html");
  const home = read("index.html");
  for (const slug of slugs) {
    assert.ok(published.has(slug + ".html"), slug + ": falta en publicFiles");
    assert.ok(published.has(slug + ".md"), slug + ": falta su markdown");
    assert.match(sitemap, new RegExp("<loc>https://chiclove-ec\\.com/" + slug + "</loc>"));
  }
  for (const guide of GUIDES) {
    assert.ok(hub.includes('href="' + guide.slug + '"'), guide.slug + ": sin enlace desde /guias");
    assert.ok(home.includes('href="' + guide.slug + '"'), guide.slug + ": sin enlace desde la portada");
  }
});

test("cada ficha enlaza su guía y muestra sus preguntas", () => {
  for (const product of catalog.CL_PRODUCTS) {
    const html = read(product.id + ".html");
    assert.ok(html.includes('href="' + guideForProduct(product.id).slug + '"'), product.id + ": sin guía");
    assert.ok(html.includes('id="pd-faq-title"'), product.id + ": sin preguntas");
    assert.match(html, /<span class="pd-h1-kw" id="pd-kw">Gomitas de [^<]+<\/span>/);
  }
});

test("las guías citan fuentes, no prometen curas y no escriben precios a mano", () => {
  const source = read("scripts/lib/guides.mjs") + read("scripts/lib/guides-more.mjs");
  assert.doesNotMatch(source, /\$\s?\d/, "un precio escrito a mano quedaría viejo");
  for (const guide of GUIDES) {
    assert.ok(guide.sources.length >= 2, guide.slug + ": sin fuentes suficientes");
    assert.ok(guide.sources.every(([name, url]) => name && url.startsWith("https://")), guide.slug);
    const html = read(guide.slug + ".html");
    assert.match(html, /<article class="doc">/);
    assert.doesNotMatch(html.replace(/<[^>]+>/g, " "), /(?<!\b(?:no|ni) )\b(?:cura|curan|elimina la ansiedad|garantiza(?:do|mos)? resultados)\b/i);
    assert.equal(html.match(/<h1>/g).length, 1, guide.slug + ": un solo H1");
  }
});

test("guías y preguntas de la ficha avisan de lo que está agotado, y solo de eso", () => {
  for (const product of catalog.CL_PRODUCTS) {
    const soldOut = !catalog.clInStock(product);
    const faq = read(product.id + ".html").match(/<div class="wrap" id="pd-faq">([\s\S]*?)<\/section>/)[1];
    assert.equal(faq.includes("Agotado por ahora"), soldOut, product.id + ": preguntas de la ficha");
    const line = read(guideForProduct(product.id).slug + ".md").split("\n").find((text) => text.startsWith("- [" + product.name + "]"));
    assert.ok(line, product.id + ": sin línea en su guía");
    assert.equal(line.includes("Agotado por ahora"), soldOut, product.id + ": su guía");
  }
});

test("cada guía publica un Article completo y unas preguntas iguales a las visibles", () => {
  for (const guide of GUIDES) {
    const html = read(guide.slug + ".html");
    const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
    const article = nodes.find((node) => node["@type"] === "Article");
    assert.equal(article.image.length, 3, guide.slug + ": Google pide 1:1, 4:3 y 16:9");
    for (const url of article.image) readFileSync(resolve(projectRoot, new URL(url).pathname.slice(1)));
    assert.match(article.datePublished, /T00:00:00-05:00$/, guide.slug);
    assert.ok(guide.keywords.length >= 4 && new Set(guide.keywords).size === guide.keywords.length, guide.slug + ": palabras clave");
    assert.ok(article.publisher.logo.url.endsWith("logo-square.png"), guide.slug);
    assert.deepEqual((article.mentions || []).map((term) => term.name), [...guide.actives], guide.slug);
    const visible = [...html.matchAll(/<summary>([\s\S]*?)<\/summary>\s*<div class="faq-body">([\s\S]*?)<\/div>/g)]
      .map(([, question, answer]) => [plainText(question), plainText(answer)]);
    const marked = nodes.find((node) => node["@type"] === "FAQPage").mainEntity.map((q) => [q.name, q.acceptedAnswer.text]);
    assert.deepEqual(marked, visible, guide.slug + ": el marcado no coincide con lo visible");
  }
});

test("ninguna guía insinúa que vendemos lo que no vendemos", () => {
  const sold = catalog.CL_PRODUCTS.flatMap((product) => product.actives).join(" ").toLowerCase();
  assert.ok(!sold.includes("magnesio"), "si se añade magnesio, actualiza la guía de magnesio o melatonina");
  assert.match(read("magnesio-o-melatonina-para-dormir.html"), /lleva melatonina y vitamina B6, y no contiene magnesio/);
});

test("el FAQPage de cada ficha coincide con las preguntas visibles", () => {
  for (const product of catalog.CL_PRODUCTS) {
    const html = read(product.id + ".html");
    const faq = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map(([, json]) => JSON.parse(json)).filter((node) => node["@type"] === "FAQPage");
    assert.equal(faq.length, 1, product.id);
    const visible = html.match(/<div class="wrap" id="pd-faq">([\s\S]*?)<\/section>/)[1].match(/<summary>/g).length;
    assert.equal(faq[0].mainEntity.length, visible, product.id);
    assert.ok(faq[0].mainEntity.every((q) => q.name && q.acceptedAnswer.text && !/<|&amp;/.test(q.acceptedAnswer.text)), product.id);
  }
});

test("la portada enseña tres guías y pliega el resto en un desplegable nativo", () => {
  const block = read("index.html").match(/<!-- guias:start -->([\s\S]*?)<!-- guias:end -->/)[1];
  const [visible, folded] = block.split('<details class="guide-more">');
  assert.equal((visible.match(/<li>/g) || []).length, 3);
  assert.equal((folded.match(/<li>/g) || []).length, GUIDES.length - 3);
  assert.match(folded, new RegExp("<summary[^>]*>.*Ver las otras " + (GUIDES.length - 3) + " guías"));
});

test("el menú de todas las páginas lleva a las guías y las guías lo marcan como actual", () => {
  for (const page of ["index.html", "tienda.html", "producto.html", "contact.html"]) {
    assert.equal((read(page).match(/<a href="guias">Guías<\/a>/g) || []).length, 2, page);
  }
  for (const slug of slugs) {
    assert.equal((read(slug + ".html").match(/<a href="guias" aria-current="page">Guías<\/a>/g) || []).length, 2, slug);
  }
});

test("cada guía tiene un solo tema, recibe enlaces de otras cuatro y no repite palabra principal", () => {
  const byTopic = GUIDE_TOPICS.flatMap((topic) => topic.guides);
  assert.equal(byTopic.length, GUIDES.length);
  assert.equal(new Set(byTopic).size, GUIDES.length);
  const incoming = new Map(GUIDES.map((guide) => [guide.slug, 0]));
  for (const guide of GUIDES) for (const other of relatedGuides(guide)) incoming.set(other.slug, incoming.get(other.slug) + 1);
  assert.deepEqual([...new Set(incoming.values())], [4]);
  // Dos páginas con la misma palabra principal compiten entre sí en Google.
  assert.equal(new Set(GUIDES.map((guide) => guide.keywords[0])).size, GUIDES.length);
  assert.equal(new Set(GUIDES.map((guide) => guide.title)).size, GUIDES.length);
});

test("los enlaces internos de guías y fichas llevan a páginas publicadas", () => {
  const published = loadPublicFiles();
  for (const page of [...slugs, ...catalog.CL_PRODUCTS.map((product) => product.id)]) {
    const main = read(page + ".html").split(/<main\b[^>]*>/)[1].split("</main>")[0];
    for (const [, href] of main.matchAll(/href="([a-z0-9-]+)"/g)) assert.ok(published.has(href + ".html"), page + " enlaza " + href);
  }
});

test("cada guía abre con sus hallazgos, su fuente y la compra antes del texto", () => {
  for (const guide of GUIDES) {
    assert.equal(guide.findings.length, 3, guide.slug);
    const html = read(guide.slug + ".html");
    const article = html.match(/<article class="doc">([\s\S]*?)<\/article>/)[1];
    assert.equal((article.match(/class="findings-figure"/g) || []).length, 3, guide.slug);
    assert.ok(article.indexOf('class="guide-buy"') < article.indexOf(">" + guide.sections[0].h.replace(/&/g, "&amp;") + "<"), guide.slug + ": la compra va antes del texto");
    // Lo que limita el hallazgo va siempre a su lado, también en el markdown.
    assert.ok(article.includes(FINDINGS_NOTE), guide.slug);
    assert.ok(read(guide.slug + ".md").includes(FINDINGS_NOTE), guide.slug);
    const urls = guide.sources.map(([, url]) => url);
    for (const { source } of guide.findings) assert.ok(urls.includes(source[1]), guide.slug + ": hallazgo sin su fuente");
    assert.equal(new Set(urls).size, urls.length, guide.slug + ": fuente repetida");
    for (const id of guide.products) {
      const price = catalog.clMoney(catalog.clSinglePrice(catalog.CL_PRODUCTS.find((p) => p.id === id)));
      assert.ok(article.includes('data-product-id="' + id + '" data-guide-buy') && article.includes(price), guide.slug + ": " + id);
    }
  }
});

test("los hallazgos no citan ensayos retirados y las fichas enseñan los suyos", () => {
  const all = read("scripts/lib/guide-findings.mjs") + read("scripts/lib/guides.mjs") + read("scripts/lib/guides-more.mjs");
  // 38966098: vinagre y peso, retirado por BMJ. 41010525: revisión que lo incluye.
  assert.doesNotMatch(all, /38966098|41010525/);
  for (const { text } of Object.values(FINDINGS)) assert.ok(text.length <= 165, text);
  for (const product of catalog.CL_PRODUCTS) {
    const html = read(product.id + ".html");
    for (const { title } of findingsForProduct(product.id)) assert.ok(html.includes("<strong>" + title + "</strong>"), product.id + ": " + title);
  }
});

test("la guía de opiniones no publica reseñas ni notas, y dice quién la escribe", () => {
  const html = read("opiniones-chic-and-love.html");
  assert.doesNotMatch(html, /aggregateRating|"Review"|reviewRating|★|\d[.,]\d\s*(?:de|\/|sobre)\s*5/);
  assert.match(html, /Somos la tienda de la marca en Ecuador/);
  assert.match(html, /Hoy esta web no publica reseñas de clientes/);
});

/* Google recorta por ancho, sin cifra oficial: unos 60 caracteres de título y 155 de
   descripción caben en la mayoría de pantallas. El título cuenta con la marca puesta. */
test("cómo se ven las guías en Google: título, descripción y foto", () => {
  const descriptions = new Set();
  for (const slug of slugs) {
    const html = read(slug + ".html");
    const attribute = (pattern) => plainText(html.match(pattern)?.[1] ?? "");
    const title = attribute(/<title>([^<]+)<\/title>/);
    const description = attribute(/<meta name="description" content="([^"]+)">/);
    assert.ok(title.length <= 60, slug + ": título de " + title.length + " caracteres");
    assert.ok(description.length >= 100 && description.length <= 155, slug + ": descripción de " + description.length + " caracteres");
    assert.equal(attribute(/<meta property="og:title" content="([^"]+)">/), title, slug);
    assert.equal(attribute(/<meta property="og:description" content="([^"]+)">/), description, slug);
    assert.match(html, /<meta property="og:image:width" content="1200">/, slug);
    assert.match(html, /<meta property="og:image:height" content="(?:675|630)">/, slug);
    descriptions.add(description);
  }
  assert.equal(descriptions.size, slugs.length, "dos guías comparten descripción");
});

test("cada guía enlaza sus fórmulas, y el índice y la guía general, las siete", () => {
  const links = (slug, id) => read(slug + ".html").match(/<main\b[^>]*>[\s\S]*<\/main>/)[0].split('href="' + id + '"').length - 1;
  const all = catalog.CL_PRODUCTS.map((product) => product.id);
  for (const guide of GUIDES) {
    for (const id of guide.products) assert.ok(links(guide.slug, id) >= 4, guide.slug + ": poco enlazada con " + id);
  }
  for (const slug of [GUIDES_HUB.slug, "vitaminas-en-gomitas-ecuador"]) {
    for (const id of all) assert.ok(links(slug, id) >= 1, slug + ": no enlaza " + id);
  }
});

test("las afirmaciones sobre ingredientes llevan fuentes y contexto, sin plazos de resultados", () => {
  for (const guide of GUIDES) {
    const urls = new Set(guide.sources.map(([, url]) => url));
    const copy = JSON.stringify([guide.sections, guide.faq]);
    for (const [, url] of copy.matchAll(/\]\((https:\/\/[^)]+)\)/g)) {
      if (new URL(url).hostname === "www.instagram.com") continue;
      assert.ok(urls.has(url), guide.slug + " cita una fuente que falta en la bibliografía: " + url);
    }
    const opening = [guide.intro, guide.summary, guide.description, ...Object.values(guide.offer)].join(" ");
    assert.doesNotMatch(opening, /notarás|resultados en \d+|desde la semana \d+|en \d+ (días|semanas)|garantizad[oa]s?/i, guide.slug);
  }
  assert.match(read("biotina-para-que-sirve.md"), /análisis de sangre/);
  assert.match(read("ashwagandha-en-gomitas.md"), /tiroides/);
  assert.match(read("melatonina-en-gomitas.md"), /somnolencia/);
});

test("las lecturas relacionadas conservan el tema y los enlaces de compra funcionan sin JavaScript", () => {
  const general = GUIDE_TOPICS.find((topic) => topic.guides.includes(GUIDES.find((g) => g.slug === "vitaminas-en-gomitas-ecuador")));
  for (const topic of GUIDE_TOPICS) {
    for (const guide of topic.guides) {
      const related = relatedGuides(guide);
      assert.equal(new Set(related).size, 4, guide.slug);
      assert.ok(!related.includes(guide), guide.slug);
      if (topic !== general) {
        assert.ok(related.every((g) => topic.guides.includes(g) || general.guides.includes(g)), guide.slug);
        assert.ok(related.filter((g) => topic.guides.includes(g)).length >= 2, guide.slug);
      }
      const main = read(guide.slug + ".html").split("<main ")[1].split("</main>")[0];
      assert.ok(main.includes('href="tienda#precios"'));
      assert.ok(read(guide.slug + ".md").includes("/tienda#precios)"));
      for (const anchor of ["compra", "preguntas", "fuentes"]) {
        assert.ok(main.includes('href="#' + anchor + '"'), guide.slug);
        assert.equal(main.split('id="' + anchor + '"').length, 2, guide.slug);
      }
    }
  }
});

/* El dueño pidió que las guías abran con lo que aporta el ingrediente. Los límites se quedan,
   dentro del texto y en las preguntas; lo que no vuelve es empezar por «no hay evidencia». */
test("cada guía abre por el beneficio y no por lo que no está demostrado", () => {
  for (const guide of GUIDES) {
    for (const text of [guide.summary, guide.description, guide.intro.split(". ")[0]]) {
      assert.doesNotMatch(text, /no (?:hay|existe) evidencia|poca evidencia|no demuestran?|sin evidencia/i, guide.slug + ": " + text);
    }
  }
  const vinegar = GUIDES.find((guide) => guide.slug === "vinagre-de-manzana-en-gomitas");
  assert.match(vinegar.findings[0].title, /inflamación/);
  assert.match(read("vinagre-de-manzana-para-bajar-de-peso.md"), /[Pp]or sí solos no adelgazan/);
  assert.match(read("vinagre-de-manzana-en-gomitas.md"), /El vinagre por sí solo no tiene ese respaldo/);
});
