// Regenera los datos estructurados que dependen de otra fuente:
//   - FAQPage en index.html      ← desde los <details> visibles de la propia página
//   - ItemList en index.html     ← desde el catálogo
//   - CollectionPage en tienda.html ← desde el catálogo
//
// Van estáticos en el HTML para que buscadores y agentes los lean sin ejecutar JavaScript
// (y porque la CSP no admite scripts inline generados en tiempo de ejecución).
// Reejecutar tras tocar js/products.js o el FAQ de la portada:  npm run gen
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { loadCatalog, projectRoot as root } from "./lib/catalog.mjs";
import { returnPolicy } from "./lib/return-policy.mjs";
import { REGIONAL_ALIASES, loadSiteConfig, pagePath } from "./lib/site-config.mjs";
import { collectionPageImages, SHARE_IMAGES } from "./lib/share-image.mjs";
import { fillContactLinks } from "./lib/contact-links.mjs";
import { shippingPolicy } from "./lib/shipping-policy.mjs";

// El dominio sale de site.config.json; el build lo reescribe si se publica en otro.
const siteConfig = loadSiteConfig();
const BASE = siteConfig.base;
const SITE_NAME = siteConfig.brandName;
const SITE_NAME_HTML = SITE_NAME.replaceAll("&", "&amp;");
const CONTENT_MODIFIED = siteConfig.contentModified;
const catalog = loadCatalog();
const { clSinglePrice, clFreeShippingLabel } = catalog;
// Los perfiles oficiales que enlazan de vuelta a este sitio: así Google une la web, el
// Instagram y el Facebook en una sola entidad de marca.
const BRAND_PROFILES = ["https://www.instagram.com/" + catalog.CL_INSTAGRAM, catalog.CL_FACEBOOK];

const HTML_ENTITIES = Object.freeze({ amp: "&", quot: '"', lt: "<", gt: ">" });
function plainText(html) {
  let text = "";
  let inTag = false;
  for (let index = 0; index < html.length; index += 1) {
    const character = html[index];
    if (character === "<") {
      inTag = true;
      continue;
    }
    if (inTag) {
      if (character === ">") inTag = false;
      continue;
    }
    if (character === "&") {
      const entity = html.slice(index).match(/^&(amp|quot|lt|gt);/);
      if (entity) {
        text += HTML_ENTITIES[entity[1]];
        index += entity[0].length - 1;
        continue;
      }
    }
    text += character;
  }
  return text.replace(/\s+/g, " ").trim();
}

// El número de WhatsApp y el usuario de Instagram que main.js escribe en los elementos
// marcados se dejan también escritos en el HTML: quien lee sin JavaScript (rastreadores,
// agentes, lectores con scripts bloqueados) no debe encontrar «escríbenos al  o …».
// Siempre salen del catálogo, así que nunca contradicen lo que pinta el navegador.
// Lo mismo con los enlaces: fillContactLinks les escribe href, target, rel y aria-label.
const CONTACT_PLACEHOLDERS = Object.freeze({
  "data-whatsapp-number": catalog.clWhatsAppDisplay(),
  "data-instagram-handle": "@" + catalog.CL_INSTAGRAM,
  "data-whatsapp-label": "WhatsApp: " + catalog.clWhatsAppDisplay(),
  "data-instagram-label": "Instagram: @" + catalog.CL_INSTAGRAM
});
function fillContactPlaceholders(html) {
  let result = html;
  for (const [attribute, value] of Object.entries(CONTACT_PLACEHOLDERS)) {
    const element = new RegExp("(<([a-z]+)\\b[^>]*\\s" + attribute + "(?=[\\s>=])[^>]*>)[^<]*(</\\2>)", "g");
    result = result.replace(element, (_, open, tag, close) => open + value + close);
  }
  return fillContactLinks(result, catalog);
}

