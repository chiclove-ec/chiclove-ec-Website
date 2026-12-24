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
    title: "Toronjil o melisa: para qué sirve y cómo tomarlo",
    h1: "Toronjil o melisa: para qué sirve y cómo tomarlo",
    linkText: "Guía: toronjil (melisa) para los nervios",
    summary: "La planta de las aguas aromáticas de casa, también en gomita.",
    description:
      "Para qué sirve el toronjil o melisa, qué dicen los estudios sobre nervios y calma, cómo tomarlo en agua aromática o gomitas y precauciones.",
    intro:
      "Toronjil y melisa son la misma planta, Melissa officinalis. En Ecuador la conocemos por las aguas aromáticas, y también viene en gomitas.",
    products: ["anti-stress"],
    keywords: ["toronjil para qué sirve", "toronjil para los nervios", "melisa para la ansiedad", "agua de toronjil", "toronjil para dormir", "algo natural para los nervios"],
    actives: ["Melisa", "Ashwagandha", "Ginseng"],
    sections: [
      {
        h: "Para qué sirve el toronjil",
        p: [
          "Se toma desde siempre para acompañar los momentos de nervios. Una [revisión de ensayos clínicos](https://pubmed.ncbi.nlm.nih.gov/34449930/) encontró mejores puntajes de ansiedad y de ánimo con melisa que con placebo, sin efectos adversos graves.",
          "Los estudios son pocos y distintos entre sí, así que sus autores piden tomar el resultado con cautela."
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
        h: "Melisa en gomita",
        p: ["[Anti-Stress Gummies](anti-stress) reúne melisa, ashwagandha y ginseng con sabor a naranja. Es vegana, sin gluten y sin lactosa. Por la ashwagandha, no es para el embarazo, la lactancia ni enfermedades del hígado, autoinmunes o de la tiroides sin indicación médica."]
      }
    ],
    faq: [
      ["¿El toronjil sirve para la ansiedad?", "Algunos estudios vieron mejores puntajes de ansiedad que con placebo, pero no es un tratamiento ni reemplaza la ayuda profesional."],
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
    title: "Ginseng: para qué sirve y quién no debe tomarlo",
    h1: "Ginseng: para qué sirve y quién no debe tomarlo",
    linkText: "Guía: ginseng para el cansancio",
    summary: "La raíz coreana del cansancio y la concentración, explicada con calma.",
    description:
      "Para qué sirve el ginseng coreano (Panax ginseng): cansancio, concentración y energía según los estudios, cómo tomarlo y contraindicaciones.",
    intro:
      "El ginseng coreano, Panax ginseng, es una raíz de la medicina tradicional asiática. Se busca sobre todo para el cansancio y para rendir mejor en días exigentes.",
    products: ["anti-stress"],
    keywords: ["ginseng para qué sirve", "ginseng coreano", "ginseng para el cansancio", "ginseng contraindicaciones", "panax ginseng", "vitaminas para el cansancio"],
    actives: ["Ginseng", "Ashwagandha", "Melisa"],
    sections: [
      {
        h: "Ginseng y cansancio",
        p: [
          "Una [revisión de 19 ensayos](https://pubmed.ncbi.nlm.nih.gov/36730693/) vio un efecto pequeño del ginseng sobre el cansancio general, el que no viene de una enfermedad. El [NCCIH](https://www.nccih.nih.gov/health/asian-ginseng) lo recoge también y aclara que no todos los estudios coinciden."
        ]
      },
      {
        h: "Ginseng y concentración",
        p: ["[MedlinePlus](https://medlineplus.gov/spanish/druginfo/natural/1000.html) lo considera posiblemente eficaz para el pensamiento, el cálculo y el tiempo de reacción en personas sanas de mediana edad, aunque no en adultos jóvenes. No mejora el rendimiento deportivo."]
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
        h: "Ginseng con ashwagandha y melisa",
        p: ["[Anti-Stress Gummies](anti-stress) lo combina con [ashwagandha](ashwagandha-en-gomitas) y [melisa o toronjil](toronjil-para-los-nervios) para las temporadas intensas. Son 2 gomitas al día con sabor a naranja."]
      }
    ],
    faq: [
      ["¿El ginseng da energía?", "Puede ayudar un poco con el cansancio general. No es un estimulante inmediato como el café."],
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
    title: "¿Colágeno o biotina? Cuál elegir para piel y cabello",
    h1: "¿Colágeno o biotina? Cuál elegir para piel, cabello y uñas",
    linkText: "Guía: colágeno o biotina, cuál elegir",
    summary: "Uno mira más a la piel y la otra al cabello y las uñas. Así eliges.",
    description:
      "Colágeno o biotina: qué hace cada uno, cuál elegir para la piel, el cabello o las uñas, si se pueden tomar juntos y precio en Ecuador.",
    intro:
      "Se venden casi siempre juntos, pero hacen cosas distintas. La respuesta corta: colágeno si piensas en tu piel, biotina si piensas en tu cabello y tus uñas.",
    products: ["radiant-skin", "hair-nails-forte"],
    keywords: ["colágeno o biotina", "colágeno con biotina", "colágeno para el cabello", "biotina para qué sirve", "colágeno y biotina juntos", "vitaminas para piel, cabello y uñas"],
    actives: ["Colágeno", "Biotina", "Vitamina C", "Zinc"],
    sections: [
      {
        h: "Qué hace el colágeno",
        p: ["Es la proteína que da estructura a la piel. En una [revisión de 26 ensayos](https://pubmed.ncbi.nlm.nih.gov/37432180/), el colágeno hidrolizado mejoró la hidratación y la elasticidad de la piel frente al placebo. Aún se piden estudios más grandes, y lo contamos en [colágeno en gomitas](colageno-en-gomitas)."]
      },
      {
        h: "Qué hace la biotina",
        p: [
          "Es una vitamina del grupo B que contribuye al mantenimiento normal del cabello y la piel. Cuando falta, puede haber caída del cabello y uñas quebradizas, según [MedlinePlus](https://medlineplus.gov/spanish/ency/article/002410.htm).",
          "Donde mejor se ha visto su efecto es en personas con una carencia o con uñas frágiles, según una [revisión de casos publicados](https://pubmed.ncbi.nlm.nih.gov/28879195/). Si comes variado, lo normal es que ya recibas suficiente."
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
      ["¿Qué es mejor para las arrugas?", "El colágeno cuenta con más estudios en la piel. No borra las arrugas; el protector solar diario sigue siendo lo más importante."],
      ["¿Puedo tomar colágeno y biotina el mismo día?", "Sí. Revisa las etiquetas para no repetir biotina en varios complementos."],
      ["¿Cuánto tardan en notarse?", "No hay un plazo garantizado. Los estudios con colágeno duran hasta 6 meses, y el cabello y las uñas crecen despacio."]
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
    title: "Coenzima Q10 para la piel: para qué sirve",
    h1: "Coenzima Q10 para la piel: para qué sirve y cómo tomarla",
    linkText: "Guía: coenzima Q10 para la piel",
    summary: "El antioxidante que tu cuerpo ya fabrica y su papel en la piel.",
    description:
      "Coenzima Q10 para la piel: para qué sirve, qué vieron los estudios sobre arrugas y suavidad, con qué se combina, precauciones y precio en Ecuador.",
    intro:
      "La coenzima Q10 es una sustancia que tu cuerpo produce y que participa en la energía de las células. En la piel interesa por su papel antioxidante.",
    products: ["radiant-skin"],
    keywords: ["coenzima Q10 para qué sirve", "coenzima Q10 para la piel", "coenzima Q10 con colágeno", "CoQ10", "antioxidantes para la piel", "vitaminas para la piel"],
    actives: ["Coenzima Q10", "Colágeno", "Vitamina C", "Vitamina E"],
    sections: [
      {
        h: "Qué se ha visto en la piel",
        p: [
          "En un [ensayo de 12 semanas con 33 personas](https://pubmed.ncbi.nlm.nih.gov/27548886/), quienes tomaron coenzima Q10 tuvieron menos arrugas visibles y una piel más suave que con placebo. La hidratación no cambió.",
          "Es un estudio pequeño, con una forma soluble y dosis concretas, así que orienta más que asegura."
        ]
      },
      {
        h: "Coenzima Q10 y colágeno, juntos",
        p: ["Otro [ensayo con 34 mujeres de 40 a 65 años](https://pubmed.ncbi.nlm.nih.gov/32120787/) probó un complemento líquido con las dos cosas. A las 12 semanas mejoraron la densidad de la dermis, la suavidad y las arrugas del contorno de los ojos. La hidratación y la elasticidad no cambiaron de forma clara."]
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
        h: "Coenzima Q10 en gomita",
        p: ["[Radiant Skin Vitamins](radiant-skin) combina coenzima Q10, colágeno, biotina y vitaminas C y E con sabor a frutos rojos. Su colágeno es bovino, así que no es vegana."]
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
    title: "Uñas quebradizas: causas, cuidados y vitaminas",
    h1: "Uñas quebradizas: por qué pasa, cómo cuidarlas y qué vitaminas ayudan",
    linkText: "Guía: qué hacer con las uñas quebradizas",
    summary: "Causas frecuentes, cuidados en casa y el papel de la biotina.",
    description:
      "Uñas quebradizas o débiles: causas más frecuentes, cuidados que sí ayudan, qué se sabe de la biotina y el zinc, y cuándo ir al médico.",
    intro:
      "Uñas que se abren en capas, se doblan o se rompen al primer golpe. Suele tener solución, y casi siempre empieza por cuidados sencillos.",
    products: ["hair-nails-forte"],
    keywords: ["uñas quebradizas", "uñas débiles", "vitaminas para las uñas", "biotina para las uñas", "cómo fortalecer las uñas", "por qué se rompen las uñas"],
    actives: ["Biotina", "Zinc"],
    sections: [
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
        h: "Qué se sabe de la biotina",
        p: [
          "Es la vitamina más estudiada para esto. En una [serie de 35 pacientes](https://pubmed.ncbi.nlm.nih.gov/8477615/) con uñas frágiles que la tomaron a diario, 22 mejoraron y 13 no notaron cambios. En [otro estudio](https://pubmed.ncbi.nlm.nih.gov/2648686/), las uñas quedaron más firmes tras unos 5 meses.",
          "Son estudios pequeños, antiguos y sin grupo de placebo, con dosis más altas que las habituales de la dieta. Animan, pero no aseguran que te funcione."
        ]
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
        h: "Biotina y zinc en una gomita",
        p: ["[Hair & Nails Forte](hair-nails-forte) lleva biotina y zinc, que contribuye al mantenimiento normal de las uñas. Son 2 gomitas al día después de comer, con sabor a arándanos. Si también cuidas tu cabello, lee [gomitas para el cabello y las uñas](gomitas-para-cabello-y-unas)."]
      }
    ],
    faq: [
      ["¿Qué vitamina falta cuando las uñas se rompen?", "Puede faltar biotina o hierro, pero muchas veces la causa es la humedad, el esmalte o la edad. Un análisis lo aclara."],
      ["¿Cuánto tarda en crecer una uña sana?", "Una uña de la mano tarda varios meses en renovarse por completo, así que cualquier cambio necesita paciencia."],
      ["¿Las gomitas de biotina sirven para las uñas?", "La biotina se ha estudiado en uñas frágiles con resultados alentadores en estudios pequeños. El zinc contribuye al mantenimiento normal de las uñas."],
      ["¿Qué significan las manchas blancas?", "Suelen deberse a golpes, medicamentos o enfermedades. Si aparecen en muchas uñas o no se van, consúltalo."]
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
    title: "Hinchazón abdominal: causas y qué puedes hacer",
    h1: "Hinchazón abdominal: por qué pasa y qué puedes hacer",
    linkText: "Guía: qué hacer con la hinchazón",
    summary: "Por qué te sientes inflado después de comer y qué cambiar hoy.",
    description:
      "Hinchazón después de comer: causas frecuentes, qué alimentos y hábitos cambiar, qué se sabe del jengibre y cuándo ir al médico.",
    intro:
      "El pantalón que aprieta después del almuerzo es algo muy común. Casi siempre tiene que ver con qué comes y con qué prisa lo comes.",
    products: ["vinagre-de-manzana"],
    keywords: ["hinchazón abdominal", "barriga hinchada", "hinchazón después de comer", "cómo desinflamar el abdomen", "jengibre para la digestión", "gomitas para la hinchazón"],
    actives: ["Extracto de jengibre", "Vinagre de manzana"],
    sections: [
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
        h: "Qué se sabe del jengibre",
        p: [
          "Se usa desde la antigüedad para la digestión, y el [NCCIH](https://www.nccih.nih.gov/health/ginger) señala que puede ayudar con las náuseas del embarazo.",
          "En un [ensayo pequeño con 11 personas con digestión pesada](https://pubmed.ncbi.nlm.nih.gov/21218090/), el estómago se vació más rápido con jengibre que con placebo, aunque las molestias no cambiaron. Es un acompañante de los buenos hábitos, no su reemplazo."
        ]
      },
      {
        h: "¿Y el vinagre de manzana?",
        p: ["Se toma por tradición para acompañar la digestión, pero no hay estudios sólidos que muestren que quite la hinchazón. En [vinagre de manzana en gomitas](vinagre-de-manzana-en-gomitas) te contamos qué aporta y cómo tomarlo."]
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
        h: "Jengibre y manzana en gomita",
        p: ["[Vinagre de Manzana](vinagre-de-manzana) combina vinagre de manzana con extracto de jengibre y sabor a manzana, sin el sabor ácido del vinagre líquido. Se toma en ayunas o después de la comida."]
      }
    ],
    faq: [
      ["¿Qué tomar para la hinchazón de la barriga?", "Empieza por comer despacio, quitar el gas y caminar. El jengibre es un acompañante tradicional de la digestión. En la farmacia te pueden orientar sobre productos para los gases."],
      ["¿Por qué me hincho después de comer?", "Lo más común es comer rápido o demasiado, las bebidas con gas o un alimento que no digieres bien, como la lactosa."],
      ["¿El vinagre de manzana desinflama el abdomen?", "No hay estudios sólidos que lo demuestren. Se toma por tradición para acompañar la digestión."],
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
      "Fenogreco para hombres: qué se ha estudiado sobre deseo y testosterona, con qué se combina, cómo tomarlo, precauciones y precio en Ecuador.",
    intro:
      "El fenogreco, o alholva, es una semilla que se usa como especia y como planta medicinal desde hace miles de años. Hoy muchos hombres lo buscan por la libido.",
    products: ["sexual-booster-men"],
    keywords: ["fenogreco para qué sirve", "fenogreco para hombres", "fenogreco y testosterona", "vitaminas para hombres", "maca y fenogreco", "libido masculina"],
    actives: ["Fenogreco", "Maca", "Zinc", "L-arginina"],
    sections: [
      {
        h: "Fenogreco y deseo",
        p: ["En un [ensayo de 6 semanas con 60 hombres sanos](https://pubmed.ncbi.nlm.nih.gov/21312304/), un extracto de fenogreco combinado con minerales mejoró aspectos de la libido, como la excitación, frente al placebo. Es un resultado alentador que falta repetir en estudios más grandes."]
      },
      {
        h: "¿Sube la testosterona?",
        p: ["No está demostrado. Una [revisión de 2026 con 13 estudios](https://pubmed.ncbi.nlm.nih.gov/42688439/) encontró un cambio pequeño en la testosterona total y ninguno claro en la libre, con una certeza muy baja. Por eso no lo presentamos como un producto para subirla."]
      },
      {
        h: "Con qué se combina",
        ul: [
          "[Maca](maca-en-gomitas): raíz andina que se usa tradicionalmente como apoyo de la libido.",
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
        h: "La fórmula para ellos",
        p: ["[Sexual Booster Men](sexual-booster-men) reúne maca, fenogreco, zinc y L-arginina con sabor a cereza. Son 2 gomitas al día después del desayuno, solo para hombres adultos."]
      }
    ],
    faq: [
      ["¿Para qué sirve el fenogreco en el hombre?", "Se usa como apoyo de la vitalidad y la libido. Un ensayo pequeño vio mejoras en el deseo con un extracto combinado con minerales."],
      ["¿El fenogreco aumenta la testosterona?", "No está demostrado. La revisión más reciente vio un cambio pequeño en la testosterona total, con una certeza muy baja."],
      ["¿Cuánto tarda en hacer efecto?", "No hay un plazo garantizado. El ensayo sobre libido duró 6 semanas."],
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
    title: "Libido femenina baja: causas, damiana y maca",
    h1: "Libido femenina: por qué baja y qué se sabe de la damiana y la maca",
    linkText: "Guía: libido femenina, damiana y maca",
    summary: "Por qué cambia el deseo, qué ayuda y qué se sabe de dos plantas.",
    description:
      "Libido femenina baja: causas frecuentes, hábitos que ayudan, qué se sabe de la damiana y la maca, precauciones y cuándo consultar.",
    intro:
      "El deseo sube y baja a lo largo de la vida, y es normal. El cansancio, el estrés, las hormonas y la relación influyen tanto como cualquier planta.",
    products: ["sexual-booster-women"],
    keywords: ["libido femenina", "falta de deseo sexual en la mujer", "damiana para qué sirve", "maca para mujeres", "cómo aumentar la libido femenina", "vitaminas para mujeres"],
    actives: ["Damiana", "Maca", "Ashwagandha"],
    sections: [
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
        h: "Qué se sabe de la damiana",
        p: ["Es un arbusto de América que se usa tradicionalmente como tónico. Sola casi no se ha estudiado. En un [estudio piloto con 29 mujeres en la posmenopausia](https://pubmed.ncbi.nlm.nih.gov/31039769/), una fórmula con damiana y otras tres plantas mejoró el deseo a los 2 meses, pero no tenía grupo de comparación y no es la misma fórmula que la nuestra."]
      },
      {
        h: "Qué se sabe de la maca",
        p: ["Una [revisión de cuatro ensayos](https://pmc.ncbi.nlm.nih.gov/articles/PMC2928177/) recoge resultados positivos en mujeres en la menopausia. Son estudios pequeños. Lo contamos con más detalle en [gomitas de maca](maca-en-gomitas)."]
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
        h: "La fórmula para ellas",
        p: ["[Sexual Booster Women](sexual-booster-women) combina maca, damiana y ashwagandha con sabor a cereza. Es vegana y se toma después del desayuno, solo para mujeres adultas."]
      }
    ],
    faq: [
      ["¿Qué tomar para aumentar la libido femenina?", "No hay una gomita que lo resuelva por sí sola. El descanso, el estrés y la relación son lo primero. La maca y la damiana son un apoyo de uso tradicional."],
      ["¿Para qué sirve la damiana?", "Se usa tradicionalmente como tónico asociado al deseo. Los estudios en personas son muy pocos y siempre junto a otras plantas."],
      ["¿Es normal perder el deseo sexual?", "Los cambios ocasionales son comunes. Si duran más de unos meses o te generan angustia, consúltalo."],
      ["¿Puedo tomarlas con anticonceptivos?", "Pregúntaselo a tu ginecólogo, que conoce tu caso y tu medicación."]
    ],
    sources: [
      ["MedlinePlus: problemas sexuales en las mujeres", "https://medlineplus.gov/spanish/sexualproblemsinwomen.html"],
      ["Palacios y colaboradores, BMC Women's Health 2019", "https://pubmed.ncbi.nlm.nih.gov/31039769/"],
      ["Shin y colaboradores, BMC 2010: revisión sobre maca", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2928177/"],
      ["NCCIH: ashwagandha", "https://www.nccih.nih.gov/health/ashwagandha"]
    ]
  },
  {
    slug: "a-que-hora-tomar-las-vitaminas",
    crumb: "A qué hora tomar las vitaminas",
    title: "A qué hora tomar las vitaminas y cuáles combinar",
    h1: "A qué hora tomar las vitaminas y cuáles puedes combinar",
    linkText: "Guía: a qué hora tomar tus gomitas",
    summary: "Mañana, después de comer o antes de dormir: el horario de cada gomita.",
    description:
      "A qué hora tomar las vitaminas: en ayunas, con comida o de noche. Horario de cada gomita, cuáles combinar y qué ingredientes no repetir.",
    intro:
      "La mejor hora es la que puedes repetir cada día. Aun así, algunas vitaminas van mejor con comida y otras tienen su momento. Aquí tienes el horario de cada gomita.",
    products: ["hair-nails-forte", "radiant-skin", "sleep-vitamins", "anti-stress"],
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
  }
];
