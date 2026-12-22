// Lectura y escritura del registro de agotados, `CL_OUT_OF_STOCK` en js/products.js.
// Lo usan el comando `npm run stock` (scripts/stock.mjs) y las pruebas. El procedimiento
// completo, para personas y para agentes, está en docs/disponibilidad.md.

const REGISTRY = /const CL_OUT_OF_STOCK = Object\.freeze\(\{[\s\S]*?\}\);/;

/** Devuelve el código de js/products.js con el registro sustituido por `entries`
    (`{ id: { since: "AAAA-MM-DD" } }`), en el orden en que lleguen. */
export function withOutOfStock(source, entries) {
  if (!REGISTRY.test(source)) throw new Error("No se encontró CL_OUT_OF_STOCK en js/products.js");
  const lines = Object.entries(entries).map(
    ([id, { since }]) => "  " + JSON.stringify(id) + ": Object.freeze({ since: " + JSON.stringify(since) + " })"
  );
  const body = lines.length ? "{\n" + lines.join(",\n") + "\n}" : "{}";
  return source.replace(REGISTRY, () => "const CL_OUT_OF_STOCK = Object.freeze(" + body + ");");
}

const normalize = (text) =>
  String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Producto al que se refiere un texto libre: su id, su nombre o un trozo que solo
    encaje con uno. Si encaja con varios o con ninguno, falla: marcar el equivocado
    dejaría sin vender un producto que sí hay. */
export function resolveProduct(products, text) {
  const wanted = normalize(text);
  const labels = (p) => [p.id, p.name, p.short].map(normalize);
  const valid = "Productos: " + products.map((p) => p.id).join(", ") + ".";
  if (!wanted) throw new Error("Falta decir qué producto. " + valid);
  const exact = products.filter((p) => labels(p).includes(wanted));
  const found = exact.length ? exact : products.filter((p) => labels(p).some((label) => label.includes(wanted)));
  if (found.length === 1) return found[0];
  if (!found.length) throw new Error("No hay ningún producto «" + text + "». " + valid);
  throw new Error("«" + text + "» puede ser " + found.map((p) => p.id).join(" o ") + ". Pregunta cuál y usa su id.");
}

export function assertSince(since, today) {
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(since) &&
    !Number.isNaN(Date.parse(since)) && new Date(since).toISOString().slice(0, 10) === since;
  if (!valid) throw new Error("La fecha «" + since + "» no es válida: usa AAAA-MM-DD.");
  if (since > today) throw new Error("La fecha «" + since + "» es futura: marca el producto cuando ya falte.");
  return since;
}
