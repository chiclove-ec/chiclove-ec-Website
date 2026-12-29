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

export const NUTRIENT_SOURCE = Object.freeze([
  "Funciones de vitaminas y minerales, Reglamento (UE) 432/2012, anexo",
  "https://eur-lex.europa.eu/legal-content/ES/TXT/HTML/?uri=CELEX%3A02012R0432-20250820"
]);

export const FINDINGS = Object.freeze({
  vitaminaCPiel: finding("Vitamina C", "Formación de colágeno",
    "La vitamina C participa en la formación normal de colágeno, una proteína que da estructura a la piel.",
    ...NUTRIENT_SOURCE),
  biotinaPiel: finding("Biotina", "Cuidado de la piel",
    "La biotina es una vitamina del grupo B que contribuye al mantenimiento de la piel y del cabello en condiciones normales.",
    ...NUTRIENT_SOURCE),
  zincUnas: finding("Zinc", "Cuidado de las uñas",
    "El zinc participa en la síntesis normal de proteínas y contribuye al mantenimiento de las uñas en condiciones normales.",
    ...NUTRIENT_SOURCE),
  zincHombres: finding("Zinc", "Función del zinc",
    "El zinc contribuye al mantenimiento de niveles normales de testosterona en la sangre.",
    ...NUTRIENT_SOURCE),

  // Jengibre y vinagre de manzana
  jengibreInflamacion: finding("29 ensayos", "Marcadores estudiados con jengibre",
    "Con jengibre bajaron la proteína C reactiva y otros dos marcadores de inflamación. El cambio fue más claro en personas con alguna condición de salud.",
    "Rjabi y colaboradores, Inflammopharmacology 2025: jengibre", 41123858),
  jengibreDigestion: finding("12 semanas", "Jengibre y digestión",
    "De 80 personas con digestión pesada, las que tomaron extracto de jengibre mejoraron más que las de placebo en indigestión, reflujo y estreñimiento.",
    "Baek y colaboradores, Food Funct 2025: jengibre", 40878144),
  jengibreLlenura: finding("126 personas", "Jengibre con alcachofa",
    "En personas con digestión pesada, cuatro semanas de jengibre con alcachofa redujeron la llenura, la hinchazón y las náuseas más que el placebo.",
    "Giacosa y colaboradores, 2015: jengibre y alcachofa", 25954317),
  jengibreVaciado: finding("13 minutos", "Tiempo de vaciamiento gástrico",
    "Eso tardó en vaciarse a la mitad con jengibre, frente a 27 con placebo, en 24 personas sanas. Se midió el ritmo, no las molestias.",
    "Wu y colaboradores, Eur J Gastroenterol Hepatol 2008: jengibre", 18403946),
  jengibreHambre: finding("10 personas", "Saciedad tras el desayuno",
    "En un estudio piloto, 10 hombres con sobrepeso tuvieron menos hambre cuando acompañaron el desayuno con una bebida caliente de jengibre.",
    "Mansour y colaboradores, Metabolism 2012: jengibre", 22538118),
  vinagreGlucosa: finding("Vinagre", "Respuesta después de comer",
    "En una revisión de ensayos se observó un menor aumento de glucosa e insulina en las comidas acompañadas de vinagre.",
    "Shishehbor y colaboradores, Diabetes Res Clin Pract 2017: vinagre", 28292654),
  vinagreColesterol: finding("9 estudios", "Vinagre de manzana y colesterol",
    "Una revisión encontró una reducción promedio del colesterol total con vinagre de manzana. La magnitud del cambio varió según la población estudiada.",
    "Hadi y colaboradores, BMC Complement Med Ther 2021: vinagre de manzana", 34187442),

  // Melatonina
  melatoninaAntes: finding("1683 personas", "Tiempo para conciliar el sueño",
    "En 19 estudios con personas con problemas de sueño, la melatonina acortó unos 7 minutos el tiempo hasta dormirse y sumó unos 8 de sueño.",
    "Ferracioli-Oda y colaboradores, PLoS One 2013: melatonina", 23691095),
  melatoninaCalidad: finding("23 ensayos", "Calidad del sueño percibida",
    "Adultos con distintas condiciones de salud puntuaron mejor su sueño con melatonina que con placebo, también quienes tenían trastornos del sueño.",
    "Fatemeh y colaboradores, J Neurol 2022: melatonina", 33417003),
  melatoninaMomento: finding("26 ensayos", "El horario de la toma",
    "Con más margen entre la melatonina y la hora de acostarse, las personas se durmieron antes que al dejarla para el último momento.",
    "Cruz-Sanabria y colaboradores, J Pineal Res 2024: melatonina", 38888087),
  melatoninaDia: finding("2666 personas", "Descanso y somnolencia diurna",
    "En una revisión de 2022, la melatonina ayudó a personas con insomnio a dormirse antes y a tener menos sueño durante el día.",
    "NCCIH: trastornos del sueño y enfoques complementarios", "https://www.nccih.nih.gov/health/sleep-disorders-and-complementary-health-approaches"),

  // Ashwagandha, melisa y ginseng
  ashwaEstres: finding("64 adultos", "Estrés percibido",
    "Tras 60 días, el puntaje de estrés percibido bajó un 44 % en el grupo que recibió extracto de ashwagandha y un 5,5 % con placebo.",
    "Chandrasekhar y colaboradores, Indian J Psychol Med 2012: ashwagandha", 23439798),
  ashwaCortisol: finding("60 días", "Cortisol en sangre",
    "En adultos con estrés crónico, el cortisol bajó en promedio un 28 % con el extracto de ashwagandha estudiado y un 8 % con placebo.",
    "Chandrasekhar y colaboradores, Indian J Psychol Med 2012: ashwagandha", 23439798),
  ashwaCortisolRevision: finding("1706 personas", "Cortisol y ashwagandha",
    "Una revisión de 2026 reunió 23 ensayos y encontró menos cortisol con ashwagandha que con placebo.",
    "Fornalik y colaboradores, Planta Medica 2026: ashwagandha", 41740946),
  ashwaSueno: finding("400 personas", "Calidad del descanso",
    "Cinco ensayos vieron una mejora pequeña pero clara del sueño, mayor en personas con insomnio y a partir de 8 semanas.",
    "Cheah y colaboradores, PLoS One 2021: ashwagandha", 34559859),
  ashwaCabello: finding("75 días", "Densidad del cabello",
    "Adultos con caída del cabello o problemas de piel ganaron más densidad y crecimiento con extracto de ashwagandha que con placebo.",
    "Jillella y colaboradores, Phytother Res 2026: ashwagandha", 41770039),
  ashwaMujer: finding("8 semanas", "Bienestar íntimo en mujeres",
    "De 80 mujeres con poco deseo, las que tomaron ashwagandha mejoraron más que las de placebo en deseo, excitación, orgasmo y satisfacción.",
    "Ajgaonkar y colaboradores, Cureus 2022: ashwagandha", 36447681),
  melisaSueno: finding("30 personas", "Melisa y calidad del sueño",
    "En este ensayo, el 87 % de participantes con extracto de melisa informó que dormía mejor, frente al 30 % con placebo.",
    "Di Pierro y colaboradores, Nutrients 2024: melisa", 39683592),
  melisaCalma: finding("Melisa", "Estado de ánimo",
    "Una revisión de ensayos encontró cambios favorables con extractos de melisa frente al placebo en cuestionarios de ansiedad y estado de ánimo.",
    "Ghazizadeh y colaboradores, Phytother Res 2021: melisa", 34449930),
  melisaEstres: finding("18 personas", "Calma ante una tarea exigente",
    "Una hora después de una sola toma de melisa, 18 voluntarios sanos se sintieron más calmados en una prueba de estrés que con placebo.",
    "Kennedy y colaboradores, Psychosom Med 2004: melisa", 15272110),
  ginsengFatiga: finding("19 ensayos", "Fatiga general y ginseng",
    "Al reunirlos, el ginseng mostró un efecto pequeño pero favorable sobre el cansancio que no viene de una enfermedad.",
    "Li y colaboradores, J Integr Complement Med 2023: ginseng", 36730693),
  ginsengSanos: finding("4 semanas", "Fatiga en adultos sanos",
    "De 52 personas, las que tomaron un extracto de ginseng bajaron más su cansancio que las de placebo en una de las dos escalas usadas.",
    "Lee y colaboradores, J Altern Complement Med 2016: ginseng", 27754709),
  ashwaMente: finding("120 adultos", "Ánimo y atención",
    "Con 8 semanas de ashwagandha, la compañera del ginseng en nuestra fórmula, mejoraron la memoria, la atención y el ánimo más que con placebo.",
    "Kale y colaboradores, J Psychoactive Drugs 2026: ashwagandha", 39498904),

  // Colágeno, coenzima Q10 y biotina
  colagenoPiel: finding("1721 personas", "Hidratación y elasticidad",
    "Una revisión de 26 ensayos con colágeno hidrolizado observó mejoras promedio en estas dos medidas. Los resultados varían según el diseño del estudio.",
    "Pu y colaboradores, Nutrients 2023: colágeno", 37432180),
  colagenoVitaminas: finding("72 mujeres", "Una bebida con varios nutrientes",
    "En un ensayo de 12 semanas, las participantes que tomaron una bebida con colágeno, vitaminas C y E, biotina y zinc mostraron mejoras en hidratación.",
    "Bolke y colaboradores, Nutrients 2019: colágeno con vitaminas", 31627309),
  colagenoTiempo: finding("Colágeno", "La barrera de la piel",
    "Una revisión de estudios sobre colágeno oral encontró cambios favorables en la hidratación y la pérdida de agua a través de la piel.",
    "Batool y colaboradores, J Cosmet Dermatol 2026: colágeno", 43047141),
  colagenoUnas: finding("25 personas", "Colágeno y uñas frágiles",
    "En un estudio de 24 semanas sin placebo se registraron menos roturas de uñas que al inicio entre quienes tomaron los péptidos de colágeno estudiados.",
    "Hexsel y colaboradores, J Cosmet Dermatol 2017: colágeno y uñas", 28786550),
  coq10Piel: finding("12 semanas", "Textura de la piel y coenzima Q10",
    "En un ensayo con 33 personas, quienes tomaron coenzima Q10 tuvieron la piel más suave y menos arrugas que con placebo.",
    "Žmitek y colaboradores, BioFactors 2017: coenzima Q10", 27548886),
  coq10Colageno: finding("34 mujeres", "Coenzima Q10 con colágeno",
    "De 40 a 65 años, mejoraron la densidad de la dermis, la suavidad y las arrugas del contorno de los ojos al tomar las dos cosas juntas.",
    "Žmitek y colaboradores, Nutrients 2020: coenzima Q10 y colágeno", 32120787),
  biotinaUnas: finding("45 personas", "Biotina y uñas frágiles",
    "Con biotina diaria, mejoraron 41 de las 45 personas con uñas frágiles que se pudieron evaluar, tras unos 5 meses y medio. No hubo placebo.",
    "Floersheim, Z Hautkr 1989: biotina y uñas", 2648686),
  biotinaGrosor: finding("35 personas", "Seguimiento de uñas frágiles",
    "En una serie sin placebo, 22 personas con uñas frágiles informaron mejoras mientras tomaban biotina.",
    "Hochman y colaboradores, Cutis 1993: biotina y uñas", 8477615),
  nutrientesCabello: finding("Zinc y biotina", "Mantenimiento normal del cabello",
    "Ambos nutrientes contribuyen al mantenimiento normal del cabello. El zinc también contribuye al mantenimiento de las uñas.",
    ...NUTRIENT_SOURCE),
  vitaminaDCabello: finding("23 estudios", "Vitamina D y salud capilar",
    "Entre 3374 personas con caída del cabello, la falta de vitamina D fue bastante más frecuente que entre quienes no la tenían.",
    "Chen y colaboradores, J Cosmet Dermatol 2024: vitamina D", 38010941),

  // Maca, fenogreco y damiana
  macaHombres: finding("12 semanas", "Maca en hombres adultos",
    "En un ensayo de 12 semanas, los hombres del grupo que tomó maca informaron más deseo que los del grupo de placebo desde la octava semana.",
    "Gonzales y colaboradores, Andrologia 2002: maca", 12472620),
  macaMujeres: finding("6 semanas", "Maca durante la menopausia",
    "En un ensayo con 14 mujeres en la menopausia, con maca bajaron los puntajes de ansiedad, desánimo y dificultades sexuales.",
    "Brooks y colaboradores, Menopause 2008: maca", 18784609),
  fenogrecoSexual: finding("120 hombres", "Función sexual en hombres adultos",
    "Hombres sanos de 43 a 70 años que tomaron extracto de fenogreco reportaron relaciones más frecuentes y mejor función sexual que con placebo.",
    "Rao y colaboradores, Aging Male 2016: fenogreco", 26791805),
  fenogrecoLibido: finding("60 hombres", "Fenogreco con minerales",
    "En 6 semanas, un extracto de fenogreco con minerales mejoró la excitación y el orgasmo, y se sintieron con más energía.",
    "Steels y colaboradores, Phytother Res 2011: fenogreco", 21312304),
  damianaFormula: finding("29 mujeres", "Una mezcla con damiana",
    "En un estudio piloto sin placebo, el 86 % de las participantes en la posmenopausia informó mejoras con una mezcla de damiana y otras plantas.",
    "Palacios y colaboradores, BMC Women's Health 2019: damiana", 31039769)
});

/** Los tres hallazgos de cada ficha de producto. */
const BY_PRODUCT = {
  "hair-nails-forte": ["nutrientesCabello", "biotinaUnas", "ashwaCabello"],
  "radiant-skin": ["vitaminaCPiel", "biotinaPiel", "coq10Piel"],
  "vinagre-de-manzana": ["jengibreDigestion", "jengibreLlenura", "vinagreGlucosa"],
  "sleep-vitamins": ["melatoninaAntes", "melatoninaCalidad", "melatoninaMomento"],
  "sexual-booster-women": ["ashwaMujer", "macaMujeres", "damianaFormula"],
  "sexual-booster-men": ["zincHombres", "fenogrecoSexual", "macaHombres"],
  "anti-stress": ["ashwaEstres", "ashwaCortisol", "melisaSueno"]
};

export const FINDINGS_NOTE =
  "La evidencia se refiere a los ingredientes y las preparaciones estudiadas. Los resultados pueden variar según la dosis, la fórmula y la persona.";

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
      '</p><a href="' + esc(f.source[1]) + '" target="_blank" rel="noopener noreferrer">Ver la fuente<span class="sr-only">: ' + esc(f.source[0]) + "</span></a></li>"),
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
