/* Foto frontal de cada frasco, para la ficha, los buscadores y las redes.

   Google recomienda dar cada producto en 1:1, 4:3 y 16:9, con el frasco reconocible en
   una miniatura de unos 100 px y sin texto añadido. La de 4:3 además se ve en la ficha:
   una imagen que solo existe en metadatos puede quedarse sin indexar (le pasó a la foto
   de la colección, ver `share-image.mjs`).

   Origen: `Contenido Oficial Chic&Love/<fórmula> frente.jpg`, convertidas de Adobe RGB a
   sRGB; solo se recortan y se reducen. Van aquí y no en `js/products.js` porque el
   navegador no las necesita: el generador las escribe en el HTML. */
const RATIOS = Object.freeze({
  square: Object.freeze({ suffix: "1x1", width: 1200, height: 1200 }),
  standard: Object.freeze({ suffix: "4x3", width: 1200, height: 900 }),
  wide: Object.freeze({ suffix: "16x9", width: 1200, height: 675 })
});

export function frontPhoto(product, ratio) {
  const { suffix, width, height } = RATIOS[ratio];
  return { path: "assets/img/frente-" + product.id + "-" + suffix + ".jpg", width, height };
}

export function frontPhotoSmall(product) {
  return "assets/img/frente-" + product.id + "-4x3-640.webp";
}

export function frontPhotoAlt(product) {
  return "Frasco de " + product.name + " de frente, con su etiqueta";
}

/** Todas las fotos del producto, de la más útil como miniatura a la más editorial. */
export function productImages(base, product) {
  return [
    ...Object.keys(RATIOS).map((ratio) => frontPhoto(product, ratio).path),
    product.hero,
    product.store,
    product.splash
  ].map((path) => base + path);
}

/** ImageObject de la foto frontal que la ficha enseña. */
export function frontPhotoObject(base, product, id) {
  const photo = frontPhoto(product, "standard");
  return {
    "@type": "ImageObject",
    "@id": id,
    url: base + photo.path,
    contentUrl: base + photo.path,
    width: photo.width,
    height: photo.height,
    caption: frontPhotoAlt(product)
  };
}
