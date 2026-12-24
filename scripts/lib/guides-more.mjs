// Tercera tanda de guías: búsquedas sobre ingredientes y dudas de uso que las doce primeras
// no contestaban. Mismas reglas de redacción que guides.mjs, que las une a la lista.
const SUPPLEMENTS = [
  "NCCIH: uso adecuado de los suplementos dietéticos",
  "https://www.nccih.nih.gov/health/espanol/uso-adecuado-de-los-suplementos-dieteticos"
];

export const MORE_GUIDES = [
  {
    slug: "toronjil-para-los-nervios",
    crumb: "Toronjil para los nervios",
    title: "Toronjil o melisa: para qué sirve",
    h1: "Toronjil o melisa: para qué sirve y cómo tomarlo",
    linkText: "Guía: toronjil (melisa) para los nervios",
    summary: "Más calma y mejor sueño: lo que se ha medido con la planta de las aguas aromáticas.",
    description:
      "Más calma y mejor sueño: qué se ha medido con el toronjil o melisa, cómo tomarlo en agua aromática o en gomitas y qué precauciones tener.",
    intro:
      "La abuela tenía razón con el agua de toronjil. En los estudios, la melisa, que es la misma planta, dio más calma en una hora y mejor sueño que el placebo. Y ahora también viene en gomita.",
    products: ["anti-stress"],
    findings: ["melisaSueno", "melisaEstres", "melisaCalma"],
    offer: {
      "anti-stress": "Melisa, ashwagandha y ginseng en 2 gomitas con sabor a naranja."
    },
    keywords: ["toronjil para qué sirve", "toronjil para los nervios", "melisa para la ansiedad", "agua de toronjil", "toronjil para dormir", "algo natural para los nervios"],
    actives: ["Melisa", "Ashwagandha", "Ginseng"],
    sections: [
      {
        h: "Calma cuando la necesitas",
        p: [
          "Es su fama de siempre, y los ensayos la acompañan. Una [revisión de ensayos clínicos](https://pubmed.ncbi.nlm.nih.gov/34449930/) encontró mejores puntajes de ansiedad y de ánimo con melisa que con placebo, sin efectos adversos graves. En [18 voluntarios sanos](https://pubmed.ncbi.nlm.nih.gov/15272110/), una sola toma bastó para sentirse más tranquilos bajo presión.",
          "Son estudios pequeños y distintos entre sí, y sus autores piden confirmarlos con otros más grandes."
        ]
      },
      {
        h: "Y noches más tranquilas",
        p: [
          "En un [ensayo con 30 personas](https://pubmed.ncbi.nlm.nih.gov/39683592/), el 87 % dijo dormir mejor con un extracto de melisa, frente al 30 % con placebo, y el sueño profundo aumentó cerca de un 15 %."
        ]
      },
      {
        h: "¿Toronjil, melisa y hierba limón son lo mismo?",
        p: ["Toronjil y melisa, sí. «Hierba limón» se usa a veces para la melisa y otras veces para la hierbaluisa, que es otra planta. Si compras un complemento, busca el nombre Melissa officinalis en la etiqueta."]
      },
      {
        h: "Agua aromática o gomitas",
        ul: [
          "El agua de toronjil es un ritual: calentar, esperar y sentarte un momento ya ayuda a bajar el ritmo.",
          "La gomita es práctica: va contigo al trabajo o a clases y no necesita agua caliente.",
          "En Anti-Stress la melisa va junto a la [ashwagandha](ashwagandha-en-gomitas) y al [ginseng](ginseng-para-que-sirve)."
        ]
      },
      {
        h: "Otras formas de bajar los nervios",
        ul: [
          "Respira lento durante unos minutos, con la exhalación más larga que la inhalación.",
          "Muévete cada día, aunque sea una caminata corta.",
          "Reduce el café si notas que te acelera.",
          "Cuida tu descanso: aquí tienes [hábitos para dormir mejor](como-dormir-mejor)."
        ]
      },
      {
        h: "Antes de tomarlo",
        ul: [
          "Consulta si tomas sedantes, ansiolíticos o medicación para la tiroides: la melisa puede sumar su efecto al de los sedantes.",
          "En el embarazo y la lactancia, solo con indicación de tu médico.",
          "Si la ansiedad es fuerte, dura semanas o te impide hacer tu vida, busca a un profesional de la salud mental."
        ]
      },
      {
        h: "Tu toronjil, para llevar",
        p: [
          "[Anti-Stress Gummies](anti-stress) reúne melisa, ashwagandha y ginseng con sabor a naranja. Es vegana, sin gluten y sin lactosa. Por la ashwagandha, no es para el embarazo, la lactancia ni enfermedades del hígado, autoinmunes o de la tiroides sin indicación médica."
        ]
      }
    ],
    faq: [
      ["¿El toronjil sirve para la ansiedad?", "Varios estudios vieron mejores puntajes de ansiedad que con placebo. Es un buen apoyo para los nervios del día a día, pero no es un tratamiento ni reemplaza la ayuda profesional."],
      ["¿El toronjil da sueño?", "A algunas personas las relaja y puede sumarse al efecto de los sedantes. Prueba primero en casa y no conduzcas si notas sueño."],
      ["¿Puedo tomar toronjil todos los días?", "Como agua aromática es una costumbre muy extendida. En complementos, sigue la dosis de la etiqueta."],
      ["¿Las gomitas Anti-Stress llevan toronjil?", "Sí. En la etiqueta aparece como melisa, que es la misma planta."]
    ],
    sources: [
      ["Ghazizadeh y colaboradores, Phytother Res 2021: melisa", "https://pubmed.ncbi.nlm.nih.gov/34449930/"],
      ["NCCIH: ashwagandha", "https://www.nccih.nih.gov/health/ashwagandha"],
      SUPPLEMENTS
    ]
  },
  {
    slug: "ginseng-para-que-sirve",
    crumb: "Ginseng",
    title: "Ginseng: para qué sirve y cómo tomarlo",
    h1: "Ginseng: para qué sirve y quién no debe tomarlo",
    linkText: "Guía: ginseng para el cansancio",
    summary: "Menos cansancio y mente despierta: qué se ha medido con la raíz coreana.",
    description:
      "Menos cansancio: lo que vieron 19 ensayos con ginseng. Para qué sirve el ginseng coreano, cómo tomarlo y quién debe consultar antes.",
    intro:
      "Menos cansancio y la mente más despierta: por eso se busca el ginseng coreano, y es justo lo que se ha estudiado. Esta raíz de la medicina asiática va bien en las semanas en que todo se junta.",
    products: ["anti-stress"],
    findings: ["ginsengFatiga", "ginsengSanos", "ashwaMente"],
    offer: {
      "anti-stress": "Ginseng, ashwagandha y melisa en 2 gomitas con sabor a naranja."
    },
    keywords: ["ginseng para qué sirve", "ginseng coreano", "ginseng para el cansancio", "ginseng contraindicaciones", "panax ginseng", "vitaminas para el cansancio"],
    actives: ["Ginseng", "Ashwagandha", "Melisa"],
    sections: [
      {
        h: "Para cuando el cansancio pesa",
        p: [
          "Una [revisión de 19 ensayos](https://pubmed.ncbi.nlm.nih.gov/36730693/) vio un efecto pequeño pero favorable del ginseng sobre el cansancio general, el que no viene de una enfermedad. En [52 adultos sanos](https://pubmed.ncbi.nlm.nih.gov/27754709/) ya se notó a las 4 semanas en una de las dos escalas usadas. El [NCCIH](https://www.nccih.nih.gov/health/asian-ginseng) aclara que no todos los estudios coinciden."
        ]
      },
      {
        h: "Y para pensar más claro",
        p: [
          "[MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/1000.html) lo considera posiblemente eficaz para el pensamiento, el cálculo y el tiempo de reacción en personas sanas de mediana edad. En adultos jóvenes y en el rendimiento deportivo no se ha visto lo mismo."
        ]
      },
      {
        h: "Cómo tomarlo",
        ul: [
          "Mejor durante el día: tomado tarde puede quitarte el sueño.",
          "Evita juntarlo con mucho café o bebidas energizantes, porque ambos estimulan.",
          "Úsalo por temporadas. Se considera probablemente seguro hasta por 6 meses."
        ]
      },
      {
        h: "Quién no debe tomarlo",
        ul: [
          "No es para el embarazo, la lactancia ni los niños.",
          "Tampoco si tienes una enfermedad autoinmune, un trastorno de la coagulación, una condición sensible a los estrógenos o un trasplante.",
          "Consulta si tienes problemas del corazón, diabetes o insomnio, o si tomas anticoagulantes, insulina, antidepresivos u otra medicación."
        ]
      },
      {
        h: "Si el cansancio no se va",
        p: ["Dormir poco, el estrés y una alimentación pobre son causas habituales. Si descansas y sigues agotado, [MedlinePlus](https://medlineplus.gov/spanish/ency/article/003088.htm) recomienda consultarlo: puede haber anemia, un problema de tiroides u otra causa que se detecta con un examen."]
      },
      {
        h: "Ganas y calma en la misma gomita",
        p: [
          "[Anti-Stress Gummies](anti-stress) combina el ginseng con [ashwagandha](ashwagandha-en-gomitas) y [melisa o toronjil](toronjil-para-los-nervios). La ashwagandha también tiene lo suyo: en un [ensayo con 120 adultos](https://pubmed.ncbi.nlm.nih.gov/39498904/) mejoraron el ánimo, el vigor y la memoria en 8 semanas. Son 2 gomitas al día con sabor a naranja."
        ]
      }
    ],
    faq: [
      ["¿El ginseng da energía?", "Ayuda un poco con el cansancio general, según 19 ensayos. No es un golpe inmediato como el café, sino un apoyo que se construye con los días."],
      ["¿El ginseng quita el sueño?", "Puede hacerlo, sobre todo en dosis altas o tomado tarde. La dificultad para dormir es su efecto secundario más común."],
      ["¿El ginseng y la ashwagandha se pueden tomar juntos?", "Van juntos en Anti-Stress. Si tomas medicación o tienes una condición médica, consulta antes."],
      ["¿Qué ginseng es el coreano?", "El Panax ginseng. El ginseng americano es otra planta, con otros estudios."]
    ],
    sources: [
      ["Li y colaboradores, J Integr Complement Med 2023: ginseng y fatiga", "https://pubmed.ncbi.nlm.nih.gov/36730693/"],
      ["NCCIH: ginseng asiático", "https://www.nccih.nih.gov/health/asian-ginseng"],
      ["MedlinePlus: Panax ginseng", "https://medlineplus.gov/spanish/druginfo/natural/1000.html"],
      ["MedlinePlus: fatiga", "https://medlineplus.gov/spanish/ency/article/003088.htm"]
    ]
  },
  {
    slug: "colageno-o-biotina",
    crumb: "Colágeno o biotina",
    title: "¿Colágeno o biotina? Cuál elegir",
    h1: "¿Colágeno o biotina? Cuál elegir para piel, cabello y uñas",
    linkText: "Guía: colágeno o biotina, cuál elegir",
    summary: "Uno mira más a la piel y la otra al cabello y las uñas. Así eliges.",
    description:
      "El colágeno mira más a la piel; la biotina, al cabello y las uñas. Qué vieron los estudios, si van bien juntos y precio en Ecuador.",
    intro:
      "Colágeno para una piel más hidratada y elástica, biotina para uñas más firmes y un cabello bien nutrido. Las dos tienen estudios detrás, y puedes elegir una o llevarlas juntas.",
    products: ["radiant-skin", "hair-nails-forte"],
    findings: ["colagenoPiel", "biotinaUnas", "colagenoUnas"],
    offer: {
      "radiant-skin": "Para tu piel: colágeno, coenzima Q10, biotina y vitaminas C y E.",
      "hair-nails-forte": "Para tu cabello y tus uñas: biotina, zinc, vitamina D y ashwagandha."
    },
    keywords: ["colágeno o biotina", "colágeno con biotina", "colágeno para el cabello", "colágeno y biotina juntos", "vitaminas para piel, cabello y uñas"],
    actives: ["Colágeno", "Biotina", "Vitamina C", "Zinc"],
    sections: [
      {
        h: "Colágeno: piel más hidratada y elástica",
        p: [
          "Es la proteína que da estructura a la piel. En una [revisión de 26 ensayos con 1721 personas](https://pubmed.ncbi.nlm.nih.gov/37432180/) mejoró la hidratación y la elasticidad frente al placebo. Y también se nota en las manos: en [25 personas con uñas frágiles](https://pubmed.ncbi.nlm.nih.gov/28786550/) se rompieron un 42 % menos, en un estudio sin placebo. Más en [colágeno en gomitas](colageno-en-gomitas)."
        ]
      },
      {
        h: "Biotina: uñas firmes y cabello nutrido",
        p: [
          "Es una vitamina del grupo B que contribuye al mantenimiento normal del cabello y la piel. En un estudio con uñas frágiles, [41 de las 45 personas evaluadas](https://pubmed.ncbi.nlm.nih.gov/2648686/) las tuvieron más firmes tras unos meses de biotina diaria.",
          "Cuando falta, puede haber caída del cabello y uñas quebradizas, según [MedlinePlus](https://medlineplus.gov/spanish/ency/article/002410.htm). En personas con esa carencia o con uñas frágiles es donde [más se ha visto su efecto](https://pubmed.ncbi.nlm.nih.gov/28879195/)."
        ]
      },
      {
        h: "Cuál elegir según lo que buscas",
        ul: [
          "Piel seca o con menos firmeza: colágeno.",
          "Cabello y uñas: biotina, mejor acompañada de zinc.",
          "Dieta vegana: biotina. El colágeno siempre es de origen animal.",
          "Un poco de todo: una fórmula que ya combine los dos."
        ]
      },
      {
        h: "¿Se pueden tomar juntos?",
        p: ["Sí, y Radiant Skin ya los lleva en la misma gomita. Si además tomas Hair & Nails Forte, que también tiene biotina, no sumes un tercer complemento con biotina."]
      },
      {
        h: "Antes de tomarlos",
        ul: [
          "Avisa que tomas biotina antes de un análisis de sangre: puede alterar algunos resultados.",
          "El colágeno de Radiant Skin es bovino: evítalo si tienes alergia a esa proteína.",
          "En el embarazo, la lactancia o si tomas medicación, consulta primero. Hair & Nails Forte lleva ashwagandha y vitamina A."
        ]
      },
      {
        h: "Tus dos opciones",
        p: ["[Radiant Skin Vitamins](radiant-skin) reúne colágeno, coenzima Q10, biotina y vitaminas C y E. [Hair & Nails Forte](hair-nails-forte) reúne biotina, zinc, ácido fólico, ashwagandha y vitaminas A, B12 y D, y es vegana."]
      }
    ],
    faq: [
      ["¿Qué es mejor para el cabello, colágeno o biotina?", "La biotina, junto al zinc, es la que contribuye al mantenimiento normal del cabello. El colágeno se ha estudiado sobre todo en la piel."],
      ["¿Qué es mejor para las arrugas?", "El colágeno tiene más estudios en la piel, sobre todo en hidratación y elasticidad. No borra las arrugas; acompáñalo con protector solar a diario."],
      ["¿Puedo tomar colágeno y biotina el mismo día?", "Sí. Revisa las etiquetas para no repetir biotina en varios complementos."],
      ["¿Cuánto tardan en notarse?", "No hay un plazo garantizado. En los estudios, la piel cambió a partir de 12 semanas de colágeno, y las uñas, tras unos 5 meses de biotina."]
    ],
    sources: [
      ["Pu y colaboradores, Nutrients 2023: colágeno", "https://pubmed.ncbi.nlm.nih.gov/37432180/"],
      ["Patel y colaboradores, Skin Appendage Disord 2017: biotina", "https://pubmed.ncbi.nlm.nih.gov/28879195/"],
      ["MedlinePlus: biotina y ácido pantoténico", "https://medlineplus.gov/spanish/ency/article/002410.htm"],
      ["MedlinePlus: péptidos de colágeno", "https://medlineplus.gov/spanish/druginfo/natural/1606.html"]
    ]
  },
  {
    slug: "coenzima-q10-para-la-piel",
    crumb: "Coenzima Q10",
    title: "Coenzima Q10 para la piel: beneficios",
    h1: "Coenzima Q10 para la piel: para qué sirve y cómo tomarla",
    linkText: "Guía: coenzima Q10 para la piel",
    summary: "Suavidad y arrugas visibles: lo que se ha medido con este antioxidante.",
    description:
      "Piel más suave y menos arrugas visibles en 12 semanas: lo que se midió con coenzima Q10, con qué combinarla y precio en Ecuador.",
    intro:
      "Piel más suave y menos arrugas visibles en 12 semanas: es lo que vio un ensayo clínico con coenzima Q10. Es un antioxidante que tu cuerpo ya fabrica, y con colágeno hace muy buena pareja.",
    products: ["radiant-skin"],
    findings: ["coq10Piel", "coq10Colageno", "colagenoVitaminas"],
    offer: {
      "radiant-skin": "Coenzima Q10, colágeno, biotina y vitaminas C y E con sabor a frutos rojos."
    },
    keywords: ["coenzima Q10 para qué sirve", "coenzima Q10 para la piel", "coenzima Q10 con colágeno", "CoQ10", "antioxidantes para la piel", "vitaminas para la piel"],
    actives: ["Coenzima Q10", "Colágeno", "Vitamina C", "Vitamina E"],
    sections: [
      {
        h: "Más suavidad, menos arrugas visibles",
        p: [
          "En un [ensayo de 12 semanas con 33 personas](https://pubmed.ncbi.nlm.nih.gov/27548886/), quienes tomaron coenzima Q10 terminaron con la piel más suave y menos arrugas visibles que con placebo. La hidratación no cambió, y para eso está el colágeno. Es un estudio pequeño, con una forma soluble, así que orienta más que asegura."
        ]
      },
      {
        h: "Coenzima Q10 y colágeno, juntos",
        p: ["Otro [ensayo con 34 mujeres de 40 a 65 años](https://pubmed.ncbi.nlm.nih.gov/32120787/) probó un complemento líquido con las dos cosas. A las 12 semanas mejoraron la densidad de la dermis, la suavidad y las arrugas del contorno de los ojos. La hidratación y la elasticidad no cambiaron de forma clara en ese estudio; en [otros con colágeno](colageno-en-gomitas), sí."]
      },
      {
        h: "Sus compañeras: vitaminas C y E",
        p: ["La [vitamina C](https://medlineplus.gov/spanish/ency/article/002404.htm) es necesaria para que tu cuerpo forme colágeno, y la [vitamina E](https://medlineplus.gov/spanish/ency/article/002406.htm) protege los tejidos del daño de los radicales libres."]
      },
      {
        h: "Cómo cuidar tu piel cada día",
        ul: [
          "Protector solar todas las mañanas, también en Quito y con nubes.",
          "Limpieza suave e hidratante según tu tipo de piel.",
          "No fumar y dormir bien.",
          "Tu gomita después de comer, con constancia."
        ]
      },
      {
        h: "Antes de tomarla",
        ul: [
          "Consulta si tomas warfarina u otro anticoagulante, insulina o un tratamiento contra el cáncer: el [NCCIH](https://www.nccih.nih.gov/health/coenzyme-q10) avisa de posibles interacciones.",
          "Puede causar insomnio leve o malestar digestivo.",
          "No la tomes en el embarazo o la lactancia sin indicación médica."
        ]
      },
      {
        h: "Las dos juntas, en una gomita",
        p: [
          "[Radiant Skin Vitamins](radiant-skin) combina coenzima Q10, colágeno, biotina y vitaminas C y E con sabor a frutos rojos. Todo tu cuidado de la piel en 2 gomitas después de comer. Su colágeno es bovino, así que no es vegana."
        ]
      }
    ],
    faq: [
      ["¿Para qué sirve la coenzima Q10?", "Participa en la producción de energía de las células y actúa como antioxidante. En la piel, estudios pequeños vieron más suavidad y menos arrugas visibles."],
      ["¿A qué edad conviene tomar coenzima Q10?", "No hay una edad fija. Uno de los ensayos en piel se hizo con mujeres de 40 a 65 años."],
      ["¿Se puede tomar coenzima Q10 con colágeno?", "Sí. Se han estudiado juntos y Radiant Skin los lleva en la misma gomita."],
      ["¿La coenzima Q10 quita el sueño?", "Puede causar insomnio leve en algunas personas. Por eso es mejor tomarla de día, con una comida."]
    ],
    sources: [
      ["Žmitek y colaboradores, BioFactors 2017: coenzima Q10", "https://pubmed.ncbi.nlm.nih.gov/27548886/"],
      ["Žmitek y colaboradores, Nutrients 2020: coenzima Q10 y colágeno", "https://pubmed.ncbi.nlm.nih.gov/32120787/"],
      ["NCCIH: coenzima Q10", "https://www.nccih.nih.gov/health/coenzyme-q10"],
      ["MedlinePlus: vitamina C", "https://medlineplus.gov/spanish/ency/article/002404.htm"],
      ["MedlinePlus: vitamina E", "https://medlineplus.gov/spanish/ency/article/002406.htm"]
    ]
  },
  {
    slug: "unas-quebradizas",
    crumb: "Uñas quebradizas",
    title: "Uñas quebradizas: causas y vitaminas",
    h1: "Uñas quebradizas: por qué pasa, cómo cuidarlas y qué vitaminas ayudan",
    linkText: "Guía: qué hacer con las uñas quebradizas",
    summary: "Uñas más firmes con biotina, y los cuidados que la acompañan.",
    description:
      "Por qué se rompen las uñas, qué cuidados ayudan y qué pasó con la biotina: 9 de cada 10 personas evaluadas las tuvieron más firmes.",
    intro:
      "En un estudio con uñas frágiles, 9 de cada 10 personas evaluadas las tuvieron más firmes con biotina diaria. Si las tuyas se abren en capas o se rompen al primer golpe, aquí tienes por qué pasa y qué puedes hacer desde hoy.",
    products: ["hair-nails-forte"],
    findings: ["biotinaUnas", "biotinaGrosor", "nutrientesCabello"],
    offer: {
      "hair-nails-forte": "Biotina y zinc para tus uñas y tu cabello, en 2 gomitas con sabor a arándanos."
    },
    keywords: ["uñas quebradizas", "uñas débiles", "vitaminas para las uñas", "biotina para las uñas", "cómo fortalecer las uñas", "por qué se rompen las uñas"],
    actives: ["Biotina", "Zinc"],
    sections: [
      {
        h: "Biotina: la vitamina de las uñas firmes",
        p: [
          "Es la más estudiada para esto. Con biotina diaria, [41 de las 45 personas evaluadas](https://pubmed.ncbi.nlm.nih.gov/2648686/) tuvieron las uñas más firmes y duras tras unos 5 meses y medio. En [otra serie de 35 pacientes](https://pubmed.ncbi.nlm.nih.gov/8477615/) mejoraron 22, y un estudio suizo midió uñas un 25 % más gruesas.",
          "Son estudios pequeños y sin grupo de placebo, con dosis más altas que las de la dieta. No aseguran que te funcione, pero animan a darle unos meses."
        ]
      },
      {
        h: "Por qué se rompen",
        ul: [
          "La edad: con los años, las uñas se vuelven más frágiles.",
          "La humedad: lavar platos o tener las manos mojadas mucho tiempo.",
          "El esmalte usado sin descanso, que puede pelarlas y descascararlas.",
          "Algunas enfermedades, como las de la tiroides, y la falta de nutrientes.",
          "La anemia por falta de hierro, que puede dejar uñas finas y hundidas."
        ],
        p: ["Estas son algunas de las causas que recoge [MedlinePlus](https://medlineplus.gov/spanish/ency/article/003247.htm):"]
      },
      {
        h: "Cuidados que ayudan",
        ul: [
          "Usa guantes para lavar y limpiar.",
          "Pon crema en manos y cutículas después de cada lavado.",
          "Llévalas cortas mientras se recuperan y límalas en una sola dirección.",
          "Descansa del esmalte y evita arrancar el semipermanente.",
          "Come proteína suficiente, legumbres, huevos y nueces."
        ]
      },
      {
        h: "Cuándo ir al médico",
        p: ["Si cambian de color o de forma, se despegan, duelen o se inflaman, o si además notas cansancio o caída del cabello. Un examen puede descartar anemia, tiroides u hongos."]
      },
      {
        h: "Antes de tomar biotina",
        ul: [
          "Avisa que la tomas antes de un análisis de sangre: puede alterar algunos resultados.",
          "Hair & Nails Forte lleva también vitamina A y ashwagandha: no la tomes en el embarazo, la lactancia o con enfermedades del hígado, autoinmunes o de la tiroides sin indicación médica."
        ]
      },
      {
        h: "Biotina y zinc, todos los días",
        p: [
          "[Hair & Nails Forte](hair-nails-forte) lleva biotina y zinc, que contribuye al mantenimiento normal de las uñas. Son 2 gomitas al día después de comer, con sabor a arándanos. Si también cuidas tu cabello, lee [gomitas para el cabello y las uñas](gomitas-para-cabello-y-unas)."
        ]
      }
    ],
    faq: [
      ["¿Qué vitamina falta cuando las uñas se rompen?", "Puede faltar biotina o hierro, pero muchas veces la causa es la humedad, el esmalte o la edad. Un análisis lo aclara."],
      ["¿Cuánto tarda en crecer una uña sana?", "Una uña de la mano tarda varios meses en renovarse por completo, así que cualquier cambio necesita paciencia."],
      ["¿Las gomitas de biotina sirven para las uñas?", "La biotina es la vitamina más estudiada en uñas frágiles: en un estudio, 41 de las 45 personas evaluadas las tuvieron más firmes. El zinc contribuye además a su mantenimiento normal."],
      ["¿Qué significan las manchas blancas?", "A menudo se deben a medicamentos o enfermedades. Si aparecen en muchas uñas o no se van, consúltalo."]
    ],
    sources: [
      ["MedlinePlus: anomalías de la uña", "https://medlineplus.gov/spanish/ency/article/003247.htm"],
      ["Hochman y colaboradores, Cutis 1993: biotina y uñas", "https://pubmed.ncbi.nlm.nih.gov/8477615/"],
      ["Floersheim, Z Hautkr 1989: biotina y uñas", "https://pubmed.ncbi.nlm.nih.gov/2648686/"],
      ["MedlinePlus: biotina y ácido pantoténico", "https://medlineplus.gov/spanish/ency/article/002410.htm"],
      ["MedlinePlus: zinc en la dieta", "https://medlineplus.gov/spanish/ency/article/002416.htm"]
    ]
  },
  {
    slug: "hinchazon-abdominal",
    crumb: "Hinchazón abdominal",
    title: "Hinchazón abdominal: causas y qué hacer",
    h1: "Hinchazón abdominal: por qué pasa y qué puedes hacer",
    linkText: "Guía: qué hacer con la hinchazón",
    summary: "Por qué te sientes inflado y qué se ha visto con el jengibre.",
    description:
      "Por qué te hinchas después de comer, qué hábitos cambiar y qué se vio con jengibre y alcachofa: menos llenura e hinchazón en 4 semanas.",
    intro:
      "El pantalón que aprieta después del almuerzo tiene arreglo. Comer más despacio ayuda, y el jengibre también tiene lo suyo: en ensayos clínicos redujo la llenura y la hinchazón más que el placebo.",
    products: ["vinagre-de-manzana"],
    findings: ["jengibreLlenura", "jengibreDigestion", "jengibreVaciado"],
    findingsTitle: "Jengibre y digestión: lo que ha visto la ciencia",
    offer: {
      "vinagre-de-manzana": "Jengibre y vinagre de manzana para después de comer, con sabor a manzana."
    },
    keywords: ["hinchazón abdominal", "barriga hinchada", "hinchazón después de comer", "cómo desinflamar el abdomen", "jengibre para la digestión", "gomitas para la hinchazón"],
    actives: ["Extracto de jengibre", "Vinagre de manzana"],
    sections: [
      {
        h: "Jengibre: menos llenura, menos hinchazón",
        p: [
          "En un [ensayo con 126 personas con digestión pesada](https://pubmed.ncbi.nlm.nih.gov/25954317/), tomar jengibre con alcachofa antes de comer redujo la llenura, la hinchazón y las náuseas en 4 semanas. En [otro, de 12 semanas y 80 personas](https://pubmed.ncbi.nlm.nih.gov/40878144/), el extracto de jengibre mejoró la indigestión, el reflujo y el estreñimiento más que el placebo.",
          "Parte de la explicación está en el ritmo: en [personas sanas](https://pubmed.ncbi.nlm.nih.gov/18403946/), el estómago se vació en la mitad de tiempo. No todos los estudios coinciden: en [uno con 11 personas](https://pubmed.ncbi.nlm.nih.gov/21218090/) el estómago también fue más rápido, pero las molestias no cambiaron."
        ]
      },
      {
        h: "Las causas más frecuentes",
        ul: [
          "Tragar aire, por ejemplo al comer rápido o mascar chicle.",
          "Comer en exceso.",
          "El estreñimiento.",
          "La lactosa y otros alimentos que te cuesta digerir.",
          "El reflujo y el síndrome del intestino irritable."
        ],
        p: ["[MedlinePlus](https://medlineplus.gov/spanish/ency/article/003123.htm) recoge estas, y también señala las bebidas con gas y los dulces con sorbitol:"]
      },
      {
        h: "Qué puedes cambiar hoy",
        ul: [
          "Come despacio y mastica bien.",
          "Reduce las bebidas con gas y el chicle.",
          "Sirve porciones más pequeñas, sobre todo en la noche.",
          "Anota qué comes los días que te hinchas: fréjol, lenteja, col, cebolla, ajo y lácteos son sospechosos habituales.",
          "Camina un poco después de comer."
        ]
      },
      {
        h: "¿Y el vinagre de manzana?",
        p: [
          "Se toma por tradición para acompañar la digestión, y lo mejor estudiado es otra cosa: que la glucosa suba menos después de comer. Para la hinchazón, el protagonista es el jengibre. Lo contamos todo en [vinagre de manzana en gomitas](vinagre-de-manzana-en-gomitas)."
        ]
      },
      {
        h: "Cuándo ir al médico",
        p: ["Si hay dolor, vómitos, diarrea, sangre en las heces o heces negras, acidez que empeora o pérdida de peso sin buscarla. También si la hinchazón es nueva y no se va."]
      },
      {
        h: "Antes de tomar jengibre o vinagre de manzana",
        p: ["Consulta si tomas anticoagulantes, diuréticos, digoxina o medicación para la diabetes, o si tienes cálculos biliares, reflujo o gastritis activa. En el embarazo y la lactancia, solo con indicación médica."]
      },
      {
        h: "Tu aliado para después de comer",
        p: [
          "[Vinagre de Manzana](vinagre-de-manzana) combina extracto de jengibre y vinagre de manzana, sin el trago ácido. Una gomita después de la comida, o 2 en ayunas, y listo: cabe en la cartera y no necesita agua."
        ]
      }
    ],
    faq: [
      ["¿Qué tomar para la hinchazón de la barriga?", "El jengibre es el que tiene mejores estudios: redujo la llenura y la hinchazón más que el placebo. Súmale comer despacio, menos gas y una caminata corta."],
      ["¿Por qué me hincho después de comer?", "Lo más común es comer rápido o demasiado, las bebidas con gas o un alimento que no digieres bien, como la lactosa."],
      ["¿El vinagre de manzana desinflama el abdomen?", "Con el vinagre solo no está demostrado. En nuestra fórmula va con jengibre, que sí se ha estudiado para la llenura y la hinchazón."],
      ["¿Estar hinchado es lo mismo que tener grasa?", "No. La hinchazón cambia a lo largo del día y suele bajar en horas; la grasa abdominal no."]
    ],
    sources: [
      ["MedlinePlus: distensión abdominal", "https://medlineplus.gov/spanish/ency/article/003123.htm"],
      ["MedlinePlus: indigestión", "https://medlineplus.gov/spanish/ency/article/003260.htm"],
      ["Hu y colaboradores, World J Gastroenterol 2011: jengibre", "https://pubmed.ncbi.nlm.nih.gov/21218090/"],
      ["NCCIH: jengibre", "https://www.nccih.nih.gov/health/ginger"],
      ["MedlinePlus: vinagre de sidra de manzana", "https://medlineplus.gov/spanish/druginfo/natural/816.html"]
    ]
  },
  {
    slug: "fenogreco-para-hombres",
    crumb: "Fenogreco para hombres",
    title: "Fenogreco para hombres: para qué sirve",
    h1: "Fenogreco para hombres: para qué sirve y qué dicen los estudios",
    linkText: "Guía: fenogreco para hombres",
    summary: "Deseo, testosterona y precauciones de una semilla muy buscada.",
    description:
      "Mejor función sexual en 12 semanas en un ensayo con 120 hombres. Para qué sirve el fenogreco, cómo tomarlo y precio en Ecuador.",
    intro:
      "Más deseo, más energía y relaciones más frecuentes: es lo que reportaron hombres sanos que tomaron extracto de fenogreco en dos ensayos clínicos. Por eso esta semilla está en nuestra fórmula para ellos, junto a la maca.",
    products: ["sexual-booster-men"],
    findings: ["fenogrecoSexual", "fenogrecoLibido", "macaHombres"],
    offer: {
      "sexual-booster-men": "Fenogreco, maca, zinc y L-arginina en 2 gomitas con sabor a cereza."
    },
    keywords: ["fenogreco para qué sirve", "fenogreco para hombres", "fenogreco y testosterona", "vitaminas para hombres", "maca y fenogreco", "libido masculina"],
    actives: ["Fenogreco", "Maca", "Zinc", "L-arginina"],
    sections: [
      {
        h: "Más deseo y mejor vida sexual",
        p: [
          "En un [ensayo de 12 semanas con 120 hombres sanos de 43 a 70 años](https://pubmed.ncbi.nlm.nih.gov/26791805/), el extracto de fenogreco mejoró la función sexual y la frecuencia de las relaciones frente al placebo. En [otro, con 60 hombres de 25 a 52 años](https://pubmed.ncbi.nlm.nih.gov/21312304/), mejoraron la excitación y el orgasmo en 6 semanas, y se sintieron con más energía y bienestar.",
          "Los dos usaron el mismo extracto, el segundo con minerales, y falta repetirlos en grupos más grandes."
        ]
      },
      {
        h: "¿Y la testosterona?",
        p: [
          "En el ensayo con 120 hombres subió frente al placebo. Pero al juntar 13 estudios, una [revisión de 2026](https://pubmed.ncbi.nlm.nih.gov/42688439/) vio un cambio pequeño en la testosterona total y ninguno claro en la libre, con una certeza muy baja. Así que elígelo por el deseo y la energía, que es donde los resultados son más claros."
        ]
      },
      {
        h: "Con qué se combina",
        ul: [
          "[Maca](maca-en-gomitas): en un [ensayo con hombres sanos](https://pubmed.ncbi.nlm.nih.gov/12472620/) aumentó el deseo desde la semana 8.",
          "Zinc: contribuye a la fertilidad y la reproducción normales.",
          "L-arginina: el cuerpo la convierte en óxido nítrico, que participa en el flujo de la sangre. Los estudios usaron varios gramos al día, más de lo que cabe esperar en una gomita."
        ]
      },
      {
        h: "Hábitos que también cuentan",
        p: ["Dormir bien, hacer ejercicio de fuerza, moderar el alcohol y no fumar cuidan tu energía y tu vida sexual. El estrés pesa mucho: si es tu caso, mira [cortisol y estrés](cortisol-y-estres)."]
      },
      {
        h: "Antes de tomarlo",
        ul: [
          "Puede bajar el azúcar en la sangre: consulta si usas insulina u otra medicación para la diabetes.",
          "Consulta también si tomas anticoagulantes, nitratos o medicación para la presión o la disfunción eréctil, y no lo tomes después de un infarto reciente.",
          "Evítalo si eres alérgico al maní, al garbanzo o a otras legumbres.",
          "Puede causar diarrea, náuseas u otras molestias digestivas.",
          "Si la disfunción eréctil es persistente, ve al médico: a veces avisa de un problema del corazón."
        ]
      },
      {
        h: "Los cuatro, en una gomita",
        p: [
          "[Sexual Booster Men](sexual-booster-men) reúne maca, fenogreco, zinc y L-arginina con sabor a cereza. Son 2 gomitas al día después del desayuno, solo para hombres adultos."
        ]
      }
    ],
    faq: [
      ["¿Para qué sirve el fenogreco en el hombre?", "Para acompañar el deseo y la energía. Dos ensayos con hombres sanos vieron mejoras en la excitación y en la función sexual frente al placebo."],
      ["¿El fenogreco aumenta la testosterona?", "Un ensayo la vio subir, pero la revisión más reciente solo encontró un cambio pequeño y con una certeza muy baja. Su punto fuerte es el deseo."],
      ["¿Cuánto tarda en hacer efecto?", "No hay un plazo garantizado. Los ensayos midieron los cambios a las 6 y a las 12 semanas."],
      ["¿Las mujeres pueden tomar Sexual Booster Men?", "No, está pensado para hombres. El fenogreco no es seguro en el embarazo. Para ellas está Sexual Booster Women."]
    ],
    sources: [
      ["Steels y colaboradores, Phytother Res 2011: fenogreco", "https://pubmed.ncbi.nlm.nih.gov/21312304/"],
      ["Yang y colaboradores, Front Nutr 2026: fenogreco y testosterona", "https://pubmed.ncbi.nlm.nih.gov/42688439/"],
      ["NCCIH: fenogreco", "https://www.nccih.nih.gov/health/fenugreek"],
      ["MedlinePlus: L-arginina", "https://medlineplus.gov/spanish/druginfo/natural/875.html"]
    ]
  },
  {
    slug: "libido-femenina",
    crumb: "Libido femenina",
    title: "Libido femenina baja: causas y qué hacer",
    h1: "Libido femenina: por qué baja y qué se sabe de la damiana y la maca",
    linkText: "Guía: libido femenina, damiana y maca",
    summary: "Qué se ha visto con la ashwagandha, la maca y la damiana, y por qué cambia el deseo.",
    description:
      "Por qué baja el deseo, qué hábitos ayudan y qué se vio con ashwagandha, maca y damiana, las tres plantas de nuestra gomita para ellas.",
    intro:
      "Más deseo, más excitación y más satisfacción: es lo que midió en 8 semanas un ensayo con mujeres que tomaron ashwagandha. Junto a la maca y la damiana, es una de las tres plantas de nuestra fórmula para ellas.",
    products: ["sexual-booster-women"],
    findings: ["ashwaMujer", "macaMujeres", "damianaFormula"],
    offer: {
      "sexual-booster-women": "Maca, damiana y ashwagandha en 2 gomitas con sabor a cereza, después del desayuno."
    },
    keywords: ["libido femenina", "falta de deseo sexual en la mujer", "damiana para qué sirve", "maca para mujeres", "cómo aumentar la libido femenina", "potenciador sexual femenino natural"],
    actives: ["Damiana", "Maca", "Ashwagandha"],
    sections: [
      {
        h: "Ashwagandha: deseo, excitación y satisfacción",
        p: [
          "En un [ensayo con 80 mujeres con poco deseo](https://pubmed.ncbi.nlm.nih.gov/36447681/), el puntaje de función sexual pasó de 14 a 23 con ashwagandha, y de 14 a 19 con placebo. Mejoraron el deseo, la excitación, la lubricación, el orgasmo y la satisfacción. Un [ensayo anterior con 50 mujeres](https://pubmed.ncbi.nlm.nih.gov/26504795/) ya apuntaba en la misma dirección."
        ]
      },
      {
        h: "Maca y damiana",
        p: [
          "Con [maca](maca-en-gomitas), 14 mujeres en la menopausia tuvieron, en [6 semanas](https://pubmed.ncbi.nlm.nih.gov/18784609/), mejores puntajes de ánimo y de vida íntima que con placebo. Una [revisión de cuatro ensayos](https://pmc.ncbi.nlm.nih.gov/articles/PMC2928177/) también recoge resultados positivos.",
          "La damiana es un arbusto de América que se usa por tradición como tónico. En un [estudio piloto con 29 mujeres](https://pubmed.ncbi.nlm.nih.gov/31039769/), una fórmula con damiana y otras tres plantas mejoró el deseo a los 2 meses. No tenía grupo de placebo y no es la misma fórmula que la nuestra."
        ]
      },
      {
        h: "Por qué puede bajar",
        p: ["[MedlinePlus](https://medlineplus.gov/spanish/sexualproblemsinwomen.html) recoge causas físicas, como la diabetes, los cambios hormonales y algunos medicamentos, y causas emocionales, como el estrés del trabajo, la ansiedad, la depresión o los problemas de pareja. Muchas veces se juntan varias."]
      },
      {
        h: "Lo que más ayuda",
        ul: [
          "Descansar: con sueño acumulado, el deseo es lo primero que se apaga.",
          "Hablarlo en pareja, sin culpas y fuera del dormitorio.",
          "Reservar tiempo sin pantallas ni pendientes.",
          "Moverte con regularidad.",
          "Revisar con tu médico si un medicamento puede influir. No lo dejes por tu cuenta."
        ]
      },
      {
        h: "Antes de tomarlas",
        ul: [
          "No las tomes en el embarazo ni la lactancia.",
          "Consulta si tienes una condición sensible a las hormonas, diabetes con medicación, o una enfermedad del hígado, autoinmune o de la tiroides: la fórmula lleva ashwagandha.",
          "Si la falta de deseo dura varios meses o te angustia, hay dolor o el cambio fue brusco, ve a tu ginecólogo."
        ]
      },
      {
        h: "Las tres plantas, en una gomita",
        p: [
          "[Sexual Booster Women](sexual-booster-women) combina maca, damiana y ashwagandha con sabor a cereza. Es vegana y se toma después del desayuno, solo para mujeres adultas."
        ]
      }
    ],
    faq: [
      ["¿Qué tomar para aumentar la libido femenina?", "La ashwagandha y la maca son las que tienen ensayos con mujeres y resultados favorables. Funcionan mejor como parte de un plan: descanso, menos estrés y tiempo en pareja."],
      ["¿Para qué sirve la damiana?", "Se usa tradicionalmente como tónico asociado al deseo. Los estudios en personas son muy pocos y siempre junto a otras plantas."],
      ["¿Es normal perder el deseo sexual?", "Los cambios ocasionales son comunes. Si duran más de unos meses o te generan angustia, consúltalo."],
      ["¿Puedo tomarlas con anticonceptivos?", "Pregúntaselo a tu ginecólogo, que conoce tu caso y tu medicación."]
    ],
    sources: [
      ["Dongre y colaboradores, Biomed Res Int 2015: ashwagandha", "https://pubmed.ncbi.nlm.nih.gov/26504795/"],
      ["MedlinePlus: problemas sexuales en las mujeres", "https://medlineplus.gov/spanish/sexualproblemsinwomen.html"],
      ["Palacios y colaboradores, BMC Women's Health 2019", "https://pubmed.ncbi.nlm.nih.gov/31039769/"],
      ["Shin y colaboradores, BMC 2010: revisión sobre maca", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2928177/"],
      ["NCCIH: ashwagandha", "https://www.nccih.nih.gov/health/ashwagandha"]
    ]
  },
  {
    slug: "a-que-hora-tomar-las-vitaminas",
    crumb: "A qué hora tomar las vitaminas",
    title: "A qué hora tomar las vitaminas",
    h1: "A qué hora tomar las vitaminas y cuáles puedes combinar",
    linkText: "Guía: a qué hora tomar tus gomitas",
    summary: "Mañana, después de comer o antes de dormir: el horario de cada gomita.",
    description:
      "En ayunas, después de comer o antes de dormir: el horario de cada gomita, cuáles puedes combinar y qué ingredientes no repetir.",
    intro:
      "60 días para el estrés, 12 semanas para la piel: en los estudios, los cambios se midieron después de semanas de toma diaria. La mejor hora es la que puedes repetir, y aquí tienes la de cada gomita.",
    products: ["hair-nails-forte", "radiant-skin", "sleep-vitamins", "anti-stress"],
    findings: ["ashwaEstres", "melatoninaMomento", "colagenoTiempo"],
    findingsTitle: "La constancia tiene premio",
    offer: {
      "hair-nails-forte": "Después de comer: biotina, zinc y vitamina D para tu cabello y tus uñas.",
      "radiant-skin": "Después de comer: colágeno y coenzima Q10 para tu piel.",
      "sleep-vitamins": "Antes de dormir: melatonina y vitamina B6.",
      "anti-stress": "De día: ashwagandha, melisa y ginseng."
    },
    keywords: ["a qué hora tomar las vitaminas", "vitaminas en ayunas o después de comer", "qué vitaminas se pueden combinar", "cuándo tomar biotina", "cuándo tomar colágeno", "cuántas gomitas de vitaminas al día"],
    actives: [],
    sections: [
      {
        h: "Con comida o en ayunas",
        p: [
          "Las vitaminas A, D, E y K se absorben mejor cuando la comida lleva algo de grasa, explica [MedlinePlus](https://medlineplus.gov/spanish/ency/article/002399.htm). Por eso una fórmula con vitaminas A y D va bien después del almuerzo.",
          "La vitamina C y las del grupo B se disuelven en agua y casi no se guardan, así que cuenta más tomarlas con regularidad que la hora exacta."
        ]
      },
      {
        h: "El horario de cada gomita",
        ul: [
          "[Vinagre de Manzana](vinagre-de-manzana): 2 en ayunas o 1 después de la comida.",
          "[Sexual Booster Women](sexual-booster-women) y [Sexual Booster Men](sexual-booster-men): 2 después del desayuno.",
          "[Hair & Nails Forte](hair-nails-forte): 2 después de la comida.",
          "[Radiant Skin](radiant-skin): 2 después de la comida.",
          "[Anti-Stress](anti-stress): 2 al día en temporadas exigentes, mejor de día porque lleva ginseng.",
          "[Sleep Vitamins](sleep-vitamins): de 1 a 3 antes de dormir, según tu patrón de sueño."
        ]
      },
      {
        h: "Combinaciones que tienen sentido",
        ul: [
          "Cabello de día y descanso de noche: Hair & Nails Forte y Sleep Vitamins.",
          "Piel de día y descanso de noche: Radiant Skin y Sleep Vitamins.",
          "Cabello y piel: Hair & Nails Forte y Radiant Skin. Las dos llevan biotina, así que no sumes otra."
        ]
      },
      {
        h: "Lo que no conviene repetir",
        ul: [
          "Ashwagandha: está en Hair & Nails Forte, Anti-Stress y Sexual Booster Women. Elige una de las tres.",
          "Zinc: está en Hair & Nails Forte y Sexual Booster Men.",
          "Vitaminas A y D: el cuerpo las almacena, así que revisa si tu multivitamínico ya las lleva.",
          "Ninguna gomita se toma por encima de la dosis de la etiqueta, aunque sepa a dulce."
        ]
      },
      {
        h: "Trucos para no olvidarlas",
        ul: [
          "Deja el frasco donde ya tienes un hábito: junto a la cafetera o en el velador.",
          "Pon una alarma las primeras dos semanas.",
          "Si olvidas un día, sigue con la dosis normal al siguiente. No la dobles.",
          "Guárdalas cerradas, lejos del calor y del alcance de los niños."
        ]
      },
      {
        h: "Antes de combinar",
        p: ["Si tomas medicación, estás en embarazo o lactancia o tienes una condición médica, lleva los frascos o una foto de las etiquetas a tu médico o farmacéutico antes de empezar. Si aún no sabes cuál es la tuya, empieza por [cómo elegir vitaminas en gomitas](vitaminas-en-gomitas-ecuador)."]
      }
    ],
    faq: [
      ["¿Es mejor tomar las vitaminas en la mañana o en la noche?", "La mayoría va bien de día y con comida. La melatonina es la excepción: se toma antes de dormir."],
      ["¿Puedo tomar todas las gomitas el mismo día?", "No hace falta y repetirías ingredientes. Lo habitual es elegir una o dos según lo que más quieras cuidar."],
      ["¿Qué pasa si tomo más gomitas de la cuenta?", "No superes la dosis. Si alguien tomó muchas, sobre todo un niño, llama al 911 o ve a un centro de salud con el frasco."],
      ["¿Cuánto tiempo puedo tomarlas?", "Depende de la fórmula. Las de ashwagandha y ginseng son para temporadas. Si piensas tomar un complemento por muchos meses, coméntalo con tu médico."]
    ],
    sources: [
      ["MedlinePlus: vitaminas", "https://medlineplus.gov/spanish/ency/article/002399.htm"],
      ["MedlinePlus: Panax ginseng", "https://medlineplus.gov/spanish/druginfo/natural/1000.html"],
      ["MedlinePlus: melatonina", "https://medlineplus.gov/spanish/druginfo/natural/940.html"],
      SUPPLEMENTS
    ]
  },
  // Cuarta tanda: lo que Google sugiere en Ecuador al escribir la marca o el ingrediente y
  // ninguna página contestaba («chic and love opiniones», «biotina para qué sirve», «vitaminas
  // para mujeres de 40 años»). La de opiniones no publica ni puntúa reseñas: no hay reales.
  {
    slug: "opiniones-chic-and-love",
    published: "2026-12-24",
    crumb: "Opiniones de Chic&Love",
    title: "Opiniones de Chic&Love: qué mirar",
    h1: "Opiniones de Chic&Love: qué mirar antes de comprar en Ecuador",
    linkText: "Guía: opiniones de Chic&Love",
    summary: "Dónde leer opiniones, cuáles sirven de verdad y qué puedes comprobar de esta tienda.",
    description:
      "¿Buscas opiniones de Chic and Love? Dónde leerlas, cómo saber cuáles sirven y qué puedes comprobar de la tienda de Ecuador antes de pagar.",
    intro:
      "Si buscaste «Chic and Love opiniones», haces bien: es lo que conviene mirar antes de comprar. Somos la tienda de la marca en Ecuador, así que no te vamos a dar nuestra propia nota. Te contamos dónde leer opiniones de otras personas y qué puedes comprobar por tu cuenta.",
    products: ["hair-nails-forte", "radiant-skin", "vinagre-de-manzana"],
    findingsTitle: "Lo que ha visto la ciencia de sus ingredientes",
    findings: ["ashwaCabello", "colagenoPiel", "jengibreDigestion"],
    offer: {
      "hair-nails-forte": "Biotina, zinc, vitamina D y ashwagandha para el cabello y las uñas, con sabor a arándanos.",
      "radiant-skin": "Colágeno, coenzima Q10, biotina y vitaminas C y E para la piel, con sabor a frutos rojos.",
      "vinagre-de-manzana": "Vinagre de manzana y jengibre para acompañar la digestión, con sabor a manzana."
    },
    keywords: ["opiniones de Chic&Love", "opiniones de Hair & Nails Forte", "opiniones de gomitas de vinagre de manzana", "comprar Chic&Love en Ecuador"],
    actives: [],
    sections: [
      {
        h: "Dónde leer opiniones de otras personas",
        ul: [
          "En [Trustpilot](https://es.trustpilot.com/review/chiclove.com) hay opiniones sobre chiclove.com, la tienda de la marca en España. Las hay buenas y malas, y algunas hablan de sus envíos o de sus suscripciones.",
          "En las tiendas en línea que venden la marca, busca las que indiquen compra verificada.",
          "En Instagram, [@chicloveec](https://www.instagram.com/chicloveec/) es la cuenta de Ecuador. Puedes leer los comentarios y preguntar."
        ]
      },
      {
        h: "La tienda de España y la de Ecuador son distintas",
        p: [
          "Comparten las fórmulas, pero no el servicio. Aquí te atiende y te envía el pedido [Laboratorios Lira](https://www.laboratorioslira.com/chic-and-love), el distribuidor de la marca en Ecuador. No tenemos suscripciones ni cobros automáticos: cada pedido se confirma por WhatsApp y se paga por transferencia, una sola vez."
        ]
      },
      {
        h: "Cómo saber si una opinión te sirve",
        ul: [
          "Dice qué producto tomó la persona y durante cuánto tiempo. Con el cabello, las uñas y la piel, una semana no alcanza para opinar.",
          "Cuenta algo concreto, como el sabor, la entrega o cómo le cayó, y no solo «buenísimo» o «no sirve».",
          "Aclara si fue un regalo o una publicidad pagada.",
          "Se parece a tu caso. Lo que funcionó para otra persona puede no notarse igual en ti."
        ]
      },
      {
        h: "Lo que puedes comprobar de nosotros",
        ul: [
          "Quién vende: la razón social, el RUC y la dirección están en [información de la empresa](about).",
          "Que el WhatsApp es el oficial: Laboratorios Lira publica el mismo número en [su página de la marca](https://www.laboratorioslira.com/chic-and-love).",
          "El precio final: está en cada ficha, con IVA incluido.",
          "Qué pasa si algo sale mal: los [términos de compra](terms) explican las devoluciones y qué hacemos si el producto llega con un defecto."
        ]
      },
      {
        h: "Lo que dicen los estudios de cada ingrediente",
        p: [
          "Una opinión cuenta una experiencia; un ensayo compara a muchas personas. Mira qué se ha medido con la [biotina y el zinc](gomitas-para-cabello-y-unas), el [colágeno](colageno-en-gomitas), el [jengibre y el vinagre de manzana](vinagre-de-manzana-en-gomitas), la [melatonina](melatonina-en-gomitas), la [ashwagandha](ashwagandha-en-gomitas) y la [maca](maca-en-gomitas). Cada guía enlaza sus fuentes y dice también lo que no está demostrado."
        ]
      },
      {
        h: "¿Ya las probaste?",
        p: [
          "Cuéntanos cómo te fue por [WhatsApp o Instagram](contact), también si algo no te gustó. Hoy esta web no publica reseñas de clientes, y preferimos decirlo a ponerte estrellas que no puedes comprobar."
        ]
      }
    ],
    faq: [
      ["¿Chic&Love es una marca confiable?", "Es una marca de gomitas desarrollada en España. En Ecuador la distribuye Laboratorios Lira S.A., un laboratorio ecuatoriano fundado en 1977. Puedes comprobar su RUC y sus datos de contacto antes de pagar."],
      ["¿Las gomitas de Chic&Love funcionan?", "Depende del ingrediente, de tu punto de partida y de la constancia. Varios de sus activos tienen ensayos con resultados favorables, pero nadie puede garantizarte un resultado."],
      ["¿Me van a cobrar una suscripción?", "No. En la tienda de Ecuador cada compra es única y la pagas por transferencia después de confirmar el pedido por WhatsApp."],
      ["¿Dónde comprar Chic&Love en Ecuador?", "En [nuestra tienda en línea](tienda), con envío a todo el país. También la venden algunas farmacias y tiendas; revisa que el frasco llegue sellado y mira su fecha de vencimiento."]
    ],
    sources: [
      ["Trustpilot: opiniones sobre chiclove.com, la tienda de España", "https://es.trustpilot.com/review/chiclove.com"],
      ["Laboratorios Lira: Chic & Love", "https://www.laboratorioslira.com/chic-and-love"],
      SUPPLEMENTS
    ]
  },
  {
    slug: "biotina-para-que-sirve",
    published: "2026-12-24",
    crumb: "Biotina",
    title: "Biotina: para qué sirve y cómo tomarla",
    h1: "Biotina: para qué sirve, cómo tomarla y cuánto tarda",
    linkText: "Guía: biotina, para qué sirve",
    summary: "Qué hace por tus uñas y tu cabello, cuánto se necesita al día y qué avisar antes de un examen.",
    description:
      "Para qué sirve la biotina en el cabello, las uñas y la piel, cuánta necesitas al día, cuánto tarda en notarse y qué avisar antes de un examen.",
    intro:
      "La biotina, o vitamina B7, es la vitamina del cabello y las uñas. Donde mejor se ha visto su efecto es en las uñas frágiles y en quienes tienen poca biotina. Aquí tienes qué hace, cuánta necesitas y cuándo merece la pena.",
    products: ["hair-nails-forte", "radiant-skin"],
    findings: ["biotinaUnas", "biotinaGrosor", "nutrientesCabello"],
    offer: {
      "hair-nails-forte": "Biotina con zinc, ácido fólico, ashwagandha y vitaminas A, B12 y D, para el cabello y las uñas.",
      "radiant-skin": "Biotina con colágeno, coenzima Q10 y vitaminas C y E, para la piel."
    },
    keywords: ["biotina para qué sirve", "biotina cómo se toma", "biotina efectos secundarios", "biotina para mujeres", "biotina para hombres", "vitamina B7", "gomitas de biotina"],
    actives: ["Biotina", "Zinc"],
    sections: [
      {
        h: "Qué hace en tu cuerpo",
        p: [
          "Ayuda a que las enzimas aprovechen las grasas, los carbohidratos y otras sustancias de la comida, explica [MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/313.html). También contribuye al mantenimiento normal del cabello y la piel. Está en alimentos como los huevos, la leche y el plátano."
        ]
      },
      {
        h: "Biotina para las uñas",
        p: [
          "Es su uso con mejores resultados. En un estudio, [41 de las 45 personas evaluadas](https://pubmed.ncbi.nlm.nih.gov/2648686/) tuvieron las uñas más firmes tras unos meses de biotina diaria, y en otro [se hicieron un 25 % más gruesas](https://pubmed.ncbi.nlm.nih.gov/8477615/). Eran personas con uñas frágiles y no hubo grupo de placebo. Más ideas en [uñas quebradizas](unas-quebradizas)."
        ]
      },
      {
        h: "Biotina para el cabello",
        p: [
          "Si te falta biotina, el cabello se afina y puede caerse, y al recuperarla mejora. Una [revisión de 18 casos](https://pubmed.ncbi.nlm.nih.gov/28879195/) vio mejoría en todos, pero cada persona tenía un problema de base. En gente sana y sin carencia no hay pruebas suficientes de que haga crecer más el cabello.",
          "Por eso conviene mirar el conjunto: el zinc, la vitamina D, el hierro, el estrés y las hormonas también cuentan. Lo repasamos en [vitaminas para la caída del cabello](vitaminas-para-la-caida-del-cabello)."
        ]
      },
      {
        h: "Cuánta necesitas y cómo tomarla",
        ul: [
          "Un adulto necesita unos 30 microgramos al día, y 35 durante la lactancia, contando la comida.",
          "Tómala a la misma hora, después de comer, y sigue la dosis de la etiqueta.",
          "No sumes varios complementos con biotina: más cantidad no da más resultado.",
          "Dale tiempo. En las uñas, los cambios se midieron tras unos 5 meses."
        ]
      },
      {
        h: "Antes de tomarla",
        ul: [
          "Avisa a tu médico y al laboratorio antes de un análisis de sangre: puede alterar los resultados, por ejemplo los de la tiroides, y quizá tengas que suspenderla unos días.",
          "Por vía oral, es probable que sea segura para la mayoría de las personas.",
          "Mira el resto de la fórmula: Hair & Nails Forte lleva ashwagandha y vitamina A, así que no es para el embarazo ni la lactancia sin indicación médica.",
          "Si se te cae mucho el cabello, a parches o de golpe, ve al dermatólogo."
        ]
      },
      {
        h: "Tu biotina, bien acompañada",
        p: [
          "[Hair & Nails Forte](hair-nails-forte) es la fórmula para el cabello y las uñas, y es vegana. [Radiant Skin Vitamins](radiant-skin) lleva la biotina junto al colágeno, para la piel. Si dudas entre las dos, lee [colágeno o biotina](colageno-o-biotina)."
        ]
      }
    ],
    faq: [
      ["¿Para qué sirve la biotina en las mujeres?", "Para lo mismo que en los hombres: contribuye al mantenimiento normal del cabello y la piel, y se ha estudiado en uñas frágiles. En la lactancia se necesita un poco más."],
      ["¿Para qué sirve la biotina en los hombres?", "Contribuye al mantenimiento normal del cabello y la piel. No está demostrado que frene la calvicie hereditaria: si es tu caso, consulta con un dermatólogo."],
      ["¿Cuánto tarda en hacer efecto la biotina?", "No hay un plazo garantizado. En los estudios con uñas frágiles, los cambios se evaluaron tras unos 5 meses de toma diaria."],
      ["¿La biotina tiene efectos secundarios?", "Suele tolerarse bien. El punto que más cuidado pide es que puede alterar análisis de sangre, así que avisa siempre que la tomas."],
      ["¿Es mejor la biotina en gomitas o en pastillas?", "La vitamina es la misma. Elige la que te resulte más fácil de tomar todos los días y compara la dosis de cada etiqueta."]
    ],
    sources: [
      ["MedlinePlus: biotina", "https://medlineplus.gov/spanish/druginfo/natural/313.html"],
      ["Patel y colaboradores, Skin Appendage Disord 2017: biotina y cabello", "https://pubmed.ncbi.nlm.nih.gov/28879195/"],
      ["Dasgupta, Adv Clin Chem 2022: biotina y análisis de sangre", "https://pubmed.ncbi.nlm.nih.gov/35953126/"]
    ]
  },
  {
    slug: "vitaminas-para-mujeres",
    published: "2026-12-24",
    crumb: "Vitaminas para mujeres",
    title: "Vitaminas para mujeres según tu edad",
    h1: "Vitaminas para mujeres: qué mirar a los 30, a los 40 y a los 50",
    linkText: "Guía: vitaminas para mujeres por edad",
    summary: "Qué nutrientes pesan más en cada etapa y cuándo una gomita suma.",
    description:
      "Ácido fólico, hierro, calcio, vitamina D y B12: qué necesita más una mujer a los 30, 40 y 50 años, y qué gomitas acompañan cada objetivo.",
    intro:
      "No necesitas las mismas vitaminas a los 30 que a los 50. Cambian la regla, los huesos, el descanso y la piel. Esta guía resume qué nutrientes conviene cuidar en cada etapa y en qué puede sumar una gomita.",
    products: ["hair-nails-forte", "radiant-skin", "sexual-booster-women"],
    findingsTitle: "Lo que ha visto la ciencia de sus ingredientes",
    findings: ["colagenoVitaminas", "ashwaMujer", "vitaminaDCabello"],
    offer: {
      "hair-nails-forte": "Cabello y uñas: biotina, zinc, ácido fólico, ashwagandha y vitaminas A, B12 y D.",
      "radiant-skin": "Piel: colágeno, coenzima Q10, biotina y vitaminas C y E.",
      "sexual-booster-women": "Deseo y energía: maca, damiana y ashwagandha, solo para ella."
    },
    keywords: ["vitaminas para mujeres", "vitaminas para mujeres de 40 años", "vitaminas para mujeres de 50 años", "vitaminas para mujeres de 30 años", "vitaminas en gomitas para mujer", "vitaminas para la menopausia"],
    actives: ["Ácido fólico", "Vitamina D", "Vitamina B12", "Colágeno"],
    sections: [
      {
        h: "De los 20 a los 39: ácido fólico y hierro",
        ul: [
          "Ácido fólico: en edad fértil, [MedlinePlus](https://medlineplus.gov/spanish/ency/article/002408.htm) indica al menos 400 microgramos diarios de suplemento, porque reduce el riesgo de ciertos defectos en el embarazo. Si buscas un bebé, pide a tu médico un suplemento prenatal: nuestras gomitas no lo reemplazan.",
          "Hierro: con reglas abundantes es fácil quedarse corta. La [falta de hierro](https://medlineplus.gov/spanish/ency/article/002422.htm) da poca energía, dolor de cabeza o falta de aire, y se confirma con un análisis. No lo tomes sin ese dato."
        ]
      },
      {
        h: "A los 40: energía, cabello y piel",
        ul: [
          "Vitamina D: [ayuda a absorber el calcio](https://medlineplus.gov/spanish/ency/article/002405.htm) y muy pocos alimentos la llevan de forma natural. Un análisis dice si te falta.",
          "Proteína y [colágeno](colageno-en-gomitas): en 26 ensayos, el colágeno hidrolizado mejoró la hidratación y la elasticidad de la piel.",
          "Si el cabello se afina, mira primero [las causas y las vitaminas](vitaminas-para-la-caida-del-cabello) que importan."
        ]
      },
      {
        h: "Desde los 50: calcio, vitamina D y B12",
        ul: [
          "Calcio: la necesidad sube a [1200 miligramos al día](https://medlineplus.gov/spanish/ency/article/002412.htm) a partir de los 51. La mejor fuente son los lácteos; las sardinas con hueso también ayudan.",
          "Vitamina B12: su falta es [más común después de los 50](https://medlineplus.gov/spanish/ency/article/002403.htm) y en dietas vegetarianas o veganas."
        ]
      },
      {
        h: "Deseo, estrés y descanso, a cualquier edad",
        p: [
          "En un [ensayo con 80 mujeres con poco deseo](https://pubmed.ncbi.nlm.nih.gov/36447681/), la ashwagandha mejoró la función sexual más que el placebo en 8 semanas. Lee más en [libido femenina](libido-femenina). Si lo que te pesa es el estrés, sigue en [cortisol y estrés](cortisol-y-estres), y si es la noche, en [cómo dormir mejor](como-dormir-mejor)."
        ]
      },
      {
        h: "Lo que una gomita no hace",
        p: [
          "Nuestras fórmulas no llevan hierro ni calcio y no son un multivitamínico completo. Cada una mira a un objetivo: el cabello y las uñas, la piel o el deseo. La base sigue siendo la comida: verduras, frutas, legumbres, proteína y lácteos o sus alternativas."
        ]
      },
      {
        h: "Antes de elegir",
        ul: [
          "Embarazo o lactancia: no tomes Hair & Nails Forte ni Sexual Booster Women, que llevan ashwagandha, y consulta antes de cualquier otro complemento.",
          "Consulta también si tienes una enfermedad del hígado, autoinmune, de la tiroides o sensible a las hormonas, o si tomas medicación.",
          "Avisa que tomas biotina antes de un análisis de sangre.",
          "Si el cansancio no se va, pide un examen antes de sumar vitaminas."
        ]
      },
      {
        h: "Elige por objetivo",
        p: [
          "[Hair & Nails Forte](hair-nails-forte) para el cabello y las uñas, [Radiant Skin Vitamins](radiant-skin) para la piel y [Sexual Booster Women](sexual-booster-women) para el deseo. Hair & Nails y Radiant Skin llevan biotina las dos, así que no agregues un tercer complemento que la tenga."
        ]
      }
    ],
    faq: [
      ["¿Qué vitaminas debe tomar una mujer de 40 años?", "No hay una lista igual para todas. Conviene cuidar la vitamina D, el calcio de la comida y el hierro si hay reglas abundantes. Un análisis dice si algo falta de verdad."],
      ["¿Y una mujer de 50 años o en la menopausia?", "Suben las necesidades de calcio, y se vuelve más común que falte la vitamina B12. Pregunta a tu médico si te conviene revisar también los huesos."],
      ["¿Las vitaminas engordan?", "Las vitaminas no aportan calorías. Las gomitas sí pueden aportar unas pocas por su base, así que mira la tabla nutricional de cada frasco."],
      ["¿Cuáles son las mejores vitaminas en gomitas para mujer?", "Las que responden a tu objetivo y puedes tomar con constancia. Compara la dosis, los activos y las precauciones de cada etiqueta."]
    ],
    sources: [
      ["MedlinePlus: ácido fólico en la dieta", "https://medlineplus.gov/spanish/ency/article/002408.htm"],
      ["MedlinePlus: hierro en la dieta", "https://medlineplus.gov/spanish/ency/article/002422.htm"],
      ["MedlinePlus: calcio en la dieta", "https://medlineplus.gov/spanish/ency/article/002412.htm"],
      ["MedlinePlus: vitamina D", "https://medlineplus.gov/spanish/ency/article/002405.htm"],
      ["MedlinePlus: vitamina B12", "https://medlineplus.gov/spanish/ency/article/002403.htm"],
      ["Pu y colaboradores, Nutrients 2023: colágeno", "https://pubmed.ncbi.nlm.nih.gov/37432180/"],
      ["Oficina para la Salud de la Mujer de EE. UU.: vitaminas y minerales", "https://womenshealth.gov/healthy-eating/how-eat-health/vitamins-and-minerals-women"]
    ]
  }
];
