// Convierte el contenido de scripts/lib/guides.mjs en las páginas públicas /guias y
// /<slug> (HTML + gemelo markdown). Solo se usa al generar (`npm run gen`), nunca en el
// navegador. La cabecera, el menú y el pie salen de about.html, para que las guías no se
// separen del resto del sitio; la CSP se copia de ahí tal cual.
import { GUIDES, GUIDES_HUB, GUIDE_TOPICS, relatedGuides } from "./guides.mjs";
import { findingsHtml, findingsMarkdown } from "./guide-findings.mjs";
import { webpSize } from "./image-size.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const jsonLd = (data) => '  <script type="application/ld+json">' + JSON.stringify(data).replace(/</g, "\\u003c") + "</script>";

/** `[texto](url)` → enlace; el resto del texto se escapa. */
function inlineHtml(text) {
  return String(text)
    .split(/(\[[^\]]+\]\([^)]+\))/)
    .map((part) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!link) return esc(part);
      const external = /^https?:\/\//.test(link[2]);
      return '<a href="' + esc(link[2]) + '"' +
        (external ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + esc(link[1]) + "</a>";
    })
    .join("");
}

const plain = (text) => String(text).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export function createGuidePages({ catalog, BASE, SITE_NAME, CONTENT_MODIFIED, pagePath, chrome, shareImage }) {
  const { clMoney, clSinglePrice, clFreeShippingLabel } = catalog;
  const product = (id) => catalog.CL_PRODUCTS.find((p) => p.id === id);
  const absolute = (path) => BASE + path;
  const markdownLinks = (text) =>
    String(text).replace(/\]\((?!https?:\/\/)\/?([^)]*)\)/g, (_, path) => "](" + BASE + path + ")");

  const [beforeMain, afterMain] = chrome;
  const csp = beforeMain.match(/<meta http-equiv="Content-Security-Policy"[^>]*>/)[0];
  const bodyStart = beforeMain.slice(beforeMain.indexOf("<body"))
    .replace(/<body class="[^"]*">/, '<body class="page-about page-guide">')
    .replace(/ aria-current="page"/g, "")
    .replace(/<a href="guias">Guías<\/a>/g, '<a href="guias" aria-current="page">Guías</a>');
  const footer = afterMain.replace(/ aria-current="page"/g, "");
  const token = beforeMain.match(/css\/styles\.css\?v=([0-9-]+)/)[1];

  function document({ slug, title, description, ld, image, imageAlt, main, article }) {
    const url = absolute(slug);
    return [
      "<!DOCTYPE html>",
      '<html lang="es-EC">',
      "<head>",
      '  <meta charset="UTF-8">',
      '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
      '  <meta name="theme-color" content="#faf8f5">',
      "  " + csp,
      '  <meta name="referrer" content="no-referrer">',
      "  <title>" + esc(title) + "</title>",
      '  <meta name="description" content="' + esc(description) + '">',
      '  <meta name="author" content="' + esc(SITE_NAME) + '">',
      '  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">',
      '  <link rel="canonical" href="' + url + '">',
      '  <link rel="alternate" type="text/markdown" href="' + url + '.md" title="Versión markdown de esta página">',
      '  <link rel="alternate" hreflang="es-EC" href="' + url + '">',
      '  <link rel="alternate" hreflang="x-default" href="' + url + '">',
      '  <meta name="geo.region" content="EC-P">',
      '  <meta name="geo.placename" content="Quito">',
      '  <meta property="og:type" content="' + (article ? "article" : "website") + '">',
      ...(article ? [
        '  <meta property="article:published_time" content="' + article.published + 'T00:00:00-05:00">',
        '  <meta property="article:modified_time" content="' + article.reviewed + 'T00:00:00-05:00">',
        '  <meta property="article:section" content="Guías">'
      ] : []),
      '  <meta property="og:site_name" content="' + esc(SITE_NAME) + '">',
      '  <meta property="og:locale" content="es_EC">',
      '  <meta property="og:title" content="' + esc(title) + '">',
      '  <meta property="og:description" content="' + esc(description) + '">',
      '  <meta property="og:url" content="' + url + '">',
      '  <meta property="og:image" content="' + image + '">',
      '  <meta property="og:image:type" content="image/jpeg">',
      '  <meta property="og:image:width" content="1200">',
      '  <meta property="og:image:height" content="' + (article ? 675 : 630) + '">',
      '  <meta property="og:image:alt" content="' + esc(imageAlt) + '">',
      '  <meta name="twitter:card" content="summary_large_image">',
      '  <meta name="twitter:image" content="' + image + '">',
      ...ld.map(jsonLd),
      '  <link rel="icon" href="favicon.ico" sizes="48x48">',
      '  <link rel="icon" type="image/png" sizes="192x192" href="assets/img/favicon-192.png">',
      '  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">',
      '  <script src="js/frame-guard.js?v=' + token + '"></script>',
      '  <link rel="stylesheet" href="css/styles.css?v=' + token + '">',
      "</head>",
      bodyStart + '<main id="contenido" tabindex="-1">',
      main,
      "  " + footer
    ].join("\n");
  }

  const breadcrumb = (slug, name, parent) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": absolute(slug) + "#breadcrumb",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: BASE },
      ...(parent ? [{ "@type": "ListItem", position: 2, name: "Guías", item: absolute(GUIDES_HUB.slug) }] : []),
      { "@type": "ListItem", position: parent ? 3 : 2, name, item: absolute(slug) }
    ]
  });

  const hero = (eyebrow, h1, intro, jumps = []) => [
    '    <section class="about-hero">',
    '      <div class="blob blob-1"></div>',
    '      <div class="blob blob-2"></div>',
    '      <div class="wrap">',
    '        <span class="eyebrow">' + esc(eyebrow) + "</span>",
    "        <h1>" + esc(h1) + "</h1>",
    "        <p>" + inlineHtml(intro) + "</p>",
    ...jumps,
    "      </div>",
    "    </section>"
  ].join("\n");

  const guideCard = (g) =>
    '          <li><a href="' + g.slug + '" data-product-id="' + g.products[0] + '"><strong>' + esc(g.h1) + "</strong><span>" + esc(g.summary) + "</span></a></li>";

  const duration = (p) => {
    const { min, max } = catalog.clBottleDuration(p);
    return catalog.CL_SERVINGS + " gomitas, " + (min === max ? min : "de " + min + " a " + max) + " días";
  };

  /* La compra, justo después de los hallazgos. Sin JavaScript el botón lleva a la ficha;
     main.js lo convierte en «Añadir al carrito» si hay existencias. */
  const buyRow = (guide) => (p) => {
    const href = pagePath(p.id + ".html");
    const size = webpSize(p.bottle);
    return [
      '            <li data-product-id="' + p.id + '" data-guide-buy>',
      '              <img src="' + esc(p.bottle) + '" alt="Frasco de ' + esc(p.name) + '" width="' + size.width + '" height="' + size.height + '" loading="lazy" decoding="async">',
      '              <div class="guide-buy-copy">',
      "                <h3>" + '<a href="' + href + '">' + esc(p.name) + "</a></h3>",
      "                <p>" + esc(guide.offer[p.id]) + "</p>",
      '                <p class="guide-buy-price"><strong data-guide-price>' + esc(clMoney(clSinglePrice(p))) + "</strong> " +
        esc(catalog.clInStock(p) ? duration(p) : "Agotado por ahora") + "</p>",
      "              </div>",
      '              <a class="btn btn-accent" href="' + href + '" data-guide-add>' + (catalog.clInStock(p) ? "Ver y comprar" : "Avísame cuando vuelva") + "</a>",
      "            </li>"
    ].join("\n");
  };

  function guideHtml(guide) {
    const title = guide.title + " — " + SITE_NAME;
    const products = guide.products.map(product);
    const image = absolute("assets/img/frente-" + products[0].id + "-16x9.jpg");
    const related = relatedGuides(guide);
    const main = [
      hero("Guía", guide.h1, guide.intro, [
        '        <nav class="guide-jumps" aria-label="En esta guía">',
        '          <a href="#compra">Precio y envío</a>',
        '          <a href="#preguntas">Preguntas</a>',
        '          <a href="#fuentes">Fuentes</a>',
        '        </nav>'
      ]),
      '    <section class="section pt-0">',
      '      <div class="wrap">',
      '        <article class="doc">',
      '          <p class="crumbs guide-crumbs"><a href="/">Inicio</a> / <a href="' + GUIDES_HUB.slug + '">Guías</a> / ' + esc(guide.crumb) + "</p>",
      '          <h2 id="hallazgos">' + esc(guide.findingsTitle) + "</h2>",
      findingsHtml(guide.findings, products[0].id, "          "),
      '          <ul class="guide-buy">',
      ...products.map(buyRow(guide)),
      "          </ul>",
      ...guide.sections.flatMap((section) => [
        "          <h2>" + esc(section.h) + "</h2>",
        ...(section.p || []).map((p) => "          <p>" + inlineHtml(p) + "</p>"),
        ...(section.ul ? ["          <ul>", ...section.ul.map((li) => "            <li>" + inlineHtml(li) + "</li>"), "          </ul>"] : [])
      ]),
      "        </article>",
      '        <div class="doc">',
      '          <h2 id="compra">Dónde comprar en Ecuador</h2>',
      '          <p>Los precios incluyen IVA y el envío es gratis desde ' + esc(clFreeShippingLabel()) + '. Confirmamos tu pedido por WhatsApp antes del pago por transferencia bancaria.</p>',
      '          <a class="guide-compare" href="tienda#precios">Comparar precios y cuánto rinde cada frasco</a>',
      '          <ul class="guide-buy">',
      ...products.map(buyRow(guide)),
      "          </ul>",
      "        </div>",
      '        <div class="doc">',
      '          <h2 id="preguntas">Preguntas frecuentes</h2>',
      '          <div class="faq">',
      ...guide.faq.map(([q, a]) =>
        "            <details>\n              <summary>" + esc(q) + '</summary>\n              <div class="faq-body">' +
        inlineHtml(a) + "</div>\n            </details>"),
      "          </div>",
      "        </div>",
      '        <div class="doc">',
      '          <h2 id="fuentes">Fuentes</h2>',
      '          <ul class="guide-sources">',
      ...guide.sources.map(([name, url]) => "            <li>" + inlineHtml("[" + name + "](" + url + ")") + "</li>"),
      "          </ul>",
      "          <p>Esta guía es información general, no es consejo médico ni sustituye la consulta con un profesional de la salud. Las gomitas son complementos alimenticios: no tratan ni previenen enfermedades.</p>",
      '          <p class="doc-updated">Publicada por ' + esc(SITE_NAME) + " (Laboratorios Lira S.A.). Última revisión: " + esc(guide.reviewedLabel) + ".</p>",
      "        </div>",
      '        <div class="doc">',
      "          <h2>Sigue leyendo</h2>",
      '          <ul class="guide-cards">',
      ...related.map(guideCard),
      "          </ul>",
      "        </div>",
      "      </div>",
      "    </section>",
      "  </main>"
    ].join("\n");
    const url = absolute(guide.slug);
    const words = guideMarkdown(guide).replace(/\]\([^)]*\)/g, "").split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;
    // Las tres proporciones que Google pide para un Article (1:1, 4:3 y 16:9).
    const images = ["1x1", "4x3", "16x9"].map((ratio) => absolute("assets/img/frente-" + products[0].id + "-" + ratio + ".jpg"));
    const editor = {
      "@type": "Organization", "@id": BASE + "#organization", name: SITE_NAME, url: BASE,
      logo: { "@type": "ImageObject", url: BASE + "assets/img/logo-square.png", width: 512, height: 512 }
    };
    const ld = [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": absolute(guide.slug) + "#articulo",
        headline: guide.h1,
        description: guide.description,
        inLanguage: "es-EC",
        image: images,
        // Con hora y huso, como recomienda Google: una fecha a secas se lee en el huso del robot.
        datePublished: guide.published + "T00:00:00-05:00",
        dateModified: guide.reviewed + "T00:00:00-05:00",
        articleSection: "Guías",
        keywords: guide.keywords,
        wordCount: words,
        isAccessibleForFree: true,
        mainEntityOfPage: { "@id": url },
        isPartOf: { "@id": BASE + "#website" },
        author: { ...editor, url: absolute("nosotros") },
        publisher: editor,
        about: products.map((p) => ({ "@id": absolute(pagePath(p.id + ".html")) + "#product" })),
        // Los activos, enlazados a su entidad externa (Wikidata y Wikipedia).
        ...(guide.actives.length ? {
          mentions: guide.actives.map((name) => {
            const info = catalog.clActiveInfo(name);
            return { "@type": "DefinedTerm", name, inDefinedTermSet: { "@id": BASE + "ingredientes.md" }, sameAs: [info.wikidata, info.wikipedia] };
          })
        } : {}),
        citation: guide.sources.map(([name, url]) => ({ "@type": "CreativeWork", name, url }))
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": url,
        url,
        name: title,
        description: guide.description,
        inLanguage: "es-EC",
        dateModified: guide.reviewed + "T00:00:00-05:00",
        lastReviewed: guide.reviewed,
        reviewedBy: { "@id": BASE + "#organization" },
        isPartOf: { "@id": BASE + "#website" },
        publisher: { "@id": BASE + "#organization" },
        primaryImageOfPage: { "@type": "ImageObject", url: image },
        mainEntity: { "@id": url + "#articulo" },
        relatedLink: related.map((g) => absolute(g.slug)),
        breadcrumb: { "@id": url + "#breadcrumb" }
      },
      // Mismo texto que se ve en la página. Google ya no enseña resultados enriquecidos de
      // preguntas (retirados en 2026); se publica para otros buscadores y asistentes.
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": url + "#preguntas",
        inLanguage: "es-EC",
        isPartOf: { "@id": url },
        mainEntity: guide.faq.map(([q, a]) => ({
          "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) }
        }))
      },
      breadcrumb(guide.slug, guide.crumb, true)
    ];
    return document({ slug: guide.slug, title, description: guide.description, ld, image, imageAlt: "Frasco de " + products[0].name, main, article: guide });
  }

  function guideMarkdown(guide) {
    return [
      "# " + guide.h1,
      "",
      "> " + plain(guide.intro),
      "",
      "## " + guide.findingsTitle,
      "",
      ...findingsMarkdown(guide.findings),
      ...guide.sections.flatMap((section) => [
        "## " + section.h,
        "",
        ...(section.p || []).flatMap((p) => [markdownLinks(p), ""]),
        ...(section.ul ? [...section.ul.map((li) => "- " + markdownLinks(li)), ""] : [])
      ]),
      "## Dónde comprar en Ecuador",
      "",
      "[Comparar precios y cuánto rinde cada frasco](" + BASE + "tienda#precios)",
      "",
      ...guide.products.map(product).map((p) =>
        "- [" + p.name + "](" + BASE + pagePath(p.id + ".html") + "): " + p.tagline + " " + clMoney(clSinglePrice(p)) + " el frasco, IVA incluido." + (catalog.clInStock(p) ? "" : " Agotado por ahora.")),
      "",
      "Envío a todo el Ecuador, gratis en compras desde " + clFreeShippingLabel() + ". El pedido se cierra por WhatsApp.",
      "",
      "## Preguntas frecuentes",
      "",
      ...guide.faq.flatMap(([q, a]) => ["**" + q + "**  ", markdownLinks(a), ""]),
      "## Fuentes",
      "",
      ...guide.sources.map(([name, url]) => "- [" + name + "](" + url + ")"),
      "",
      "---",
      "",
      "Información general, no es consejo médico. Los complementos alimenticios no tratan ni previenen enfermedades. Publicada por " +
        SITE_NAME + ". Última revisión: " + guide.reviewedLabel + ".",
      ""
    ].join("\n");
  }

  /* Las siete fórmulas, con enlace a su ficha: el índice de guías también vende. */
  const productCard = (p) =>
    '          <li><a href="' + pagePath(p.id + ".html") + '" data-product-id="' + p.id + '"><strong>' + esc(p.name) + "</strong><span>" + esc(p.tagline) + "</span></a></li>";

  function hubHtml() {
    const hub = GUIDES_HUB;
    const image = absolute(shareImage);
    const main = [
      hero("Guías", hub.h1, hub.intro),
      '    <section class="section pt-0">',
      '      <div class="wrap">',
      ...GUIDE_TOPICS.flatMap((topic) => [
        '        <div class="doc">',
        "          <h2>" + esc(topic.title) + "</h2>",
        '          <ul class="guide-cards">',
        ...topic.guides.map(guideCard),
        "          </ul>",
        "        </div>"
      ]),
      '        <div class="doc">',
      '          <h2 id="formulas">Las siete gomitas de estas guías</h2>',
      '          <p><a href="tienda#precios">Compara precios, sabores y cuánto rinde cada fórmula</a>.</p>',
      '          <ul class="guide-cards">',
      ...catalog.CL_PRODUCTS.map(productCard),
      "          </ul>",
      "        </div>",
      "      </div>",
      "    </section>",
      "  </main>"
    ].join("\n");
    const ld = [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": absolute(hub.slug),
        url: absolute(hub.slug),
        name: hub.h1,
        description: hub.description,
        inLanguage: "es-EC",
        dateModified: CONTENT_MODIFIED,
        isPartOf: { "@id": BASE + "#website" },
        about: { "@id": BASE + "#organization" },
        publisher: { "@id": BASE + "#organization" },
        primaryImageOfPage: { "@type": "ImageObject", url: image },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: GUIDES.length,
          itemListElement: GUIDES.map((g, index) => ({ "@type": "ListItem", position: index + 1, url: absolute(g.slug), name: g.h1 }))
        },
        breadcrumb: { "@id": absolute(hub.slug) + "#breadcrumb" }
      },
      breadcrumb(hub.slug, "Guías", false)
    ];
    return document({ slug: hub.slug, title: hub.title + " — " + SITE_NAME, description: hub.description, ld, image, imageAlt: "Los siete frascos de gomitas de vitaminas Chic&Love", main });
  }

  const hubMarkdown = () =>
    [
      "# " + GUIDES_HUB.h1,
      "",
      "> " + plain(GUIDES_HUB.intro),
      "",
      ...GUIDE_TOPICS.flatMap((topic) => [
        "## " + topic.title,
        "",
        ...topic.guides.map((g) => "- [" + g.h1 + "](" + BASE + g.slug + "): " + g.summary),
        ""
      ]),
      "## Las siete gomitas de estas guías",
      "",
      "[Comparar precios, sabores y cuánto rinde cada frasco](" + BASE + "tienda#precios)",
      "",
      ...catalog.CL_PRODUCTS.map((p) => "- [" + p.name + "](" + BASE + pagePath(p.id + ".html") + "): " + p.tagline),
      "",
      "Catálogo completo: " + BASE + "tienda.md",
      ""
    ].join("\n");

  return {
    files: () => [
      { name: GUIDES_HUB.slug, html: hubHtml(), markdown: hubMarkdown() },
      ...GUIDES.map((g) => ({ name: g.slug, html: guideHtml(g), markdown: guideMarkdown(g) }))
    ]
  };
}
