// Contenido de las guías (/guias y una página por activo). Solo lo lee Node al generar.
//
// Son las páginas que responden a las búsquedas informativas («gomitas de melatonina cómo
// tomar», «vinagre de manzana en gomitas para qué sirve»). Reglas de redacción:
//   - Cada afirmación de salud tiene su fuente en `sources` (abiertas y comprobadas en
//     la fecha de `reviewed`). Sin fuente, no se escribe.
//   - Primero lo que el activo aporta según esa fuente; después, los límites y las
//     precauciones, en pocas palabras y con tono neutro. Se resumen, no se esconden: si
//     un dato cambia lo que alguien puede esperar o su seguridad, está en la guía.
//   - La última sección enlaza la fórmula que lleva el activo.
//   - ARCSA (art. 46 de la resolución ARCSA-DE-028-2016-YMIH) prohíbe prometer alivio,
//     tratamiento o curación: se describe la evidencia, no se promete nada.
//   - Nunca un precio escrito: los precios salen del catálogo al generar.
import { MORE_GUIDES } from "./guides-more.mjs";

export const GUIDES_PUBLISHED = "2026-12-22";
const REVIEWED = "2026-12-23";
const REVIEWED_LABEL = "23 de diciembre de 2026";

export const GUIDES_HUB = Object.freeze({
  slug: "guias",
  title: "Guías de gomitas de vitaminas en Ecuador",
  h1: "Guías de gomitas de vitaminas",
  description:
    "Sueño, cabello, piel, digestión, estrés y energía: qué aporta cada ingrediente, cómo tomarlo y qué gomita elegir en Ecuador. Con fuentes médicas.",
  intro:
    "Qué aporta cada ingrediente, cómo tomarlo y qué fórmula va contigo. Explicado con palabras sencillas y con sus fuentes a la vista."
});

const SUPPLEMENT_SOURCE = [
  "NCCIH: uso adecuado de los suplementos dietéticos",
  "https://www.nccih.nih.gov/health/espanol/uso-adecuado-de-los-suplementos-dieteticos"
];

const base = (guide) =>
  Object.freeze({ published: GUIDES_PUBLISHED, reviewed: REVIEWED, reviewedLabel: REVIEWED_LABEL, ...guide });

// Segunda tanda: temas que están en tendencia y que tocan una de nuestras fórmulas.
const added = (guide) =>
  base({ published: "2026-12-23", ...guide });

