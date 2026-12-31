// Texto visible de un fragmento de HTML propio, recorrido carácter a carácter: quitar
// etiquetas con una expresión regular deja restos si vienen anidadas (aviso de CodeQL).
const HTML_ENTITIES = Object.freeze({ amp: "&", quot: '"', lt: "<", gt: ">" });
export function plainText(html) {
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
