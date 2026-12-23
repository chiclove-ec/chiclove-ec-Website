// Tamaño real (ancho y alto en píxeles) de una imagen WebP del repositorio, leído
// de su cabecera. Lo usan los generadores para escribir width/height en cada <img>:
// así el navegador reserva el hueco exacto antes de descargarla y la página no
// salta. Solo Node y sin dependencias; el navegador nunca lo carga.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { projectRoot } from "./catalog.mjs";

const cache = new Map();

export function webpSize(relativePath) {
  if (cache.has(relativePath)) return cache.get(relativePath);
  const bytes = readFileSync(resolve(projectRoot, relativePath));
  if (bytes.toString("ascii", 0, 4) !== "RIFF" || bytes.toString("ascii", 8, 12) !== "WEBP") {
    throw new Error(relativePath + " no es un WebP");
  }
  const chunk = bytes.toString("ascii", 12, 16);
  let size;
  if (chunk === "VP8X") {
    // Formato extendido: ancho y alto menos uno, en 24 bits cada uno.
    size = { width: 1 + bytes.readUIntLE(24, 3), height: 1 + bytes.readUIntLE(27, 3) };
  } else if (chunk === "VP8L") {
    // Sin pérdida: 14 bits por dimensión, menos uno, tras la firma 0x2f.
    const bits = bytes.readUInt32LE(21);
    size = { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) };
  } else if (chunk === "VP8 ") {
    // Con pérdida: 14 bits por dimensión tras el código de inicio del fotograma clave.
    size = { width: bytes.readUInt16LE(26) & 0x3fff, height: bytes.readUInt16LE(28) & 0x3fff };
  } else {
    throw new Error(relativePath + ": bloque WebP desconocido " + JSON.stringify(chunk));
  }
  cache.set(relativePath, size);
  return size;
}
