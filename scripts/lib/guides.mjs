// Contenido de las guías (/guias y una página por activo). Solo lo lee Node al generar.
//
// Son las páginas que responden a las búsquedas informativas («gomitas de melatonina cómo
// tomar», «vinagre de manzana en gomitas para qué sirve»). Reglas de redacción:
//   - Cada afirmación de salud tiene su fuente en `sources` (abiertas y comprobadas en
//     la fecha de `reviewed`). Sin fuente, no se escribe.
//   - Decir lo que NO está demostrado es parte del contenido.
//   - ARCSA (art. 46 de la resolución ARCSA-DE-028-2016-YMIH) prohíbe prometer alivio,
//     tratamiento o curación: se describe la evidencia, no se promete nada.
//   - Nunca un precio escrito: los precios salen del catálogo al generar.
export const GUIDES_PUBLISHED = "2026-12-22";
const REVIEWED = "2026-12-22";
const REVIEWED_LABEL = "22 de diciembre de 2026";

export const GUIDES_HUB = Object.freeze({
  slug: "guias",
  title: "Guías de gomitas de vitaminas en Ecuador",
  h1: "Guías de gomitas de vitaminas",
  description:
    "Cortisol, sueño, caída del cabello, colágeno, vinagre de manzana, ashwagandha y maca: qué dice la evidencia y qué no, con fuentes. Para leer antes de comprar.",
  intro:
    "Antes de comprar, conviene saber qué hace cada activo, qué no está demostrado y cuándo consultar a un médico. Estas guías lo explican con sus fuentes."
});

const SUPPLEMENT_SOURCE = [
  "NCCIH: uso adecuado de los suplementos dietéticos",
  "https://www.nccih.nih.gov/health/espanol/uso-adecuado-de-los-suplementos-dieteticos"
];

const base = (guide) =>
  Object.freeze({ published: GUIDES_PUBLISHED, reviewed: REVIEWED, reviewedLabel: REVIEWED_LABEL, ...guide });

// Segunda tanda: temas que están en tendencia y que tocan una de nuestras fórmulas.
const added = (guide) =>
  base({ published: "2026-12-23", reviewed: "2026-12-23", reviewedLabel: "23 de diciembre de 2026", ...guide });

