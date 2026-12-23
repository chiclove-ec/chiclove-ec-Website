// Contenido de las guías (/guias y una página por activo). Solo lo lee Node al generar.
//
// Son las páginas que responden a las búsquedas informativas («gomitas de melatonina cómo
// tomar», «vinagre de manzana en gomitas para qué sirve»). Reglas de redacción:
//   - Cada afirmación de salud tiene su fuente en `sources` (abiertas y comprobadas el
//     22 de diciembre de 2026). Sin fuente, no se escribe.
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
    "Qué dice la evidencia sobre melatonina, biotina, colágeno, vinagre de manzana, ashwagandha y maca en gomitas, con fuentes. Para leer antes de comprar en Ecuador.",
  intro:
    "Antes de comprar, conviene saber qué hace cada activo, qué no está demostrado y cuándo consultar a un médico. Estas guías lo explican con sus fuentes."
});

const SUPPLEMENT_SOURCE = [
  "NCCIH: uso adecuado de los suplementos dietéticos",
  "https://www.nccih.nih.gov/health/espanol/uso-adecuado-de-los-suplementos-dieteticos"
];

const base = (guide) =>
  Object.freeze({ reviewed: REVIEWED, reviewedLabel: REVIEWED_LABEL, ...guide });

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
        p: ["No por sí solas. Una gomita no reemplaza una alimentación equilibrada ni la actividad física, y no hay buena evidencia de que el vinagre de manzana adelgace."]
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
        p: ["Una caída intensa, repentina o en placas puede deberse a la tiroides, la anemia o la alopecia areata. Eso necesita diagnóstico, no un suplemento."]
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
    sections: [
      {
        h: "Qué dice la evidencia",
        p: [
          "[MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/1606.html) califica los péptidos de colágeno orales como posiblemente eficaces para la hidratación y la elasticidad de la piel, aunque no está claro que la reducción de arrugas se note.",
          "Un [reanálisis crítico de 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13618891/) es más estricto: no encuentra evidencia de beneficio contra el envejecimiento de la piel en los estudios existentes y advierte que la gran mayoría los financia la industria o tienen autores con vínculos comerciales con fabricantes."
        ]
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
      ["¿Puedo tomarlo con biotina?", "Radiant Skin ya lleva biotina, así que no necesitas sumar otro complemento con biotina."]
    ],
    sources: [
      ["MedlinePlus: péptidos de colágeno", "https://medlineplus.gov/spanish/druginfo/natural/1606.html"],
      ["Grimes y Mahto, J Cosmet Dermatol 2026", "https://pmc.ncbi.nlm.nih.gov/articles/PMC13618891/"],
      ["NCCIH: coenzima Q10", "https://www.nccih.nih.gov/health/coenzyme-q10"],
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
    sections: [
      {
        h: "Qué dice la evidencia",
        p: [
          "El [NCCIH](https://www.nccih.nih.gov/health/ashwagandha) indica que algunas preparaciones podrían ayudar con el insomnio y el estrés, y que su efecto sobre la ansiedad no está claro. [MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/953.html) la considera posiblemente eficaz también para la ansiedad."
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
  })
]);

/** Guía que corresponde a una ficha de producto. */
export function guideForProduct(id) {
  const guide = GUIDES.find((g) => g.products.includes(id) && g.products.length < 3);
  if (!guide) throw new Error("No hay guía para " + id);
  return guide;
}
