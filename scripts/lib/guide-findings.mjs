// Hallazgos: el dato más llamativo de cada estudio, listo para enseñarse en grande en las
// guías y en las fichas («Lo que ha visto la ciencia»). Solo lo lee Node al generar.
//
// Reglas: cada cifra salió de leer el resumen o el texto completo del estudio enlazado; se
// dice en quién se midió; si no hubo grupo de placebo o el estudio probó una mezcla, se dice
// en la misma frase. Se cuenta lo que se vio, nunca lo que la gomita hará. No se cita el
// ensayo de vinagre y peso retirado en 2025 ni revisiones que lo incluyan.
const pubmed = (id) => "https://pubmed.ncbi.nlm.nih.gov/" + id + "/";

const finding = (figure, title, text, source, url) =>
  Object.freeze({ figure, title, text, source: Object.freeze([source, typeof url === "number" ? pubmed(url) : url]) });

export const FINDINGS = Object.freeze({
  // Jengibre y vinagre de manzana
  jengibreInflamacion: finding("29 ensayos", "Menos inflamación medida en la sangre",
    "Con jengibre bajaron la proteína C reactiva y otros dos marcadores de inflamación. El cambio fue más claro en personas con alguna condición de salud.",
    "Rjabi y colaboradores, Inflammopharmacology 2025: jengibre", 41123858),
  jengibreDigestion: finding("12 semanas", "Una digestión más cómoda",
    "De 80 personas con digestión pesada, las que tomaron extracto de jengibre mejoraron más que las de placebo en indigestión, reflujo y estreñimiento.",
    "Baek y colaboradores, Food Funct 2025: jengibre", 40878144),
  jengibreLlenura: finding("126 personas", "Menos llenura e hinchazón",
    "En personas con digestión pesada, cuatro semanas de jengibre con alcachofa redujeron la llenura, la hinchazón y las náuseas más que el placebo.",
    "Giacosa y colaboradores, 2015: jengibre y alcachofa", 25954317),
  jengibreVaciado: finding("13 minutos", "El estómago avanza más rápido",
    "Eso tardó en vaciarse a la mitad con jengibre, frente a 27 con placebo, en 24 personas sanas. Se midió el ritmo, no las molestias.",
    "Wu y colaboradores, Eur J Gastroenterol Hepatol 2008: jengibre", 18403946),
  jengibreHambre: finding("Menos hambre", "Más satisfechos tras el desayuno",
    "En un estudio piloto, 10 hombres con sobrepeso tuvieron menos hambre cuando acompañaron el desayuno con una bebida caliente de jengibre.",
    "Mansour y colaboradores, Metabolism 2012: jengibre", 22538118),
  vinagreGlucosa: finding("Menos azúcar", "La glucosa sube menos al comer",
    "Una revisión de ensayos clínicos vio que tomar vinagre con la comida reduce la subida de glucosa y de insulina.",
    "Shishehbor y colaboradores, Diabetes Res Clin Pract 2017: vinagre", 28292654),
  vinagreColesterol: finding("9 estudios", "Colesterol total más bajo",
    "Al reunirlos, el vinagre de manzana lo bajó unos 6 puntos en promedio, con un cambio más claro en personas con diabetes tipo 2.",
    "Hadi y colaboradores, BMC Complement Med Ther 2021: vinagre de manzana", 34187442),

  // Melatonina
  melatoninaAntes: finding("1683 personas", "Dormirse antes y dormir más",
    "En 19 estudios con personas con problemas de sueño, la melatonina acortó unos 7 minutos el tiempo hasta dormirse y sumó unos 8 de sueño.",
    "Ferracioli-Oda y colaboradores, PLoS One 2013: melatonina", 23691095),
  melatoninaCalidad: finding("23 ensayos", "Un sueño de mejor calidad",
    "Adultos con distintas condiciones de salud puntuaron mejor su sueño con melatonina que con placebo, también quienes tenían trastornos del sueño.",
    "Fatemeh y colaboradores, J Neurol 2022: melatonina", 33417003),
  melatoninaMomento: finding("26 ensayos", "Tomarla con tiempo ayuda más",
    "Con más margen entre la melatonina y la hora de acostarse, las personas se durmieron antes que al dejarla para el último momento.",
    "Cruz-Sanabria y colaboradores, J Pineal Res 2024: melatonina", 38888087),
  melatoninaDia: finding("2666 personas", "Dormirse antes y rendir mejor de día",
    "En una revisión de 2022, la melatonina ayudó a personas con insomnio a dormirse antes y a tener menos sueño durante el día.",
    "NCCIH: trastornos del sueño y enfoques complementarios", "https://www.nccih.nih.gov/health/sleep-disorders-and-complementary-health-approaches"),

  // Ashwagandha, melisa y ginseng
  ashwaEstres: finding("−44 %", "El estrés percibido, casi a la mitad",
    "Eso bajó en 60 días con extracto de ashwagandha; con placebo, un 5,5 %. Participaron 64 adultos con estrés crónico.",
    "Chandrasekhar y colaboradores, Indian J Psychol Med 2012: ashwagandha", 23439798),
  ashwaCortisol: finding("−28 %", "Menos cortisol, la hormona del estrés",
    "En un ensayo de 60 días con adultos con estrés crónico, eso bajó en la sangre con ashwagandha; con placebo, un 8 %.",
    "Chandrasekhar y colaboradores, Indian J Psychol Med 2012: ashwagandha", 23439798),
  ashwaCortisolRevision: finding("1706 personas", "El cortisol baja, ensayo tras ensayo",
    "Una revisión de 2026 reunió 23 ensayos y encontró menos cortisol con ashwagandha que con placebo.",
    "Fornalik y colaboradores, Planta Medica 2026: ashwagandha", 41740946),
  ashwaSueno: finding("400 personas", "También se duerme mejor",
    "Cinco ensayos vieron una mejora pequeña pero clara del sueño, mayor en personas con insomnio y a partir de 8 semanas.",
    "Cheah y colaboradores, PLoS One 2021: ashwagandha", 34559859),
  ashwaCabello: finding("75 días", "Cabello más denso",
    "Adultos con caída del cabello o problemas de piel ganaron más densidad y crecimiento con extracto de ashwagandha que con placebo.",
    "Jillella y colaboradores, Phytother Res 2026: ashwagandha", 41770039),
  ashwaMujer: finding("8 semanas", "Más deseo y satisfacción",
    "De 80 mujeres con poco deseo, las que tomaron ashwagandha mejoraron más que las de placebo en deseo, excitación, orgasmo y satisfacción.",
    "Ajgaonkar y colaboradores, Cureus 2022: ashwagandha", 36447681),
  melisaSueno: finding("87 %", "Dijo dormir mejor",
    "Fue la respuesta de quienes tomaron extracto de melisa, frente al 30 % con placebo, en un ensayo con 30 personas. El sueño profundo aumentó.",
    "Di Pierro y colaboradores, Nutrients 2024: melisa", 39683592),
  melisaCalma: finding("Más calma", "Mejores puntajes de ansiedad y ánimo",
    "Es lo que encontró con melisa, frente al placebo, una revisión de ensayos clínicos. No se vieron efectos adversos graves.",
    "Ghazizadeh y colaboradores, Phytother Res 2021: melisa", 34449930),
  melisaEstres: finding("1 hora", "Más tranquilos bajo presión",
    "Una hora después de una sola toma de melisa, 18 voluntarios sanos se sintieron más calmados en una prueba de estrés que con placebo.",
    "Kennedy y colaboradores, Psychosom Med 2004: melisa", 15272110),
  ginsengFatiga: finding("19 ensayos", "Menos cansancio general",
    "Al reunirlos, el ginseng mostró un efecto pequeño pero favorable sobre el cansancio que no viene de una enfermedad.",
    "Li y colaboradores, J Integr Complement Med 2023: ginseng", 36730693),
  ginsengSanos: finding("4 semanas", "Menos fatiga en adultos sanos",
    "De 52 personas, las que tomaron un extracto de ginseng bajaron más su cansancio que las de placebo en una de las dos escalas usadas.",
    "Lee y colaboradores, J Altern Complement Med 2016: ginseng", 27754709),
  ashwaMente: finding("120 adultos", "Más ánimo, vigor y memoria",
    "Con 8 semanas de ashwagandha, la compañera del ginseng en nuestra fórmula, mejoraron la memoria, la atención y el ánimo más que con placebo.",
    "Kale y colaboradores, J Psychoactive Drugs 2026: ashwagandha", 39498904),

  // Colágeno, coenzima Q10 y biotina
  colagenoPiel: finding("1721 personas", "Piel más hidratada y elástica",
    "En 26 ensayos clínicos, el colágeno hidrolizado mejoró la hidratación y la elasticidad de la piel frente al placebo.",
    "Pu y colaboradores, Nutrients 2023: colágeno", 37432180),
  colagenoVitaminas: finding("72 mujeres", "Mejor con vitaminas C y E y biotina",
    "Una bebida con colágeno, esas vitaminas y zinc mejoró en 12 semanas la hidratación, la elasticidad, la suavidad y la densidad de la piel.",
    "Bolke y colaboradores, Nutrients 2019: colágeno con vitaminas", 31627309),
  colagenoTiempo: finding("12 semanas", "El tiempo que pide tu piel",
    "Una revisión de 2026 confirma que el colágeno mejora la hidratación, la elasticidad y la barrera de la piel. Sobre las arrugas aún faltan datos.",
    "Batool y colaboradores, J Cosmet Dermatol 2026: colágeno", 43047141),
  colagenoUnas: finding("−42 %", "Menos uñas rotas",
    "Es lo que se vio en 25 personas con uñas frágiles tras 24 semanas de colágeno. Además crecieron un 12 % más rápido. No hubo placebo.",
    "Hexsel y colaboradores, J Cosmet Dermatol 2017: colágeno y uñas", 28786550),
  coq10Piel: finding("12 semanas", "Menos arrugas visibles, más suavidad",
    "En un ensayo con 33 personas, quienes tomaron coenzima Q10 tuvieron la piel más suave y menos arrugas que con placebo.",
    "Žmitek y colaboradores, BioFactors 2017: coenzima Q10", 27548886),
  coq10Colageno: finding("34 mujeres", "Con colágeno, una piel más densa",
    "De 40 a 65 años, mejoraron la densidad de la dermis, la suavidad y las arrugas del contorno de los ojos al tomar las dos cosas juntas.",
    "Žmitek y colaboradores, Nutrients 2020: coenzima Q10 y colágeno", 32120787),
  biotinaUnas: finding("9 de cada 10", "Uñas más firmes y duras",
    "Con biotina diaria, mejoraron 41 de las 45 personas con uñas frágiles que se pudieron evaluar, tras unos 5 meses y medio. No hubo placebo.",
    "Floersheim, Z Hautkr 1989: biotina y uñas", 2648686),
  biotinaGrosor: finding("+25 %", "Uñas más gruesas",
    "Un estudio suizo midió ese aumento en uñas frágiles con biotina. En otro grupo de 35 pacientes, 22 mejoraron. No hubo placebo.",
    "Hochman y colaboradores, Cutis 1993: biotina y uñas", 8477615),
  nutrientesCabello: finding("Zinc y biotina", "Si faltan, el cabello lo nota",
    "Y puede volver a crecer cuando tu cuerpo recibe lo que le faltaba, explica la Academia Americana de Dermatología.",
    "Academia Americana de Dermatología: causas de la caída", "https://www.aad.org/public/diseases/hair-loss/causes/18-causes"),
  vitaminaDCabello: finding("23 estudios", "Vitamina D y cabello, muy ligados",
    "Entre 3374 personas con caída del cabello, la falta de vitamina D fue bastante más frecuente que entre quienes no la tenían.",
    "Chen y colaboradores, J Cosmet Dermatol 2024: vitamina D", 38010941),

  // Maca, fenogreco y damiana
  macaHombres: finding("Semana 8", "Más deseo en hombres sanos",
    "Desde esa semana, los hombres que tomaron maca notaron más deseo sexual que los de placebo, en un ensayo de 12 semanas.",
    "Gonzales y colaboradores, Andrologia 2002: maca", 12472620),
  macaMujeres: finding("6 semanas", "Mejor ánimo y vida íntima",
    "En un ensayo con 14 mujeres en la menopausia, con maca bajaron los puntajes de ansiedad, desánimo y dificultades sexuales.",
    "Brooks y colaboradores, Menopause 2008: maca", 18784609),
  fenogrecoSexual: finding("120 hombres", "Más vida sexual en 12 semanas",
    "Hombres sanos de 43 a 70 años que tomaron extracto de fenogreco reportaron relaciones más frecuentes y mejor función sexual que con placebo.",
    "Rao y colaboradores, Aging Male 2016: fenogreco", 26791805),
  fenogrecoLibido: finding("60 hombres", "Más excitación y energía",
    "En 6 semanas, un extracto de fenogreco con minerales mejoró la excitación y el orgasmo, y se sintieron con más energía.",
    "Steels y colaboradores, Phytother Res 2011: fenogreco", 21312304),
  damianaFormula: finding("86 %", "Mejoró su función sexual",
    "Fue el resultado de un estudio piloto con 29 mujeres en la posmenopausia que tomaron una fórmula con damiana y otras plantas. No hubo grupo de placebo.",
    "Palacios y colaboradores, BMC Women's Health 2019: damiana", 31039769)
});

