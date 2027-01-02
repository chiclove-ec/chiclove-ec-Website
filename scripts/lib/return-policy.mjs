import { pagePath } from "./site-config.mjs";

/* Devoluciones y envíos según la Ley Orgánica de Defensa del Consumidor (LODC):
   - Art. 45: devolución o cambio «dentro del término de quince (15) días posteriores a
     la recepción», si la naturaleza del bien lo permite y está en el mismo estado en que
     se recibió; sin notas de crédito por el valor pagado. «Término» son días hábiles.
   - Arts. 20 y 71: un producto defectuoso se repone o se reembolsa, a elección del
     consumidor, en no más de treinta días, aunque ya esté abierto.
   - Art. 43: ninguna cláusula puede limitar esos derechos.
   El JSON-LD declara 15 días: los 15 hábiles son siempre al menos 15 naturales, así que
   el dato estructurado nunca promete más de lo que la tienda da.
   Los términos de compra dicen el resto: en una devolución voluntaria el envío lo paga el
   cliente y su costo depende de la zona (por eso no se declara ningún importe), y se devuelve
   el valor pagado o se cambia por otra fórmula. */
export function returnPolicy({ base, returnDays }) {
  return {
    "@type": "MerchantReturnPolicy",
    "@id": base + "#returns",
    applicableCountry: "EC",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: returnDays,
    returnMethod: "https://schema.org/ReturnByMail",
    itemCondition: "https://schema.org/NewCondition",
    itemDefectReturnFees: "https://schema.org/FreeReturn",
    returnPolicyCountry: "EC",
    customerRemorseReturnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
    refundType: ["https://schema.org/FullRefund", "https://schema.org/ExchangeRefund"],
    merchantReturnLink: base + pagePath("terms.html") + "#devoluciones"
  };
}

/* Las mismas reglas en frases cortas para los artefactos generados. */
export function returnsRuleEs(returnDays) {
  return "devolución o cambio dentro de los " + returnDays + " días hábiles posteriores a recibir " +
    "el pedido, con el producto sin abrir (precinto, plástico y etiquetas intactos)";
}

export const RETURNS_OPENED_ES =
  "Un frasco abierto ya no admite devolución por higiene y seguridad, salvo que llegue dañado, " +
  "incompleto, diferente al pedido o con un defecto: entonces se repone o se reembolsa sin costo " +
  "para el cliente.";

export const SHIPPING_ZONE_ES =
  "El costo y el plazo de entrega dependen de la zona o sector de destino: se calculan con el " +
  "operador logístico para la dirección exacta y se confirman por WhatsApp antes del pago.";