export const GUIDES = Object.freeze([
  base({
    slug: "melatonina-en-gomitas",
    crumb: "Melatonina en gomitas",
    title: "Gomitas de melatonina: para qué sirven y cómo tomarlas",
    h1: "Gomitas de melatonina: para qué sirven y cómo tomarlas",
    linkText: "Guía: cómo tomar las gomitas de melatonina",
    summary: "Cuándo ayudan a conciliar el sueño, qué no está demostrado y quién debe evitarlas.",
    description:
      "Para qué sirven las gomitas de melatonina, cuándo tomarlas, efectos secundarios, quién debe evitarlas y cuánto cuestan en Ecuador. Con fuentes médicas.",
    intro:
      "La melatonina es la hormona que el cuerpo produce al anochecer para regular el ciclo de sueño. En gomitas se toma antes de dormir, pero no sirve para todos los problemas de sueño.",
    products: ["sleep-vitamins"],
    keywords: ["gomitas de melatonina", "melatonina para dormir", "melatonina efectos secundarios", "cómo tomar melatonina", "gomitas para dormir"],
    actives: ["Melatonina"],
    sections: [
      {
        h: "Para qué puede servir",
        p: [
          "Según [MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/940.html), es probablemente eficaz para conciliar el sueño en el síndrome de fase de sueño retrasada (quienes se duermen muy tarde aunque quieran dormir antes) y para algunos síntomas del desfase horario.",
          "Para el insomnio crónico no hay evidencia suficiente. En ese caso [el NCCIH](https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know) indica que se prueba primero la terapia cognitivo-conductual para el insomnio."
        ]
      },
      {
        h: "Cómo se toman",
        p: [
          "El mejor momento depende de lo que te pasa, así que consulta con un profesional si tu sueño no mejora. Como regla práctica, se toman antes de acostarse y nunca se supera la dosis de la etiqueta.",
          "Después de tomarla no conduzcas ni manejes maquinaria: MedlinePlus recomienda no hacerlo durante 4 a 5 horas."
        ]
      },
      {
        h: "Efectos secundarios y quién debe evitarlas",
        p: ["Puede causar dolor de cabeza, somnolencia, mareo y náuseas. El uso a corto plazo parece seguro en la mayoría de los adultos; a largo plazo hay menos certeza."],
        ul: [
          "No se recomienda en el embarazo ni la lactancia.",
          "Consulta antes si tomas anticoagulantes, sedantes, anticonvulsivos, inmunosupresores o medicación para la diabetes o la presión.",
          "En niños, solo por indicación médica: habla con el pediatra, según recuerda [HealthyChildren](https://www.healthychildren.org/spanish/healthy-living/sleep/paginas/melatonin-and-childrens-sleep.aspx).",
          "En personas mayores puede durar más y dejar somnolencia durante el día."
        ]
      },
      {
        h: "Cómo elegir una gomita de melatonina",
        p: [
          "Lee la etiqueta completa. El NCCIH cita un estudio de 2023 en el que 22 de 25 gomitas de melatonina analizadas tenían una cantidad distinta a la declarada, así que conviene comprar a un vendedor identificado y guardar el frasco lejos de los niños."
        ]
      }
    ],
    faq: [
      ["¿Las gomitas de melatonina causan dependencia?", "Las fuentes consultadas indican que el uso a corto plazo parece seguro, pero no hay certeza sobre el uso prolongado. Si las necesitas todas las noches, consulta a un médico."],
      ["¿Puedo tomarlas si estoy embarazada?", "No se recomienda durante el embarazo ni la lactancia."],
      ["¿Qué tan rápido hacen efecto?", "Depende de la persona y de la causa del mal sueño. No hay un plazo garantizado."]
    ],
    sources: [
      ["MedlinePlus: melatonina", "https://medlineplus.gov/spanish/druginfo/natural/940.html"],
      ["NCCIH: Melatonin, what you need to know", "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know"],
      ["HealthyChildren (AAP): melatonina y sueño infantil", "https://www.healthychildren.org/spanish/healthy-living/sleep/paginas/melatonin-and-childrens-sleep.aspx"],
      SUPPLEMENT_SOURCE
    ]
  }),
  base({
    slug: "vinagre-de-manzana-en-gomitas",
    crumb: "Vinagre de manzana en gomitas",
    title: "Vinagre de manzana en gomitas: para qué sirve",
    h1: "Vinagre de manzana en gomitas: para qué sirve y qué no hace",
    linkText: "Guía: qué hace el vinagre de manzana en gomitas",
    summary: "Qué está estudiado, por qué no adelgaza por sí solo y quién debe consultar.",
    description:
      "Gomitas de vinagre de manzana: qué dice la evidencia sobre la digestión, el azúcar y el peso, precauciones y precio en Ecuador. Con fuentes médicas.",
    intro:
      "Las gomitas de vinagre de manzana son populares porque evitan el sabor ácido del vinagre líquido. Lo que se sabe de ellas es más modesto de lo que promete mucha publicidad.",
    products: ["vinagre-de-manzana"],
    keywords: ["gomitas de vinagre de manzana", "vinagre de manzana para qué sirve", "gomitas ACV", "vinagre de manzana efectos secundarios"],
    actives: ["Vinagre de manzana"],
    sections: [
      {
        h: "Qué dice la evidencia",
        p: [
          "[MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/816.html) señala que el vinagre de sidra de manzana podría ayudar a reducir el azúcar en la sangre después de comer. No hay buena evidencia para usarlo contra la diabetes ni para bajar de peso.",
          "Los estudios se hicieron sobre todo con vinagre líquido y no se pueden trasladar sin más a las gomitas, que no siempre aportan la misma cantidad."
        ]
      },
      {
        h: "¿Sirven para bajar de peso?",
        p: ["No por sí solas. Una gomita no reemplaza una alimentación equilibrada ni la actividad física, y no hay buena evidencia de que el vinagre de manzana adelgace. El estudio más citado fue retirado: lo contamos en [vinagre de manzana para bajar de peso](vinagre-de-manzana-para-bajar-de-peso)."]
      },
      {
        h: "Efectos secundarios y precauciones",
        ul: [
          "Puede bajar el potasio, sobre todo en grandes cantidades y uso prolongado. No lo uses si tu potasio ya es bajo.",
          "Consulta antes si tomas insulina u otra medicación para la diabetes, diuréticos o digoxina.",
          "Si tienes reflujo o gastritis activa, pregunta primero a tu médico.",
          "La acidez del vinagre puede desgastar el esmalte; un dentista lo explica en [The Conversation](https://theconversation.com/apple-cider-vinegar-is-drinking-this-popular-home-remedy-bad-for-your-teeth-a-dentist-explains-197297). No superes la dosis."
        ]
      }
    ],
    faq: [
      ["¿Las gomitas de vinagre de manzana adelgazan?", "No hay buena evidencia de que el vinagre de manzana sirva para bajar de peso."],
      ["¿Puedo tomarlas si tengo diabetes?", "Consulta primero: el vinagre puede interactuar con la insulina y los antidiabéticos."],
      ["¿Son mejores que el vinagre líquido?", "Son más cómodas y sin sabor fuerte, pero no está demostrado que funcionen mejor."]
    ],
    sources: [
      ["MedlinePlus: vinagre de sidra de manzana", "https://medlineplus.gov/spanish/druginfo/natural/816.html"],
      ["The Conversation: vinagre de manzana y dientes", "https://theconversation.com/apple-cider-vinegar-is-drinking-this-popular-home-remedy-bad-for-your-teeth-a-dentist-explains-197297"],
      SUPPLEMENT_SOURCE
    ]
  }),
  base({
    slug: "gomitas-para-cabello-y-unas",
    crumb: "Gomitas para cabello y uñas",
    title: "Gomitas para el cabello y las uñas: ¿sirve la biotina?",
    h1: "Gomitas para el cabello y las uñas: ¿sirve la biotina?",
    linkText: "Guía: lo que la biotina puede y no puede hacer por tu cabello",
    summary: "Biotina, zinc y ácido fólico: qué hacen y por qué no resuelven toda caída.",
    description:
      "¿Las gomitas de biotina frenan la caída del cabello? Qué dice la evidencia, cómo afectan los análisis de sangre y cuánto cuestan en Ecuador.",
    intro:
      "La biotina es el ingrediente estrella de las gomitas para cabello y uñas. Ayuda cuando falta en la dieta, pero no está demostrado que mejore el cabello de quien no tiene esa carencia.",
    products: ["hair-nails-forte"],
    keywords: ["gomitas para el cabello", "gomitas de biotina", "biotina para el cabello", "vitaminas para las uñas", "uñas quebradizas"],
    actives: ["Biotina", "Zinc", "Ácido fólico"],
    sections: [
      {
        h: "Qué hace la biotina",
        p: [
          "Según [MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/313.html), la falta de biotina puede causar adelgazamiento del cabello, pero no hay buena evidencia de que los suplementos ayuden contra la caída o las uñas quebradizas. El cuerpo necesita muy poca cada día."
        ]
      },
      {
        h: "Zinc y ácido fólico",
        p: [
          "La falta de [zinc](https://medlineplus.gov/spanish/ency/article/002416.htm) puede causar caída del cabello. Su exceso provoca molestias digestivas y, a largo plazo, puede causar falta de cobre.",
          "El [ácido fólico](https://medlineplus.gov/spanish/ency/article/002408.htm) es importante antes y durante el embarazo, y en esa etapa la dosis debe indicarla un profesional. No superes el límite diario sin indicación médica."
        ]
      },
      {
        h: "Avisa antes de un análisis de sangre",
        p: [
          "La biotina puede alterar resultados de laboratorio. La [FDA](https://www.fda.gov/medical-devices/in-vitro-diagnostics/biotin-interference-troponin-lab-tests-assays-subject-biotin-interference) advierte que puede dar valores falsamente bajos de troponina, una prueba que se usa ante problemas del corazón. Di al médico y al laboratorio que tomas biotina."
        ]
      },
      {
        h: "Cuándo ir al dermatólogo",
        p: ["Una caída intensa, repentina o en placas puede deberse a la tiroides, la anemia o la alopecia areata. Eso necesita diagnóstico, no un suplemento. Mira las causas más frecuentes en [vitaminas para la caída del cabello](vitaminas-para-la-caida-del-cabello)."]
      }
    ],
    faq: [
      ["¿En cuánto tiempo crece el cabello con biotina?", "No hay un plazo garantizado y la evidencia no muestra que la biotina haga crecer el cabello de quien no tiene carencia."],
      ["¿Las gomitas para cabello sirven para las uñas?", "La evidencia para las uñas quebradizas también es limitada."],
      ["¿Puedo tomarlas junto a otro multivitamínico?", "Revisa las etiquetas para no sumar el mismo activo dos veces, sobre todo zinc, ácido fólico y vitaminas A y D."]
    ],
    sources: [
      ["MedlinePlus: biotina", "https://medlineplus.gov/spanish/druginfo/natural/313.html"],
      ["FDA: biotina y pruebas de troponina", "https://www.fda.gov/medical-devices/in-vitro-diagnostics/biotin-interference-troponin-lab-tests-assays-subject-biotin-interference"],
      ["MedlinePlus: zinc en la dieta", "https://medlineplus.gov/spanish/ency/article/002416.htm"],
      ["MedlinePlus: ácido fólico", "https://medlineplus.gov/spanish/ency/article/002408.htm"],
      SUPPLEMENT_SOURCE
    ]
  }),
  base({
    slug: "colageno-en-gomitas",
    crumb: "Colágeno en gomitas",
    title: "Colágeno en gomitas: ¿funciona para la piel?",
    h1: "Colágeno en gomitas: ¿funciona para la piel?",
    linkText: "Guía: qué se sabe del colágeno para la piel",
    summary: "Una evidencia debatida sobre hidratación y arrugas, explicada sin exagerar.",
    description:
      "Gomitas de colágeno para la piel: qué dice la evidencia sobre hidratación y arrugas, la coenzima Q10, precauciones y precio en Ecuador.",
    intro:
      "El colágeno da estructura y firmeza a la piel. Tomarlo en gomitas es cómodo, pero la ciencia todavía discute cuánto cambia la piel.",
    products: ["radiant-skin"],
    keywords: ["gomitas de colágeno", "colágeno hidrolizado", "péptidos de colágeno", "colágeno para la piel", "colágeno con vitamina C", "coenzima Q10"],
    actives: ["Colágeno", "Coenzima Q10", "Vitamina C"],
    sections: [
      {
        h: "Qué dice la evidencia",
        p: [
          "[MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/1606.html) califica los péptidos de colágeno orales como posiblemente eficaces para la hidratación y la elasticidad de la piel, aunque no está claro que la reducción de arrugas se note.",
          "Un [reanálisis crítico de 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13618891/) es más estricto: no encuentra evidencia de beneficio contra el envejecimiento de la piel en los estudios existentes y advierte que la gran mayoría los financia la industria o tienen autores con vínculos comerciales con fabricantes."
        ]
      },
      {
        h: "Colágeno hidrolizado y péptidos: ¿es lo mismo?",
        p: [
          "En la práctica, sí. Los péptidos de colágeno, o colágeno hidrolizado, salen de cortar la proteína completa en trozos más pequeños. Es la forma que se ha estudiado en la piel.",
          "Los estudios en adultos usaron sobre todo de 2,5 a 10 gramos al día, hasta por 6 meses. Son cantidades que no hay que suponer en una gomita."
        ]
      },
      {
        h: "¿Por qué se combina con vitamina C?",
        p: ["Porque el cuerpo necesita [vitamina C](https://medlineplus.gov/spanish/ency/article/002404.htm) para formar colágeno. Eso no significa que tomar más de la necesaria dé más colágeno."]
      },
      {
        h: "Y la coenzima Q10",
        p: [
          "La CoQ10 es un antioxidante que el cuerpo produce. Según el [NCCIH](https://www.nccih.nih.gov/health/coenzyme-q10) no se han reportado efectos graves, aunque puede causar insomnio o malestar digestivo y puede interactuar con la warfarina, la insulina y algunos tratamientos contra el cáncer."
        ]
      },
      {
        h: "Precauciones",
        ul: [
          "No se recomienda en el embarazo ni la lactancia.",
          "El colágeno de Radiant Skin es bovino: no es apto para dietas veganas o vegetarianas ni para alergia a la proteína bovina.",
          "Una mancha que cambia, el acné intenso o la dermatitis se revisan con un dermatólogo."
        ]
      }
    ],
    faq: [
      ["¿El colágeno en gomitas es vegano?", "No, el de Radiant Skin es de origen bovino."],
      ["¿El colágeno quita las arrugas?", "No está demostrado que la reducción de arrugas se note."],
      ["¿Cuánto tiempo hay que tomar colágeno?", "Los estudios duran hasta 6 meses y no hay un plazo garantizado para notar cambios."],
      ["¿A qué edad conviene tomar colágeno?", "No hay una edad establecida. Los estudios de piel se hicieron sobre todo en personas mayores o con la piel seca."],
      ["¿Puedo tomarlo con biotina?", "Radiant Skin ya lleva biotina, así que no necesitas sumar otro complemento con biotina."]
    ],
    sources: [
      ["MedlinePlus: péptidos de colágeno", "https://medlineplus.gov/spanish/druginfo/natural/1606.html"],
      ["Grimes y Mahto, J Cosmet Dermatol 2026", "https://pmc.ncbi.nlm.nih.gov/articles/PMC13618891/"],
      ["NCCIH: coenzima Q10", "https://www.nccih.nih.gov/health/coenzyme-q10"],
      ["MedlinePlus: vitamina C", "https://medlineplus.gov/spanish/ency/article/002404.htm"],
      SUPPLEMENT_SOURCE
    ]
  }),
  base({
    slug: "ashwagandha-en-gomitas",
    crumb: "Ashwagandha en gomitas",
    title: "Gomitas de ashwagandha: para qué sirven y riesgos",
    h1: "Gomitas de ashwagandha: para qué sirven y qué riesgos tienen",
    linkText: "Guía: beneficios y riesgos de la ashwagandha",
    summary: "Estrés y sueño, casos raros de daño al hígado y a quién no le conviene.",
    description:
      "Gomitas de ashwagandha: qué dice la evidencia sobre estrés y sueño, riesgos para el hígado y la tiroides, quién no debe tomarlas y precio en Ecuador.",
    intro:
      "La ashwagandha (Withania somnifera) es una planta usada en la medicina ayurvédica. Se toma para el estrés y el sueño, pero no es para cualquiera.",
    products: ["anti-stress"],
    keywords: ["gomitas de ashwagandha", "ashwagandha para qué sirve", "ashwagandha efectos secundarios", "ashwagandha contraindicaciones", "adaptógenos"],
    actives: ["Ashwagandha"],
    sections: [
      {
        h: "Qué dice la evidencia",
        p: [
          "El [NCCIH](https://www.nccih.nih.gov/health/ashwagandha) indica que algunas preparaciones podrían ayudar con el insomnio y el estrés, y que su efecto sobre la ansiedad no está claro. [MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/953.html) la considera posiblemente eficaz también para la ansiedad.",
          "¿La buscas por el cortisol? En [cortisol y estrés](cortisol-y-estres) explicamos qué midieron los ensayos y qué no demuestran."
        ]
      },
      {
        h: "Efectos secundarios y cuánto tiempo tomarla",
        p: ["Puede ser segura hasta por 3 meses; no se sabe qué ocurre con un uso más largo. Puede dar somnolencia, malestar de estómago, diarrea o vómito, y se han descrito casos raros de daño al hígado."]
      },
      {
        h: "Quién no debe tomarla",
        ul: [
          "Embarazo y lactancia.",
          "Enfermedad de la tiroides o autoinmune, o antes de una cirugía.",
          "Cáncer de próstata sensible a hormonas.",
          "Consulta si tomas hormona tiroidea, sedantes, anticonvulsivos, inmunosupresores o medicación para la diabetes o la presión."
        ]
      },
      {
        h: "Cuándo pedir ayuda",
        p: ["La ansiedad intensa o que dura semanas necesita un profesional de la salud mental. Un suplemento no la reemplaza."]
      }
    ],
    faq: [
      ["¿La ashwagandha quita la ansiedad?", "No está claro. No la uses en lugar de un tratamiento."],
      ["¿Puedo tomarla de noche?", "Puede dar somnolencia. Sigue la etiqueta y no conduzcas si notas sueño."],
      ["¿Sirve si tengo problemas de tiroides?", "No se recomienda sin indicación médica."]
    ],
    sources: [
      ["NCCIH: ashwagandha", "https://www.nccih.nih.gov/health/ashwagandha"],
      ["MedlinePlus: ashwagandha", "https://medlineplus.gov/spanish/druginfo/natural/953.html"],
      SUPPLEMENT_SOURCE
    ]
  }),
  base({
    slug: "maca-en-gomitas",
    crumb: "Maca en gomitas",
    title: "Gomitas de maca: qué dice la ciencia sobre la libido",
    h1: "Gomitas de maca: qué dice la ciencia sobre la libido",
    linkText: "Guía: maca, libido y lo que no está demostrado",
    summary: "Maca, fenogreco, damiana y L-arginina sin promesas de rendimiento.",
    description:
      "Maca, fenogreco, damiana, ginseng y L-arginina en gomitas: qué está demostrado sobre la libido, precauciones y precio en Ecuador.",
    intro:
      "La maca y otras plantas se venden para la libido y la energía. La evidencia es limitada, y saberlo ayuda a no esperar de ellas lo que no está demostrado.",
    products: ["sexual-booster-women", "sexual-booster-men"],
    keywords: ["gomitas de maca", "maca para qué sirve", "maca para hombres", "maca para mujeres", "libido"],
    actives: ["Maca", "Damiana", "Fenogreco", "L-arginina", "Ginseng"],
    sections: [
      {
        h: "Maca",
        p: [
          "[MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/555.html) señala que no hay información confiable suficiente de que la maca mejore el deseo sexual. Una [revisión de cuatro ensayos](https://pmc.ncbi.nlm.nih.gov/articles/PMC2928177/) encontró evidencia limitada y sin conclusiones firmes."
        ]
      },
      {
        h: "Damiana y fenogreco",
        p: [
          "El estudio citado sobre la [damiana](https://www.mskcc.org/cancer-care/integrative-medicine/herbs/damiana) usó una mezcla de ingredientes, así que no prueba que ella sola mejore la función sexual. El [fenogreco](https://www.nccih.nih.gov/health/fenugreek) puede causar diarrea, alergias o bajar el azúcar, y no es seguro en el embarazo por encima de las cantidades de la comida."
        ]
      },
      {
        h: "L-arginina y ginseng",
        p: [
          "La [L-arginina](https://medlineplus.gov/spanish/druginfo/natural/875.html) parece mejorar la disfunción eréctil en dosis de varios gramos al día, una cantidad que no hay que suponer en una gomita. El [ginseng](https://medlineplus.gov/spanish/druginfo/natural/1000.html) es posiblemente eficaz para esa disfunción y puede causar insomnio."
        ]
      },
      {
        h: "Precauciones",
        ul: [
          "No las tomes si estás embarazada o dando de lactar.",
          "Con enfermedades sensibles a las hormonas, consulta antes de usar maca.",
          "La L-arginina no se toma después de un infarto reciente; consulta si tienes problemas renales, presión o usas anticoagulantes o nitratos.",
          "La disfunción eréctil persistente puede señalar un problema del corazón: ve al médico."
        ]
      }
    ],
    faq: [
      ["¿Las gomitas de maca aumentan el deseo?", "No hay información confiable suficiente para afirmarlo."],
      ["¿Sirven para hombres y mujeres?", "Hay una fórmula para cada uno, Sexual Booster Men y Sexual Booster Women. No son intercambiables."],
      ["¿Puedo combinarlas con medicamentos para la disfunción eréctil?", "Consulta antes, sobre todo si usas nitratos o medicación para la presión."]
    ],
    sources: [
      ["MedlinePlus: maca", "https://medlineplus.gov/spanish/druginfo/natural/555.html"],
      ["Shin y colaboradores, BMC 2010: revisión sobre maca", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2928177/"],
      ["MSKCC: damiana", "https://www.mskcc.org/cancer-care/integrative-medicine/herbs/damiana"],
      ["NCCIH: fenogreco", "https://www.nccih.nih.gov/health/fenugreek"],
      ["MedlinePlus: L-arginina", "https://medlineplus.gov/spanish/druginfo/natural/875.html"],
      ["MedlinePlus: Panax ginseng", "https://medlineplus.gov/spanish/druginfo/natural/1000.html"]
    ]
  }),
  base({
    slug: "vitaminas-en-gomitas-ecuador",
    crumb: "Vitaminas en gomitas",
    title: "Vitaminas en gomitas en Ecuador: cómo elegirlas",
    h1: "Vitaminas en gomitas en Ecuador: cómo elegirlas bien",
    linkText: "Guía: cómo elegir vitaminas en gomitas",
    summary: "Etiqueta, dosis, medicamentos, vendedor y lo que exige ARCSA.",
    description:
      "Cómo elegir vitaminas en gomitas en Ecuador: qué revisar en la etiqueta, dosis, interacciones, a quién comprar y las advertencias que pide ARCSA.",
    intro:
      "Las gomitas hacen más fácil acordarse de un suplemento, pero siguen siendo suplementos. Estas son las cosas que conviene revisar antes de comprarlos.",
    products: ["hair-nails-forte", "sleep-vitamins", "vinagre-de-manzana"],
    keywords: ["vitaminas en gomitas", "gomitas de vitaminas Ecuador", "gomitas para adultos", "suplementos alimenticios ARCSA", "gummies de vitaminas"],
    actives: [],
    sections: [
      {
        h: "No son medicamentos",
        p: [
          "Un suplemento no trata ni cura enfermedades y no reemplaza una alimentación equilibrada. En Ecuador, la [normativa de ARCSA para suplementos alimenticios](https://www.controlsanitario.gob.ec/wp-content/uploads/downloads/2022/01/ARCSA-DE-028-2016-YMIH_NORMATIVA-SANITARIA-PARA-CONTROL-DE-SUPLEMENTOS-ALIMENTICIOS..pdf) prohíbe anunciarlos como alivio o curación de una enfermedad. Desconfía de quien lo prometa."
        ]
      },
      {
        h: "Qué revisar en la etiqueta",
        ul: [
          "La dosis diaria y cuántas gomitas trae el frasco: así sabes cuánto dura y cuánto cuesta al mes.",
          "Los activos, para no tomar el mismo dos veces.",
          "Las advertencias: mantener fuera del alcance de los niños, no superar la dosis y que el producto no es un medicamento.",
          "Si es vegano o no, y si tiene gluten o lactosa."
        ]
      },
      {
        h: "Si tomas medicamentos o esperas un bebé",
        p: [
          "Los suplementos pueden interactuar con medicamentos y la mayoría no se ha probado en embarazadas, mujeres que dan de lactar ni niños, según el [NCCIH](https://www.nccih.nih.gov/health/espanol/uso-adecuado-de-los-suplementos-dieteticos). Consulta antes."
        ]
      },
      {
        h: "A quién comprar",
        p: ["Elige un vendedor que dé su razón social, su RUC y un canal de contacto, y que explique cómo devolver un producto. Ahí tienes algo que reclamar si algo sale mal."]
      }
    ],
    faq: [
      ["¿Dónde comprar gomitas de vitaminas en Ecuador?", "En farmacias, supermercados, tiendas en línea y tiendas oficiales. Chic&Love Ecuador vende sus siete fórmulas en [la tienda](tienda) con envío a todo el país."],
      ["¿Son seguras para niños?", "Estas fórmulas son para adultos. Para menores, consulta con un pediatra."],
      ["¿Cuántas gomitas al día?", "Las que diga la etiqueta de tu producto, nunca más."]
    ],
    sources: [
      ["ARCSA: normativa de suplementos alimenticios", "https://www.controlsanitario.gob.ec/wp-content/uploads/downloads/2022/01/ARCSA-DE-028-2016-YMIH_NORMATIVA-SANITARIA-PARA-CONTROL-DE-SUPLEMENTOS-ALIMENTICIOS..pdf"],
      SUPPLEMENT_SOURCE
    ]
  }),
  added({
    slug: "cortisol-y-estres",
    crumb: "Cortisol y estrés",
    title: "Cortisol alto y estrés: qué es y qué puedes hacer",
    h1: "Cortisol alto y estrés: qué es, cómo se mide y qué puedes hacer",
    linkText: "Guía: cortisol, estrés y qué dicen los estudios de ashwagandha",
    summary: "Qué es el cortisol, la verdad sobre la «cara de cortisol» y qué se sabe de la ashwagandha.",
    description:
      "Qué es el cortisol, cómo se mide, qué hay de cierto en la «cara de cortisol» y qué dicen los estudios sobre ashwagandha y estrés. Con fuentes médicas.",
    intro:
      "El cortisol se volvió tendencia en redes, muchas veces con explicaciones que asustan. Es una hormona que necesitas, sube y baja cada día, y solo un análisis puede decir si está alterada.",
    products: ["anti-stress"],
    keywords: ["cortisol alto", "cortisol y estrés", "cara de cortisol", "cómo bajar el cortisol", "ashwagandha y cortisol", "gomitas para el estrés"],
    actives: ["Ashwagandha"],
    sections: [
      {
        h: "Qué es el cortisol",
        p: [
          "Es una hormona que producen las glándulas suprarrenales, situadas encima de los riñones, y actúa en casi todos los órganos. [MedlinePlus](https://medlineplus.gov/spanish/pruebas-de-laboratorio/prueba-de-cortisol/) explica que lo normal es que esté más alto en la mañana y mucho más bajo hacia las 4 de la tarde.",
          "El estrés y el ejercicio pueden elevarlo. Que suba en un día difícil no significa que tengas una enfermedad."
        ]
      },
      {
        h: "Cómo saber si está alto de verdad",
        p: [
          "Con una prueba de sangre, orina o saliva que pide un médico. Un test de internet o una foto no sirven. Un resultado fuera de lo normal tampoco dice la causa por sí solo: suelen hacer falta más pruebas.",
          "El cortisol muy alto durante mucho tiempo se llama síndrome de Cushing. Según [MedlinePlus](https://medlineplus.gov/spanish/ency/article/000410.htm), su causa más común es tomar demasiados corticoides, como la prednisona. Si los usas, no los suspendas por tu cuenta."
        ]
      },
      {
        h: "¿Existe la «cara de cortisol»?",
        p: [
          "La cara redonda, roja y llena es uno de los signos del síndrome de Cushing, que es una enfermedad y se acompaña de otros síntomas. Amanecer con la cara hinchada no basta para concluir que tienes el cortisol alto. Si el cambio es persistente o viene con otros síntomas, consulta."
        ]
      },
      {
        h: "Qué dicen los estudios sobre la ashwagandha",
        p: [
          "Una [revisión de 2026 con 23 ensayos y 1706 personas](https://pubmed.ncbi.nlm.nih.gov/41740946/) encontró una reducción del cortisol frente al placebo, aunque los estudios eran muy distintos entre sí y sus autores piden ensayos mejor estandarizados.",
          "Bajar un número no es lo mismo que sentirse mejor. Otra [revisión de 2025](https://pubmed.ncbi.nlm.nih.gov/40746175/) también vio menos cortisol, pero sin un cambio significativo en el estrés que las personas decían sentir. Una [tercera, de 2024](https://pubmed.ncbi.nlm.nih.gov/39348746/), sí encontró mejoras en las escalas de estrés y ansiedad. La respuesta sigue abierta.",
          "Esos ensayos usaron extractos y dosis concretos, así que no se pueden trasladar sin más a una gomita. Antes de tomarla, lee [para quién no es la ashwagandha](ashwagandha-en-gomitas): hay casos raros de daño al hígado y precauciones con la tiroides y el embarazo."
        ]
      },
      {
        h: "Qué puedes hacer hoy",
        ul: [
          "Cuida el sueño con un horario fijo. Aquí tienes [hábitos concretos para dormir mejor](como-dormir-mejor).",
          "Baja la cafeína de la tarde y muévete con regularidad.",
          "Reserva un momento diario para relajarte: respiración, lectura o un baño caliente.",
          "Si el estrés dura semanas o te impide hacer tu vida normal, habla con un profesional de la salud mental."
        ]
      }
    ],
    faq: [
      ["¿Cuáles son los síntomas del cortisol alto?", "En el síndrome de Cushing puede aparecer la cara redonda y llena, entre otros signos. Muchos se parecen a los de otros problemas, así que el diagnóstico lo hace un médico con análisis."],
      ["¿Las gomitas de ashwagandha bajan el cortisol?", "Varios ensayos con extractos de ashwagandha midieron menos cortisol que con placebo, pero no prueban que una gomita concreta tenga ese efecto ni que notes menos estrés."],
      ["¿A qué hora se mide el cortisol?", "En sangre se suele medir dos veces: en la mañana y alrededor de las 4 de la tarde, porque cambia a lo largo del día."],
      ["¿Qué lleva Anti-Stress Gummies?", "Ashwagandha, melisa y ginseng. Es un complemento alimenticio para adultos y no sustituye un tratamiento."]
    ],
    sources: [
      ["MedlinePlus: prueba de cortisol", "https://medlineplus.gov/spanish/pruebas-de-laboratorio/prueba-de-cortisol/"],
      ["MedlinePlus: síndrome de Cushing", "https://medlineplus.gov/spanish/ency/article/000410.htm"],
      ["Fornalik y colaboradores, Planta Medica 2026", "https://pubmed.ncbi.nlm.nih.gov/41740946/"],
      ["Albalawi, Nutrition and Health 2025", "https://pubmed.ncbi.nlm.nih.gov/40746175/"],
      ["Arumugam y colaboradores, Explore 2024", "https://pubmed.ncbi.nlm.nih.gov/39348746/"],
      ["MedlinePlus: ashwagandha", "https://medlineplus.gov/spanish/druginfo/natural/953.html"]
    ]
  }),
  added({
    slug: "magnesio-o-melatonina-para-dormir",
    crumb: "Magnesio o melatonina",
    title: "Magnesio o melatonina: ¿cuál sirve para dormir?",
    h1: "Magnesio o melatonina: ¿cuál sirve para dormir?",
    linkText: "Guía: magnesio o melatonina para dormir",
    summary: "Qué hace cada uno, qué tan buena es la evidencia y qué riesgos tiene.",
    description:
      "Magnesio o melatonina para dormir: en qué se diferencian, qué dicen los estudios de cada uno, sus riesgos y cuándo ir al médico. Con fuentes.",
    intro:
      "El magnesio para dormir está de moda y la melatonina lleva años en las farmacias. No hacen lo mismo ni tienen el mismo respaldo.",
    products: ["sleep-vitamins"],
    keywords: ["magnesio para dormir", "magnesio o melatonina", "melatonina para dormir", "gomitas para dormir", "suplementos para el sueño"],
    actives: ["Melatonina", "Vitamina B6"],
    sections: [
      {
        h: "La respuesta corta",
        p: [
          "La melatonina tiene más estudios para una cosa concreta: tardar menos en dormirse, sobre todo con viajes o cambios de horario. El magnesio tiene muy poca investigación. Ninguno de los dos resuelve el insomnio crónico, que se trata primero con terapia cognitivo-conductual."
        ]
      },
      {
        h: "Melatonina",
        p: [
          "Según el [NCCIH](https://www.nccih.nih.gov/health/sleep-disorders-in-depth), una revisión de 2022 con 2666 participantes sugiere que ayuda a dormirse antes, pero no mejoró la calidad del sueño ni el tiempo despierto durante la noche. También podría ayudar con el desfase horario y el trabajo por turnos.",
          "Dos guías clínicas desaconsejan usarla para el insomnio crónico por falta de evidencia. A corto plazo parece relativamente segura; a largo plazo no se sabe."
        ]
      },
      {
        h: "Magnesio",
        p: [
          "Una [revisión de 2021](https://pubmed.ncbi.nlm.nih.gov/33865376/) reunió solo tres ensayos con 151 personas mayores: se durmieron unos 17 minutos antes que con placebo, pero la calidad de la evidencia era baja o muy baja. Otra [revisión de 2026](https://pubmed.ncbi.nlm.nih.gov/42661485/), con doce ensayos, concluye que no hay respaldo para usarlo de rutina contra el insomnio.",
          "El NCCIH recuerda que los suplementos de magnesio tienen un límite diario que no se debe pasar sin indicación médica. En exceso causan diarrea, náuseas y cólicos."
        ]
      },
      {
        h: "¿Se pueden tomar juntos?",
        p: ["Pregunta antes a un médico o farmacéutico, sobre todo si tomas medicación, tienes una enfermedad o ya usas otro producto para dormir. La melatonina puede sumar somnolencia a la de los sedantes y a la de plantas como la valeriana o la ashwagandha."]
      },
      {
        h: "Qué llevan nuestras gomitas",
        p: ["Sleep Vitamins lleva melatonina y vitamina B6. No contiene magnesio, y hoy no vendemos ninguna fórmula con magnesio. Si lo que buscas es entender la melatonina, sigue con [para qué sirve y cómo se toma](melatonina-en-gomitas)."]
      }
    ],
    faq: [
      ["¿Qué es mejor para dormir, magnesio o melatonina?", "Depende del problema. Para dormirse antes o por un cambio de horario hay más estudios con melatonina. Para el insomnio crónico, ninguno reemplaza la terapia."],
      ["¿Las gomitas Sleep Vitamins tienen magnesio?", "No. Llevan melatonina y vitamina B6."],
      ["¿Qué magnesio es mejor para dormir?", "Los estudios usaron formas y dosis distintas y sus resultados no coinciden, así que no se puede señalar una como la mejor."],
      ["¿Cuándo debo ir al médico por el sueño?", "Cuando dormir mal afecta tu día, dura semanas o viene con ronquidos fuertes y pausas al respirar."]
    ],
    sources: [
      ["NCCIH: trastornos del sueño y enfoques complementarios", "https://www.nccih.nih.gov/health/sleep-disorders-in-depth"],
      ["Mah y Pitre, BMC Complement Med Ther 2021", "https://pubmed.ncbi.nlm.nih.gov/33865376/"],
      ["Lopresti y colaboradores, J Diet Suppl 2026", "https://pubmed.ncbi.nlm.nih.gov/42661485/"],
      ["MedlinePlus: melatonina", "https://medlineplus.gov/spanish/druginfo/natural/940.html"]
    ]
  }),
  added({
    slug: "como-dormir-mejor",
    crumb: "Cómo dormir mejor",
    title: "Cómo dormir mejor: hábitos que sí puedes probar hoy",
    h1: "Cómo dormir mejor: hábitos que puedes probar esta noche",
    linkText: "Guía: hábitos para dormir mejor",
    summary: "Horario, luz, café, siestas y qué hacer si te desvelas a media noche.",
    description:
      "Cómo dormir mejor sin complicarte: horario fijo, luz, pantallas, café, siestas y qué hacer si te despiertas a media noche. Con fuentes médicas.",
    intro:
      "Antes de comprar algo para dormir, prueba lo que no cuesta nada. Estos hábitos salen de MedlinePlus y son el primer paso, con o sin gomitas.",
    products: ["sleep-vitamins"],
    keywords: ["cómo dormir mejor", "higiene del sueño", "no puedo dormir", "me despierto a media noche", "rutina de noche", "algo natural para dormir"],
    actives: ["Melatonina"],
    sections: [
      {
        h: "Tu rutina de noche, paso a paso",
        ul: [
          "Acuéstate y levántate a la misma hora todos los días.",
          "Cena 2 o 3 horas antes de acostarte y evita las comidas pesadas.",
          "Guarda el celular y los aparatos que te recuerdan pendientes.",
          "Haz algo tranquilo: un baño caliente, leer o una bebida tibia sin cafeína.",
          "Deja la habitación fresca, oscura y silenciosa."
        ]
      },
      {
        h: "Lo que haces de día también cuenta",
        ul: [
          "Evita el café, el té y las colas con cafeína en la tarde y en la noche.",
          "Haz ejercicio con regularidad, pero no en las 3 horas antes de dormir.",
          "Reduce las siestas si te cuesta dormir de noche.",
          "Limita el alcohol: puede darte sueño al principio, pero impide el sueño profundo más tarde.",
          "La nicotina también puede afectar el sueño."
        ]
      },
      {
        h: "Si te despiertas a media noche",
        p: [
          "No te quedes peleando con la almohada. Si llevas unos 15 minutos despierto, [MedlinePlus](https://medlineplus.gov/spanish/ency/patientinstructions/000853.htm) aconseja salir de la cama, hacer algo tranquilo y volver cuando tengas sueño. Gira el reloj para no contar las horas."
        ]
      },
      {
        h: "¿Y las gomitas para dormir?",
        p: [
          "Pueden acompañar una rutina, no reemplazarla. La melatonina podría ayudar a dormirse antes, sobre todo con cambios de horario, pero no está demostrado que mejore la calidad del sueño. Mira [cómo se toman](melatonina-en-gomitas) y en qué se diferencia del [magnesio](magnesio-o-melatonina-para-dormir)."
        ]
      },
      {
        h: "Cuándo ir al médico",
        p: [
          "Si dormir mal afecta tus actividades del día. Para el insomnio que no se va, el tratamiento más recomendado es la terapia cognitivo-conductual para el insomnio, según el [NCCIH](https://www.nccih.nih.gov/health/sleep-disorders-in-depth)."
        ]
      }
    ],
    faq: [
      ["¿Qué hago si no puedo dormir?", "Sal de la cama si llevas unos 15 minutos despierto, haz algo tranquilo con poca luz y vuelve cuando tengas sueño."],
      ["¿Hasta qué hora puedo tomar café?", "Evítalo en la tarde y en la noche si te cuesta dormir."],
      ["¿Las gomitas para dormir sirven todas las noches?", "No se conoce bien la seguridad de la melatonina a largo plazo. Si sientes que la necesitas cada noche, consulta a un médico."]
    ],
    sources: [
      ["MedlinePlus: ¿no puede dormir? Pruebe con estos consejos", "https://medlineplus.gov/spanish/ency/patientinstructions/000853.htm"],
      ["NCCIH: trastornos del sueño y enfoques complementarios", "https://www.nccih.nih.gov/health/sleep-disorders-in-depth"]
    ]
  }),
  added({
    slug: "vitaminas-para-la-caida-del-cabello",
    crumb: "Vitaminas y caída del cabello",
    title: "Vitaminas para la caída del cabello: ¿cuál te falta?",
    h1: "Vitaminas para la caída del cabello: cuándo sirven y cuándo no",
    linkText: "Guía: vitaminas y caída del cabello",
    summary: "Causas frecuentes, posparto y estrés, y por qué primero conviene saber si te falta algo.",
    description:
      "Qué vitaminas y minerales influyen en la caída del cabello, causas como el posparto o el estrés, cuándo ayudan y cuándo ir al dermatólogo. Con fuentes.",
    intro:
      "Se te cae el cabello y buscas qué vitamina tomar. La pregunta útil va antes: por qué se cae. Un suplemento ayuda si hay una carencia, y muchas caídas tienen otra causa.",
    products: ["hair-nails-forte"],
    keywords: ["vitaminas para la caída del cabello", "caída del cabello en mujeres", "caída del cabello posparto", "caída del cabello por estrés", "vitaminas para el pelo", "biotina para el cabello"],
    actives: ["Biotina", "Zinc", "Vitamina D", "Vitamina A", "Vitamina B12", "Ácido fólico"],
    sections: [
      {
        h: "¿Cuánto cabello es normal perder?",
        p: ["Entre 50 y 200 cabellos al día, según [MedlinePlus](https://medlineplus.gov/spanish/ency/article/003246.htm). Ver algunos en el cepillo o en la ducha no es señal de un problema."]
      },
      {
        h: "Causas frecuentes",
        ul: [
          "Herencia y edad, tanto en hombres como en mujeres.",
          "Parto: a menudo desaparece entre 6 meses y 2 años después.",
          "Estrés físico o emocional intenso, fiebre alta o cirugía. La caída puede empezar semanas o meses más tarde.",
          "Dietas drásticas, sobre todo con poca proteína.",
          "Anemia, tiroides y algunos medicamentos.",
          "Peinados muy tirantes y exceso de champú o secador."
        ]
      },
      {
        h: "Qué nutrientes importan",
        p: [
          "La [Academia Americana de Dermatología](https://www.aad.org/public/diseases/hair-loss/causes/18-causes) señala que la falta de biotina, hierro, proteína o zinc puede causar una caída visible, y que el cabello puede volver a crecer cuando el cuerpo recibe lo que le faltaba.",
          "Eso vale para quien tiene una carencia. Una [revisión de vitaminas y minerales](https://pubmed.ncbi.nlm.nih.gov/30547302/) concluye que su papel aún no está del todo claro y que faltan ensayos grandes. Un análisis de sangre dice si te falta algo."
        ]
      },
      {
        h: "Más no es mejor",
        p: ["Las cantidades altas de vitamina A o de selenio son tóxicas y pueden causar caída del cabello. No juntes varios suplementos con los mismos activos ni superes la dosis de la etiqueta."]
      },
      {
        h: "Cuándo ir al dermatólogo",
        ul: [
          "Se te cae rápido, en parches o a una edad temprana.",
          "Hay dolor, picazón, enrojecimiento o escamas.",
          "También notas acné, vello facial o cambios en la menstruación."
        ]
      },
      {
        h: "Qué lleva Hair & Nails Forte",
        p: ["Biotina, vitamina B12, ácido fólico, vitaminas A y D, zinc y ashwagandha. No contiene hierro. Si estás embarazada, das de lactar o tomas medicación, consulta antes. Lee también [qué se sabe de la biotina](gomitas-para-cabello-y-unas)."]
      }
    ],
    faq: [
      ["¿Qué vitamina falta cuando se cae el cabello?", "Puede faltar biotina, hierro, zinc o proteína, pero muchas caídas no se deben a una carencia. Se sabe con una consulta y, si hace falta, un análisis."],
      ["¿Qué puedo tomar para la caída del cabello posparto?", "Suele desaparecer sola con los meses. Si das de lactar, no tomes suplementos sin preguntar a tu médico."],
      ["¿El estrés hace caer el cabello?", "Sí. Un estrés físico o emocional fuerte puede provocar una caída abundante semanas o meses después."],
      ["¿Las gomitas para el cabello sirven para la calvicie hereditaria?", "No esperes eso: la calvicie hereditaria se relaciona con la herencia, la edad y las hormonas, no con una falta de vitaminas. Un dermatólogo puede explicarte los tratamientos."]
    ],
    sources: [
      ["MedlinePlus: pérdida del cabello", "https://medlineplus.gov/spanish/ency/article/003246.htm"],
      ["Academia Americana de Dermatología: causas de la caída", "https://www.aad.org/public/diseases/hair-loss/causes/18-causes"],
      ["Almohanna y colaboradores, Dermatol Ther 2019", "https://pubmed.ncbi.nlm.nih.gov/30547302/"],
      ["MedlinePlus: biotina", "https://medlineplus.gov/spanish/druginfo/natural/313.html"]
    ]
  }),
  added({
    slug: "vinagre-de-manzana-para-bajar-de-peso",
    crumb: "Vinagre de manzana y peso",
    title: "Vinagre de manzana para bajar de peso: ¿funciona?",
    h1: "Vinagre de manzana para bajar de peso: ¿funciona de verdad?",
    linkText: "Guía: vinagre de manzana y peso, sin promesas",
    summary: "El estudio viral que fue retirado y qué queda en pie después.",
    description:
      "¿El vinagre de manzana sirve para bajar de peso? El estudio más citado fue retirado en 2025. Qué se sabe hoy, riesgos y qué esperar de las gomitas.",
    intro:
      "La respuesta corta es que no hay buena evidencia. El estudio que llenó titulares en 2024 fue retirado por la propia revista. Vendemos gomitas de vinagre de manzana y preferimos que lo sepas.",
    products: ["vinagre-de-manzana"],
    keywords: ["vinagre de manzana para bajar de peso", "gomitas para bajar de peso", "vinagre de manzana adelgaza", "gomitas ACV", "vinagre de manzana en ayunas"],
    actives: ["Vinagre de manzana", "Extracto de jengibre"],
    sections: [
      {
        h: "El estudio que se hizo viral",
        p: [
          "En marzo de 2024 una revista del grupo BMJ publicó un ensayo pequeño, hecho en Líbano, que atribuía al vinagre de manzana una pérdida de peso. En septiembre de 2025 [lo retiró](https://bmjgroup.com/bmj-group-retracts-trial-on-apple-cider-vinegar-and-weight-loss/): los estadísticos no pudieron reproducir los resultados, había errores de análisis e irregularidades en los datos.",
          "La editorial pide no volver a citarlo como prueba. Si ves un anuncio que promete kilos menos con ese estudio, ya sabes qué pasó."
        ]
      },
      {
        h: "Qué queda en pie",
        p: [
          "[MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/816.html) dice que no hay buena evidencia científica que respalde el vinagre de sidra de manzana para la obesidad. Sí señala que podría ayudar a reducir el azúcar en la sangre después de comer, que es otra cosa."
        ]
      },
      {
        h: "No es un sustituto de un medicamento",
        p: ["Ninguna gomita de vinagre equivale a los medicamentos para bajar de peso que receta un médico. Si el peso afecta tu salud, esa conversación es con un profesional."]
      },
      {
        h: "Entonces, ¿para qué tomarlas?",
        p: [
          "Hay quien prefiere la gomita porque no soporta el sabor ácido del vinagre líquido. Es una razón válida mientras no esperes que adelgace por ti. La nuestra combina vinagre de manzana con extracto de jengibre. Aquí tienes [sus efectos y precauciones](vinagre-de-manzana-en-gomitas)."
        ]
      },
      {
        h: "Quién debe consultar antes",
        ul: [
          "Quien usa insulina u otra medicación para la diabetes.",
          "Quien toma diuréticos o digoxina, o tiene el potasio bajo.",
          "Quien tiene reflujo o gastritis activa.",
          "Quien tiene o ha tenido un trastorno de la conducta alimentaria."
        ]
      }
    ],
    faq: [
      ["¿Cuántos kilos se bajan con vinagre de manzana?", "No se puede prometer ninguno: no hay buena evidencia de que sirva para bajar de peso."],
      ["¿Es mejor tomar el vinagre de manzana en ayunas?", "No está demostrado que tomarlo en ayunas ayude a adelgazar. Sigue la pauta de la etiqueta."],
      ["¿Las gomitas de vinagre de manzana queman grasa?", "No hay evidencia de que lo hagan."]
    ],
    sources: [
      ["BMJ Group: retirada del ensayo sobre vinagre y peso", "https://bmjgroup.com/bmj-group-retracts-trial-on-apple-cider-vinegar-and-weight-loss/"],
      ["Aviso de retractación en PubMed, 2025", "https://pubmed.ncbi.nlm.nih.gov/41789013/"],
      ["MedlinePlus: vinagre de sidra de manzana", "https://medlineplus.gov/spanish/druginfo/natural/816.html"]
    ]
  })
]);

/** Guía que corresponde a una ficha de producto. */
export function guideForProduct(id) {
  const guide = GUIDES.find((g) => g.products.includes(id) && g.products.length < 3);
  if (!guide) throw new Error("No hay guía para " + id);
  return guide;
}

/** Todas las guías de una ficha, la principal primero. */
export function guidesForProduct(id) {
  return GUIDES.filter((g) => g.products.includes(id) && g.products.length < 3);
}