/** Los tres hallazgos de cada ficha de producto. */
const BY_PRODUCT = {
  "hair-nails-forte": ["ashwaCabello", "biotinaUnas", "vitaminaDCabello"],
  "radiant-skin": ["colagenoPiel", "colagenoVitaminas", "coq10Piel"],
  "vinagre-de-manzana": ["jengibreInflamacion", "jengibreDigestion", "vinagreGlucosa"],
  "sleep-vitamins": ["melatoninaAntes", "melatoninaCalidad", "melatoninaMomento"],
  "sexual-booster-women": ["ashwaMujer", "macaMujeres", "damianaFormula"],
  "sexual-booster-men": ["fenogrecoSexual", "macaHombres", "fenogrecoLibido"],
  "anti-stress": ["ashwaEstres", "ashwaCortisol", "melisaSueno"]
};

export const FINDINGS_NOTE =
  "Son resultados de estudios con cada ingrediente, en sus propias dosis y formas. No son una promesa sobre nuestras gomitas: cada persona responde distinto.";

export function findingsByKey(keys) {
  return keys.map((key) => {
    if (!FINDINGS[key]) throw new Error("Hallazgo desconocido: " + key);
    return FINDINGS[key];
  });
}

export function findingsForProduct(id) {
  if (!BY_PRODUCT[id]) throw new Error("Producto sin hallazgos: " + id);
  return findingsByKey(BY_PRODUCT[id]);
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Las tarjetas. `id` da el color de la fórmula a las cifras. */
export function findingsHtml(items, id, indent) {
  return [
    '<ul class="findings" data-product-id="' + id + '">',
    ...items.map((f) =>
      '  <li><span class="findings-figure">' + esc(f.figure) + "</span><strong>" + esc(f.title) + "</strong><p>" + esc(f.text) +
      '</p><a href="' + esc(f.source[1]) + '" target="_blank" rel="noopener noreferrer">Ver el estudio<span class="sr-only">: ' + esc(f.source[0]) + "</span></a></li>"),
    "</ul>",
    '<p class="findings-note">' + esc(FINDINGS_NOTE) + "</p>"
  ].map((line) => indent + line).join("\n");
}

export function findingsMarkdown(items) {
  return [
    ...items.map((f) => "- **" + f.figure + ". " + f.title + ".** " + f.text + " [" + f.source[0] + "](" + f.source[1] + ")"),
    "",
    FINDINGS_NOTE,
    ""
  ];
}