export const GUIDES = Object.freeze([
  base({
    slug: "melatonina-en-gomitas",
    crumb: "Melatonina en gomitas",
    title: "Gomitas de melatonina: para qué sirven y cómo tomarlas",
    h1: "Gomitas de melatonina: para qué sirven y cómo tomarlas",
    linkText: "Guía: cómo tomar las gomitas de melatonina",
    summary: "Cómo te ayudan a dormirte antes, cuándo tomarlas y cómo sumarlas a tu noche.",
    description:
      "Para qué sirven las gomitas de melatonina, cuándo tomarlas para dormirte antes, precauciones y cuánto cuestan en Ecuador. Con fuentes médicas.",
    intro:
      "La melatonina es la hormona con la que tu cuerpo se prepara para dormir. En gomitas es una forma sencilla de acompañar esa señal cuando te cuesta conciliar el sueño.",
    products: ["sleep-vitamins"],
    keywords: ["gomitas de melatonina", "melatonina para dormir", "melatonina efectos secundarios", "cómo tomar melatonina", "gomitas para dormir"],
    actives: ["Melatonina", "Vitamina B6"],
    sections: [
      {
        h: "Para qué sirve la melatonina",
        p: [
          "Su punto fuerte es ayudarte a dormirte antes. Un [análisis de 19 estudios con 1683 personas](https://pubmed.ncbi.nlm.nih.gov/23691095/) con trastornos del sueño encontró que, frente al placebo, acorta el tiempo hasta dormirse, unos 7 minutos en promedio.",
          "[MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/940.html) la considera probablemente eficaz para quienes se duermen muy tarde aunque quieran acostarse antes. El [NCCIH](https://www.nccih.nih.gov/health/melatonin-what-you-need-to-know) añade que también puede ayudar con el desfase horario de los viajes."
        ]
      },
      {
        h: "Cómo se toman",
        ul: [
          "Antes de acostarte y dentro de la dosis de la etiqueta.",
          "Con la luz baja y el celular lejos: la oscuridad es la señal natural de la melatonina.",
          "Con un horario parecido cada noche, para que tu cuerpo reconozca la rutina.",
          "Ya en casa: no conduzcas ni manejes maquinaria durante las 4 o 5 horas siguientes."
        ]
      },
      {
        h: "Por qué la acompaña la vitamina B6",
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
        h: "Tu gomita para la noche",
        p: ["[Sleep Vitamins](sleep-vitamins) reúne melatonina y vitamina B6 con sabor a fresa. Es fácil de recordar: queda en el velador y se toma sin agua."]
      }
    ],
    faq: [
      ["¿A qué hora tomo las gomitas de melatonina?", "Antes de dormir, como indica la etiqueta, y cuando ya no vayas a conducir."],
      ["¿Qué tan rápido hacen efecto?", "Cambia según la persona. En los estudios, quienes tomaron melatonina se durmieron antes que quienes tomaron placebo."],
      ["¿Puedo tomarlas todas las noches?", "El uso a corto plazo parece seguro; a largo plazo hay menos datos. Si las necesitas a diario por mucho tiempo, coméntalo con tu médico."],
      ["¿Puedo tomarlas si estoy embarazada?", "No se recomienda durante el embarazo ni la lactancia."]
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
    title: "Vinagre de manzana en gomitas: para qué sirve",
    h1: "Vinagre de manzana en gomitas: para qué sirve y cómo tomarlo",
    linkText: "Guía: para qué sirve el vinagre de manzana en gomitas",
    summary: "Vinagre de manzana y jengibre: qué aportan y cómo sumarlos a tu día.",
    description:
      "Gomitas de vinagre de manzana con jengibre: para qué sirven, qué se ha estudiado, cómo tomarlas, precauciones y precio en Ecuador. Con fuentes.",
    intro:
      "El vinagre de manzana es un clásico de la cocina y del bienestar. En gomitas conservas la costumbre y te ahorras el sabor ácido del vinagre líquido.",
    products: ["vinagre-de-manzana"],
    keywords: ["gomitas de vinagre de manzana", "vinagre de manzana para qué sirve", "gomitas ACV", "vinagre de manzana con jengibre", "vinagre de manzana efectos secundarios"],
    actives: ["Vinagre de manzana", "Extracto de jengibre"],
    sections: [
      {
        h: "Qué aporta el vinagre de manzana",
        p: [
          "Es el jugo fermentado de la manzana y contiene ácido acético. Según [MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/816.html), podría ayudar a reducir el azúcar en la sangre después de comer. Se ha estudiado sobre todo con vinagre líquido."
        ]
      },
      {
        h: "Y el jengibre",
        p: [
          "El jengibre se usa tradicionalmente para acompañar la digestión. En un [ensayo con 24 personas sanas](https://pubmed.ncbi.nlm.nih.gov/18403946/), tomarlo en cápsulas hizo que el estómago se vaciara más rápido que con placebo. Es un dato sobre el ritmo del estómago, no una promesa de alivio."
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
        p: ["Tómala como indica la etiqueta y súmala a comidas equilibradas, agua y movimiento. Si tu meta es el peso, mira [cómo encaja el vinagre de manzana en un plan realista](vinagre-de-manzana-para-bajar-de-peso)."]
      },
      {
        h: "Antes de tomarlas",
        ul: [
          "Consulta a tu médico si usas insulina u otra medicación para la diabetes, diuréticos o digoxina, o si tienes el potasio bajo.",
          "Pregunta también si tienes reflujo o gastritis activa, o si estás en embarazo o lactancia.",
          "No superes la dosis de la etiqueta."
        ]
      },
      {
        h: "El ritual, sin el sabor ácido",
        p: ["[Vinagre de Manzana](vinagre-de-manzana) de Chic&Love combina vinagre de manzana y extracto de jengibre en una gomita vegana con sabor a manzana."]
      }
    ],
    faq: [
      ["¿Para qué sirven las gomitas de vinagre de manzana?", "Son una forma cómoda de sumar vinagre de manzana y jengibre a tu rutina, junto a una alimentación equilibrada."],
      ["¿Las gomitas de vinagre de manzana adelgazan?", "Por sí solas no. Pueden acompañar un plan con buena alimentación y actividad física, que es lo que hace el cambio."],
      ["¿Puedo tomarlas si tengo diabetes?", "Consulta primero: el vinagre puede interactuar con la insulina y los antidiabéticos."],
      ["¿Qué ventaja tienen frente al vinagre líquido?", "La comodidad y el sabor: no hay que medir, diluir ni aguantar la acidez."]
    ],
    sources: [
      ["MedlinePlus: vinagre de sidra de manzana", "https://medlineplus.gov/spanish/druginfo/natural/816.html"],
      ["Wu y colaboradores, Eur J Gastroenterol Hepatol 2008: jengibre", "https://pubmed.ncbi.nlm.nih.gov/18403946/"],
      SUPPLEMENT_SOURCE
    ]
  }),
  base({
    slug: "gomitas-para-cabello-y-unas",
    crumb: "Gomitas para cabello y uñas",
    title: "Gomitas para el cabello y las uñas: biotina y zinc",
    h1: "Gomitas para el cabello y las uñas: qué hacen la biotina y el zinc",
    linkText: "Guía: biotina y zinc para cabello y uñas",
    summary: "Los nutrientes que tu cabello y tus uñas necesitan, y cómo tomarlos bien.",
    description:
      "Gomitas para el cabello y las uñas: qué hacen la biotina, el zinc y las vitaminas del grupo B, cómo tomarlas y cuánto cuestan en Ecuador. Con fuentes.",
    intro:
      "El cabello y las uñas crecen todos los días, y para eso necesitan nutrientes. La biotina y el zinc son dos de los más conocidos, y una gomita diaria hace fácil no olvidarlos.",
    products: ["hair-nails-forte"],
    keywords: ["gomitas para el cabello", "gomitas de biotina", "biotina para el cabello", "vitaminas para las uñas", "uñas quebradizas"],
    actives: ["Biotina", "Zinc", "Ácido fólico", "Vitamina B12", "Vitamina A"],
    sections: [
      {
        h: "Biotina, la vitamina del cabello",
        p: [
          "La [biotina](https://medlineplus.gov/spanish/ency/article/002410.htm) ayuda al cuerpo a aprovechar los alimentos y es necesaria para crecer. La [Academia Americana de Dermatología](https://www.aad.org/public/diseases/hair-loss/causes/18-causes) explica que, si falta biotina, hierro, proteína o zinc, la caída puede notarse, y que el cabello puede volver a crecer cuando el cuerpo recibe lo que le faltaba.",
          "Una [revisión de 18 casos publicados](https://pubmed.ncbi.nlm.nih.gov/28879195/) con problemas de cabello o uñas vio mejoría en todos los que tomaron biotina. Eran personas con una causa de fondo, como una carencia o uñas quebradizas, y ahí es donde más respaldo tiene. Si ya cubres tus niveles, su papel es mantenerlos."
        ]
      },
      {
        h: "Zinc y vitaminas que la acompañan",
        ul: [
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
        h: "Siete activos en una gomita",
        p: ["[Hair & Nails Forte](hair-nails-forte) reúne biotina, zinc, ácido fólico, vitaminas A, B12 y D, y ashwagandha. Es la fórmula con la que nació la marca."]
      }
    ],
    faq: [
      ["¿En cuánto tiempo se nota la biotina en el cabello?", "No hay un plazo garantizado: depende de cada persona y de si tenía una carencia. El cabello crece despacio, así que dale constancia."],
      ["¿Las gomitas para cabello sirven también para las uñas?", "Sí están pensadas para las dos cosas: el cabello y las uñas comparten nutrientes como la biotina y el zinc."],
      ["¿Puedo tomarlas junto a otro multivitamínico?", "Revisa las etiquetas para no repetir activos, sobre todo zinc, ácido fólico y vitaminas A y D."]
    ],
    sources: [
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
    title: "Colágeno en gomitas: beneficios para la piel",
    h1: "Colágeno en gomitas: qué aporta a tu piel",
    linkText: "Guía: qué aporta el colágeno a la piel",
    summary: "Hidratación, elasticidad y por qué va tan bien con la vitamina C.",
    description:
      "Gomitas de colágeno para la piel: qué dicen los estudios sobre hidratación y elasticidad, por qué va con vitamina C y precio en Ecuador.",
    intro:
      "El colágeno es la proteína que da estructura y firmeza a la piel. Tomarlo es una forma sencilla de cuidarla desde dentro, y cuenta con ensayos clínicos.",
    products: ["radiant-skin"],
    keywords: ["gomitas de colágeno", "colágeno hidrolizado", "péptidos de colágeno", "colágeno para la piel", "colágeno con vitamina C", "coenzima Q10"],
    actives: ["Colágeno", "Vitamina C", "Coenzima Q10", "Vitamina E", "Biotina"],
    sections: [
      {
        h: "Hidratación y elasticidad: lo que se ha visto",
        p: [
          "Una [revisión de 26 ensayos con 1721 personas](https://pubmed.ncbi.nlm.nih.gov/37432180/) encontró que el colágeno hidrolizado mejoró la hidratación y la elasticidad de la piel frente al placebo. [MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/1606.html) lo califica como posiblemente eficaz para la piel seca y para el envejecimiento de la piel.",
          "Los ensayos usaron sobre todo de 2,5 a 10 gramos al día, en periodos de hasta 6 meses. La investigación sigue: un [reanálisis de 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13618891/) no ve probado el beneficio y pide más estudios independientes de la industria."
        ]
      },
      {
        h: "Por qué se combina con vitamina C",
        p: ["Porque tu cuerpo necesita [vitamina C](https://medlineplus.gov/spanish/ency/article/002404.htm) para formar su propio colágeno, el de la piel, los tendones y los vasos sanguíneos. Además es antioxidante. Por eso es una pareja tan habitual."]
      },
      {
        h: "Coenzima Q10, vitamina E y biotina",
        p: [
          "La [vitamina E](https://medlineplus.gov/spanish/ency/article/002406.htm) es un antioxidante que protege los tejidos del daño de los radicales libres. La coenzima Q10 es una sustancia que tu cuerpo ya produce, y la biotina completa la fórmula."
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
      ["¿Para qué sirve el colágeno en gomitas?", "Para acompañar el cuidado de la piel desde dentro. Los estudios con colágeno hidrolizado observaron sobre todo mejoras en hidratación y elasticidad."],
      ["¿El colágeno quita las arrugas?", "No las borra. Podría ayudar a reducirlas, aunque no está claro que el cambio se note a simple vista."],
      ["¿Cuánto tiempo hay que tomar colágeno?", "Los estudios duran hasta 6 meses. No hay un plazo garantizado, y la constancia es lo que cuenta."],
      ["¿El colágeno en gomitas es vegano?", "No, el de Radiant Skin es de origen bovino."],
      ["¿Puedo tomarlo con biotina?", "Radiant Skin ya lleva biotina, así que no necesitas sumar otro complemento con biotina."]
    ],
    sources: [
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
    summary: "Una planta para los días intensos: estrés, descanso y cómo tomarla.",
    description:
      "Gomitas de ashwagandha: qué dicen los estudios sobre estrés y sueño, qué aportan la melisa y el ginseng, precauciones y precio en Ecuador.",
    intro:
      "La ashwagandha (Withania somnifera) se usa desde hace siglos en la medicina ayurvédica. Hoy cuenta con varios ensayos clínicos sobre el estrés y el descanso.",
    products: ["anti-stress"],
    keywords: ["gomitas de ashwagandha", "ashwagandha para qué sirve", "ashwagandha efectos secundarios", "ashwagandha contraindicaciones", "adaptógenos"],
    actives: ["Ashwagandha", "Melisa", "Ginseng"],
    sections: [
      {
        h: "Estrés: lo que han visto los estudios",
        p: [
          "Una [revisión de 9 ensayos con 558 personas](https://pubmed.ncbi.nlm.nih.gov/39348746/) encontró mejores puntajes de estrés y ansiedad con ashwagandha que con placebo. El [NCCIH](https://www.nccih.nih.gov/health/ashwagandha) indica que algunas preparaciones pueden ayudar con el estrés y el insomnio, y [MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/953.html) la considera posiblemente eficaz para ambos.",
          "Los ensayos usaron extractos concretos, así que la respuesta puede variar de una persona a otra. Si te interesa el cortisol, lo contamos en [cortisol y estrés](cortisol-y-estres)."
        ]
      },
      {
        h: "También se estudia para el descanso",
        p: ["Otra [revisión de 5 ensayos con 400 personas](https://pubmed.ncbi.nlm.nih.gov/34559859/) vio un efecto pequeño pero significativo sobre el sueño, más claro en quienes tenían insomnio y con 8 semanas o más de uso."]
      },
      {
        h: "Melisa y ginseng, sus compañeros",
        p: [
          "La melisa, o toronjil, es una planta tradicional para la calma. Una [revisión de ensayos clínicos](https://pubmed.ncbi.nlm.nih.gov/34449930/) encontró mejores puntajes de ansiedad que con placebo, con pocos estudios y distintos entre sí. El ginseng se usa tradicionalmente como tónico."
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
      ["¿Para qué sirve la ashwagandha?", "Se usa sobre todo en periodos de estrés y para acompañar el descanso, que son los dos usos con más estudios."],
      ["¿La ashwagandha quita la ansiedad?", "No es un tratamiento. Algunos estudios vieron mejores puntajes de ansiedad que con placebo, pero no reemplaza la ayuda profesional."],
      ["¿Puedo tomarla de noche?", "Sí, siguiendo la etiqueta. A algunas personas les da sueño, así que no conduzcas después."],
      ["¿Sirve si tengo problemas de tiroides?", "No sin indicación de tu médico: puede influir en las hormonas tiroideas."]
    ],
    sources: [
      ["Arumugam y colaboradores, Explore 2024", "https://pubmed.ncbi.nlm.nih.gov/39348746/"],
      ["Cheah y colaboradores, PLoS One 2021", "https://pubmed.ncbi.nlm.nih.gov/34559859/"],
      ["Ghazizadeh y colaboradores, Phytother Res 2021: melisa", "https://pubmed.ncbi.nlm.nih.gov/34449930/"],
      ["NCCIH: ashwagandha", "https://www.nccih.nih.gov/health/ashwagandha"],
      ["MedlinePlus: ashwagandha", "https://medlineplus.gov/spanish/druginfo/natural/953.html"]
    ]
  }),
  base({
    slug: "maca-en-gomitas",
    crumb: "Maca en gomitas",
    title: "Gomitas de maca: para qué sirven en hombres y mujeres",
    h1: "Gomitas de maca: para qué sirven en hombres y mujeres",
    linkText: "Guía: maca para hombres y mujeres",
    summary: "La raíz andina de la energía y el deseo, y las plantas que la acompañan.",
    description:
      "Gomitas de maca para hombres y mujeres: qué se ha estudiado sobre el deseo, qué aportan el fenogreco y la L-arginina, y precio en Ecuador.",
    intro:
      "La maca crece en lo alto de los Andes y se usa desde hace siglos como alimento y como apoyo de la libido. Hoy también se estudia, con primeros resultados alentadores.",
    products: ["sexual-booster-women", "sexual-booster-men"],
    keywords: ["gomitas de maca", "maca para qué sirve", "maca para hombres", "maca para mujeres", "libido"],
    actives: ["Maca", "Damiana", "Fenogreco", "L-arginina", "Zinc", "Ashwagandha"],
    sections: [
      {
        h: "Maca y deseo",
        p: [
          "En un [ensayo de 12 semanas con hombres sanos](https://pubmed.ncbi.nlm.nih.gov/12472620/), quienes tomaron maca notaron más deseo sexual que con placebo a partir de la semana 8. Una [revisión de cuatro ensayos](https://pmc.ncbi.nlm.nih.gov/articles/PMC2928177/) recoge resultados positivos en mujeres en la menopausia y en hombres.",
          "Son estudios pequeños y no todos coinciden, así que lo tomamos como un apoyo a tu bienestar, no como una garantía."
        ]
      },
      {
        h: "En la fórmula para ellos",
        ul: [
          "Fenogreco: en un [ensayo con 60 hombres sanos](https://pubmed.ncbi.nlm.nih.gov/21312304/), un extracto combinado con minerales mejoró aspectos de la libido, como la excitación, en 6 semanas.",
          "[L-arginina](https://medlineplus.gov/spanish/druginfo/natural/875.html): el cuerpo la convierte en óxido nítrico, que abre los vasos sanguíneos y mejora el flujo de la sangre. Los estudios sobre función sexual usaron varios gramos al día, más de lo que cabe esperar en una gomita.",
          "[Zinc](https://medlineplus.gov/spanish/ency/article/002416.htm): participa en la división y el crecimiento de las células."
        ]
      },
      {
        h: "En la fórmula para ellas",
        ul: [
          "Damiana: planta de uso tradicional como tónico.",
          "[Ashwagandha](ashwagandha-en-gomitas): planta estudiada para los periodos de estrés."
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
        h: "Una fórmula para cada uno",
        p: ["[Sexual Booster Women](sexual-booster-women) combina maca, damiana y ashwagandha. [Sexual Booster Men](sexual-booster-men) combina maca, fenogreco, zinc y L-arginina."]
      }
    ],
    faq: [
      ["¿Para qué sirven las gomitas de maca?", "La maca se usa tradicionalmente como apoyo de la libido y la energía. Algunos ensayos pequeños observaron más deseo sexual que con placebo."],
      ["¿Sirven para hombres y mujeres?", "Hay una fórmula para cada uno, Sexual Booster Men y Sexual Booster Women. No son intercambiables."],
      ["¿Cuánto tardan en notarse?", "No hay un plazo garantizado. En el ensayo con hombres sanos, la diferencia apareció a las 8 semanas."],
      ["¿Puedo combinarlas con medicamentos para la disfunción eréctil?", "Consulta antes, sobre todo si usas nitratos o medicación para la presión."]
    ],
    sources: [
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
    title: "Vitaminas en gomitas en Ecuador: cómo elegirlas",
    h1: "Vitaminas en gomitas en Ecuador: cómo elegir la tuya",
    linkText: "Guía: cómo elegir vitaminas en gomitas",
    summary: "Qué fórmula va con tu objetivo y qué mirar antes de comprar.",
    description:
      "Cómo elegir vitaminas en gomitas en Ecuador según tu objetivo: cabello, piel, sueño, digestión, estrés o energía. Qué mirar en la etiqueta y a quién comprar.",
    intro:
      "La mejor vitamina es la que no se te olvida. Las gomitas son ricas, no necesitan agua y convierten el cuidado diario en un momento agradable. Así encuentras la tuya.",
    products: ["hair-nails-forte", "sleep-vitamins", "vinagre-de-manzana"],
    keywords: ["vitaminas en gomitas", "gomitas de vitaminas Ecuador", "gomitas para adultos", "suplementos alimenticios ARCSA", "gummies de vitaminas"],
    actives: [],
    sections: [
      {
        h: "Empieza por tu objetivo",
        ul: [
          "Cabello y uñas: [biotina y zinc](gomitas-para-cabello-y-unas).",
          "Piel: [colágeno con vitamina C](colageno-en-gomitas).",
          "Sueño: [melatonina](melatonina-en-gomitas).",
          "Digestión: [vinagre de manzana con jengibre](vinagre-de-manzana-en-gomitas).",
          "Días de estrés: [ashwagandha y melisa](ashwagandha-en-gomitas).",
          "Deseo y energía: [maca](maca-en-gomitas)."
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
    title: "Cortisol alto y estrés: qué es y qué puedes hacer",
    h1: "Cortisol alto y estrés: qué es, cómo se mide y qué puedes hacer",
    linkText: "Guía: cortisol, estrés y ashwagandha",
    summary: "Qué es el cortisol, qué hábitos ayudan y qué se ha visto con la ashwagandha.",
    description:
      "Qué es el cortisol, qué hábitos te ayudan con el estrés, qué dicen los estudios sobre la ashwagandha y cuándo hacerse una prueba. Con fuentes médicas.",
    intro:
      "El cortisol es la hormona que te activa por la mañana y te ayuda a responder al estrés. La buena noticia es que hay mucho que puedes hacer para llevar mejor los días intensos.",
    products: ["anti-stress"],
    keywords: ["cortisol alto", "cortisol y estrés", "cara de cortisol", "cómo bajar el cortisol", "ashwagandha y cortisol", "gomitas para el estrés"],
    actives: ["Ashwagandha", "Melisa", "Ginseng"],
    sections: [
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
        h: "Ashwagandha y cortisol: qué se ha visto",
        p: [
          "Una [revisión de 2026 con 23 ensayos y 1706 personas](https://pubmed.ncbi.nlm.nih.gov/41740946/) encontró que la ashwagandha redujo el cortisol frente al placebo. [Otra, de 2024](https://pubmed.ncbi.nlm.nih.gov/39348746/), vio además mejores puntajes de estrés y ansiedad.",
          "Una [tercera, de 2025](https://pubmed.ncbi.nlm.nih.gov/40746175/), también midió menos cortisol, aunque sin un cambio claro en el estrés percibido. Los ensayos usaron extractos y dosis concretos, así que el efecto puede variar según el producto y la persona."
        ]
      },
      {
        h: "¿Y la «cara de cortisol»?",
        p: [
          "Amanecer con la cara hinchada no significa que tengas el cortisol alto. Solo una prueba de sangre, orina o saliva lo dice. Si el cambio es persistente o viene con otros síntomas, pide una cita: el cortisol muy alto por mucho tiempo se llama [síndrome de Cushing](https://medlineplus.gov/spanish/ency/article/000410.htm) y tiene tratamiento médico."
        ]
      },
      {
        h: "Un apoyo para los días intensos",
        p: ["[Anti-Stress Gummies](anti-stress) reúne ashwagandha, melisa y ginseng para acompañar esas temporadas. No es para embarazo, lactancia ni enfermedades del hígado, autoinmunes o de la tiroides. Si tomas medicación, consulta antes y mira [cómo se toma](ashwagandha-en-gomitas)."]
      }
    ],
    faq: [
      ["¿Las gomitas de ashwagandha bajan el cortisol?", "Varias revisiones de ensayos con extractos de ashwagandha midieron menos cortisol que con placebo. El efecto de cada producto puede variar y no sustituye un tratamiento."],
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
    title: "Magnesio o melatonina: ¿cuál sirve para dormir?",
    h1: "Magnesio o melatonina: ¿cuál elegir para dormir?",
    linkText: "Guía: magnesio o melatonina para dormir",
    summary: "Qué hace cada uno y por qué la melatonina tiene más estudios para dormirse antes.",
    description:
      "Magnesio o melatonina para dormir: en qué se diferencian, qué dicen los estudios y cuál elegir si te cuesta conciliar el sueño. Con fuentes.",
    intro:
      "Los dos suenan mucho cuando se habla de dormir, pero no hacen lo mismo. Si lo que te cuesta es conciliar el sueño, la melatonina es la que tiene más estudios.",
    products: ["sleep-vitamins"],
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
          "Es la hormona que tu cuerpo produce cuando oscurece. El [NCCIH](https://www.nccih.nih.gov/health/sleep-disorders-and-complementary-health-approaches) cita una revisión de 2022 con 2666 participantes en la que ayudó a personas con insomnio a dormirse antes y a tener menos sueño durante el día. También puede ayudar con el desfase horario y los turnos de trabajo.",
          "Su efecto está en el momento de dormirse, no en los despertares de la noche."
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
    title: "Cómo dormir mejor: hábitos que sí puedes probar hoy",
    h1: "Cómo dormir mejor: hábitos que puedes probar esta noche",
    linkText: "Guía: hábitos para dormir mejor",
    summary: "Una rutina de noche sencilla, y cómo sumar tus gomitas para dormir.",
    description:
      "Cómo dormir mejor: horario fijo, luz, pantallas, café, siestas, qué hacer si te despiertas a media noche y cómo sumar la melatonina. Con fuentes.",
    intro:
      "Dormir bien se construye con pequeños gestos que se repiten. Aquí tienes una rutina sencilla, basada en los consejos de MedlinePlus, y cómo sumar tus gomitas.",
    products: ["sleep-vitamins"],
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
        h: "Dónde entran las gomitas",
        p: [
          "La melatonina acompaña justo ese momento: puede ayudarte a dormirte antes, sobre todo si cambiaste de horario. Tómala antes de acostarte, con la luz ya baja, y deja que sea parte del ritual. Mira [cómo se toman las gomitas de melatonina](melatonina-en-gomitas) y [en qué se diferencia del magnesio](magnesio-o-melatonina-para-dormir)."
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
    title: "Vitaminas para la caída del cabello: ¿cuál te falta?",
    h1: "Vitaminas para la caída del cabello: cuáles importan y por qué",
    linkText: "Guía: vitaminas y caída del cabello",
    summary: "Los nutrientes que más importan, las causas frecuentes y qué puedes hacer.",
    description:
      "Qué vitaminas y minerales importan en la caída del cabello, causas como el posparto o el estrés, qué puedes hacer y cuándo ir al dermatólogo.",
    intro:
      "Ver más cabello en el cepillo preocupa, y muchas veces tiene una causa que se puede encontrar. Entender la causa y darle a tu cuerpo los nutrientes que necesita es un buen comienzo.",
    products: ["hair-nails-forte"],
    keywords: ["vitaminas para la caída del cabello", "caída del cabello en mujeres", "caída del cabello posparto", "caída del cabello por estrés", "vitaminas para el pelo", "biotina para el cabello"],
    actives: ["Biotina", "Zinc", "Vitamina D", "Vitamina A", "Vitamina B12", "Ácido fólico"],
    sections: [
      {
        h: "Los nutrientes que más importan",
        p: [
          "La [Academia Americana de Dermatología](https://www.aad.org/public/diseases/hair-loss/causes/18-causes) señala que la falta de biotina, hierro, proteína o zinc puede causar una caída visible, y que el cabello puede volver a crecer cuando el cuerpo recibe lo que le faltaba.",
          "Una [revisión sobre vitaminas y minerales](https://pubmed.ncbi.nlm.nih.gov/30547302/) recuerda que tienen un papel importante en el ciclo normal del cabello, y que corregir una carencia es un factor que sí puedes cambiar. Un análisis de sangre te dice si te falta algo."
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
        h: "Una gomita para cada día",
        p: ["[Hair & Nails Forte](hair-nails-forte) lleva biotina, zinc, vitamina B12, ácido fólico, vitaminas A y D, y ashwagandha. No contiene hierro. En embarazo o lactancia, con una enfermedad del hígado, autoinmune o de la tiroides, o si tomas medicación, consulta antes. Conoce más sobre [la biotina y el zinc](gomitas-para-cabello-y-unas)."]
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
    title: "Vinagre de manzana para bajar de peso: qué esperar",
    h1: "Vinagre de manzana para bajar de peso: qué esperar y cómo usarlo",
    linkText: "Guía: vinagre de manzana y peso, con un plan realista",
    summary: "Cómo encaja en un plan realista, con hábitos que sí hacen la diferencia.",
    description:
      "Vinagre de manzana y peso: qué puedes esperar, cómo sumarlo a un plan con buena alimentación y movimiento, y precauciones. Con fuentes médicas.",
    intro:
      "El vinagre de manzana puede ser un buen compañero de los hábitos que de verdad mueven la balanza. Por sí solo no adelgaza, así que aquí tienes un plan sencillo para sacarle provecho.",
    products: ["vinagre-de-manzana"],
    keywords: ["vinagre de manzana para bajar de peso", "gomitas para bajar de peso", "vinagre de manzana adelgaza", "gomitas ACV", "vinagre de manzana en ayunas"],
    actives: ["Vinagre de manzana", "Extracto de jengibre"],
    sections: [
      {
        h: "Qué puedes esperar",
        p: [
          "[MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/816.html) indica que podría ayudar a reducir el azúcar en la sangre después de comer. Para bajar de peso no hay buena evidencia, y el [ensayo de 2024 que se hizo viral fue retirado](https://bmjgroup.com/bmj-group-retracts-trial-on-apple-cider-vinegar-and-weight-loss/). Por eso no te prometemos kilos: te proponemos un hábito fácil dentro de un plan."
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
        h: "Por qué muchas personas la eligen",
        p: [
          "Porque quieren el vinagre de manzana sin su sabor ácido, sin medir y sin diluir. La nuestra suma extracto de jengibre, de uso tradicional para acompañar la digestión. Aquí te contamos [qué aporta cada uno](vinagre-de-manzana-en-gomitas)."
        ]
      },
      {
        h: "Antes de tomarlas",
        ul: [
          "Consulta a tu médico si usas insulina u otra medicación para la diabetes, diuréticos o digoxina, o si tienes el potasio bajo.",
          "Pregunta también si tienes reflujo o gastritis activa, estás en embarazo o lactancia, o has tenido un trastorno de la conducta alimentaria.",
          "Si el peso afecta tu salud, un profesional puede armar un plan contigo."
        ]
      },
      {
        h: "Súmala a tu plan",
        p: ["[Vinagre de Manzana](vinagre-de-manzana) de Chic&Love lleva vinagre de manzana y jengibre, es vegana y sabe a manzana."]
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
  ["Cabello, piel y uñas", ["gomitas-para-cabello-y-unas", "vitaminas-para-la-caida-del-cabello", "unas-quebradizas", "colageno-o-biotina", "colageno-en-gomitas", "coenzima-q10-para-la-piel"]],
  ["Digestión y peso", ["hinchazon-abdominal", "vinagre-de-manzana-en-gomitas", "vinagre-de-manzana-para-bajar-de-peso"]],
  ["Energía y deseo", ["maca-en-gomitas", "libido-femenina", "fenogreco-para-hombres"]],
  ["Elegir y tomar tus gomitas", ["vitaminas-en-gomitas-ecuador", "a-que-hora-tomar-las-vitaminas"]]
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
