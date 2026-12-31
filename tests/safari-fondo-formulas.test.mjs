import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const css = fs.readFileSync(new URL("../css/styles.css", import.meta.url), "utf8");

// Safari no repinta un pseudo-elemento que pide con `inherit` una variable registrada sin
// herencia: las siete fórmulas se quedaban con el fondo lila de la primera.
test("los colores de las fórmulas se heredan hasta el pseudo-elemento que los pinta", () => {
  for (const name of ["--fs-bg", "--fs-tint"]) {
    assert.match(css, new RegExp(`@property ${name} \\{[^}]*inherits: true;`), name);
  }
});