// Reemplaza el bloque ld+json cuyo @type coincide, o lo inserta antes del favicon.
function upsertJsonLd(html, type, data) {
  const block = '<script type="application/ld+json">' + JSON.stringify(data) + "</script>";
  const existing = new RegExp(
    '<script type="application/ld\\+json">\\{[^<]*"@type":"' + type + '"[^<]*</script>'
  );
  if (existing.test(html)) return html.replace(existing, block);
  const anchor = '  <link rel="icon" href="favicon.ico" sizes="48x48">';
  return html.replace(anchor, "  " + block + "\n" + anchor);
}

/* ---------- FAQPage: se lee el FAQ visible de la portada ---------- */

const indexPath = resolve(root, "index.html");
let indexHtml = fillContactPlaceholders(readFileSync(indexPath, "utf8"));

// Las respuestas del FAQ pueden llevar el umbral de envío gratis en un span que main.js
// reescribe; aquí se deja con el valor del catálogo para que el FAQPage diga lo mismo.
indexHtml = indexHtml.replace(
  /(<span data-free-shipping-short>)[^<]*(<\/span>)/g,
  (_, open, close) => open + "Envío gratis en compras desde " + clFreeShippingLabel() + ". IVA incluido." + close
);

const questions = [
  ...indexHtml.matchAll(
    /<details>\s*<summary>([\s\S]*?)<\/summary>\s*<div class="faq-body"([^>]*)>([\s\S]*?)<\/div>\s*<\/details>/g
  )
].map(([, question, attrs, answer]) => {
  let text = plainText(answer);
  // main.js completa esta respuesta desde el catálogo; aquí se deja resuelta. El WhatsApp
  // y el Instagram ya vienen escritos por fillContactPlaceholders.
  if (attrs.includes("data-free-shipping-faq")) {
    text =
      "Sí, enviamos a todo el país. Envío gratis en compras desde " +
      clFreeShippingLabel() +
      ". IVA incluido.";
  }
  return {
    "@type": "Question",
    name: plainText(question),
    acceptedAnswer: { "@type": "Answer", text }
  };
});

if (questions.length === 0) throw new Error("No se encontró el FAQ de la portada");

// La descripción de la portada anuncia el umbral de envío gratis: se resuelve desde el
// catálogo para que nunca prometa un importe distinto del que aplica la tienda.
indexHtml = indexHtml.replace(
  /(<meta name="description" content="[^"]*gratis desde )\$\d+(?:[.,]\d+)?/,
  (_, head) => head + clFreeShippingLabel()
);

indexHtml = upsertJsonLd(indexHtml, "FAQPage", {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": BASE + "#faq",
  inLanguage: "es-EC",
  isPartOf: { "@id": BASE + "#website" },
  mainEntity: questions
});

/* ---------- ItemList de la portada y CollectionPage de la tienda ---------- */

// Las páginas de portada y catálogo son páginas resumen, no fichas de producto.
// Google recomienda reservar el marcado Product para la página individual que
// concentra toda la oferta; aquí basta con enlazar cada detalle desde el ItemList.
const listItems = () =>
  catalog.CL_PRODUCTS.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: BASE + pagePath(product.id + ".html")
  }));

