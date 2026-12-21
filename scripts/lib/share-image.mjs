/* Imagen de la colección para buscadores y redes. Google elige la miniatura de cada
   resultado entre las imágenes que la página propone (`primaryImageOfPage`, `og:image`)
   y prefiere fotos de producto sin texto añadido: un rótulo o un logo encima lo
   descalifican. Por eso son fotos de estudio tal cual: solo se recortan y se reducen.

   - `square` (1:1): el bodegón cenital de los siete frascos. Es la miniatura cuadrada
     del resultado de Google, que mide unos 100 px: a ese tamaño solo se lee un
     encuadre lleno de color, y este lo está de borde a borde.
   - `wide` (1,91:1): los siete frascos de frente sobre podios. Es la tarjeta grande de
     WhatsApp, Facebook y X, donde se leen las etiquetas.

   Origen: `Contenido Oficial Chic&Love/chic & love frascos 1.jpg` y
   `Chic & love frascos conjunto.jpg`, convertidas de Adobe RGB a sRGB. */
export const SHARE_IMAGE_ALT = "Los siete frascos de gomitas de vitaminas Chic&Love";

export const SHARE_IMAGES = Object.freeze({
  square: Object.freeze({ path: "assets/img/share-coleccion-square.jpg", width: 1200, height: 1200 }),
  wide: Object.freeze({ path: "assets/img/share-coleccion-wide.jpg", width: 1200, height: 630 })
});

/** ImageObject de schema.org para una de las dos imágenes. */
export function shareImageObject(base, kind, id) {
  const image = SHARE_IMAGES[kind];
  return {
    "@type": "ImageObject",
    ...(id ? { "@id": id } : {}),
    url: base + image.path,
    contentUrl: base + image.path,
    width: image.width,
    height: image.height,
    caption: SHARE_IMAGE_ALT
  };
}

/** Propiedades de imagen de una página que muestra la colección completa. `primary` es la
    foto que esa página enseña de verdad en su contenido: declararla solo en metadatos no
    bastó (en diciembre de 2026 Google rastreó la portada y no la llegó a indexar). */
export function collectionPageImages(base, pageUrl, primary) {
  const other = primary === "square" ? "wide" : "square";
  return {
    primaryImageOfPage: shareImageObject(base, primary, pageUrl + "#imagen-principal"),
    image: [shareImageObject(base, primary), shareImageObject(base, other)],
    thumbnailUrl: base + SHARE_IMAGES[primary].path
  };
}
