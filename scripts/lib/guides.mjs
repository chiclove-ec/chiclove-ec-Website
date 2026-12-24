// Contenido de las guías (/guias y una página por activo). Solo lo lee Node al generar.
//
// Son las páginas que responden a las búsquedas informativas («gomitas de melatonina cómo
// tomar», «vinagre de manzana en gomitas para qué sirve»). Reglas de redacción:
//   - Cada afirmación de salud tiene su fuente en `sources` (abiertas y comprobadas en
//     la fecha de `reviewed`). Sin fuente, no se escribe.
//   - Primero lo que el activo aporta según esa fuente; después, los límites y las
//     precauciones, en pocas palabras y con tono neutro. Se resumen, no se esconden: si
//     un dato cambia lo que alguien puede esperar o su seguridad, está en la guía.
//   - Cada guía abre con tres hallazgos (`findings`, de guide-findings.mjs) y con la compra
//     (`offer`: una frase por fórmula). La intro dice en la primera línea qué gana quien lee.
//   - La última sección enlaza la fórmula que lleva el activo.
//   - ARCSA (art. 46 de la resolución ARCSA-DE-028-2016-YMIH) prohíbe prometer alivio,
//     tratamiento o curación: se describe la evidencia, no se promete nada.
//   - Nunca un precio escrito: los precios salen del catálogo al generar.
import { findingsByKey } from "./guide-findings.mjs";
import { MORE_GUIDES } from "./guides-more.mjs";

export const GUIDES_PUBLISHED = "2026-12-22";
const REVIEWED = "2026-12-24";
const REVIEWED_LABEL = "24 de diciembre de 2026";

export const GUIDES_HUB = Object.freeze({
  slug: "guias",
  title: "Guías de gomitas de vitaminas en Ecuador",
  h1: "Guías de gomitas de vitaminas",
  description:
    "Qué gomita va contigo y por qué: guías con estudios sobre inflamación, sueño, cabello, piel, estrés y deseo. Compara y compra en Ecuador.",
  intro:
    "Qué aporta cada ingrediente, cómo tomarlo y qué fórmula va contigo. Explicado con palabras sencillas y con sus fuentes a la vista."
});

const SUPPLEMENT_SOURCE = [
  "NCCIH: uso adecuado de los suplementos dietéticos",
  "https://www.nccih.nih.gov/health/espanol/uso-adecuado-de-los-suplementos-dieteticos"
];

/* Las fuentes de los hallazgos se suman solas a la lista de la guía, sin repetir. */
const base = (guide) => {
  const findings = findingsByKey(guide.findings);
  const sources = new Map([...guide.sources, ...findings.map((f) => f.source)].map((source) => [source[1], source]));
  for (const id of guide.products) if (!guide.offer[id]) throw new Error(guide.slug + ": sin frase de compra para " + id);
  return Object.freeze({
    findingsTitle: "Lo que ha visto la ciencia", published: GUIDES_PUBLISHED, reviewed: REVIEWED, reviewedLabel: REVIEWED_LABEL,
    ...guide, findings, sources: [...sources.values()]
  });
};

// Segunda tanda: temas que están en tendencia y que tocan una de nuestras fórmulas.
const added = (guide) =>
  base({ published: "2026-12-23", ...guide });

