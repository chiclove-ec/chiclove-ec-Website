import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { loadCatalog } from "../scripts/lib/catalog.mjs";
import { resolve } from "node:path";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const mainSource = readFileSync(resolve("js/main.js"), "utf8");

test("initial product grids can be hydrated without clearing existing cards", () => {
  assert.match(mainSource, /function canHydrateGrid\(/);
  assert.match(mainSource, /function hydrateProductCard\(/);
  assert.match(mainSource, /canHydrateGrid\(grid, list\)/);
  assert.doesNotMatch(mainSource, /grid\.textContent = "";[\s\S]{0,180}canHydrateGrid/);
});

test("dynamic product updates still clear and rebuild the grid", () => {
  assert.match(mainSource, /if \(!canHydrateGrid\(grid, list\)\)/);
  assert.match(mainSource, /grid\.textContent = "";/);
});

test("intent prefetch rejects unsafe or irrelevant URLs", () => {
  assert.match(mainSource, /function shouldPrefetchUrl\(/);
  assert.match(mainSource, /rel = "prefetch"/);
  assert.match(mainSource, /saveData/);
});

test("scroll work is coalesced with requestAnimationFrame", () => {
  assert.match(mainSource, /function createScrollScheduler\(/);
  assert.match(mainSource, /requestAnimationFrame\(flush\)/);
});

test("scroll and pending animation writes share a frame, in that order", () => {
  const frames = [];
  const calls = [];
  const schedulerSource = mainSource.slice(
    mainSource.indexOf("function createScrollScheduler("),
    mainSource.indexOf("var clScrollScheduler ="),
  );
  const scheduler = runInNewContext(schedulerSource + "\ncreateScrollScheduler()", {
    window: { requestAnimationFrame: (callback) => frames.push(callback) },
  });
  scheduler.subscribe((time) => calls.push(["scroll", time]));
  scheduler.requestAnimation((time) => {
    calls.push(["animation", time]);
    scheduler.requestAnimation((nextTime) => calls.push(["animation", nextTime]));
  });
  scheduler.request();
  scheduler.request();

  assert.equal(frames.length, 1);
  frames.shift()(16);
  assert.deepEqual(calls, [["scroll", 16], ["animation", 16]]);
  assert.equal(frames.length, 1);
  frames.shift()(32);
  assert.deepEqual(calls, [["scroll", 16], ["animation", 16], ["animation", 32]]);
  assert.equal(frames.length, 0);
});

test("the hydration contract compares product order, limit, and exclusion", () => {
  assert.match(mainSource, /function expectedGridProductIds\(grid\)/);
  assert.match(mainSource, /data-hydrated-card/);
  assert.match(mainSource, /data-analytics-item/);
});

test("hydration preserves the seven-card grid layout state", () => {
  assert.match(mainSource, /grid\.classList\.toggle\("is-seven", list\.length === 7\);[\s\S]{0,220}if \(!canHydrateGrid\(grid, list\)\)/);
});

test("prefetch only accepts same-origin document links", () => {
  assert.match(mainSource, /url\.origin !== window\.location\.origin/);
  assert.match(mainSource, /download/);
  assert.match(mainSource, /hash/);
});

test("lazy images only accept same-origin assets", () => {
  assert.match(mainSource, /function safeLazyImageUrl\(/);
  assert.match(mainSource, /url\.protocol !== window\.location\.protocol/);
  assert.match(mainSource, /url\.origin !== window\.location\.origin/);
  assert.match(mainSource, /assets\/img\//);
  assert.match(mainSource, /image\.src = safeSource;/);
  assert.doesNotMatch(mainSource, /image\.src = source;/);
});

test("header navigation uses the scheduler rather than a raw scroll callback", () => {
  assert.match(mainSource, /createScrollScheduler/);
  assert.doesNotMatch(mainSource, /window\.addEventListener\("scroll", onScroll/);
});

test("safeLazyImageSrcset and shouldPrefetchUrl enforce strict token and credential guards", () => {
  assert.match(mainSource, /url\.username \|\| url\.password/);
  assert.match(mainSource, /safeDescriptors/);
  assert.match(mainSource, /MAX_CART_LINES/);
});

test("la portada no fuerza siete descargas de frascos al inicio", () => {
  const story = readFileSync(new URL("../js/story.js", import.meta.url), "utf8");
  const formulas = story.slice(story.indexOf("function sceneFor"), story.indexOf("function currentProduct"));
  assert.match(formulas, /image\.loading = "lazy";\s*image\.src = product\.splashSmall/);
  assert.doesNotMatch(formulas, /\.loading = "eager"/);
});

test("toda foto con versiones declara su tamaño antes: si no, se descarga la grande", () => {
  let found = 0;
  for (const file of ["js/main.js", "js/product-page.js", "js/story.js"]) {
    const source = readFileSync(resolve(file), "utf8");
    for (const match of source.matchAll(/(\w+)\.srcset = (?!group\.imageNarrow)/g)) { // esa es una sola foto
      // Dentro de la misma preparación: las pocas líneas anteriores.
      const before = source.slice(Math.max(0, match.index - 320), match.index);
      assert.ok(before.includes(`${match[1]}.sizes = `), `${file}: ${match[0]}`);
      found += 1;
    }
  }
  assert.ok(found >= 5);
});

test("los filtros de la tienda ya vienen en el HTML y la rejilla no baja al cargar", () => {
  const store = readFileSync(new URL("../tienda.html", import.meta.url), "utf8");
  const bar = store.match(/<div class="chips" data-chips [^>]*>([\s\S]*?)<\/div>/)[1];
  const chips = [...bar.matchAll(/data-analytics-filter="([^"]+)" aria-pressed="(true|false)">([^<]+)</g)]
    .map(([, id, pressed, label]) => [id, pressed, label]);
  assert.deepEqual(chips, Array.from(loadCatalog().CL_GOALS, (goal, i) => [goal.id, String(i === 0), goal.label]));
  assert.doesNotMatch(mainSource, /bar\.appendChild/);
});

test("las escenas fijadas se leen quietas con el celular acostado y vuelven al enderezarlo", () => {
  const story = readFileSync(resolve("js/story.js"), "utf8");
  assert.equal(story.match(/followRotation\(function/g).length, 2, "portada y ficha");
  assert.match(story, /matchMedia\("\(orientation: landscape\)"\)/);
  assert.equal(story.match(/if \(still\) return;/g).length, 2, "quieta, la escena no sigue el scroll");
});