// En la portada el ItemList vive dentro del @graph con Organization y WebSite.
const graphMatch = /<script type="application\/ld\+json">(\{"@context":"https:\/\/schema\.org","@graph":\[\{"@type":\["Organization"[\s\S]*?)<\/script>/.exec(
  indexHtml
);
if (!graphMatch) throw new Error("No se encontró el @graph de la portada");

const graph = JSON.parse(graphMatch[1]);
const itemList = graph["@graph"].find((node) => node["@type"] === "ItemList");
if (!itemList) throw new Error("No se encontró el ItemList de la portada");
itemList.itemListElement = listItems();
itemList.numberOfItems = catalog.CL_PRODUCTS.length;
itemList["@id"] = BASE + "#products";
itemList.mainEntityOfPage = { "@id": BASE };
// ItemList es Intangible: las fechas y la relación con el sitio pertenecen a WebPage.
delete itemList.isPartOf;
delete itemList.about;
delete itemList.dateModified;

const organization = graph["@graph"].find((node) => [].concat(node["@type"]).includes("Organization"));
const website = graph["@graph"].find((node) => node["@type"] === "WebSite");
if (!organization || !website) throw new Error("El grafo de la portada no declara Organization y WebSite");
organization.name = SITE_NAME;
// Una sola identidad ecuatoriana; no proponer el nombre de la tienda española. «Chic&Love» y
// «Chic & Love» a secas son el nombre que Google ya da a chiclove.com: declararlos aquí funde
// esta tienda con la marca global, cuya web es otra, y Google responde mostrando el dominio.
organization.alternateName = [...REGIONAL_ALIASES];
organization.image = BASE + SHARE_IMAGES.square.path;
organization.sameAs = BRAND_PROFILES;
website.alternateName = [...REGIONAL_ALIASES];
organization.hasShippingService = shippingPolicy({ base: BASE, freeShipping: catalog.CL_FREE_SHIPPING });
organization.hasMerchantReturnPolicy = returnPolicy({ base: BASE, returnDays: catalog.CL_LEGAL.returnDays });
organization.hasOfferCatalog = {
  "@type": "OfferCatalog",
  name: "Colección " + SITE_NAME,
  // La portada ya publica el ItemList completo. Aquí solo se enlazan esas entidades
  // para que Google no reciba dos Products con el mismo @id y duplique `brand`.
  itemListElement: catalog.CL_PRODUCTS.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: { "@id": BASE + pagePath(product.id + ".html") + "#product" }
  }))
};
/* `knowsAbout` con los activos ENLAZADOS a su entidad externa. Un `Thing` con nombre
   obliga a adivinar que la «melisa» del catálogo es Melissa officinalis; un `DefinedTerm`
   con su `sameAs` a Wikidata lo resuelve sin ambigüedad. Los identificadores viven en
   CL_ACTIVES (js/products.js) y están verificados uno a uno. */
const goalLabels = [...new Set(catalog.CL_PRODUCTS.map((product) => product.goalLabel))];
const activeNames = [...new Set(catalog.CL_PRODUCTS.flatMap((product) => product.actives))];
organization.knowsAbout = [
  ...goalLabels.map((name) => ({ "@type": "Thing", name })),
  ...activeNames.map((name) => {
    const info = catalog.clActiveInfo(name);
    return {
      "@type": "DefinedTerm",
      name,
      alternateName: info.aka,
      inDefinedTermSet: { "@id": BASE + "ingredientes.md" },
      sameAs: [info.wikidata, info.wikipedia]
    };
  })
];
organization.identifier = {
  "@type": "PropertyValue",
  propertyID: "RUC",
  name: "Registro Único de Contribuyentes (Ecuador)",
  value: catalog.CL_LEGAL.ruc
};

/* Nodos que describen la capa para agentes como entidades de primera clase:
   el glosario de activos y el catálogo en JSON. Se hacen upsert por `@id` para que
   `npm run gen` siga siendo idempotente — CI falla si deja diferencias. */
const machineNodes = [
  {
    "@type": "DefinedTermSet",
    "@id": BASE + "ingredientes.md",
    url: BASE + "ingredientes.md",
    name: "Activos de " + SITE_NAME,
    description:
      "Glosario de los " + activeNames.length + " activos del catálogo: qué es cada uno, cómo se " +
      "llama también, en qué fórmulas está y su entidad en Wikidata y Wikipedia.",
    inLanguage: "es-EC",
    dateModified: CONTENT_MODIFIED,
    publisher: { "@id": BASE + "#organization" },
    hasDefinedTerm: activeNames.map((name) => {
      const info = catalog.clActiveInfo(name);
      return {
        "@type": "DefinedTerm",
        name,
        alternateName: info.aka,
        termCode: info.kind,
        description: info.what + " " + info.role,
        sameAs: [info.wikidata, info.wikipedia]
      };
    })
  },
  {
    "@type": "DataFeed",
    "@id": BASE + "catalog.json",
    url: BASE + "catalog.json",
    name: "Catálogo " + SITE_NAME + " en JSON",
    description:
      "El catálogo completo tipado en una sola petición: precios y packs, pauta diaria, duración " +
      "del frasco, activos con su identificador de Wikidata, datos de la empresa y límites de " +
      "uso. Documento estático y público; no es una API y no expone stock en tiempo real.",
    encodingFormat: "application/json",
    inLanguage: "es-EC",
    isAccessibleForFree: true,
    dateModified: CONTENT_MODIFIED,
    isPartOf: { "@id": BASE + "#website" },
    about: { "@id": BASE + "#organization" },
    publisher: { "@id": BASE + "#organization" }
  }
];

for (const node of machineNodes) {
  const index = graph["@graph"].findIndex((existing) => existing["@id"] === node["@id"]);
  if (index === -1) graph["@graph"].push(node);
  else graph["@graph"][index] = node;
}
website.dateModified = CONTENT_MODIFIED;
website.name = SITE_NAME;
indexHtml = indexHtml.replace(
  graphMatch[0],
  '<script type="application/ld+json">' + JSON.stringify(graph) + "</script>"
);

writeFileSync(indexPath, indexHtml);

const storePath = resolve(root, "tienda.html");
const storeHtml = upsertJsonLd(readFileSync(storePath, "utf8"), "CollectionPage", {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": BASE + pagePath("tienda.html"),
  url: BASE + pagePath("tienda.html"),
  name: "Tienda " + SITE_NAME + " — colección completa",
  inLanguage: "es-EC",
  dateModified: CONTENT_MODIFIED,
  isPartOf: { "@id": BASE + "#website" },
  about: { "@id": BASE + "#organization" },
  publisher: { "@id": BASE + "#organization" },
  ...collectionPageImages(BASE, BASE + pagePath("tienda.html"), "wide"),
  mainEntity: {
    "@type": "ItemList",
    name: "Colección Chic&Love",
    numberOfItems: catalog.CL_PRODUCTS.length,
    itemListElement: listItems()
  }
});
writeFileSync(storePath, storeHtml);

const editorialPages = {
  "index.html": { type: "WebPage", id: BASE, name: SITE_NAME },
  "nosotros.html": { type: "WebPage", id: BASE + pagePath("nosotros.html"), name: "Nosotros — " + SITE_NAME }
};

for (const [file, page] of Object.entries(editorialPages)) {
  const path = resolve(root, file);
  const html = readFileSync(path, "utf8");
  writeFileSync(path, upsertJsonLd(html, page.type, {
    "@context": "https://schema.org",
    "@type": page.type,
    "@id": page.id,
    url: page.id,
    name: page.name,
    inLanguage: "es-EC",
    dateModified: CONTENT_MODIFIED,
    isPartOf: { "@id": BASE + "#website" },
    about: { "@id": BASE + "#organization" },
    publisher: { "@id": BASE + "#organization" },
    ...(file === "index.html"
      ? { ...collectionPageImages(BASE, BASE, "square"), mainEntity: { "@id": BASE + "#products" } }
      : {})
  }));
}

const connectedTypes = new Set(["CollectionPage", "FAQPage", "WebPage", "AboutPage", "ContactPage"]);
const allIndexablePages = [
  "index.html", "tienda.html", "nosotros.html", "about.html", "contact.html", "privacy.html", "terms.html",
  ...catalog.CL_PRODUCTS.map((product) => product.id + ".html")
];

function normalizeOrganizations(value) {
  if (!value || typeof value !== "object") return;
  const types = [].concat(value["@type"] ?? []);
  if (types.includes("Organization") && !types.includes("LocalBusiness")) {
    // OnlineStore hereda Organization, no LocalBusiness. Conserva el pago en la
    // propiedad admitida; la moneda y los precios siguen en las ofertas Product.
    if (value.paymentAccepted && !value.acceptedPaymentMethod) {
      value.acceptedPaymentMethod = value.paymentAccepted;
    }
    delete value.paymentAccepted;
    delete value.currenciesAccepted;
    delete value.priceRange;
    delete value.dateModified;
    // Un solo logotipo en todo el sitio, cuadrado y con sus medidas: /about y /contact
    // declaraban otro y Google tenía que elegir entre dos para la misma entidad.
    if (value.logo) {
      value.logo = { "@type": "ImageObject", url: BASE + "assets/img/logo-square.png", width: 512, height: 512 };
    }
    // También la Organization anidada (about.html la publica como mainEntity).
    if (value.alternateName) value.alternateName = [...REGIONAL_ALIASES];
    if (value.sameAs) value.sameAs = BRAND_PROFILES;
  }
  for (const child of Object.values(value)) normalizeOrganizations(child);
}

for (const file of allIndexablePages) {
  const path = resolve(root, file);
  const html = readFileSync(path, "utf8");
  const metaDescription = html.match(/<meta name="description"[^>]*content="([^"]*)"/)?.[1];
  const hasBreadcrumb = html.includes('"@type":"BreadcrumbList"');
  const rewritten = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (block, json) => {
    const data = JSON.parse(json);
    normalizeOrganizations(data);
    const nodes = data["@graph"] ?? [data];
    // «Guías» está en el pie de todas las páginas; la navegación estructurada también la lista.
    const navigation = nodes.filter((node) => node["@type"] === "SiteNavigationElement");
    if (navigation.length && !navigation.some((node) => node.url === BASE + "guias")) {
      nodes.splice(nodes.indexOf(navigation.at(-1)) + 1, 0, {
        "@type": "SiteNavigationElement", name: "Guías de gomitas",
        description: "Qué hace cada activo, con fuentes médicas", url: BASE + "guias"
      });
    }
    for (const node of nodes) {
      const types = [].concat(node["@type"]);
      if (types.includes("Organization")) node.name = SITE_NAME;
      if (types.includes("WebSite")) node.name = SITE_NAME;
      if (types.some((type) => ["WebPage", "AboutPage", "ContactPage", "CollectionPage"].includes(type)) && typeof node.name === "string") {
        node.name = node.name.replaceAll("Chic & Love Ecuador", SITE_NAME).replaceAll("Chic&Love Ecuador", SITE_NAME);
      }
      if (types.includes("BreadcrumbList")) {
        node["@id"] = BASE + pagePath(file) + "#breadcrumb";
        delete node.isPartOf;
        delete node.about;
        delete node.publisher;
        delete node.dateModified;
      }
      // La descripción de la página es la misma que lee Google en el <meta>.
      if (types.some((type) => ["WebPage", "AboutPage", "ContactPage", "CollectionPage"].includes(type)) && metaDescription) {
        node.description = plainText(metaDescription);
      }
      if (types.some((type) => connectedTypes.has(type))) {
        node.dateModified = CONTENT_MODIFIED;
        node.isPartOf = { "@id": BASE + "#website" };
        node.about = { "@id": BASE + "#organization" };
        node.publisher = { "@id": BASE + "#organization" };
        if (hasBreadcrumb) node.breadcrumb = { "@id": BASE + pagePath(file) + "#breadcrumb" };
      }
      if (types.includes("WebSite")) {
        node.dateModified = CONTENT_MODIFIED;
        node.publisher = { "@id": BASE + "#organization" };
      }
    }
    return '<script type="application/ld+json">' + JSON.stringify(data) + "</script>";
  });
  const [head, body] = rewritten.split(/(?=<\/head>)/i);
  writeFileSync(path, head.replaceAll("Chic &amp; Love Ecuador", SITE_NAME_HTML)
    .replaceAll("Chic&amp;Love Ecuador", SITE_NAME_HTML) + fillContactPlaceholders(body));
}

console.log(
  "index.html: FAQPage con " + questions.length + " preguntas e ItemList con " +
    catalog.CL_PRODUCTS.length + " productos\n" +
    "tienda.html: CollectionPage con " + catalog.CL_PRODUCTS.length + " productos"
);