export const GUIDES = Object.freeze([
  base({
    slug: "melatonina-en-gomitas",
    crumb: "Melatonina en gomitas",
    title: "Gomitas para dormir con melatonina",
    h1: "Gomitas de melatonina para dormir: para qué sirven y cómo tomarlas",
    linkText: "Guía: cómo tomar las gomitas de melatonina",
    summary: "Dormirte antes y dormir mejor: qué se ha medido y cómo tomarlas.",
    description:
      "Dormirte antes y dormir mejor: lo que se midió con melatonina en 1683 personas, cuándo tomar tus gomitas y su precio en Ecuador.",
    intro:
      "Dormirte antes, dormir un poco más y dormir mejor: las tres cosas se han medido con la melatonina, la hormona con la que tu cuerpo se prepara para la noche. En gomita es tan fácil como apagar la luz.",
    products: ["sleep-vitamins"],
    findings: ["melatoninaAntes", "melatoninaCalidad", "melatoninaMomento"],
    offer: {
      "sleep-vitamins": "Melatonina y vitamina B6 con sabor a fresa, para que apagar la luz sea lo último que hagas."
    },
    keywords: ["gomitas para dormir", "gomitas de melatonina", "melatonina para qué sirve", "gomitas para dormir adultos", "melatonina efectos secundarios", "cómo tomar melatonina"],
    actives: ["Melatonina", "Vitamina B6"],
    sections: [
      {
        h: "Lo que hace por tu noche",
        p: [
          "Te ayuda a dormirte antes y mejora el conjunto del descanso. En un [análisis de 19 estudios con 1683 personas](https://pubmed.ncbi.nlm.nih.gov/23691095/) con problemas de sueño, acortó el tiempo hasta dormirse, alargó el sueño y mejoró su calidad. Y el efecto no se perdió al seguir tomándola.",
          "[MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/940.html) la considera probablemente eficaz para quienes se duermen muy tarde aunque quieran acostarse antes. El [NCCIH](https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know) añade que también puede ayudar con el desfase horario de los viajes."
        ]
      },
      {
        h: "Cómo se toman",
        ul: [
          "Con algo de margen antes de acostarte y dentro de la dosis de la etiqueta. Un [análisis de 26 ensayos](https://pubmed.ncbi.nlm.nih.gov/38888087/) vio que adelantar la toma ayuda más que dejarla para el último momento.",
          "Con la luz baja y el celular lejos: la oscuridad es la señal natural de la melatonina.",
          "Con un horario parecido cada noche, para que tu cuerpo reconozca la rutina.",
          "Ya en casa: no conduzcas ni manejes maquinaria durante las 4 o 5 horas siguientes."
        ]
      },
      {
        h: "Con vitamina B6, no solo melatonina",
        p: ["La [vitamina B6](https://medlineplus.gov/spanish/ency/article/002402.htm) ayuda a mantener la función normal del sistema nervioso. En Sleep Vitamins va junto a la melatonina en la misma gomita."]
      },
      {
        h: "Antes de tomarlas",
        ul: [
          "No se recomiendan en el embarazo ni la lactancia. En niños, solo con indicación del pediatra.",
          "Consulta a tu médico si tomas anticoagulantes, sedantes, anticonvulsivos, inmunosupresores o medicación para la diabetes o la presión.",
          "A corto plazo la melatonina parece segura para la mayoría de los adultos. Puede dar somnolencia, dolor de cabeza, mareo o náuseas.",
          "Si duermes mal desde hace un mes o más, un médico puede ayudarte a encontrar la causa."
        ]
      },
      {
        h: "Tu noche empieza con algo rico",
        p: [
          "[Sleep Vitamins](sleep-vitamins) reúne melatonina y vitamina B6 con sabor a fresa. Queda en el velador, se toma sin agua y se vuelve la señal de que el día terminó."
        ]
      }
    ],
    faq: [
      ["¿A qué hora tomo las gomitas de melatonina?", "Antes de dormir, como indica la etiqueta, y cuando ya no vayas a conducir."],
      ["¿Qué tan rápido hacen efecto?", "Cambia según la persona. En los estudios, quienes tomaron melatonina se durmieron antes que quienes tomaron placebo, unos 7 minutos en promedio."],
      ["¿Puedo tomarlas todas las noches?", "El uso a corto plazo parece seguro; a largo plazo hay menos datos. Si las necesitas a diario por mucho tiempo, coméntalo con tu médico."],
      ["¿Puedo tomarlas si estoy embarazada?", "No se recomienda durante el embarazo ni la lactancia."],
      ["¿Hay gomitas para dormir para niños?", "Sleep Vitamins es solo para adultos. En los niños, la melatonina se reserva para una necesidad médica, con la dosis que indique el pediatra."],
      ["¿Dónde comprar gomitas para dormir en Ecuador?", "En [la ficha de Sleep Vitamins](sleep-vitamins) ves el precio con IVA y la pides por WhatsApp, con envío a todo el país. También hay otras marcas en farmacias y supermercados: compara cuántas gomitas trae el frasco y su dosis."]
    ],
    sources: [
      ["Ferracioli-Oda y colaboradores, PLoS One 2013", "https://pubmed.ncbi.nlm.nih.gov/23691095/"],
      ["MedlinePlus: melatonina", "https://medlineplus.gov/spanish/druginfo/natural/940.html"],
      ["NCCIH: Melatonin, what you need to know", "https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know"],
      ["MedlinePlus: vitamina B6", "https://medlineplus.gov/spanish/ency/article/002402.htm"],
      SUPPLEMENT_SOURCE
    ]
  }),
  base({
    slug: "vinagre-de-manzana-en-gomitas",
    crumb: "Vinagre de manzana en gomitas",
    title: "Gomitas de vinagre de manzana y jengibre",
    h1: "Vinagre de manzana en gomitas: para qué sirve y cómo tomarlo",
    linkText: "Guía: para qué sirve el vinagre de manzana en gomitas",
    summary: "Lo que se ha visto con el jengibre y la inflamación, y cómo te ayuda a sentirte más ligero.",
    description:
      "Con jengibre bajaron los marcadores de inflamación en 29 ensayos. Qué aporta junto al vinagre de manzana, cómo tomar las gomitas y precio en Ecuador.",
    intro:
      "Esta gomita une dos clásicos del bienestar. El jengibre bajó los marcadores de inflamación en 29 ensayos clínicos, y el vinagre de manzana ayuda a que la glucosa suba menos después de comer. Todo con sabor a manzana y sin el trago ácido.",
    products: ["vinagre-de-manzana"],
    findings: ["jengibreInflamacion", "jengibreDigestion", "vinagreGlucosa"],
    offer: {
      "vinagre-de-manzana": "Jengibre y vinagre de manzana cada día, con sabor a manzana y sin el trago ácido."
    },
    keywords: ["gomitas de vinagre de manzana", "vinagre de manzana para qué sirve", "gomitas ACV", "vinagre de manzana con jengibre", "jengibre para la inflamación", "vinagre de manzana para desinflamar", "vinagre de manzana efectos secundarios"],
    actives: ["Vinagre de manzana", "Extracto de jengibre"],
    sections: [
      {
        h: "Jengibre e inflamación: su punto fuerte",
        p: [
          "Cuando hay inflamación, tu hígado produce [proteína C reactiva](https://medlineplus.gov/spanish/pruebas-de-laboratorio/prueba-de-proteina-c-reactiva-pcr/), y por eso los médicos la miden en la sangre. Una [revisión de 2025 con 29 ensayos](https://pubmed.ncbi.nlm.nih.gov/41123858/) vio que con jengibre baja esa proteína y también otros dos marcadores, el TNF-α y la IL-6. Además mejoró la capacidad antioxidante.",
          "No es un dato aislado: [otra revisión, con 16 ensayos y 1010 personas](https://pubmed.ncbi.nlm.nih.gov/32763761/), ya había medido menos proteína C reactiva y menos TNF-α. Es un apoyo diario desde la alimentación y no reemplaza un antiinflamatorio ni un tratamiento."
        ]
      },
      {
        h: "Una barriga más ligera después de comer",
        p: [
          "Si lo que sientes es llenura o hinchazón, el jengibre también suma. En [126 personas con digestión pesada](https://pubmed.ncbi.nlm.nih.gov/25954317/), cuatro semanas de jengibre con alcachofa redujeron las dos cosas más que el placebo. Y en [24 personas sanas](https://pubmed.ncbi.nlm.nih.gov/18403946/), el estómago se vació en la mitad de tiempo. Tienes más ideas en [qué hacer con la hinchazón](hinchazon-abdominal)."
        ]
      },
      {
        h: "Lo que suma el vinagre de manzana",
        p: [
          "Contiene ácido acético, y su mejor momento es la comida: una [revisión de ensayos](https://pubmed.ncbi.nlm.nih.gov/28292654/) vio que la glucosa y la insulina suben menos cuando se toma vinagre al comer. [Otra, de 9 estudios](https://pubmed.ncbi.nlm.nih.gov/34187442/), midió además menos colesterol total. Se ha estudiado sobre todo con vinagre líquido."
        ]
      },
      {
        h: "Por qué elegirlo en gomita",
        ul: [
          "No tiene el sabor fuerte ni el olor del vinagre líquido.",
          "No hay que medir ni diluir nada.",
          "Va contigo al trabajo o de viaje, y así es más fácil ser constante."
        ]
      },
      {
        h: "Cómo sacarle provecho",
        p: [
          "Toma 2 en ayunas o 1 después de la comida, todos los días. Los estudios con jengibre midieron cambios después de semanas, así que la constancia es tu mejor aliada, y ahí una gomita rica gana al vaso de vinagre. Si tu meta es el peso, mira [cómo encaja en un plan realista](vinagre-de-manzana-para-bajar-de-peso)."
        ]
      },
      {
        h: "Antes de tomarlas",
        ul: [
          "Consulta a tu médico si usas anticoagulantes, insulina u otra medicación para la diabetes, diuréticos o digoxina, o si tienes el potasio bajo.",
          "Pregunta también si tienes reflujo o gastritis activa, o si estás en embarazo o lactancia.",
          "No superes la dosis de la etiqueta."
        ]
      },
      {
        h: "Las dos cosas, en una gomita",
        p: [
          "[Vinagre de Manzana](vinagre-de-manzana) de Chic&Love reúne vinagre de manzana y extracto de jengibre. Es vegana, sin gluten y sin lactosa, y cabe en la cartera."
        ]
      }
    ],
    faq: [
      ["¿Para qué sirven las gomitas de vinagre de manzana?", "Para sumar jengibre y vinagre de manzana a tu día. El jengibre es el que tiene mejores datos en marcadores de inflamación y en digestión; el vinagre, en la glucosa después de comer."],
      ["¿El vinagre de manzana desinflama?", "En esta fórmula, lo que se ha estudiado para la inflamación es el jengibre: 29 ensayos midieron marcadores más bajos. El vinagre por sí solo todavía no tiene ese respaldo, y por eso van juntos."],
      ["¿Las gomitas de vinagre de manzana adelgazan?", "Por sí solas no. Pueden acompañar un plan con buena alimentación y actividad física, que es lo que hace el cambio."],
      ["¿Puedo tomarlas si tengo diabetes?", "Consulta primero: el vinagre puede interactuar con la insulina y los antidiabéticos."],
      ["¿Qué ventaja tienen frente al vinagre líquido?", "Llevan jengibre, saben a manzana y no hay que medir, diluir ni aguantar la acidez. Así es más fácil tomarlas todos los días."]
    ],
    sources: [
      ["Hadi y colaboradores, BMC Complement Med Ther 2021: vinagre de manzana", "https://pubmed.ncbi.nlm.nih.gov/34187442/"],
      ["Giacosa y colaboradores, 2015: jengibre y alcachofa", "https://pubmed.ncbi.nlm.nih.gov/25954317/"],
      ["Morvaridzadeh y colaboradores, Cytokine 2020: jengibre", "https://pubmed.ncbi.nlm.nih.gov/32763761/"],
      ["MedlinePlus: prueba de proteína C reactiva", "https://medlineplus.gov/spanish/pruebas-de-laboratorio/prueba-de-proteina-c-reactiva-pcr/"],
      ["MedlinePlus: vinagre de sidra de manzana", "https://medlineplus.gov/spanish/druginfo/natural/816.html"],
      ["Wu y colaboradores, Eur J Gastroenterol Hepatol 2008: jengibre", "https://pubmed.ncbi.nlm.nih.gov/18403946/"],
      SUPPLEMENT_SOURCE
    ]
  }),
  base({
    slug: "gomitas-para-cabello-y-unas",
    crumb: "Gomitas para cabello y uñas",
    title: "Gomitas para el cabello y las uñas",
    h1: "Gomitas para el cabello y las uñas: qué hacen la biotina y el zinc",
    linkText: "Guía: biotina y zinc para cabello y uñas",
    summary: "Biotina, zinc, vitamina D y ashwagandha: qué han visto los estudios.",
    description:
      "Cabello más denso y uñas más firmes: lo que se ha visto con ashwagandha y biotina, cómo tomar las gomitas y cuánto cuestan en Ecuador.",
    intro:
      "Cabello más denso y uñas más firmes: eso es lo que han medido los estudios con varios de los activos de esta fórmula. Reúne biotina, zinc, vitamina D y ashwagandha en dos gomitas al día, para darle a tu cabello lo que necesita mientras crece.",
    products: ["hair-nails-forte"],
    findings: ["ashwaCabello", "biotinaUnas", "vitaminaDCabello"],
    offer: {
      "hair-nails-forte": "Siete activos para tu cabello y tus uñas en 2 gomitas con sabor a arándanos."
    },
    keywords: ["gomitas para el cabello", "gomitas de biotina", "biotina para el cabello", "vitaminas para las uñas", "uñas quebradizas"],
    actives: ["Biotina", "Zinc", "Ácido fólico", "Vitamina B12", "Vitamina A"],
    sections: [
      {
        h: "Biotina: uñas más firmes y cabello bien nutrido",
        p: [
          "En las uñas es donde más brilla: en un estudio con uñas frágiles, [41 de las 45 personas evaluadas](https://pubmed.ncbi.nlm.nih.gov/2648686/) las tuvieron más firmes y duras con biotina diaria. Y una [revisión de 18 casos](https://pubmed.ncbi.nlm.nih.gov/28879195/) con problemas de cabello o uñas vio mejoría en todos los que la tomaron.",
          "Eran personas con una carencia o con uñas quebradizas, y ahí es donde más se nota. La [Academia Americana de Dermatología](https://www.aad.org/public/diseases/hair-loss/causes/18-causes) lo explica así: si falta biotina, hierro, proteína o zinc, el cabello se cae, y puede volver a crecer cuando el cuerpo recibe lo que le faltaba. Si ya cubres tus niveles, te ayuda a mantenerlos."
        ]
      },
      {
        h: "Ashwagandha: el activo que sorprende",
        p: [
          "Se conoce por el estrés, pero en 2026 un [ensayo de 75 días](https://pubmed.ncbi.nlm.nih.gov/41770039/) la probó en personas con caída del cabello o problemas de piel. Con ashwagandha mejoraron la densidad y el crecimiento del cabello más que con placebo. Está en nuestra fórmula."
        ]
      },
      {
        h: "Zinc, vitamina D y el resto del equipo",
        ul: [
          "La vitamina D: en una [revisión de 23 estudios](https://pubmed.ncbi.nlm.nih.gov/38010941/), quienes tenían caída del cabello solían tenerla baja con más frecuencia.",
          "El [zinc](https://medlineplus.gov/spanish/ency/article/002416.htm) participa en la división y el crecimiento de las células.",
          "El [ácido fólico](https://medlineplus.gov/spanish/ency/article/002408.htm) ayuda al crecimiento de los tejidos y trabaja junto con la vitamina B12.",
          "La [vitamina A](https://medlineplus.gov/spanish/ency/article/002400.htm) ayuda a formar y mantener la piel sana."
        ]
      },
      {
        h: "Cómo tomarlas para ser constante",
        p: [
          "El cabello crece despacio, así que la constancia importa más que la cantidad. Toma la dosis de la etiqueta después de comer, a la misma hora, y acompáñala con suficiente proteína. Una foto al mes, con la misma luz, te deja comparar mejor que el espejo."
        ]
      },
      {
        h: "Antes de tomarlas",
        ul: [
          "Avisa que tomas biotina antes de un análisis de sangre: puede alterar algunos resultados, como la troponina, según la [FDA](https://www.fda.gov/medical-devices/in-vitro-diagnostics/biotin-interference-troponin-lab-tests-assays-subject-biotin-interference).",
          "En embarazo o lactancia, o si tomas medicación, consulta primero. Esta fórmula lleva vitamina A y [ashwagandha](ashwagandha-en-gomitas), que no es para enfermedades del hígado, autoinmunes o de la tiroides sin indicación médica.",
          "Si la caída es intensa, repentina o en placas, empieza por el dermatólogo. Aquí tienes [las causas más frecuentes](vitaminas-para-la-caida-del-cabello)."
        ]
      },
      {
        h: "Siete activos, un solo hábito",
        p: [
          "[Hair & Nails Forte](hair-nails-forte) reúne biotina, zinc, ácido fólico, vitaminas A, B12 y D, y ashwagandha. Es vegana y es la fórmula con la que nació la marca."
        ]
      }
    ],
    faq: [
      ["¿En cuánto tiempo se nota la biotina en el cabello?", "No hay un plazo garantizado. En los estudios, los cambios en el cabello con ashwagandha se midieron a los 75 días, y los de las uñas con biotina, tras unos 5 meses. Dale constancia."],
      ["¿Las gomitas para cabello sirven también para las uñas?", "Sí están pensadas para las dos cosas: el cabello y las uñas comparten nutrientes como la biotina y el zinc."],
      ["¿Puedo tomarlas junto a otro multivitamínico?", "Revisa las etiquetas para no repetir activos, sobre todo zinc, ácido fólico y vitaminas A y D."]
    ],
    sources: [
      ["Floersheim, Z Hautkr 1989: biotina y uñas", "https://pubmed.ncbi.nlm.nih.gov/2648686/"],
      ["Academia Americana de Dermatología: causas de la caída", "https://www.aad.org/public/diseases/hair-loss/causes/18-causes"],
      ["Patel y colaboradores, Skin Appendage Disord 2017: biotina", "https://pubmed.ncbi.nlm.nih.gov/28879195/"],
      ["MedlinePlus: biotina y ácido pantoténico", "https://medlineplus.gov/spanish/ency/article/002410.htm"],
      ["MedlinePlus: zinc en la dieta", "https://medlineplus.gov/spanish/ency/article/002416.htm"],
      ["MedlinePlus: ácido fólico", "https://medlineplus.gov/spanish/ency/article/002408.htm"],
      ["MedlinePlus: vitamina A", "https://medlineplus.gov/spanish/ency/article/002400.htm"],
      ["FDA: biotina y pruebas de troponina", "https://www.fda.gov/medical-devices/in-vitro-diagnostics/biotin-interference-troponin-lab-tests-assays-subject-biotin-interference"]
    ]
  }),
  base({
    slug: "colageno-en-gomitas",
    crumb: "Colágeno en gomitas",
    title: "Gomitas de colágeno para la piel",
    h1: "Colágeno en gomitas: qué aporta a tu piel",
    linkText: "Guía: qué aporta el colágeno a la piel",
    summary: "Hidratación, elasticidad y por qué va tan bien con la vitamina C.",
    description:
      "Piel más hidratada y elástica: lo que vieron 26 ensayos con colágeno, por qué va con vitamina C y precio de las gomitas en Ecuador.",
    intro:
      "Una piel más hidratada y elástica: es lo que encontraron 26 ensayos clínicos con 1721 personas que tomaron colágeno. Es la proteína que da estructura a tu piel, y cuidarla puede ser tan rico como una gomita de frutos rojos.",
    products: ["radiant-skin"],
    findings: ["colagenoPiel", "colagenoVitaminas", "colagenoTiempo"],
    offer: {
      "radiant-skin": "Colágeno, coenzima Q10, biotina y vitaminas C y E en 2 gomitas con sabor a frutos rojos."
    },
    keywords: ["gomitas de colágeno", "colágeno hidrolizado", "péptidos de colágeno", "colágeno para la piel", "colágeno con vitamina C", "coenzima Q10"],
    actives: ["Colágeno", "Vitamina C", "Coenzima Q10", "Vitamina E", "Biotina"],
    sections: [
      {
        h: "Más hidratación y elasticidad",
        p: [
          "Es el beneficio mejor estudiado. La [revisión de 26 ensayos](https://pubmed.ncbi.nlm.nih.gov/37432180/) lo vio frente al placebo, y [MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/1606.html) califica el colágeno como posiblemente eficaz para la piel seca y para el envejecimiento de la piel. Una [revisión más reciente, de 2026](https://pubmed.ncbi.nlm.nih.gov/43047141/), añade que la piel también pierde menos agua.",
          "Los ensayos usaron sobre todo de 2,5 a 10 gramos al día, en periodos de hasta 6 meses. No todos los expertos están convencidos: [otro análisis de 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13618891/) pide más estudios independientes."
        ]
      },
      {
        h: "El secreto está en la mezcla",
        p: [
          "Tu cuerpo necesita [vitamina C](https://medlineplus.gov/spanish/ency/article/002404.htm) para fabricar su propio colágeno. Por eso tiene sentido tomarlos juntos: en un [ensayo con 72 mujeres](https://pubmed.ncbi.nlm.nih.gov/31627309/), una bebida con colágeno, vitaminas C y E, biotina y zinc mejoró la hidratación, la elasticidad, la suavidad y la densidad de la piel en 12 semanas. Buena parte de esa mezcla está en Radiant Skin."
        ]
      },
      {
        h: "Y un extra: la coenzima Q10",
        p: [
          "En un [ensayo de 12 semanas](https://pubmed.ncbi.nlm.nih.gov/27548886/), quienes la tomaron tuvieron la piel más suave y menos arrugas visibles que con placebo. La contamos entera en [coenzima Q10 para la piel](coenzima-q10-para-la-piel). La [vitamina E](https://medlineplus.gov/spanish/ency/article/002406.htm) completa la fórmula: protege los tejidos del daño de los radicales libres."
        ]
      },
      {
        h: "Colágeno hidrolizado y péptidos: ¿es lo mismo?",
        p: ["En la práctica, sí. Son trozos más pequeños de la proteína completa, y es la forma que se ha estudiado en la piel."]
      },
      {
        h: "Cómo acompañarlo",
        ul: [
          "Tómalo a diario, después de comer, dentro de la dosis de la etiqueta.",
          "Usa protector solar: es el mejor aliado de cualquier rutina de piel.",
          "Bebe agua, duerme bien y come suficiente proteína."
        ]
      },
      {
        h: "Antes de tomarlas",
        ul: [
          "No se recomienda en el embarazo ni la lactancia.",
          "Su colágeno es bovino: no es apto para dietas veganas o vegetarianas ni para alergia a la proteína bovina.",
          "La [coenzima Q10](https://www.nccih.nih.gov/health/coenzyme-q10) puede interactuar con la warfarina, la insulina y algunos tratamientos contra el cáncer: consulta si los usas."
        ]
      },
      {
        h: "Tu piel, desde dentro",
        p: ["[Radiant Skin Vitamins](radiant-skin) es nuestra única fórmula con colágeno, y lo reúne con coenzima Q10, biotina y vitaminas C y E."]
      }
    ],
    faq: [
      ["¿Para qué sirve el colágeno en gomitas?", "Para cuidar la piel desde dentro. Los estudios con colágeno hidrolizado midieron una piel más hidratada y elástica que con placebo."],
      ["¿El colágeno quita las arrugas?", "No las borra. Donde los estudios coinciden es en una piel más hidratada y elástica, que se ve y se siente mejor cuidada. Sobre las arrugas faltan datos firmes."],
      ["¿Cuánto tiempo hay que tomar colágeno?", "Dale al menos 12 semanas, que es cuando los estudios ven la mejora en la elasticidad. No es un plazo garantizado, y la constancia es lo que cuenta."],
      ["¿El colágeno en gomitas es vegano?", "No, el de Radiant Skin es de origen bovino."],
      ["¿Puedo tomarlo con biotina?", "Radiant Skin ya lleva biotina, así que no necesitas sumar otro complemento con biotina."]
    ],
    sources: [
      ["Žmitek y colaboradores, BioFactors 2017: coenzima Q10", "https://pubmed.ncbi.nlm.nih.gov/27548886/"],
      ["Pu y colaboradores, Nutrients 2023", "https://pubmed.ncbi.nlm.nih.gov/37432180/"],
      ["MedlinePlus: péptidos de colágeno", "https://medlineplus.gov/spanish/druginfo/natural/1606.html"],
      ["Grimes y Mahto, J Cosmet Dermatol 2026", "https://pmc.ncbi.nlm.nih.gov/articles/PMC13618891/"],
      ["MedlinePlus: vitamina C", "https://medlineplus.gov/spanish/ency/article/002404.htm"],
      ["MedlinePlus: vitamina E", "https://medlineplus.gov/spanish/ency/article/002406.htm"],
      ["NCCIH: coenzima Q10", "https://www.nccih.nih.gov/health/coenzyme-q10"]
    ]
  }),
  base({
    slug: "ashwagandha-en-gomitas",
    crumb: "Ashwagandha en gomitas",
    title: "Gomitas de ashwagandha: para qué sirven",
    h1: "Gomitas de ashwagandha: para qué sirven y cómo tomarlas",
    linkText: "Guía: ashwagandha para el estrés y el descanso",
    summary: "Menos estrés, menos cortisol y mejor descanso: lo que se ha medido.",
    description:
      "El estrés percibido bajó un 44 % en 60 días en un ensayo con ashwagandha. Para qué sirve, cómo tomar las gomitas y precio en Ecuador.",
    intro:
      "El estrés percibido bajó un 44 % en 60 días. Es lo que midió un ensayo clínico con extracto de ashwagandha, frente a un 5,5 % con placebo. Por eso esta raíz de la medicina ayurvédica interesa tanto a quienes viven a mil.",
    products: ["anti-stress"],
    findings: ["ashwaEstres", "ashwaCortisol", "ashwaSueno"],
    offer: {
      "anti-stress": "Ashwagandha, melisa y ginseng en 2 gomitas con sabor a naranja, para tus semanas más intensas."
    },
    keywords: ["gomitas de ashwagandha", "ashwagandha para qué sirve", "ashwagandha para mujeres", "ashwagandha para hombres", "ashwagandha efectos secundarios", "ashwagandha contraindicaciones", "adaptógenos"],
    actives: ["Ashwagandha", "Melisa", "Ginseng"],
    sections: [
      {
        h: "Menos estrés, y se nota en la sangre",
        p: [
          "En ese [ensayo con 64 adultos con estrés crónico](https://pubmed.ncbi.nlm.nih.gov/23439798/) bajó también el cortisol, la hormona del estrés: un 28 % con ashwagandha y un 8 % con placebo. Y no está solo: una [revisión de 9 ensayos con 558 personas](https://pubmed.ncbi.nlm.nih.gov/39348746/) encontró mejores puntajes de estrés y ansiedad.",
          "El [NCCIH](https://www.nccih.nih.gov/health/ashwagandha) indica que algunas preparaciones pueden ayudar con el estrés y el insomnio, y [MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/953.html) la considera posiblemente eficaz para ambos. Cada ensayo usó su extracto, así que la respuesta varía de una persona a otra. Si te interesa el cortisol, sigue en [cortisol y estrés](cortisol-y-estres)."
        ]
      },
      {
        h: "Descansas mejor y rindes mejor",
        p: [
          "Una [revisión de 5 ensayos con 400 personas](https://pubmed.ncbi.nlm.nih.gov/34559859/) vio una mejora pequeña pero clara del sueño, mayor en quienes tenían insomnio y a partir de 8 semanas. Y en un [ensayo con 120 adultos](https://pubmed.ncbi.nlm.nih.gov/39498904/) mejoraron la memoria, la atención, el ánimo y el vigor."
        ]
      },
      {
        h: "Ashwagandha en mujeres y en hombres",
        ul: [
          "En mujeres: en un [ensayo con 80 participantes con poco deseo](https://pubmed.ncbi.nlm.nih.gov/36447681/), mejoró la función sexual más que el placebo en 8 semanas. No es para el embarazo ni la lactancia.",
          "En hombres: en un [ensayo con hombres de 40 a 70 años con sobrepeso](https://pubmed.ncbi.nlm.nih.gov/30854916/), la testosterona subió un 14,7 % más que con placebo, pero el cansancio, el vigor y el bienestar sexual no mejoraron más que con él.",
          "En los dos, su uso con más estudios es el estrés."
        ]
      },
      {
        h: "Con melisa y ginseng, mejor acompañada",
        p: [
          "La melisa, o [toronjil](toronjil-para-los-nervios), es la planta de la calma: una [revisión de ensayos clínicos](https://pubmed.ncbi.nlm.nih.gov/34449930/) encontró mejores puntajes de ansiedad y ánimo que con placebo. El [ginseng](ginseng-para-que-sirve) aporta el lado contrario, el de las ganas: 19 ensayos vieron un efecto pequeño pero favorable sobre el cansancio."
        ]
      },
      {
        h: "Cómo tomarla",
        p: ["Sigue la dosis de la etiqueta y úsala en las temporadas de más exigencia: se ha estudiado hasta por 3 meses. Si notas sueño, no conduzcas."]
      },
      {
        h: "Antes de tomarla",
        ul: [
          "No es para el embarazo ni la lactancia, ni si tienes una enfermedad del hígado, autoinmune o de la tiroides, o cáncer de próstata sensible a hormonas, salvo que tu médico lo indique.",
          "Consulta antes si te van a operar o si tomas hormona tiroidea, sedantes, anticonvulsivos, inmunosupresores o medicación para la diabetes o la presión.",
          "Puede causar malestar de estómago o diarrea. En casos raros se ha descrito daño al hígado: si notas la piel amarilla u orina oscura, suspéndela y ve al médico."
        ]
      },
      {
        h: "Serenidad para días intensos",
        p: ["[Anti-Stress Gummies](anti-stress) reúne ashwagandha, melisa y ginseng en una gomita vegana con sabor a naranja. Si la ansiedad es fuerte o dura semanas, busca además a un profesional de la salud mental."]
      }
    ],
    faq: [
      ["¿Para qué sirve la ashwagandha?", "Para llevar mejor las temporadas de estrés y descansar mejor, que son sus dos usos con más estudios."],
      ["¿La ashwagandha quita la ansiedad?", "No es un tratamiento. Algunos estudios vieron mejores puntajes de ansiedad que con placebo, pero no reemplaza la ayuda profesional."],
      ["¿Puedo tomarla de noche?", "Sí, siguiendo la etiqueta. A algunas personas les da sueño, así que no conduzcas después."],
      ["¿Sirve si tengo problemas de tiroides?", "No sin indicación de tu médico: puede influir en las hormonas tiroideas."],
      ["¿Dónde comprar ashwagandha en Ecuador?", "La tienes en gomitas en [la ficha de Anti-Stress](anti-stress), con el precio con IVA y envío a todo el país. También se vende en cápsulas en farmacias y tiendas naturales."]
    ],
    sources: [
      ["Li y colaboradores, J Integr Complement Med 2023: ginseng", "https://pubmed.ncbi.nlm.nih.gov/36730693/"],
      ["Kale y colaboradores, J Psychoactive Drugs 2026: ashwagandha", "https://pubmed.ncbi.nlm.nih.gov/39498904/"],
      ["Arumugam y colaboradores, Explore 2024", "https://pubmed.ncbi.nlm.nih.gov/39348746/"],
      ["Cheah y colaboradores, PLoS One 2021", "https://pubmed.ncbi.nlm.nih.gov/34559859/"],
      ["Ghazizadeh y colaboradores, Phytother Res 2021: melisa", "https://pubmed.ncbi.nlm.nih.gov/34449930/"],
      ["Ajgaonkar y colaboradores, Cureus 2022: ashwagandha en mujeres", "https://pubmed.ncbi.nlm.nih.gov/36447681/"],
      ["Lopresti y colaboradores, Am J Mens Health 2019: ashwagandha en hombres", "https://pubmed.ncbi.nlm.nih.gov/30854916/"],
      ["NCCIH: ashwagandha", "https://www.nccih.nih.gov/health/ashwagandha"],
      ["MedlinePlus: ashwagandha", "https://medlineplus.gov/spanish/druginfo/natural/953.html"]
    ]
  }),
  base({
    slug: "maca-en-gomitas",
    crumb: "Maca en gomitas",
    title: "Gomitas de maca: para qué sirven",
    h1: "Gomitas de maca: para qué sirven en hombres y mujeres",
    linkText: "Guía: maca para hombres y mujeres",
    summary: "La raíz andina de la energía y el deseo, y las plantas que la acompañan.",
    description:
      "Más deseo desde la semana 8 en un ensayo con hombres sanos. Qué aporta la maca a hombres y mujeres, cómo tomarla y precio en Ecuador.",
    intro:
      "Más deseo desde la semana 8: es lo que notaron los hombres sanos que tomaron maca en un ensayo clínico. En mujeres en la menopausia también mejoró la vida íntima. Esta raíz de los Andes lleva siglos con esa fama, y aquí tienes lo que se ha medido.",
    products: ["sexual-booster-women", "sexual-booster-men"],
    findings: ["macaHombres", "macaMujeres", "fenogrecoLibido"],
    offer: {
      "sexual-booster-women": "Maca, damiana y ashwagandha para ella, con sabor a cereza.",
      "sexual-booster-men": "Maca, fenogreco, zinc y L-arginina para él, con sabor a cereza."
    },
    keywords: ["gomitas de maca", "maca para qué sirve", "maca para hombres", "maca para mujeres", "libido"],
    actives: ["Maca", "Damiana", "Fenogreco", "L-arginina", "Zinc", "Ashwagandha"],
    sections: [
      {
        h: "Maca: el deseo, medido",
        p: [
          "En un [ensayo de 12 semanas con hombres sanos](https://pubmed.ncbi.nlm.nih.gov/12472620/), quienes tomaron maca notaron más deseo sexual que con placebo desde la semana 8, sin que cambiaran sus hormonas. En [14 mujeres en la menopausia](https://pubmed.ncbi.nlm.nih.gov/18784609/) bajaron, en 6 semanas, los puntajes de ansiedad, desánimo y dificultades sexuales.",
          "Una [revisión de cuatro ensayos](https://pmc.ncbi.nlm.nih.gov/articles/PMC2928177/) recoge resultados positivos en los dos. Son estudios pequeños y no todos coinciden, así que tómala como un apoyo y no como una garantía."
        ]
      },
      {
        h: "Para él: maca con fenogreco, zinc y L-arginina",
        ul: [
          "Fenogreco: en un [ensayo con 60 hombres sanos](https://pubmed.ncbi.nlm.nih.gov/21312304/), un extracto combinado con minerales mejoró la excitación y el orgasmo en 6 semanas. Más en [fenogreco para hombres](fenogreco-para-hombres).",
          "[L-arginina](https://medlineplus.gov/spanish/druginfo/natural/875.html): el cuerpo la convierte en óxido nítrico, que abre los vasos sanguíneos y mejora el flujo de la sangre. Los estudios sobre función sexual usaron varios gramos al día, más de lo que cabe esperar en una gomita.",
          "[Zinc](https://medlineplus.gov/spanish/ency/article/002416.htm): participa en la división y el crecimiento de las células."
        ]
      },
      {
        h: "Para ella: maca con damiana y ashwagandha",
        ul: [
          "[Ashwagandha](ashwagandha-en-gomitas): en un [ensayo con 80 mujeres con poco deseo](https://pubmed.ncbi.nlm.nih.gov/36447681/) mejoró el deseo, la excitación y la satisfacción más que el placebo en 8 semanas.",
          "Damiana: planta de uso tradicional como tónico. Con otras tres plantas, en un estudio piloto sin placebo, mejoró el deseo. Lo contamos en [libido femenina](libido-femenina)."
        ]
      },
      {
        h: "Cómo tomarlas",
        p: ["Después del desayuno y con constancia: en el ensayo con maca, la diferencia apareció a las 8 semanas. El descanso, el ejercicio y hablarlo en pareja también suman."]
      },
      {
        h: "Antes de tomarlas",
        ul: [
          "No las tomes en el embarazo ni la lactancia.",
          "Consulta si tienes una enfermedad sensible a las hormonas o de los riñones.",
          "La fórmula para mujeres lleva ashwagandha: no es para enfermedades del hígado, autoinmunes o de la tiroides sin indicación médica.",
          "La fórmula para hombres no se toma después de un infarto reciente. Consulta si usas nitratos, anticoagulantes o medicación para la presión, la diabetes o la disfunción eréctil.",
          "Si la disfunción eréctil es persistente, ve al médico: a veces avisa de un problema del corazón."
        ]
      },
      {
        h: "Una para ella, otra para él",
        p: [
          "[Sexual Booster Women](sexual-booster-women) combina maca, damiana y ashwagandha. [Sexual Booster Men](sexual-booster-men) combina maca, fenogreco, zinc y L-arginina. Las dos saben a cereza y se toman después del desayuno: es fácil llevar el hábito en pareja."
        ]
      }
    ],
    faq: [
      ["¿Para qué sirven las gomitas de maca?", "Para acompañar el deseo y la energía. En un ensayo con hombres sanos, la maca aumentó el deseo desde la semana 8, y en mujeres en la menopausia mejoró la vida íntima."],
      ["¿Sirven para hombres y mujeres?", "Hay una fórmula para cada uno, Sexual Booster Men y Sexual Booster Women. No son intercambiables."],
      ["¿Cuánto tardan en notarse?", "No hay un plazo garantizado. En el ensayo con hombres sanos, la diferencia apareció a las 8 semanas."],
      ["¿Puedo combinarlas con medicamentos para la disfunción eréctil?", "Consulta antes, sobre todo si usas nitratos o medicación para la presión."]
    ],
    sources: [
      ["Palacios y colaboradores, BMC Women's Health 2019: damiana", "https://pubmed.ncbi.nlm.nih.gov/31039769/"],
      ["Ajgaonkar y colaboradores, Cureus 2022: ashwagandha", "https://pubmed.ncbi.nlm.nih.gov/36447681/"],
      ["Gonzales y colaboradores, Andrologia 2002: maca", "https://pubmed.ncbi.nlm.nih.gov/12472620/"],
      ["Shin y colaboradores, BMC 2010: revisión sobre maca", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2928177/"],
      ["Steels y colaboradores, Phytother Res 2011: fenogreco", "https://pubmed.ncbi.nlm.nih.gov/21312304/"],
      ["MedlinePlus: maca", "https://medlineplus.gov/spanish/druginfo/natural/555.html"],
      ["NCCIH: fenogreco", "https://www.nccih.nih.gov/health/fenugreek"],
      ["MedlinePlus: L-arginina", "https://medlineplus.gov/spanish/druginfo/natural/875.html"],
      ["MedlinePlus: zinc en la dieta", "https://medlineplus.gov/spanish/ency/article/002416.htm"]
    ]
  }),
  base({
    slug: "vitaminas-en-gomitas-ecuador",
    crumb: "Vitaminas en gomitas",
    title: "Vitaminas en gomitas: cómo elegir",
    h1: "Vitaminas en gomitas en Ecuador: cómo elegir la tuya",
    linkText: "Guía: cómo elegir vitaminas en gomitas",
    summary: "Qué fórmula va con tu objetivo y qué mirar antes de comprar.",
    description:
      "Cabello, piel, sueño, digestión, estrés o deseo: qué gomita va con cada objetivo, qué mirar en la etiqueta y dónde comprarla en Ecuador.",
    intro:
      "Dormir mejor, uñas más firmes, menos inflamación, una piel más hidratada: cada objetivo tiene un ingrediente con estudios detrás. Y la mejor vitamina es la que no se te olvida, así que mejor si sabe rico.",
    products: ["hair-nails-forte", "sleep-vitamins", "vinagre-de-manzana"],
    findings: ["jengibreInflamacion", "melatoninaAntes", "biotinaUnas"],
    findingsTitle: "Lo que ha visto la ciencia de sus ingredientes",
    offer: {
      "hair-nails-forte": "Biotina, zinc, vitamina D y ashwagandha para tu cabello y tus uñas.",
      "sleep-vitamins": "Melatonina y vitamina B6 para dormirte antes.",
      "vinagre-de-manzana": "Jengibre y vinagre de manzana, sin el trago ácido."
    },
    keywords: ["vitaminas en gomitas", "gomitas de vitaminas Ecuador", "gomitas para adultos", "suplementos alimenticios ARCSA", "gummies de vitaminas"],
    actives: [],
    sections: [
      {
        h: "Empieza por lo que quieres sentir",
        ul: [
          "Cabello más denso y uñas más firmes: [biotina, zinc y ashwagandha](gomitas-para-cabello-y-unas), en [Hair & Nails Forte](hair-nails-forte).",
          "Una piel más hidratada y elástica: [colágeno con vitamina C](colageno-en-gomitas), en [Radiant Skin Vitamins](radiant-skin).",
          "Dormirte antes: [melatonina](melatonina-en-gomitas), en [Sleep Vitamins](sleep-vitamins).",
          "Menos hinchazón y una digestión ligera: [jengibre y vinagre de manzana](vinagre-de-manzana-en-gomitas), en [Vinagre de Manzana](vinagre-de-manzana).",
          "Menos estrés en semanas intensas: [ashwagandha y melisa](ashwagandha-en-gomitas), en [Anti-Stress Gummies](anti-stress).",
          "Más deseo: [maca](maca-en-gomitas), en [Sexual Booster Women](sexual-booster-women) para ella y [Sexual Booster Men](sexual-booster-men) para él."
        ]
      },
      {
        h: "Por qué en gomita",
        ul: [
          "Es fácil de tomar si no te gustan las pastillas.",
          "Tiene buen sabor, y eso ayuda a ser constante.",
          "Cabe en el velador, la cartera o el escritorio."
        ]
      },
      {
        h: "Qué mirar en la etiqueta",
        ul: [
          "La dosis diaria y cuántas gomitas trae el frasco: así sabes cuánto te dura.",
          "Los activos, para no repetir el mismo en dos productos.",
          "Si es vegana y si lleva gluten o lactosa."
        ]
      },
      {
        h: "A quién comprar",
        p: [
          "Elige un vendedor que dé su razón social, su RUC, un canal de contacto y una política de devoluciones. En Ecuador, la [normativa de ARCSA](https://www.controlsanitario.gob.ec/wp-content/uploads/downloads/2022/01/ARCSA-DE-028-2016-YMIH_NORMATIVA-SANITARIA-PARA-CONTROL-DE-SUPLEMENTOS-ALIMENTICIOS..pdf) no permite anunciar un suplemento como alivio o curación de una enfermedad: una marca seria te habla claro."
        ]
      },
      {
        h: "Antes de tomarlas",
        p: [
          "Las gomitas complementan una alimentación equilibrada, no la reemplazan. Si estás en embarazo o lactancia, tomas medicación o tienes una condición médica, consulta antes con un profesional, como recomienda el [NCCIH](https://www.nccih.nih.gov/health/espanol/uso-adecuado-de-los-suplementos-dieteticos)."
        ]
      },
      {
        h: "Encuentra la tuya",
        p: ["Compara las siete fórmulas de Chic&Love Ecuador en [la tienda](tienda). Si dudas entre dos, escríbenos por WhatsApp y te ayudamos a elegir."]
      }
    ],
    faq: [
      ["¿Dónde comprar gomitas de vitaminas en Ecuador?", "En [la tienda](tienda) de Chic&Love Ecuador tienes siete fórmulas con envío a todo el país. También las hay en farmacias y supermercados."],
      ["¿Son seguras para niños?", "Estas fórmulas son para adultos. Para menores, consulta con un pediatra."],
      ["¿Cuántas gomitas al día?", "Las que indique la etiqueta de tu producto."]
    ],
    sources: [
      ["ARCSA: normativa de suplementos alimenticios", "https://www.controlsanitario.gob.ec/wp-content/uploads/downloads/2022/01/ARCSA-DE-028-2016-YMIH_NORMATIVA-SANITARIA-PARA-CONTROL-DE-SUPLEMENTOS-ALIMENTICIOS..pdf"],
      SUPPLEMENT_SOURCE
    ]
  }),
  added({
    slug: "cortisol-y-estres",
    crumb: "Cortisol y estrés",
    title: "Cortisol alto y estrés: qué hacer",
    h1: "Cortisol alto y estrés: qué es, cómo se mide y qué puedes hacer",
    linkText: "Guía: cortisol, estrés y ashwagandha",
    summary: "La hormona del estrés, qué la baja y lo que se ha medido con la ashwagandha.",
    description:
      "Qué es el cortisol, qué hábitos ayudan con el estrés y qué vieron 23 ensayos con ashwagandha: menos cortisol que con placebo.",
    intro:
      "El cortisol es la hormona del estrés, y se puede hacer mucho por ella. Dormir y moverte ayuda, y hay una planta con 23 ensayos clínicos detrás: con ashwagandha, el cortisol bajó más que con placebo.",
    products: ["anti-stress"],
    findings: ["ashwaCortisol", "ashwaCortisolRevision", "melisaEstres"],
    offer: {
      "anti-stress": "Ashwagandha, melisa y ginseng en 2 gomitas con sabor a naranja."
    },
    keywords: ["cortisol alto", "cortisol y estrés", "cara de cortisol", "cómo bajar el cortisol", "ashwagandha y cortisol", "gomitas para el estrés"],
    actives: ["Ashwagandha", "Melisa", "Ginseng"],
    sections: [
      {
        h: "Ashwagandha: la más estudiada para el cortisol",
        p: [
          "La [revisión de 2026 con 23 ensayos y 1706 personas](https://pubmed.ncbi.nlm.nih.gov/41740946/) encontró menos cortisol con ashwagandha que con placebo. En un [ensayo de 60 días](https://pubmed.ncbi.nlm.nih.gov/23439798/) bajó un 28 %, y el estrés percibido, un 44 %. [Otra revisión, de 2024](https://pubmed.ncbi.nlm.nih.gov/39348746/), vio mejores puntajes de estrés y ansiedad.",
          "Una [tercera, de 2025](https://pubmed.ncbi.nlm.nih.gov/40746175/), también midió menos cortisol, aunque sin un cambio claro en el estrés percibido. Cada ensayo usó su extracto y su dosis, así que el efecto varía."
        ]
      },
      {
        h: "Qué es el cortisol",
        p: [
          "Es una hormona que producen las glándulas suprarrenales, encima de los riñones. Lo normal es que esté más alta en la mañana y mucho más baja hacia las 4 de la tarde, explica [MedlinePlus](https://medlineplus.gov/spanish/pruebas-de-laboratorio/prueba-de-cortisol/). El estrés y el ejercicio pueden elevarla, y eso es parte de su trabajo."
        ]
      },
      {
        h: "Qué puedes hacer desde hoy",
        ul: [
          "Duerme con un horario fijo. Aquí tienes [hábitos concretos para dormir mejor](como-dormir-mejor).",
          "Baja la cafeína de la tarde y muévete con regularidad.",
          "Reserva un momento diario para ti: respiración, lectura o un baño caliente.",
          "Habla de lo que te preocupa. Si el estrés dura semanas o frena tu vida, busca a un profesional de la salud mental."
        ]
      },
      {
        h: "¿Y la «cara de cortisol»?",
        p: [
          "Amanecer con la cara hinchada no significa que tengas el cortisol alto. Solo una prueba de sangre, orina o saliva lo dice. Si el cambio es persistente o viene con otros síntomas, pide una cita: el cortisol muy alto por mucho tiempo se llama [síndrome de Cushing](https://medlineplus.gov/spanish/ency/article/000410.htm) y tiene tratamiento médico."
        ]
      },
      {
        h: "Tu apoyo para las semanas intensas",
        p: [
          "[Anti-Stress Gummies](anti-stress) suma a la ashwagandha dos plantas más: [melisa](toronjil-para-los-nervios), para la calma, y [ginseng](ginseng-para-que-sirve), para el cansancio. No es para embarazo, lactancia ni enfermedades del hígado, autoinmunes o de la tiroides. Si tomas medicación, consulta antes y mira [cómo se toma](ashwagandha-en-gomitas)."
        ]
      }
    ],
    faq: [
      ["¿Las gomitas de ashwagandha bajan el cortisol?", "Es lo que midieron 23 ensayos con extractos de ashwagandha frente al placebo. El efecto de cada producto puede variar y no sustituye un tratamiento."],
      ["¿Cómo puedo bajar el estrés de forma natural?", "Empieza por dormir a horas fijas, moverte, reducir la cafeína y guardar un momento diario para relajarte. Un complemento puede acompañar esa rutina."],
      ["¿Cómo sé si tengo el cortisol alto?", "Con una prueba de sangre, orina o saliva que pide un médico. En sangre se suele medir en la mañana y alrededor de las 4 de la tarde."],
      ["¿Qué lleva Anti-Stress Gummies?", "Ashwagandha, melisa y ginseng. Es un complemento alimenticio para adultos."]
    ],
    sources: [
      ["MedlinePlus: prueba de cortisol", "https://medlineplus.gov/spanish/pruebas-de-laboratorio/prueba-de-cortisol/"],
      ["MedlinePlus: síndrome de Cushing", "https://medlineplus.gov/spanish/ency/article/000410.htm"],
      ["Fornalik y colaboradores, Planta Medica 2026", "https://pubmed.ncbi.nlm.nih.gov/41740946/"],
      ["Arumugam y colaboradores, Explore 2024", "https://pubmed.ncbi.nlm.nih.gov/39348746/"],
      ["Albalawi, Nutrition and Health 2025", "https://pubmed.ncbi.nlm.nih.gov/40746175/"],
      ["MedlinePlus: ashwagandha", "https://medlineplus.gov/spanish/druginfo/natural/953.html"]
    ]
  }),
  added({
    slug: "magnesio-o-melatonina-para-dormir",
    crumb: "Magnesio o melatonina",
    title: "¿Magnesio o melatonina para dormir?",
    h1: "Magnesio o melatonina: ¿cuál elegir para dormir?",
    linkText: "Guía: magnesio o melatonina para dormir",
    summary: "Qué hace cada uno y por qué la melatonina tiene más estudios para dormirse antes.",
    description:
      "En qué se diferencian el magnesio y la melatonina, qué dicen los estudios de cada uno y cuál elegir si te cuesta dormirte.",
    intro:
      "Si lo que te cuesta es dormirte, la respuesta corta es melatonina: tiene decenas de ensayos con miles de personas. El magnesio suena mucho, pero sobre el sueño se ha investigado bastante menos.",
    products: ["sleep-vitamins"],
    findings: ["melatoninaDia", "melatoninaAntes", "melatoninaCalidad"],
    findingsTitle: "Por qué la melatonina va por delante",
    offer: {
      "sleep-vitamins": "Melatonina y vitamina B6 con sabor a fresa, para dormirte antes."
    },
    keywords: ["magnesio para dormir", "magnesio o melatonina", "melatonina para dormir", "gomitas para dormir", "suplementos para el sueño"],
    actives: ["Melatonina", "Vitamina B6"],
    sections: [
      {
        h: "La respuesta corta",
        ul: [
          "¿Tardas en dormirte, viajaste o cambiaste de horario? La melatonina es la opción más estudiada.",
          "¿Te interesa el magnesio? Es un mineral que el cuerpo necesita, con menos investigación sobre el sueño."
        ]
      },
      {
        h: "Melatonina: la señal de la noche",
        p: [
          "Es la hormona que tu cuerpo produce cuando oscurece. La revisión de 2022 que cita el [NCCIH](https://www.nccih.nih.gov/health/sleep-disorders-and-complementary-health-approaches), con 2666 participantes, vio que ayudó a dormirse antes y a tener menos sueño durante el día. También puede ayudar con el desfase horario y los turnos de trabajo.",
          "Su fuerte es el momento de dormirse, más que los despertares de la noche."
        ]
      },
      {
        h: "Magnesio: un mineral en estudio",
        p: [
          "Una [revisión de tres ensayos con 151 personas mayores](https://pubmed.ncbi.nlm.nih.gov/33865376/) vio que se durmieron unos 17 minutos antes que con placebo, con evidencia de calidad baja. Otra, [de 2026](https://pubmed.ncbi.nlm.nih.gov/42661485/), no ve respaldo todavía para usarlo de rutina contra el insomnio."
        ]
      },
      {
        h: "Antes de tomarlos",
        ul: [
          "Para combinarlos, o si ya usas algo para dormir, pregunta a un médico o farmacéutico.",
          "La melatonina no se recomienda en el embarazo ni la lactancia, y no hay que conducir en las 4 o 5 horas siguientes.",
          "Si el insomnio dura un mes o más, el primer paso es la terapia cognitivo-conductual, que se hace con un profesional."
        ]
      },
      {
        h: "Nuestra elección para la noche",
        p: ["[Sleep Vitamins](sleep-vitamins) lleva melatonina y vitamina B6, y no contiene magnesio. Mira [cómo se toma](melatonina-en-gomitas) y acompáñala con [una buena rutina de noche](como-dormir-mejor)."]
      }
    ],
    faq: [
      ["¿Qué es mejor para dormir, magnesio o melatonina?", "Para dormirse antes o por un cambio de horario hay más estudios con melatonina."],
      ["¿Las gomitas Sleep Vitamins tienen magnesio?", "No. Llevan melatonina y vitamina B6."],
      ["¿Se pueden tomar juntos?", "Pregunta antes a un médico o farmacéutico, sobre todo si tomas medicación u otro producto para dormir."],
      ["¿Cuándo debo ir al médico por el sueño?", "Cuando dormir mal afecta tu día, dura semanas o viene con ronquidos fuertes y pausas al respirar."]
    ],
    sources: [
      ["NCCIH: trastornos del sueño y enfoques complementarios", "https://www.nccih.nih.gov/health/sleep-disorders-and-complementary-health-approaches"],
      ["MedlinePlus: melatonina", "https://medlineplus.gov/spanish/druginfo/natural/940.html"],
      ["Mah y Pitre, BMC Complement Med Ther 2021", "https://pubmed.ncbi.nlm.nih.gov/33865376/"],
      ["Lopresti y colaboradores, J Diet Suppl 2026", "https://pubmed.ncbi.nlm.nih.gov/42661485/"]
    ]
  }),
  added({
    slug: "como-dormir-mejor",
    crumb: "Cómo dormir mejor",
    title: "Cómo dormir mejor: hábitos para hoy",
    h1: "Cómo dormir mejor: hábitos que puedes probar esta noche",
    linkText: "Guía: hábitos para dormir mejor",
    summary: "Una rutina de noche sencilla, y cómo sumar tus gomitas para dormir.",
    description:
      "Horario, luz, café, siestas y qué hacer si te despiertas a media noche. Una rutina sencilla para dormir mejor y cómo sumar la melatonina.",
    intro:
      "Dormir bien cambia el día siguiente. Con una rutina sencilla y la melatonina en su momento justo, le das a tu cuerpo las dos señales que necesita: que ya es de noche y que ya puedes parar.",
    products: ["sleep-vitamins"],
    findings: ["melatoninaAntes", "melatoninaDia", "melatoninaMomento"],
    findingsTitle: "Melatonina: lo que ha visto la ciencia",
    offer: {
      "sleep-vitamins": "Tu ritual de noche: melatonina y vitamina B6 con sabor a fresa."
    },
    keywords: ["cómo dormir mejor", "higiene del sueño", "no puedo dormir", "me despierto a media noche", "rutina de noche", "algo natural para dormir"],
    actives: ["Melatonina", "Vitamina B6"],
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
        h: "Dónde entran tus gomitas",
        p: [
          "La melatonina acompaña justo ese momento. Tómala con algo de margen antes de acostarte, con la luz ya baja: en un [análisis de 26 ensayos](https://pubmed.ncbi.nlm.nih.gov/38888087/), adelantarla ayudó más que dejarla para el final. Mira [cómo se toman las gomitas de melatonina](melatonina-en-gomitas) y [en qué se diferencia del magnesio](magnesio-o-melatonina-para-dormir)."
        ]
      },
      {
        h: "Lo que haces de día también cuenta",
        ul: [
          "Evita el café, el té y las colas con cafeína en la tarde y en la noche.",
          "Haz ejercicio con regularidad, pero no en las 3 horas antes de dormir.",
          "Reduce las siestas si te cuesta dormir de noche.",
          "Limita el alcohol y la nicotina: pueden afectar tu descanso."
        ]
      },
      {
        h: "Si te despiertas a media noche",
        p: [
          "No te quedes peleando con la almohada. Si llevas unos 15 minutos despierto, [MedlinePlus](https://medlineplus.gov/spanish/ency/patientinstructions/000853.htm) aconseja salir de la cama, hacer algo tranquilo y volver cuando tengas sueño. Gira el reloj para no contar las horas."
        ]
      },
      {
        h: "Cuándo ir al médico",
        p: ["Si dormir mal afecta tus días o dura un mes o más, pide una cita. La [terapia cognitivo-conductual para el insomnio](https://www.nccih.nih.gov/health/sleep-disorders-and-complementary-health-approaches) es el tratamiento más recomendado."]
      },
      {
        h: "Cierra el día con algo rico",
        p: ["[Sleep Vitamins](sleep-vitamins), con melatonina, vitamina B6 y sabor a fresa, es una forma fácil de marcar el final del día. No es para embarazo ni lactancia; si tomas medicación, consulta antes."]
      }
    ],
    faq: [
      ["¿Qué hago si no puedo dormir?", "Sal de la cama si llevas unos 15 minutos despierto, haz algo tranquilo con poca luz y vuelve cuando tengas sueño."],
      ["¿Hasta qué hora puedo tomar café?", "Evítalo en la tarde y en la noche si te cuesta dormir."],
      ["¿Qué puedo tomar para dormir mejor?", "La melatonina puede ayudar a dormirse antes. Acompáñala con una rutina de noche. No se recomienda en el embarazo ni la lactancia."]
    ],
    sources: [
      ["MedlinePlus: ¿no puede dormir? Pruebe con estos consejos", "https://medlineplus.gov/spanish/ency/patientinstructions/000853.htm"],
      ["NCCIH: trastornos del sueño y enfoques complementarios", "https://www.nccih.nih.gov/health/sleep-disorders-and-complementary-health-approaches"]
    ]
  }),
  added({
    slug: "vitaminas-para-la-caida-del-cabello",
    crumb: "Vitaminas y caída del cabello",
    title: "Vitaminas para la caída del cabello",
    h1: "Vitaminas para la caída del cabello: cuáles importan y por qué",
    linkText: "Guía: vitaminas y caída del cabello",
    summary: "Biotina, zinc y vitamina D: los nutrientes que tu cabello echa de menos.",
    description:
      "Biotina, zinc y vitamina D: qué vitaminas importan en la caída del cabello, sus causas más comunes, qué puedes hacer y cuándo ir al médico.",
    intro:
      "Tu cabello puede volver a crecer cuando el cuerpo recibe lo que le faltaba. Biotina, zinc y vitamina D son tres de los nombres que más se repiten en los estudios, y los tres están en una sola gomita.",
    products: ["hair-nails-forte"],
    findings: ["nutrientesCabello", "vitaminaDCabello", "ashwaCabello"],
    offer: {
      "hair-nails-forte": "Biotina, zinc, vitaminas D, A y B12, ácido fólico y ashwagandha en 2 gomitas al día."
    },
    keywords: ["vitaminas para la caída del cabello", "caída del cabello en mujeres", "caída del cabello posparto", "caída del cabello por estrés", "vitaminas para el pelo", "biotina para el cabello"],
    actives: ["Biotina", "Zinc", "Vitamina D", "Vitamina A", "Vitamina B12", "Ácido fólico"],
    sections: [
      {
        h: "Los nutrientes que más importan",
        p: [
          "La [Academia Americana de Dermatología](https://www.aad.org/public/diseases/hair-loss/causes/18-causes) señala cuatro: biotina, hierro, proteína y zinc. Si falta alguno, la caída se nota; al reponerlo, el cabello puede volver a crecer. La vitamina D también cuenta: en una [revisión de 23 estudios](https://pubmed.ncbi.nlm.nih.gov/38010941/), a quienes perdían cabello les faltaba con más frecuencia.",
          "Una [revisión sobre vitaminas y minerales](https://pubmed.ncbi.nlm.nih.gov/30547302/) recuerda que corregir una carencia es de lo poco que está en tus manos. Un análisis de sangre te dice si te falta algo."
        ]
      },
      {
        h: "Y si el estrés tiene la culpa",
        p: [
          "El estrés es una causa frecuente de caída, y por eso nos gusta tanto la ashwagandha en esta fórmula. En un [ensayo de 75 días](https://pubmed.ncbi.nlm.nih.gov/41770039/) con adultos con caída del cabello o problemas de piel, mejoró la densidad y el crecimiento del cabello más que el placebo."
        ]
      },
      {
        h: "¿Cuánto cabello es normal perder?",
        p: ["Entre 50 y 200 cabellos al día, según [MedlinePlus](https://medlineplus.gov/spanish/ency/article/003246.htm). Ver algunos en el cepillo o en la ducha es parte de su ciclo."]
      },
      {
        h: "Causas frecuentes",
        ul: [
          "Parto: a menudo desaparece entre 6 meses y 2 años después.",
          "Estrés intenso, fiebre alta o cirugía: la caída puede empezar semanas o meses más tarde.",
          "Dietas drásticas, sobre todo con poca proteína.",
          "Peinados muy tirantes y exceso de champú o secador.",
          "Herencia, edad, anemia, tiroides y algunos medicamentos, que se tratan con un médico."
        ]
      },
      {
        h: "Qué puedes hacer",
        ul: [
          "Come suficiente proteína y evita las dietas extremas.",
          "Suelta el peinado y baja el calor de la secadora.",
          "Cubre tus nutrientes a diario, con la dosis de la etiqueta. Más cantidad no acelera nada: el exceso de vitamina A puede causar caída.",
          "Ten paciencia: el cabello crece despacio."
        ]
      },
      {
        h: "Cuándo ir al dermatólogo",
        p: ["Si se te cae rápido o en parches, si hay dolor, picazón o escamas, o si también notas acné, vello facial o cambios en la menstruación."]
      },
      {
        h: "Todo eso, en 2 gomitas al día",
        p: [
          "[Hair & Nails Forte](hair-nails-forte) lleva biotina, zinc, vitamina B12, ácido fólico, vitaminas A y D, y ashwagandha. No contiene hierro. En embarazo o lactancia, con una enfermedad del hígado, autoinmune o de la tiroides, o si tomas medicación, consulta antes. Conoce más sobre [la biotina y el zinc](gomitas-para-cabello-y-unas)."
        ]
      }
    ],
    faq: [
      ["¿Qué vitamina falta cuando se cae el cabello?", "Las carencias más ligadas a la caída son las de biotina, hierro, zinc y proteína. Un análisis de sangre ayuda a confirmarlo."],
      ["¿Qué puedo tomar para la caída del cabello posparto?", "Suele desaparecer sola con los meses. Si das de lactar, pregunta a tu médico antes de tomar un suplemento."],
      ["¿El estrés hace caer el cabello?", "Sí. Un estrés físico o emocional fuerte puede provocar una caída abundante semanas o meses después."],
      ["¿Las gomitas sirven para la calvicie hereditaria?", "Esa caída depende de la herencia, la edad y las hormonas, así que lo indicado es ver a un dermatólogo. Las gomitas aportan nutrientes, no la tratan."]
    ],
    sources: [
      ["Academia Americana de Dermatología: causas de la caída", "https://www.aad.org/public/diseases/hair-loss/causes/18-causes"],
      ["Almohanna y colaboradores, Dermatol Ther 2019", "https://pubmed.ncbi.nlm.nih.gov/30547302/"],
      ["MedlinePlus: pérdida del cabello", "https://medlineplus.gov/spanish/ency/article/003246.htm"]
    ]
  }),
  added({
    slug: "vinagre-de-manzana-para-bajar-de-peso",
    crumb: "Vinagre de manzana y peso",
    title: "Vinagre de manzana para bajar de peso",
    h1: "Vinagre de manzana para bajar de peso: qué esperar y cómo usarlo",
    linkText: "Guía: vinagre de manzana y peso, con un plan realista",
    summary: "Hambre, azúcar en la sangre y un plan sencillo que puedes sostener.",
    description:
      "Qué puedes esperar del vinagre de manzana y el jengibre sobre el hambre y el azúcar en la sangre, y cómo sumarlos a un plan para bajar de peso.",
    intro:
      "Menos hambre con jengibre y menos subida de azúcar con vinagre: son dos buenos aliados cuando estás cuidando lo que comes. Los kilos los mueven la comida y el movimiento, y esta gomita hace más fácil sostener el plan.",
    products: ["vinagre-de-manzana"],
    findings: ["jengibreHambre", "vinagreGlucosa", "vinagreColesterol"],
    findingsTitle: "Lo que sí se ha visto",
    offer: {
      "vinagre-de-manzana": "Jengibre y vinagre de manzana para acompañar tu plan, con sabor a manzana."
    },
    keywords: ["vinagre de manzana para bajar de peso", "gomitas para bajar de peso", "vinagre de manzana adelgaza", "gomitas ACV", "vinagre de manzana en ayunas"],
    actives: ["Vinagre de manzana", "Extracto de jengibre"],
    sections: [
      {
        h: "Qué puede hacer por tu plan",
        p: [
          "Ayudarte con dos cosas que hacen difícil cuidarse: el hambre y los picos de azúcar. En un [estudio piloto](https://pubmed.ncbi.nlm.nih.gov/22538118/), una bebida de jengibre con el desayuno dejó menos hambre, y varios ensayos vieron que [el vinagre suaviza la subida de glucosa](https://pubmed.ncbi.nlm.nih.gov/28292654/) después de comer.",
          "Lo que no vas a leer aquí es una promesa de kilos. Por sí solo no adelgaza, y el [ensayo de 2024 que se hizo viral fue retirado](https://bmjgroup.com/bmj-group-retracts-trial-on-apple-cider-vinegar-and-weight-loss/)."
        ]
      },
      {
        h: "Un plan realista, paso a paso",
        ul: [
          "Suma verduras y proteína en cada comida.",
          "Cambia las bebidas azucaradas por agua.",
          "Camina o muévete casi todos los días, aunque sea poco al principio.",
          "Duerme a horas fijas: aquí tienes [una rutina sencilla](como-dormir-mejor).",
          "Elige un momento fijo para tu gomita y úsalo como recordatorio de todo lo demás."
        ]
      },
      {
        h: "Por qué en gomita se sostiene mejor",
        p: [
          "Porque un vaso de vinagre cada mañana cansa pronto. Aquí no hay que medir, diluir ni aguantar la acidez, y llevas jengibre en la misma toma. Mira [qué aporta cada uno](vinagre-de-manzana-en-gomitas), también para la inflamación."
        ]
      },
      {
        h: "Antes de tomarlas",
        ul: [
          "Consulta a tu médico si usas anticoagulantes, insulina u otra medicación para la diabetes, diuréticos o digoxina, o si tienes el potasio bajo.",
          "Pregunta también si tienes reflujo o gastritis activa, estás en embarazo o lactancia, o has tenido un trastorno de la conducta alimentaria.",
          "Si el peso afecta tu salud, un profesional puede armar un plan contigo."
        ]
      },
      {
        h: "Súmala a tu plan",
        p: [
          "[Vinagre de Manzana](vinagre-de-manzana) de Chic&Love lleva vinagre de manzana y jengibre, es vegana y sabe a manzana. Un hábito fácil de mantener dentro de tu plan."
        ]
      }
    ],
    faq: [
      ["¿Cuántos kilos se bajan con vinagre de manzana?", "No se puede prometer ninguno. El cambio de peso viene de la alimentación, el movimiento y el descanso; la gomita solo acompaña."],
      ["¿Es mejor tomar el vinagre de manzana en ayunas?", "Puedes tomar la gomita en ayunas o después de comer, según la etiqueta. No está demostrado que en ayunas ayude más con el peso."],
      ["¿Las gomitas de vinagre de manzana queman grasa?", "No. Son un complemento para acompañar hábitos saludables."]
    ],
    sources: [
      ["MedlinePlus: vinagre de sidra de manzana", "https://medlineplus.gov/spanish/druginfo/natural/816.html"],
      ["BMJ Group: retirada del ensayo sobre vinagre y peso", "https://bmjgroup.com/bmj-group-retracts-trial-on-apple-cider-vinegar-and-weight-loss/"],
      SUPPLEMENT_SOURCE
    ]
  }),
  ...MORE_GUIDES.map((guide) => added(guide))
]);

