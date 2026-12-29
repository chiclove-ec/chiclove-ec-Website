/* Evita que la tienda sea visible dentro de un frame, incluso en hosts que no
   permiten enviar CSP frame-ancestors ni X-Frame-Options (por ejemplo Pages). */
"use strict";

if (window.self === window.top) {
  document.documentElement.classList.add("top-level");
  // La portada se dibuja ya fijada desde el primer fotograma. Si esperara a story.js, el
  // titular, la gomita y los botones saltarían de sitio al cargar (CLS de 0,6 en móvil).
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("with-motion");
  }
} else {
  document.documentElement.classList.add("framed");
}
