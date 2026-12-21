// Enlaces de WhatsApp e Instagram escritos en el HTML.
//
// main.js activa en el navegador los <a data-whatsapp-link> y <a data-instagram-link>:
// les pone href, target, rel y, si solo llevan un icono, aria-label. Sin JavaScript
// (rastreadores, agentes, scripts bloqueados, una red lenta antes de que cargue main.js)
// esos <a> no tenían href: no eran enlaces, no se podían enfocar con el teclado y el
// icono del pie no tenía nombre accesible. Aquí se dejan escritos con los mismos valores
// que pondrá main.js, sacados del catálogo, para que nunca se contradigan.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { projectRoot } from "./catalog.mjs";

const HTML_ENTITIES = Object.freeze({ amp: "&", quot: '"', lt: "<", gt: ">", "#39": "'" });

function decodeAttribute(value) {
  return value.replace(/&(amp|quot|lt|gt|#39);/g, (_, name) => HTML_ENTITIES[name]);
}

function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

// El mensaje por defecto vive en main.js, junto al código que lo usa. Se lee de ahí para
// no duplicarlo: si alguien lo renombra, el generador falla en vez de desincronizarse.
export function whatsappContactMessage() {
  const source = readFileSync(resolve(projectRoot, "js/main.js"), "utf8");
  const match = source.match(/var whatsappContactMessage = "([^"\\]*)";/);
  if (!match) throw new Error("No se encontró whatsappContactMessage en js/main.js");
  return match[1];
}

// Qué enlace debe llevar un <a> según sus atributos, o null si no es de contacto.
export function contactLinkFor(attributes, catalog, defaultMessage = whatsappContactMessage()) {
  // El plan B del carrito lleva el pedido completo: lo pinta renderCart en el navegador.
  if (/\sdata-whatsapp-order(?=[\s>=]|$)/.test(attributes)) return null;
  if (/\sdata-whatsapp-link(?=[\s>=]|$)/.test(attributes)) {
    const text = attributes.match(/\sdata-whatsapp-text="([^"]*)"/);
    return { url: catalog.clWhatsAppUrl(text ? decodeAttribute(text[1]) : defaultMessage), label: "WhatsApp" };
  }
  if (/\sdata-instagram-link(?=[\s>=]|$)/.test(attributes)) {
    return { url: catalog.clInstagramUrl(), label: "Instagram" };
  }
  return null;
}

// Un <a> sin texto (solo un SVG) necesita aria-label, igual que hace main.js, que mira
// link.textContent: cualquier carácter visible fuera de las etiquetas cuenta como texto.
export function hasVisibleText(inner) {
  let inTag = false;
  for (const character of inner) {
    if (character === "<") inTag = true;
    else if (character === ">") inTag = false;
    else if (!inTag && character.trim() !== "") return true;
  }
  return false;
}

export function fillContactLinks(html, catalog) {
  const defaultMessage = whatsappContactMessage();
  return html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/g, (element, attributes, inner) => {
    const link = contactLinkFor(attributes, catalog, defaultMessage);
    if (!link || !link.url) return element;
    const iconOnly = !hasVisibleText(inner);
    // Se quitan los valores anteriores para que regenerar sea idempotente.
    let rest = attributes.replace(/\s(?:href|target|rel)="[^"]*"/g, "");
    if (iconOnly) rest = rest.replace(/\saria-label="[^"]*"/g, "");
    const added =
      ' href="' + escapeAttribute(link.url) + '" target="_blank" rel="noopener noreferrer"' +
      (iconOnly ? ' aria-label="' + link.label + '"' : "");
    return "<a" + rest + added + ">" + inner + "</a>";
  });
}
