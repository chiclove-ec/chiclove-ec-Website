import { pagePath } from "./site-config.mjs";

export function returnPolicy({ base, returnDays }) {
  return {
    "@type": "MerchantReturnPolicy",
    "@id": base + "#returns",
    applicableCountry: "EC",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: returnDays,
    merchantReturnLink: base + pagePath("terms.html") + "#devoluciones"
  };
}