/** Las guías por tema, para agrupar /guias y enlazar cada una con las de su tema. */
export const GUIDE_TOPICS = Object.freeze([
  ["Dormir bien y bajar el ritmo", ["melatonina-en-gomitas", "como-dormir-mejor", "magnesio-o-melatonina-para-dormir", "cortisol-y-estres", "ashwagandha-en-gomitas", "toronjil-para-los-nervios", "ginseng-para-que-sirve"]],
  ["Cabello, piel y uñas", ["gomitas-para-cabello-y-unas", "vitaminas-para-la-caida-del-cabello", "biotina-para-que-sirve", "unas-quebradizas", "colageno-o-biotina", "colageno-en-gomitas", "coenzima-q10-para-la-piel"]],
  ["Digestión y peso", ["hinchazon-abdominal", "vinagre-de-manzana-en-gomitas", "vinagre-de-manzana-para-bajar-de-peso"]],
  ["Energía y deseo", ["maca-en-gomitas", "libido-femenina", "fenogreco-para-hombres"]],
  ["Elegir y tomar tus gomitas", ["vitaminas-en-gomitas-ecuador", "vitaminas-para-mujeres", "a-que-hora-tomar-las-vitaminas", "opiniones-chic-and-love"]]
].map(([title, slugs]) => Object.freeze({
  title,
  guides: Object.freeze(slugs.map((slug) => {
    const guide = GUIDES.find((g) => g.slug === slug);
    if (!guide) throw new Error("Tema con una guía que no existe: " + slug);
    return guide;
  }))
})));

const byTopic = GUIDE_TOPICS.flatMap((topic) => topic.guides);
if (new Set(byTopic).size !== GUIDES.length) throw new Error("Hay guías sin tema en GUIDE_TOPICS");

/** Las cuatro siguientes, primero las de su tema: todas reciben los mismos enlaces internos. */
export function relatedGuides(guide) {
  const at = byTopic.indexOf(guide);
  return [1, 2, 3, 4].map((n) => byTopic[(at + n) % byTopic.length]);
}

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
