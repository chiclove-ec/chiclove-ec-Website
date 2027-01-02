/* Chic&Love Ecuador — capa de scrollytelling.
   Convierte el scroll en narrativa: cada sección marcada declara qué quiere hacer
   con su progreso (0 → 1) y aquí se traduce a propiedades CSS (--hp, --mp, …) que la
   hoja de estilos usa en transform/opacity. Nada se mueve por JavaScript a mano.

   Depende de products.js (catálogo) y de main.js (carrito, makeEl, programador de
   scroll), así que se carga después de ambos. Sin JavaScript, o con
   «reducir movimiento», todo el contenido queda visible y estático. */
"use strict";

(function () {
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var scheduler = window.__CL_SCROLL_SCHEDULER__;

  var scrubbers = [];
  var viewportH = window.innerHeight;
  // Misma condición que la hoja de estilos usa para fijar (sticky) promociones y belleza.
  // leerla de una media query evita un getComputedStyle por fotograma.
  var pinQuery = window.matchMedia ? window.matchMedia("(min-width: 1025px) and (min-height: 760px)") : null;
  function pinsOnDesktop() { return !!(pinQuery && pinQuery.matches); }

  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  /* Las variables de scroll no saltan: cada una persigue su valor objetivo con una
     amortiguación exponencial (constante de ~90 ms). Así una rueda de ratón por pasos o
     un salto de ancla se ven como un movimiento continuo, sin secuestrar el scroll. */
  var SMOOTH_TAU = 90;
  var smoothRecords = new WeakMap();
  var smoothActive = [];
  var smoothPending = false;
  var smoothLast = 0;
  function writeVar(record) {
    var value = record.cur.toFixed(4);
    if (value === record.written) return;
    record.el.style.setProperty(record.name, value);
    record.written = value;
  }
  function smoothStep(now) {
    smoothPending = false;
    var dt = smoothLast ? Math.min(64, now - smoothLast) : 16;
    smoothLast = now;
    var k = 1 - Math.exp(-dt / SMOOTH_TAU);
    var remaining = 0;
    for (var i = 0; i < smoothActive.length; i++) {
      var r = smoothActive[i];
      var diff = r.target - r.cur;
      if (Math.abs(diff) < 0.0006) { r.cur = r.target; r.active = false; }
      else { r.cur += diff * k; smoothActive[remaining++] = r; }
      writeVar(r);
    }
    smoothActive.length = remaining;
    if (remaining) requestSmoothStep();
    else smoothLast = 0;
  }
  function requestSmoothStep() {
    if (smoothPending) return;
    smoothPending = true;
    if (scheduler) scheduler.requestAnimation(smoothStep);
    else window.requestAnimationFrame(smoothStep);
  }
  function setVar(el, name, value) {
    var byName = smoothRecords.get(el);
    if (!byName) { byName = {}; smoothRecords.set(el, byName); }
    var r = byName[name];
    if (!r) {
      // Primera escritura: sin animación, para que la página cargue ya en su sitio.
      r = byName[name] = { el: el, name: name, cur: value, target: value, active: false };
      writeVar(r);
      return;
    }
    r.target = value;
    if (r.active || Math.abs(value - r.cur) < 0.0006) return;
    r.active = true;
    smoothActive.push(r);
    requestSmoothStep();
  }

  /* Progreso de un elemento alto con un hijo fijado (sticky): 0 cuando su borde
     superior llega arriba, 1 cuando el inferior sale por abajo. */
  function pinnedProgress(rect) {
    var travel = rect.height - viewportH;
    return travel > 0 ? clamp(-rect.top / travel, 0, 1) : (rect.top <= 0 ? 1 : 0);
  }

  /* Progreso de paso: 0 cuando el elemento asoma por abajo, 1 cuando sale por arriba. */
  function passProgress(rect) {
    return clamp((viewportH - rect.top) / (viewportH + rect.height), 0, 1);
  }

  // Con poca altura (celular acostado) una escena fijada no cabe: se lee quieta, una tras otra.
  // Solo se vuelve a decidir al girar: la barra del navegador también cambia el alto al bajar.
  function followRotation(tooShort, setStill) {
    setStill(tooShort());
    var landscape = window.matchMedia("(orientation: landscape)");
    if (landscape.addEventListener) landscape.addEventListener("change", function () {
      viewportH = window.innerHeight;
      setStill(tooShort());
    });
  }

  function addScrubber(el, update, measure) {
    if (!el) return;
    scrubbers.push({ el: el, update: update, measure: measure, rect: null, data: null });
  }

  // Se mide la geometría de todo el fotograma antes de cambiar clases o estilos.
  // Así las escrituras de una escena no fuerzan otro recálculo al medir la siguiente.
  function measureScrubbers() {
    scrubbers.forEach(function (item) {
      var rect = item.el.getBoundingClientRect();
      // Fuera de pantalla (con margen) no hay nada que recalcular.
      item.rect = rect.bottom < -viewportH * 0.5 || rect.top > viewportH * 1.5 ? null : rect;
      item.data = item.rect && item.measure ? item.measure() : null;
    });
  }

  function updateScrubbers() {
    scrubbers.forEach(function (item) {
      if (item.rect) item.update(item.rect, item.data);
    });
  }

  /* Persigue un número con la misma amortiguación que setVar, pero entrega el valor a una
     función: sirve cuando un solo progreso gobierna colores, formas y textos a la vez y
     todos deben cambiar en el mismo fotograma. Un salto grande (un ancla) no se anima. */
  function chase(render, jump) {
    var cur = null;
    var target = 0;
    var last = 0;
    var running = false;
    function step(now) {
      var dt = last ? Math.min(64, now - last) : 16;
      last = now;
      cur += (target - cur) * (1 - Math.exp(-dt / SMOOTH_TAU));
      if (Math.abs(target - cur) < 0.0006) { cur = target; running = false; last = 0; }
      render(cur);
      if (running) request();
    }
    function request() {
      if (scheduler) scheduler.requestAnimation(step);
      else window.requestAnimationFrame(step);
    }
    return function (value) {
      target = value;
      if (cur === null || Math.abs(target - cur) > jump) { cur = target; render(cur); return; }
      if (running || cur === target) return;
      running = true;
      request();
    };
  }
  function span(value, from, to) { return clamp((value - from) / (to - from), 0, 1); }

  /* ---------- la gomita en 3D (motor propio en WebGL): un solo lienzo que va de hueco en hueco ---------- */
  var goma = null;
  function initGoma() {
    if (!window.CLGomita || goma) return;
    var canvas = document.createElement("canvas");
    var engine = window.CLGomita.create(canvas);
    if (!engine) return;
    canvas.className = "goma-canvas";
    var slot = null;
    var scene = { from: "corazon", to: "corazon", mix: 0, tint: [0.88, 0.08, 0.18], bite: [0, 0, 0], rx: 0, ry: 0, rz: 0 };
    var wanted = [0, 0, 0];
    var pointer = { x: 0, y: 0, cx: 0, cy: 0 };
    var running = false;
    var visible = false;
    var calm = false;
    var quality = 1;
    var last = 0;
    var slow = 0;
    var frames = 0;

    function fit() {
      if (!slot) return;
      var density = Math.min(window.devicePixelRatio || 1, 1.5);
      engine.resize(clamp(slot.clientWidth * density, 200, 760) * quality);
    }
    function paint(now) {
      var sway = calm ? 0 : now / 1000;
      pointer.cx += (pointer.x - pointer.cx) * 0.07;
      pointer.cy += (pointer.y - pointer.cy) * 0.07;
      var moving = false;
      for (var i = 0; i < 3; i++) {
        var diff = wanted[i] - scene.bite[i];
        if (Math.abs(diff) > 0.004) { scene.bite[i] += diff * 0.24; moving = true; }
        else scene.bite[i] = wanted[i];
      }
      engine.draw({
        from: scene.from, to: scene.to, mix: scene.mix, tint: scene.tint, bite: scene.bite,
        rx: scene.rx + Math.sin(sway * 0.7) * 5 + pointer.cy * 10,
        ry: scene.ry + Math.sin(sway * 0.9) * 13 + pointer.cx * 22,
        rz: scene.rz + Math.sin(sway * 0.55) * 3
      });
      return moving;
    }
    function loop(now) {
      if (!visible) { running = false; last = 0; return; }
      if (last) {
        var dt = now - last;
        frames++;
        if (dt > 30) slow++;
        if (frames >= 40) {
          if (slow > 22) {
            if (quality > 0.5) { quality *= 0.78; fit(); }
            else calm = true;
          }
          frames = slow = 0;
        }
      }
      last = now;
      if (paint(now) || !calm) window.requestAnimationFrame(loop);
      else { running = false; last = 0; }
    }
    function wake() {
      if (running || !visible) return;
      running = true;
      window.requestAnimationFrame(loop);
    }
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.addEventListener("pointermove", function (event) {
        pointer.x = event.clientX / window.innerWidth - 0.5;
        pointer.y = event.clientY / viewportH - 0.5;
      }, { passive: true });
    }
    window.addEventListener("resize", fit, { passive: true });
    document.addEventListener("visibilitychange", function () { last = 0; });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[entries.length - 1].isIntersecting;
        wake();
      }, { rootMargin: "10%" }).observe(canvas);
    } else visible = true;
    goma = {
      show: function (host, next) {
        if (slot !== host) {
          if (slot) slot.classList.remove("is-live");
          slot = host;
          host.appendChild(canvas);
          host.classList.add("is-live");
          fit();
        }
        ["from", "to", "mix", "tint", "rx", "ry", "rz"].forEach(function (key) {
          if (next[key] !== undefined) scene[key] = next[key];
        });
        wanted = next.bite || [0, 0, 0];
        wake();
      }
    };
  }

  /* ---------- portada: la gomita que se muerde al hacer scroll ---------- */
  // Cada mordisco completa un trozo de la frase.
  var BITES = [0.2, 0.4, 0.6];
  function initBocado() {
    var section = document.querySelector(".bocado");
    if (!section) return;
    var slot = section.querySelector("[data-goma-slot]");
    var lines = Array.from(section.querySelectorAll(".bo-line"));
    var base = section.querySelector(".bo-intro");
    var tint = window.CLGomita ? window.CLGomita.hexToRgb("#e0142f") : null;
    var render = chase(function (p) {
      var leave = viewportH <= 550 ? 0 : ease(span(p, 0, 0.16));
      section.style.setProperty("--leave", leave.toFixed(4));
      base.inert = leave > 0.6;
      lines.forEach(function (line, i) { line.classList.toggle("is-on", p > BITES[i]); });
      if (goma) {
        goma.show(slot, {
          from: "corazon", to: "corazon", mix: 0, tint: tint,
          rx: -8 + p * 10, ry: -20 + leave * 24 - span(p, 0.18, 0.9) * 26, rz: 8 - leave * 12,
          bite: BITES.map(function (at) { return p > at ? 1 : 0; })
        });
      }
    }, 0.5);
    addScrubber(section, function (rect) { render(pinnedProgress(rect)); });
  }

  /* ---------- hero: los frascos se separan y la portada se aleja (sin reacción al cursor) ---------- */
  function initHero() {
    var hero = document.querySelector("[data-hero-scrub]");
    if (!hero) return;
    // La píldora fija de «Desliza» no debe recibir clics cuando ya es invisible.
    var cue = hero.querySelector(".scroll-cue");
    addScrubber(hero, function (rect) {
      var progress = -rect.top / rect.height;
      setVar(hero, "--hp", clamp(progress, 0, 1));
      if (cue) {
        var visibility = progress > 0.14 ? "hidden" : "";
        if (cue.style.visibility !== visibility) cue.style.visibility = visibility;
      }
    });
    // Lejos del hero el bucle de scroll no lo recalcula: al entrar por un ancla (/#faq), al
    // restaurar la posición o al saltar al pie, la píldora fija quedaba visible sobre el
    // contenido. Si el hero ya quedó por encima de la pantalla, se da por recorrido.
    if (cue && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.boundingClientRect.top >= 0) return;
          setVar(hero, "--hp", 1);
          cue.style.visibility = "hidden";
        });
      }).observe(hero);
    }
  }

  /* ---------- manifiesto: las palabras se encienden una a una ---------- */
  function splitWords(container) {
    var words = [];
    function walk(node) {
      Array.from(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var parts = child.textContent.split(/(\s+)/);
          var fragment = document.createDocumentFragment();
          parts.forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { fragment.appendChild(document.createTextNode(part)); return; }
            var span = makeEl("span", "w", part);
            words.push(span);
            fragment.appendChild(span);
          });
          child.replaceWith(fragment);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    }
    walk(container);
    return words;
  }

  function initManifesto() {
    var section = document.querySelector("[data-manifesto]");
    if (!section) return;
    var text = section.querySelector("[data-words]");
    var words = text ? splitWords(text) : [];
    var floating = section.querySelector(".manifesto-float");
    var copy = section.querySelector(".manifesto-copy");
    var sign = section.querySelector(".manifesto-sign");
    var lit = -1;
    addScrubber(section, function (rect) {
      var p = pinnedProgress(rect);
      // Los frascos empiezan a llegar mientras la lámina aún está entrando.
      var entry = clamp((viewportH - rect.top) / viewportH, 0, 1);
      if (floating) setVar(floating, "--mp", clamp(entry * 0.4 + p * 0.75, 0, 1));
      if (copy) setVar(copy, "--me", entry);
      if (sign) setVar(sign, "--mp", p);
      // Las primeras palabras se encienden al entrar y terminan al 74 %: el resto es para leer.
      var lightness = clamp((entry - 0.55) / 0.45, 0, 1) * 0.16 + clamp(p / 0.74, 0, 1) * 0.84;
      var target = Math.round(lightness * words.length) - 1;
      if (target === lit) return;
      for (var i = Math.min(lit, target) + 1; i <= Math.max(lit, target); i++) {
        words[i].classList.toggle("on", i <= target);
      }
      lit = target;
    });
  }

  /* ---------- encuentra tu fórmula: una escena fijada por producto ---------- */
  function renderStoryPrice(price, product) {
    price.textContent = "";
    var inStock = clInStock(product);
    var promo = inStock ? clActivePromo(product) : null;
    price.appendChild(makeEl("strong", "", clMoney(clSinglePrice(product))));
    if (!inStock) price.appendChild(makeEl("span", "fs-badge", "Agotado por ahora"));
    if (promo) {
      price.appendChild(makeEl("del", "", clMoney(product.price)));
      price.appendChild(makeEl("span", "fs-badge", "−" + clPromoPercent(product) + "% en " + (promo.campaignLabel || promo.monthLabel)));
    }
    // Una sola línea de datos: sabor, cuánto rinde el frasco (de `perDay`) e IVA.
    var meta = ["Sabor " + product.flavor.toLowerCase()];
    if (typeof clBottleDuration === "function") {
      var duration = clBottleDuration(product);
      meta.push("rinde " + (duration.min === duration.max ? "unos " + duration.min : duration.min + "–" + duration.max) + " días");
    }
    meta.push(CL_VAT_NOTE);
    price.appendChild(makeEl("small", "", meta.join(", ")));
    // Fuera de promoción (o con una que mantenga los packs) se enseña el ahorro por volumen,
    // con los precios tal cual están en el catálogo: nunca un precio por unidad calculado.
    if (inStock && typeof clHasPacks === "function" && clHasPacks(product)) {
      price.appendChild(makeEl("span", "fs-packs", "2 frascos por " + clMoney(product.pricePack) + " y 3 por " + clMoney(product.pricePack3)));
    }
  }

  document.addEventListener("cl:promotionchange", function () {
    document.querySelectorAll(".fs-scene[data-product-id]").forEach(function (scene) {
      var product = clFindProduct(scene.getAttribute("data-product-id"));
      if (product) renderStoryPrice(scene.querySelector(".fs-price"), product);
    });
    var dockPrice = document.querySelector(".home-dock-copy strong");
    if (dockPrice) dockPrice.textContent = "Desde " + clMoney(clCurrentSingleMinimum());
  });

  function sceneFor(product, index, total) {
    var scene = makeEl("article", "fs-scene");
    scene.setAttribute("data-product-id", product.id);
    scene.setAttribute("aria-label", (index + 1) + " de " + total + ": " + product.name);
    var url = encodeURIComponent(product.id);

    var word = makeEl("span", "fs-word", product.goalLabel.split(" ")[0]);
    word.setAttribute("aria-hidden", "true");

    var visual = makeEl("div", "fs-visual");
    visual.appendChild(makeEl("span", "fs-orb"));
    var image = makeEl("img", "fs-bottle");
    // El tamaño va antes que las versiones: sin él, el navegador elige la foto grande.
    image.sizes = "(max-width: 720px) 37vw, 420px";
    image.loading = "lazy";
    image.src = product.splashSmall;
    image.srcset = product.splashMini + " 480w, " + product.splashSmall + " 640w, " + product.splash + " " + product.splashWidth + "w";
    image.width = product.splashWidth;
    image.height = 1600;
    image.alt = "Frasco de " + product.name;
    image.decoding = "async";
    visual.appendChild(image);
    var actives = makeEl("ul", "fs-orbit");
    actives.setAttribute("aria-label", "Activos de " + product.name);
    (product.actives || []).slice(0, 4).forEach(function (name) {
      actives.appendChild(makeEl("li", "", name));
    });
    visual.appendChild(actives);
    if (product.gummy) {
      var gummy = makeEl("div", "fs-gummy");
      gummy.setAttribute("aria-hidden", "true");
      var still = makeEl("img");
      still.src = product.gummy.image;
      still.width = still.height = 720;
      still.alt = "";
      still.loading = "lazy";
      still.decoding = "async";
      gummy.appendChild(still);
      visual.appendChild(gummy);
    }

    var copy = makeEl("div", "fs-copy");
    copy.appendChild(makeEl("span", "fs-goal", product.goalLabel));
    var title = makeEl("h3", "fs-name");
    var titleLink = makeEl("a", "", product.name);
    titleLink.href = url;
    title.appendChild(titleLink);
    copy.appendChild(title);
    copy.appendChild(makeEl("p", "fs-tagline", product.tagline));

    var guide = typeof CL_GOAL_GUIDE !== "undefined" ? CL_GOAL_GUIDE[product.goal] : null;
    if (guide) {
      var forWho = makeEl("p", "fs-for");
      forWho.appendChild(makeEl("strong", "", "Elígela si… "));
      forWho.appendChild(document.createTextNode(guide.chooseIf));
      copy.appendChild(forWho);
    }


    var buy = makeEl("div", "fs-buy");
    var price = makeEl("p", "fs-price");
    renderStoryPrice(price, product);
    buy.appendChild(price);
    var actions = makeEl("div", "fs-actions");
    var add;
    if (clInStock(product)) {
      add = makeEl("button", "btn btn-primary fs-add", "Añadir al carrito");
      add.type = "button";
      add.setAttribute("aria-label", "Añadir al carrito, " + product.name);
      add.addEventListener("click", function () { cartAdd(product.id, "uno", 1); });
    } else {
      add = restockLink(product, "btn btn-primary fs-add", "Avísame");
    }
    var more = makeEl("a", "btn btn-ghost fs-more-link", "Ver ficha");
    more.href = url;
    more.setAttribute("aria-label", "Ver ficha de " + product.name);
    more.setAttribute("data-analytics-item", product.id);
    more.setAttribute("data-analytics-item-name", product.name);
    more.setAttribute("data-analytics-item-category", product.goalLabel);
    actions.append(add, more);
    buy.appendChild(actions);
    copy.appendChild(buy);

    scene.append(word, visual, copy);
    return scene;
  }

  // Dos fórmulas comparten objetivo: el carril las distingue por el público del nombre.
  function railLabel(product) {
    if (/\bWomen\b/.test(product.name)) return product.goalLabel + " para mujer";
    if (/\bMen\b/.test(product.name)) return product.goalLabel + " para hombre";
    return product.goalLabel;
  }

  function initFormulaStory() {
    var section = document.querySelector("[data-formula-story]");
    if (!section || typeof CL_PRODUCTS === "undefined") return;
    var products = CL_PRODUCTS.slice();
    var total = products.length;
    var host = section.querySelector("[data-fs-scenes]");
    var rail = section.querySelector("[data-fs-rail]");
    var counter = section.querySelector("[data-fs-index]");
    var totalLabel = section.querySelector("[data-fs-total]");
    var bar = section.querySelector("[data-fs-bar]");
    var pin = section.querySelector(".fs-pin");
    if (totalLabel) totalLabel.textContent = "/ " + String(total).padStart(2, "0");

    var scenes = products.map(function (product, index) {
      var scene = sceneFor(product, index, total);
      host.appendChild(scene);
      return scene;
    });
    var dots = products.map(function (product, index) {
      var item = makeEl("li");
      var button = makeEl("button", "fs-dot");
      button.type = "button";
      button.setAttribute("data-product-id", product.id);
      button.appendChild(makeEl("span", "fs-dot-mark"));
      button.appendChild(makeEl("span", "fs-dot-label", railLabel(product)));
      button.setAttribute("aria-label", railLabel(product) + ", ver " + product.name);
      button.addEventListener("click", function () { goTo(index); });
      item.appendChild(button);
      rail.appendChild(item);
      return button;
    });

    section.hidden = false;
    document.documentElement.classList.add("has-formula-story");
    var finder = document.querySelector("[data-find-formula]");
    if (finder) finder.href = "#elige";
    // Las escenas comparten posición. Con carga nativa diferida el navegador
    // prepara los siete frascos al acercarse a la sección, también desde #elige.
    section.style.setProperty("--fs-count", total);
    if (typeof observeLazyImages === "function") observeLazyImages(section);

    var current = -1;
    function activate(index) {
      if (index === current) return;
      current = index;
      var product = products[index];
      pin.style.setProperty("--fs-bg", product.soft);
      pin.style.setProperty("--fs-tint", product.accent);
      scenes.forEach(function (scene, i) {
        scene.classList.toggle("is-active", i === index);
        scene.classList.toggle("is-past", i < index);
        if (!reduceMotion) scene.inert = i !== index;
      });
      dots.forEach(function (dot, i) {
        if (i === index) dot.setAttribute("aria-current", "step");
        else dot.removeAttribute("aria-current");
      });
      if (counter) counter.textContent = String(index + 1).padStart(2, "0");
    }

    var still = false;
    function goTo(index) {
      if (still) {
        scenes[index].scrollIntoView({ block: "start" });
        return;
      }
      var top = section.getBoundingClientRect().top + window.scrollY;
      var travel = section.offsetHeight - viewportH;
      // Se apunta al centro del tramo de la escena para no caer en el borde.
      window.scrollTo({ top: top + travel * ((index + 0.5) / total), behavior: "smooth" });
    }

    var pinned = false;
    function setStill(value) {
      still = value;
      pinned = false;
      section.classList.toggle("is-static", still);
      if (still) scenes.forEach(function (scene) {
        scene.classList.add("is-active");
        scene.classList.remove("is-past");
        scene.inert = false;
      });
      else {
        var index = Math.max(current, 0);
        current = -1;
        activate(index);
      }
    }
    var initial = products.findIndex(function (product) { return window.location.hash === "#elige-" + product.id; });
    if (reduceMotion) setStill(true);
    else followRotation(function () { return viewportH < 540; }, setStill);
    if (initial !== -1) {
      // Se espera a que la página termine de colocarse antes de saltar a la escena.
      window.addEventListener("load", function () {
        if (still) { scenes[initial].scrollIntoView({ block: "start" }); return; }
        var top = section.getBoundingClientRect().top + window.scrollY;
        var travel = section.offsetHeight - viewportH;
        window.scrollTo(0, top + travel * ((initial + 0.5) / total));
      }, { once: true });
    }
    if (reduceMotion) return;

    // Reserva el espacio real del aviso aunque el texto ocupe varias líneas.
    // El margen se aplica solo mientras el aviso exista, sin alterar la altura
    // total de la historia ni el progreso de la escena al aceptar o rechazar.
    var banner = document.getElementById("cl-consent-banner");
    if (banner && window.ResizeObserver) {
      var observer = new ResizeObserver(function () {
        if (!banner.isConnected) { observer.disconnect(); return; }
        if (banner.offsetHeight) pin.style.setProperty("--consent-space", banner.offsetHeight + 30 + "px");
      });
      observer.observe(banner);
    }

    // Cada escena tiene dirección propia (#elige-<fórmula>) para compartirla; se
    // actualiza con replaceState, así no llena el historial mientras se hace scroll.
    function sceneHash(index) { return "#elige-" + products[index].id; }
    function syncHash(index) {
      if (!window.history || !window.history.replaceState) return;
      var wanted = pinned ? sceneHash(index) : "";
      var currentHash = window.location.hash;
      // Fuera del tramo fijado solo se limpia un ancla de escena, nunca otra.
      if (!pinned && currentHash.indexOf("#elige-") !== 0) return;
      if (currentHash === wanted) return;
      try { window.history.replaceState(null, "", wanted || window.location.pathname + window.location.search); } catch (e) { /* file:// */ }
    }

    // Con las escenas fijadas, las flechas pasan de fórmula sin tener que hacer scroll.
    document.addEventListener("keydown", function (event) {
      if (!pinned || event.altKey || event.ctrlKey || event.metaKey) return;
      var target = event.target;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      if (document.body.classList.contains("ui-locked")) return;
      var step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 :
        event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
      if (!step) return;
      var next = current + step;
      if (next < 0 || next >= total) return;
      event.preventDefault();
      goTo(next);
    });

    var lastMeasuredScene = -1;
    addScrubber(section, function (rect) {
      if (still) return;
      var p = pinnedProgress(rect);
      var exact = p * total;
      var index = clamp(Math.floor(exact), 0, total - 1);
      pinned = rect.top <= 1 && rect.bottom >= viewportH - 1;
      activate(index);
      if (pinned && index !== lastMeasuredScene) {
        document.dispatchEvent(new CustomEvent("cl:storyview"));
        lastMeasuredScene = index;
      } else if (!pinned) lastMeasuredScene = -1;
      syncHash(index);
      var active = scenes[index];
      setVar(active, "--lp", clamp(exact - index, 0, 1));
      if (goma && rect.top < viewportH * 0.7 && rect.bottom > 0) {
        var gummy = products[index].gummy;
        goma.show(active.querySelector(".fs-gummy"), {
          from: gummy.shape, to: gummy.shape, mix: 0, tint: window.CLGomita.hexToRgb(gummy.tint),
          rx: -12, ry: -30 + (exact - index) * 60, rz: 6
        });
      }
      if (bar) {
        var transform = "scaleX(" + p.toFixed(4) + ")";
        if (bar.style.transform !== transform) bar.style.transform = transform;
      }
    });
  }

  /* ---------- ficha: dentro de cada gummy, un activo por escena ---------- */
  function currentProduct() {
    var id = (document.body && document.body.getAttribute("data-product-id")) ||
      new URLSearchParams(window.location.search).get("id") || "";
    return clFindProduct(id) || CL_PRODUCTS[0];
  }

  function capitalize(text) { return text.charAt(0).toUpperCase() + text.slice(1); }

  function activePanel(name, index, total) {
    var info = clActiveInfo(name);
    var panel = makeEl("article", "as-panel");
    panel.setAttribute("aria-label", (index + 1) + " de " + total + ": " + name);
    panel.appendChild(makeEl("span", "as-kind", capitalize(info.kind)));
    panel.appendChild(makeEl("h3", "as-name", name));
    var aliases = info.akaVisible || info.aka || [];
    if (aliases.length) panel.appendChild(makeEl("p", "as-aka", "También: " + aliases.join(", ")));
    panel.appendChild(makeEl("p", "as-what", info.what + " " + info.role));
    if (info.wikipedia) {
      var source = makeEl("a", "as-source", "Saber más en Wikipedia");
      source.href = info.wikipedia;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      source.setAttribute("aria-label", "Saber más en Wikipedia sobre " + name + " (se abre en otra pestaña)");
      panel.appendChild(source);
    }
    return panel;
  }

  function initActivesStory() {
    var section = document.querySelector("[data-actives-story]");
    if (!section || typeof CL_PRODUCTS === "undefined" || typeof clActiveInfo !== "function") return;
    var product = currentProduct();
    var names = product.actives || [];
    var total = names.length;
    if (total < 2) return;
    var orbit = section.querySelector("[data-as-orbit]");
    var host = section.querySelector("[data-as-panels]");
    var counter = section.querySelector("[data-as-index]");
    var totalLabel = section.querySelector("[data-as-total]");
    var bottle = section.querySelector("[data-as-bottle]");

    section.setAttribute("data-product-id", product.id);
    section.style.setProperty("--as-count", total);
    orbit.style.setProperty("--n", total);
    if (totalLabel) totalLabel.textContent = "/ " + String(total).padStart(2, "0");
    if (bottle) {
      bottle.sizes = "(max-width: 900px) 40vw, 360px";
      bottle.src = product.splashSmall;
      bottle.srcset = product.splashSmall + " 640w, " + product.splash + " " + product.splashWidth + "w";
      bottle.width = product.splashWidth;
    }

    var labels = names.map(function (name, index) {
      var item = makeEl("li", "", name);
      item.style.setProperty("--i", index);
      orbit.appendChild(item);
      return item;
    });
    var panels = names.map(function (name, index) {
      var panel = activePanel(name, index, total);
      host.appendChild(panel);
      return panel;
    });
    section.hidden = false;

    var still = false;
    var current = -1;
    function setStill(value) {
      still = value;
      section.classList.toggle("is-static", still);
      if (still) panels.forEach(function (panel) {
        panel.classList.add("is-active");
        panel.classList.remove("is-past");
        panel.inert = false;
      });
      else {
        var index = Math.max(current, 0);
        current = -1;
        activate(index);
      }
    }
    function activate(index) {
      if (index === current) return;
      current = index;
      // El activo en escena sube a lo alto de la órbita (−90°).
      orbit.style.setProperty("--as-rot", (-90 - index * 360 / total).toFixed(2) + "deg");
      labels.forEach(function (label, i) { label.classList.toggle("is-active", i === index); });
      panels.forEach(function (panel, i) {
        panel.classList.toggle("is-active", i === index);
        panel.classList.toggle("is-past", i < index);
        panel.inert = i !== index;
      });
      if (counter) counter.textContent = String(index + 1).padStart(2, "0");
    }
    if (reduceMotion) {
      setStill(true);
      return;
    }
    followRotation(function () { return viewportH < 500 && window.innerWidth > viewportH; }, setStill);
    addScrubber(section, function (rect) {
      if (still) return;
      var p = pinnedProgress(rect);
      activate(clamp(Math.floor(p * total), 0, total - 1));
      if (bottle) setVar(bottle, "--ap", p);
    });
  }

  /* ---------- ficha: cuánto rinde el frasco ----------
     Las 60 gomitas se encienden día a día al bajar. Días, pauta y presentaciones salen del
     catálogo; con «reducir movimiento» el frasco se ve completo y solo cambia el texto. */
  function initSupplyStory() {
    var section = document.querySelector("[data-supply]");
    if (!section || typeof CL_PRODUCTS === "undefined" || typeof clBottleDuration !== "function") return;
    var product = currentProduct();
    var range = [].concat(product.perDay);
    var low = Math.min.apply(null, range);
    var high = Math.max.apply(null, range);
    var perDay = clamp(2, low, high);
    var columns = 10;
    var rows = CL_SERVINGS / columns;
    var jar = section.querySelector("[data-supply-gummies]");
    var taken = jar.querySelector(".supply-taken");
    var title = section.querySelector("[data-supply-title]");
    var text = section.querySelector("[data-supply-text]");
    var caption = section.querySelector("[data-supply-day]");
    var doses = section.querySelector("[data-supply-doses]");
    var cta = section.querySelector("[data-supply-cta]");
    var progress = reduceMotion ? 1 : 0;
    var shown = -1;

    section.setAttribute("data-product-id", product.id);
    jar.querySelectorAll("span").forEach(function (layer) {
      layer.style.backgroundImage = 'url("' + product.gummy.imageSmall + '")';
    });

    // Cada día enciende su ración: filas completas más la parte tomada de la fila en curso.
    function paintDay() {
      var days = CL_SERVINGS / perDay;
      var day = clamp(Math.ceil(progress * days), 1, days);
      if (day === shown) return;
      shown = day;
      var count = day * perDay;
      var row = Math.min(Math.floor(count / columns), rows - 1);
      var x = (count - row * columns) / columns * 100 + "%";
      var top = row / rows * 100 + "%";
      var bottom = (row + 1) / rows * 100 + "%";
      taken.style.clipPath = "polygon(0 0, 100% 0, 100% " + top + ", " + x + " " + top + ", " + x + " " + bottom + ", 0 " + bottom + ")";
      caption.textContent = "Día " + day + " de " + days;
    }
    function write() {
      var days = CL_SERVINGS / perDay;
      var packs = clInStock(product) && clHasPacks(product);
      title.textContent = CL_SERVINGS + " gomitas para " + days + " días";
      text.textContent = "Con " + perDay + (perDay === 1 ? " gomita" : " gomitas") + " al día, un frasco te rinde " + days + " días." +
        (packs ? " El pack x2 alcanza para " + days * 2 + " días y el pack x3, para " + days * 3 + "." : "") + " " + CL_SUPPLY_NOTE;
      cta.hidden = !clInStock(product);
      shown = -1;
      paintDay();
    }

    if (high > low) {
      for (var amount = low; amount <= high; amount++) doses.appendChild(doseButton(amount));
      doses.hidden = false;
    }
    function doseButton(amount) {
      var button = makeEl("button", "chip" + (amount === perDay ? " on" : ""), amount + " al día");
      button.type = "button";
      button.setAttribute("aria-pressed", String(amount === perDay));
      button.addEventListener("click", function () {
        perDay = amount;
        Array.from(doses.children).forEach(function (other) {
          other.classList.toggle("on", other === button);
          other.setAttribute("aria-pressed", String(other === button));
        });
        write();
      });
      return button;
    }

    write();
    section.hidden = false;
    document.addEventListener("cl:promotionchange", write);
    if (reduceMotion) return;
    addScrubber(jar, function (rect) {
      progress = clamp((viewportH * 0.86 - rect.top) / (viewportH * 0.62), 0, 1);
      paintDay();
    });
  }

  /* ---------- tienda: los filtros acompañan el scroll ---------- */
  function initStickyFilters() {
    var chips = document.querySelector(".page-store [data-chips]");
    var grid = document.querySelector("[data-products-grid][data-filter]");
    if (!chips || !grid) return;
    chips.addEventListener("click", function (event) {
      if (!event.target.closest || !event.target.closest(".chip")) return;
      // Si la barra ya va fijada, al filtrar se vuelve al inicio de la rejilla
      // para no dejar a la persona en medio de una lista que acaba de cambiar.
      window.requestAnimationFrame(function () {
        var siteTop = document.querySelector(".site-top");
        var offset = (siteTop ? siteTop.offsetHeight : 0) + chips.offsetHeight + 24;
        var target = grid.getBoundingClientRect().top + window.scrollY - offset;
        if (window.scrollY > target + 4) window.scrollTo({ top: target, behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
  }

  // El CSS ya trae la altura habitual: solo se escribe si la real es otra, porque cambiar
  // una variable de la raíz recalcula los estilos de toda la página.
  function measureSiteTop() {
    var siteTop = document.querySelector(".site-top");
    if (!siteTop) return;
    var root = document.documentElement;
    var height = siteTop.offsetHeight + "px";
    if (window.getComputedStyle(root).getPropertyValue("--site-top-h").trim() !== height) {
      root.style.setProperty("--site-top-h", height);
    }
  }

  /* ---------- estante móvil: cuánto queda por deslizar ---------- */
  function initShelfProgress() {
    var shelf = document.querySelector("#productos [data-products-grid]");
    if (!shelf) return;
    var track = makeEl("div", "shelf-progress");
    track.setAttribute("aria-hidden", "true");
    var fill = makeEl("span");
    track.appendChild(fill);
    shelf.insertAdjacentElement("afterend", track);
    var pending = false;
    function update() {
      pending = false;
      var max = shelf.scrollWidth - shelf.clientWidth;
      var visible = max > 0 ? shelf.clientWidth / shelf.scrollWidth : 1;
      var p = max > 0 ? clamp(shelf.scrollLeft / max, 0, 1) : 0;
      track.classList.toggle("is-idle", max <= 0);
      fill.style.width = (visible * 100).toFixed(2) + "%";
      fill.style.transform = "translateX(" + (p * (1 / visible - 1) * 100).toFixed(2) + "%)";
    }
    shelf.addEventListener("scroll", function () {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    pending = true;
    window.requestAnimationFrame(update);
  }

  /* ---------- tarjetas de producto: inclinación 3D y reflejo que siguen al cursor ---------- */
  // Delegado en el documento: las rejillas se repintan al filtrar y las tarjetas nuevas
  // heredan el efecto sin volver a enlazar nada.
  function initCardTilt() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    var active = null;
    var latest = null;
    var frame = null;
    function reset(card) {
      card.classList.remove("is-tilting");
      ["--rx", "--ry", "--gx", "--gy", "--px", "--py"].forEach(function (name) { card.style.removeProperty(name); });
    }
    function update() {
      frame = null;
      var event = latest;
      latest = null;
      var card = event.target.isConnected && event.target.closest ? event.target.closest(".pcard") : null;
      var box = card && card.getBoundingClientRect();
      if (active && active !== card) { reset(active); active = null; }
      if (!box || !box.width || !box.height) return;
      var x = clamp((event.clientX - box.left) / box.width, 0, 1);
      var y = clamp((event.clientY - box.top) / box.height, 0, 1);
      if (!active) card.classList.add("is-tilting");
      card.style.setProperty("--ry", ((x - 0.5) * 9).toFixed(2) + "deg");
      card.style.setProperty("--rx", ((0.5 - y) * 7).toFixed(2) + "deg");
      card.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
      card.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      card.style.setProperty("--px", ((x - 0.5) * 12).toFixed(1) + "px");
      card.style.setProperty("--py", ((y - 0.5) * 10).toFixed(1) + "px");
      active = card;
    }
    document.addEventListener("pointermove", function (event) {
      latest = event;
      if (frame === null) frame = window.requestAnimationFrame(update);
    }, { passive: true });
    function release() {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      latest = null;
      if (active) { reset(active); active = null; }
    }
    // Con la rueda la tarjeta se mueve bajo un cursor quieto (no hay pointermove), y al
    // salir de la ventana no siempre llega un evento al documento: en ambos casos se suelta.
    window.addEventListener("scroll", release, { passive: true });
    document.documentElement.addEventListener("mouseleave", release);
    window.addEventListener("blur", release);
  }

  /* ---------- cinta de mensajes: responde a la velocidad del scroll ---------- */
  // Acelera al bajar rápido, gira al revés al subir y vuelve sola a su ritmo de crucero.
  function initMarqueeVelocity() {
    var track = document.querySelector(".marquee-track");
    if (!track || typeof track.getAnimations !== "function") return null;
    var lastY = window.scrollY;
    var rate = 1;
    var settling = false;
    function animation() { return track.getAnimations()[0]; }
    function settle() {
      var anim = animation();
      if (!anim) { settling = false; return; }
      rate += (1 - rate) * 0.08;
      if (Math.abs(rate - 1) < 0.02) rate = 1;
      anim.playbackRate = rate;
      if (rate !== 1) window.requestAnimationFrame(settle);
      else settling = false;
    }
    return function () {
      var y = window.scrollY;
      var delta = y - lastY;
      lastY = y;
      var anim = animation();
      if (!anim || !delta) return;
      var target = clamp(delta / 6, -6, 6);
      rate = Math.abs(target) > Math.abs(rate) || Math.sign(target) !== Math.sign(rate) ? target : rate;
      if (Math.abs(rate) < 1) rate = rate < 0 ? -1 : 1;
      anim.playbackRate = rate;
      if (!settling) { settling = true; window.requestAnimationFrame(settle); }
    };
  }

  /* ---------- titulares: cada palabra sube desde su propia máscara ---------- */
  // El texto sigue siendo el mismo (solo se envuelve), así que lectores de pantalla y
  // buscadores lo leen igual. Se dispara una vez, al entrar el titular en pantalla.
  function initHeadlineReveal() {
    var heads = Array.from(document.querySelectorAll(
      "main .section-head h2, main .section-head h1, main .split h2, main .faq-aside h2, " +
      "main .cta-copy h2, main .cta-banner > h2, main .about-hero h1, " +
      ".page-guide .doc h2, .page-store .doc h2"
    ));
    heads.forEach(function (head) {
      var index = 0;
      (function wrap(node) {
        Array.from(node.childNodes).forEach(function (child) {
          if (child.nodeType === 1) { wrap(child); return; }
          if (child.nodeType !== 3) return;
          var fragment = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { fragment.appendChild(document.createTextNode(part)); return; }
            var mask = makeEl("span", "wm");
            var word = makeEl("span", "", part);
            word.style.setProperty("--i", index++);
            mask.appendChild(word);
            fragment.appendChild(mask);
          });
          child.replaceWith(fragment);
        });
      })(head);
      head.classList.add("has-wm");
    });
    // Se comprueba en cada fotograma de scroll (no con IntersectionObserver): así un
    // scroll rápido o un salto por ancla nunca deja un titular sin revelar por encima.
    var pending = heads;
    var visible = [];
    return {
      measure: function () {
        if (!pending.length) return;
        var limit = viewportH * 0.88;
        pending = pending.filter(function (head) {
          if (head.getBoundingClientRect().top >= limit) return true;
          visible.push(head);
          return false;
        });
      },
      update: function () {
        visible.forEach(function (head) { head.classList.add("is-in"); });
        visible.length = 0;
      }
    };
  }

  /* ---------- FAQ: seis preguntas a la vista, el resto bajo demanda ---------- */
  // Sin JavaScript se ven todas; aquí solo se pliegan, siguen en el HTML para el FAQPage.
  function initFaqMore() {
    var faq = document.querySelector(".faq-layout .faq");
    if (!faq) return;
    var items = Array.from(faq.querySelectorAll("details"));
    var visible = 6;
    if (items.length <= visible) return;
    items.slice(visible).forEach(function (item) { item.classList.add("is-extra"); });
    var closed = "Ver las " + items.length + " preguntas";
    var more = makeEl("button", "btn btn-ghost faq-more", closed);
    more.type = "button";
    more.setAttribute("aria-expanded", "false");
    more.addEventListener("click", function () {
      var open = faq.classList.toggle("is-open");
      more.setAttribute("aria-expanded", open ? "true" : "false");
      more.textContent = open ? "Ver menos" : closed;
      if (open) items[visible].querySelector("summary").focus();
    });
    faq.appendChild(more);
  }

  /* ---------- portada: el menú señala la parte que se está viendo ---------- */
  function initNavSpy() {
    if (!document.body.classList.contains("page-home") || !("IntersectionObserver" in window)) return;
    var nav = document.querySelector(".nav-links");
    if (!nav) return;
    var links = { faq: "/#faq", "guias-home": "guias" };
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        nav.querySelector('a[href="' + links[entry.target.dataset.spy] + '"]').classList.toggle("is-here", entry.isIntersecting);
      });
      nav.classList.toggle("has-here", !!nav.querySelector(".is-here"));
    }, { rootMargin: "-50% 0px -50% 0px" });
    Object.keys(links).forEach(function (name) {
      var section = document.getElementById(name) || document.querySelector("." + name);
      if (!section || !nav.querySelector('a[href="' + links[name] + '"]')) return;
      section.dataset.spy = name;
      observer.observe(section);
    });
  }

  /* ---------- parallax de fotografías ---------- */
  function initParallax() {
    document.querySelectorAll("[data-promo-band]").forEach(function (mount) {
      addScrubber(mount, function (rect, mediaFrames) {
        mediaFrames.forEach(function (entry) {
          if (!entry.el.hasAttribute("data-parallax")) entry.el.setAttribute("data-parallax", "");
          setVar(entry.el, "--pp", passProgress(entry.rect) * 2 - 1);
        });
      }, function () {
        // Las bandas pueden reemplazarse al cambiar una promoción o un filtro.
        return Array.from(mount.querySelectorAll(".promo-band-media"), function (media) {
          return { el: media, rect: media.getBoundingClientRect() };
        });
      });
    });
    document.querySelectorAll("[data-parallax]").forEach(function (frame) {
      addScrubber(frame, function (rect) {
        setVar(frame, "--pp", passProgress(rect) * 2 - 1);
      });
    });
  }

  /* ---------- lectura: en guías, hallazgos y «Cómo elegir» se mueve el propio contenido.
     Las tarjetas se asientan al entrar (--in) y el frasco o la gomita gira al pasar (--pass).
     La posición sale de la lista y de offsetTop, que no cambian con la inclinación. ---------- */
  function initReading() {
    document.querySelectorAll(
      ".findings, .guide-buy, .page-guide .guide-cards, .page-store [aria-labelledby='store-guide-title'] .doc ul"
    ).forEach(function (list) {
      var items = Array.from(list.children);
      list.classList.add("is-reading");
      addScrubber(list, function (rect, tops) {
        items.forEach(function (item, i) {
          var top = rect.top + tops[i].top + tops[i].left * 0.12;
          setVar(item, "--in", clamp((viewportH * 0.98 - top) / (viewportH * 0.34), 0, 1));
          setVar(item, "--pass", clamp((viewportH - top) / (viewportH + tops[i].height), 0, 1));
        });
      }, function () {
        return items.map(function (item) {
          return { top: item.offsetTop - list.offsetTop, left: item.offsetLeft - list.offsetLeft, height: item.offsetHeight };
        });
      });
    });
  }

  /* ---------- belleza: la foto llega desde el centro, el texto entra y los cuatro puntos
     se encienden uno a uno sobre un hilo que se va llenando ---------- */
  function initBenefits() {
    document.querySelectorAll("[data-benefits]").forEach(initBenefitsSection);
  }
  function initBenefitsSection(section) {
    var items = Array.from(section.querySelectorAll(".feature-list li"));
    var list = section.querySelector(".feature-list");
    var split = section.querySelector(".split");
    if (!items.length || !split || !list) return;
    section.classList.add("is-story");
    var lit = -2;
    addScrubber(section, function (rect, box) {
      var steps;
      if (!box) {
        var p = pinnedProgress(rect);
        // 0–0,22: la foto se coloca; 0,22–0,92: los puntos; al final, el producto.
        setVar(section, "--bp", p);
        setVar(section, "--bi", ease(clamp(p / 0.22, 0, 1)));
        steps = clamp((p - 0.2) / 0.68, 0, 1) * items.length;
      } else {
        steps = clamp((viewportH * 0.72 - box.top) / Math.max(box.height, 1), 0, 1) * items.length;
        setVar(section, "--bi", 1);
      }
      setVar(list, "--bl", steps / items.length);
      var index = Math.min(items.length - 1, Math.floor(steps + 0.15)) - (steps < 0.05 ? 1 : 0);
      if (index === lit) return;
      lit = index;
      items.forEach(function (item, i) { item.classList.toggle("is-lit", i <= index); });
      section.classList.toggle("is-complete", index === items.length - 1);
    }, function () {
      return pinsOnDesktop() ? null : list.getBoundingClientRect();
    });
  }

  /* ---------- nosotros: las tres fotos llegan juntas, como un abanico cerrado, y se abren
     a su sitio mientras la galería entra en pantalla ---------- */
  function initGallery() {
    var gallery = document.querySelector("[data-gallery]");
    if (!gallery) return;
    gallery.classList.add("is-story");
    addScrubber(gallery, function (rect) {
      setVar(gallery, "--gp", ease(clamp((viewportH * 1.02 - rect.top) / (viewportH * 0.78), 0, 1)));
    });
  }

  /* ---------- escenas a dos columnas (Nosotros): la imagen llega desde su lado, el texto
     desde el contrario y sus bloques suben escalonados, todo ligado al scroll. Mismo
     lenguaje que «Belleza» en la portada, sin fijar la sección. ---------- */
  function initSplitStory() {
    document.querySelectorAll("[data-split-story]").forEach(function (section) {
      var split = section.querySelector(".split");
      if (!split) return;
      section.classList.add("is-story");
      addScrubber(section, function (rect, box) {
        // 0 cuando la escena asoma por abajo, 1 cuando su centro llega a ~60 % de la pantalla.
        setVar(section, "--si", ease(clamp((viewportH * 1.02 - box.top) / (viewportH * 0.72), 0, 1)));
      }, function () {
        return split.getBoundingClientRect();
      });
    });
  }

  /* ---------- promociones del mes: las bandas se levantan desde un plano inclinado, la
     foto se abre y se tacha el precio anterior (la cifra del descuento es siempre la real).
     main.js las pinta en el mismo DOMContentLoaded; si aún no están, se espera a que lleguen. ---------- */
  function initPromoStory() {
    var section = document.querySelector(".page-home .promo-band-section");
    if (!section) return;
    function setup() {
      if (!section.querySelector(".promo-band")) return false;
      section.classList.add("is-story");
      var head = section.querySelector(".promo-head");
      var wrap = section.querySelector(".wrap");
      addScrubber(section, function (rect, data) {
        // El encabezado abre la escena; las bandas llegan justo detrás.
        var entry = clamp((viewportH - rect.top) / viewportH, 0, 1);
        if (head) setVar(head, "--ph", ease(clamp(entry * 1.3 - 0.05, 0, 1)));
        var p = pinnedProgress(rect);
        data.bands.forEach(function (band, i) {
          // Entrada antes de fijarse + recorrido fijado, con un pequeño escalonado.
          var progress = data.tops ? (viewportH * 0.98 - data.tops[i]) / (viewportH * 0.62) :
            entry * 0.85 + p * 1.1 - 0.1 - i * 0.12;
          setVar(band, "--pe", ease(clamp(progress, 0, 1)));
        });
      }, function () {
        var currentBands = Array.from(section.querySelectorAll(".promo-band"));
        var tops = wrap && pinsOnDesktop() ? null : currentBands.map(function (band) {
          return band.getBoundingClientRect().top;
        });
        return { bands: currentBands, tops: tops };
      });
      return true;
    }
    if (setup()) return;
    var observer = new MutationObserver(function () {
      if (setup()) { observer.disconnect(); window.dispatchEvent(new Event("scroll")); }
    });
    observer.observe(section, { childList: true, subtree: true });
  }

  /* ---------- tu momento: cada tarjeta se retira cuando la siguiente la cubre ---------- */
  function initStack() {
    var cards = Array.from(document.querySelectorAll("[data-stack-card]"));
    cards.forEach(function (card, index) {
      var next = cards[index + 1];
      if (!next) return;
      addScrubber(card, function (rect, nextTop) {
        var covered = clamp(1 - (nextTop - rect.top) / Math.max(rect.height, 1), 0, 1);
        setVar(card, "--sp", covered);
      }, function () {
        return next.getBoundingClientRect().top;
      });
    });
  }

  /* ---------- cine: la foto de comunidad se abre a pantalla completa ---------- */
  // En el recorrido diario los enlaces y las pautas ya están en el HTML.
  // El escenario reutiliza las imágenes del selector, sin duplicar los enlaces.
  function initDay() {
    var day = document.querySelector("[data-dia]");
    if (!day || typeof clFindProduct !== "function") return;
    var moments = Array.from(day.querySelectorAll(".dia-momento"));
    var stage = makeEl("div", "dia-stage");
    stage.setAttribute("aria-hidden", "true");
    var shots = moments.map(function (row) {
      var shot = makeEl("div", "dia-shot");
      row.querySelectorAll("[data-dose]").forEach(function (dose) {
        var product = clFindProduct(dose.dataset.dose);
        if (!product) return;
        var photo = makeEl("img");
        photo.alt = "";
        photo.loading = "lazy";
        photo.decoding = "async";
        photo.width = 640;
        photo.height = Math.round(1600 * 640 / product.splashWidth);
        photo.sizes = "(max-width: 720px) 104px, 320px";
        photo.srcset = product.splashMini + " 480w, " + product.splashSmall + " 640w";
        photo.src = product.splashSmall;
        shot.appendChild(photo);
      });
      stage.appendChild(shot);
      return shot;
    });
    day.querySelector(".dia-lead").appendChild(stage);
    var current = -1;
    function select(index) {
      if (current === index) return;
      current = index;
      shots.forEach(function (shot, i) {
        shot.classList.toggle("is-current", i === index);
        moments[i].classList.toggle("is-current", i === index);
      });
      day.dataset.moment = index;
    }
    select(0);
    day.addEventListener("focusin", function (event) {
      var index = moments.indexOf(event.target.closest(".dia-momento"));
      if (index !== -1) select(index);
    });
    addScrubber(day, function (rect, positions) {
      var nearest = 0;
      positions.forEach(function (d, i) {
        if (Math.abs(d) < Math.abs(positions[nearest])) nearest = i;
      });
      select(nearest);
      setVar(stage, "--travel", clamp(positions[nearest] / viewportH, -0.55, 0.55));
    }, function () {
      var center = viewportH * (window.innerWidth < 760 ? 0.60 : 0.53);
      return moments.map(function (row) {
        var box = row.getBoundingClientRect();
        return box.top + box.height / 2 - center;
      });
    });
  }

  function initCinema() {
    var section = document.querySelector("[data-cinema]");
    if (!section) return;
    addScrubber(section, function (rect) {
      var p = pinnedProgress(rect);
      // Durante la entrada (antes de fijarse) la foto ya empieza a crecer.
      var entering = clamp((viewportH - rect.top) / viewportH, 0, 1);
      setVar(section, "--cin", ease(clamp(entering * 0.45 + p * 1.1, 0, 1)));
      setVar(section, "--ctext", ease(clamp((p - 0.3) / 0.35, 0, 1)));
    });
  }

  /* ---------- barra de compra móvil (portada) ---------- */
  function initDock() {
    if (!document.body.classList.contains("page-home")) return;
    var hero = document.querySelector(".hero");
    var story = document.querySelector("[data-formula-story]");
    var footer = document.querySelector(".footer");
    var finalCta = document.querySelector(".cta-editorial");
    var cinema = document.querySelector("[data-cinema] .cinema-copy");
    var manifesto = document.querySelector("[data-manifesto] .manifesto-copy");
    var dock = makeEl("div", "home-dock");
    dock.setAttribute("role", "region");
    dock.setAttribute("aria-label", "Compra rápida");
    var label = makeEl("span", "home-dock-copy");
    label.appendChild(makeEl("small", "", "60 gummies, " + CL_VAT_NOTE));
    label.appendChild(makeEl("strong", "", "Desde " + clMoney(clCurrentSingleMinimum())));
    var cta = makeEl("a", "btn btn-primary", "Elegir mi fórmula");
    cta.href = "tienda";
    dock.append(label, cta);
    document.body.appendChild(dock);

    function inView(el) {
      if (!el) return false;
      var r = el.getBoundingClientRect();
      return r.top < viewportH && r.bottom > 0;
    }
    // Coincide con el punto de corte que muestra .home-dock en styles.css.
    var narrow = window.matchMedia("(max-width: 900px)");
    var visible;
    return {
      measure: function () {
        var pastHero = narrow.matches && (hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > viewportH);
        visible = pastHero && !((story && !story.hidden && inView(story)) || inView(manifesto) || inView(cinema) || inView(footer) || inView(finalCta));
      },
      update: function () { dock.classList.toggle("show", visible); }
    };
  }

  /* ---------- guías: la gomita que se muerde mientras lees ----------
     Acompaña entre la primera tarjeta de compra y el pie: cada tramo leído le quita un
     bocado, y el precio y el botón quedan a mano. Se aparta cuando una tarjeta de compra
     está a la vista. Abajo en móvil y tablet, al costado en escritorio (styles.css). */
  function initGuideDock() {
    if (!document.body.classList.contains("page-guide")) return;
    var offers = Array.from(document.querySelectorAll(".guide-buy"));
    var end = document.getElementById("fuentes");
    var footer = document.querySelector(".footer");
    if (!offers.length || !end || !footer) return;
    var products = Array.from(offers[0].querySelectorAll("[data-guide-buy]")).map(function (row) {
      return clFindProduct(row.getAttribute("data-product-id"));
    }).filter(function (product) { return product && clInStock(product); });
    if (!products.length) return;
    var single = products.length === 1;

    var dock = makeEl("div", "guide-dock");
    dock.setAttribute("role", "region");
    dock.setAttribute("aria-label", "Compra rápida");
    dock.setAttribute("data-product-id", products[0].id);
    dock.inert = true;
    var gummy = makeEl("span", "guide-dock-gummy");
    gummy.setAttribute("aria-hidden", "true");
    var copy = makeEl("span", "guide-dock-copy");
    var title = makeEl("strong", "", single ? products[0].name : "");
    var note = makeEl("small", "", single ? "" : "Por frasco, " + CL_VAT_NOTE);
    copy.append(title, note);
    var action = makeEl(single ? "button" : "a", "btn btn-accent", single ? "Añadir" : "Ver precios");
    if (single) {
      action.type = "button";
      action.setAttribute("aria-label", "Añadir al carrito, " + products[0].name);
      action.addEventListener("click", function () { cartAdd(products[0].id, "uno", 1); });
    } else {
      action.href = "#compra";
    }
    dock.append(gummy, copy, action);
    document.body.appendChild(dock);

    function refreshPrice() {
      var lowest = Math.min.apply(null, products.map(function (product) { return clSinglePrice(product); }));
      if (single) note.textContent = clMoney(lowest) + ", " + CL_VAT_NOTE;
      else title.textContent = "Desde " + clMoney(lowest);
    }
    refreshPrice();
    document.addEventListener("cl:promotionchange", refreshPrice);

    var visible = false;
    var progress = 0;
    return {
      measure: function () {
        var first = offers[0].getBoundingClientRect();
        var offerInView = offers.some(function (offer) {
          var r = offer.getBoundingClientRect();
          return r.top < viewportH && r.bottom > 0;
        });
        visible = first.bottom <= 0 && !offerInView && footer.getBoundingClientRect().top > viewportH;
        // 0 al dejar atrás la primera tarjeta; 1 cuando las fuentes llegan a media pantalla.
        var total = end.getBoundingClientRect().top - first.bottom - viewportH / 2;
        progress = clamp(-first.bottom / Math.max(total, 1), 0, 1);
      },
      update: function () {
        if (dock.inert === visible) {
          dock.classList.toggle("show", visible);
          dock.inert = !visible;
          // El aviso de privacidad sube por encima de la barra para no tapar «Añadir».
          document.body.classList.toggle("pd-sticky-on", visible);
        }
        if (reduceMotion) return;
        [0.08, 0.38, 0.7].forEach(function (from, i) {
          setVar(gummy, "--b" + (i + 1), clamp((progress - from) / 0.16, 0, 1));
        });
        setVar(gummy, "--turn", progress);
      }
    };
  }

  /* ---------- arranque ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.classList.add("story-ready");
    if (!reduceMotion && document.querySelector("[data-goma-slot]")) initGoma();
    initFormulaStory();
    initActivesStory();
    initSupplyStory();
    initStickyFilters();
    initShelfProgress();
    initFaqMore();
    initNavSpy();
    var dock = initDock() || initGuideDock();
    var marquee;
    var headlines;

    if (!reduceMotion) {
      marquee = initMarqueeVelocity();
      initCardTilt();
      headlines = initHeadlineReveal();
      initHero();
      initBocado();
      initManifesto();
      initParallax();
      initStack();
      initBenefits();
      initReading();
      initGallery();
      initSplitStory();
      initPromoStory();
      initDay();
      initCinema();
    } else {
      document.querySelectorAll("[data-words]").forEach(function (text) { text.classList.add("is-lit"); });
    }

    var siteTopMeasured = false;
    function frame() {
      // Primera lectura del arranque, ya con el DOM completo: una sola maquetación para todos.
      if (!siteTopMeasured) { siteTopMeasured = true; measureSiteTop(); }
      measureScrubbers();
      if (dock) dock.measure();
      if (headlines) headlines.measure();
      if (marquee) marquee();
      updateScrubbers();
      if (dock) dock.update();
      if (headlines) headlines.update();
    }
    var requestFrame;
    if (scheduler) {
      scheduler.subscribe(frame);
      requestFrame = scheduler.request;
    } else {
      requestFrame = function () { window.requestAnimationFrame(frame); };
    }
    window.addEventListener("scroll", requestFrame, { passive: true });
    window.addEventListener("resize", function () {
      viewportH = window.innerHeight;
      measureSiteTop();
      requestFrame();
    }, { passive: true });
    requestFrame();
  });
})();
