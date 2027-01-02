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
    summary: "Más calma y mejor descanso: lo que se ha medido con la planta de las aguas aromáticas.",
    description:
      "Más calma y mejor descanso: qué se midió con el toronjil o melisa, cómo tomarlo y qué precauciones conviene tener.",
    intro:
      "El toronjil de las aguas aromáticas de siempre es la melisa. Sus extractos se han probado en ensayos pequeños, y quienes los tomaron se sintieron más calmados y durmieron mejor que con placebo. En Anti-Stress va junto a la ashwagandha y el ginseng, con sabor a naranja.",
    products: ["anti-stress"],
    findings: ["melisaSueno", "melisaEstres", "melisaCalma"],
    offer: {
      "anti-stress": "Melisa, ashwagandha y ginseng en 2 gomitas con sabor a naranja."
    },
    keywords: ["toronjil para qué sirve", "toronjil para los nervios", "melisa para la ansiedad", "agua de toronjil", "toronjil para dormir", "algo natural para los nervios"],
    actives: ["Melisa", "Ashwagandha", "Ginseng"],
    sections: [
      {
        h: "Cómo se estudió la sensación de calma",
        p: [
          "Una [revisión de ensayos clínicos](https://pubmed.ncbi.nlm.nih.gov/34449930/) encontró cambios favorables en las puntuaciones de ánimo y ansiedad con melisa frente al placebo. En una prueba de estrés con [18 adultos](https://pubmed.ncbi.nlm.nih.gov/15272110/), los participantes describieron mayor calma con un extracto de la planta.",
          "Los equipos trabajaron con grupos pequeños y distintas preparaciones de melisa. Al comparar los resultados conviene tener en cuenta el tipo de extracto."
        ]
      },
      {
        h: "Melisa y descanso nocturno",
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
      ["¿El toronjil sirve para la ansiedad?", "Algunos ensayos con extractos de melisa registraron una mayor sensación de calma. Si la ansiedad interfiere con tus actividades, busca ayuda profesional."],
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
    h1: "¿Para qué sirve el ginseng coreano?",
    linkText: "Guía: ginseng para el cansancio",
    summary: "La raíz coreana de la energía: qué se ha visto con el cansancio.",
    description:
      "Menos cansancio general: lo que vieron 19 ensayos con ginseng, cómo tomarlo, su relación con el sueño y qué precauciones conviene revisar.",
    intro:
      "El ginseng coreano, también llamado Panax ginseng, es la raíz que en Asia se toma por tradición para tener energía. Al reunir 19 ensayos, se vio un efecto modesto pero favorable sobre el cansancio general. Anti-Stress lo combina con ashwagandha y melisa para tus semanas más intensas.",
    products: ["anti-stress"],
    findings: ["ginsengFatiga", "ginsengSanos", "ashwaMente"],
    offer: {
      "anti-stress": "Ginseng, ashwagandha y melisa en 2 gomitas con sabor a naranja."
    },
    keywords: ["ginseng para qué sirve", "ginseng coreano", "ginseng para el cansancio", "ginseng contraindicaciones", "panax ginseng", "vitaminas para el cansancio"],
    actives: ["Ginseng", "Ashwagandha", "Melisa"],
    sections: [
      {
        h: "Ginseng para el cansancio en mujeres y hombres",
        p: [
          "Una [revisión de 19 ensayos](https://pubmed.ncbi.nlm.nih.gov/36730693/) vio un efecto pequeño pero favorable del ginseng sobre el cansancio general, el que no viene de una enfermedad. En [52 adultos sanos](https://pubmed.ncbi.nlm.nih.gov/27754709/) ya se notó a las 4 semanas en una de las dos escalas usadas. El [NCCIH](https://www.nccih.nih.gov/health/asian-ginseng) aclara que no todos los estudios coinciden."
        ]
      },
      {
        h: "Atención y tiempo de reacción",
        p: [
          "El [NCCIH](https://www.nccih.nih.gov/health/asian-ginseng) resume estudios en adultos de mediana edad en los que se observaron mejoras en algunas tareas de atención, cálculo y tiempo de reacción."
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
        h: "Precauciones de uso",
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
      ["¿Para qué sirve el ginseng en mujeres?", "Se ha estudiado para el cansancio general en adultos, con resultados modestos y variables. Esos estudios no establecen un beneficio específico para todas las mujeres. Si el cansancio persiste, consulta para identificar su causa."],
      ["¿El ginseng da energía?", "Una revisión de 19 ensayos encontró un beneficio modesto para la fatiga general en algunos grupos. La respuesta puede variar con la preparación de ginseng utilizada."],
      ["¿El ginseng quita el sueño?", "Puede hacerlo, sobre todo en dosis altas o tomado tarde. La dificultad para dormir es su efecto secundario más común."],
      ["¿El ginseng y la ashwagandha se pueden tomar juntos?", "Van juntos en Anti-Stress. Si tomas medicación o tienes una condición médica, consulta antes."],
      ["¿Qué ginseng es el coreano?", "El Panax ginseng. El ginseng americano es otra planta, con otros estudios."]
    ],
    sources: [
      ["NCCIH, ginseng asiático", "https://www.nccih.nih.gov/health/asian-ginseng"],
      ["Li y colaboradores, J Integr Complement Med 2023: ginseng y fatiga", "https://pubmed.ncbi.nlm.nih.gov/36730693/"],
      ["NCCIH: ginseng asiático", "https://www.nccih.nih.gov/health/asian-ginseng"],
      ["MedlinePlus: Panax ginseng", "https://medlineplus.gov/spanish/druginfo/natural/1000.html"],
      ["MedlinePlus: fatiga", "https://medlineplus.gov/spanish/ency/article/003088.htm"]
    ]
  },
  {
    slug: "colageno-o-biotina",
    crumb: "Colágeno o biotina",
    title: "Colágeno y biotina para piel y cabello",
    h1: "¿Colágeno con biotina o biotina con zinc?",
    linkText: "Guía: colágeno o biotina, cuál elegir",
    summary: "Colágeno para la piel, biotina y zinc para el cabello y las uñas: cuál va contigo.",
    description:
      "Compara las gomitas de colágeno más biotina de Radiant Skin con Hair & Nails Forte. Revisa ingredientes, origen del colágeno y uso de cada fórmula.",
    intro:
      "Si buscas colágeno más biotina en una sola gomita, Radiant Skin Vitamins combina ambos para el cuidado de la piel. Hair & Nails Forte reúne biotina y zinc para el cabello y las uñas. Las dos fórmulas contienen biotina.",
    products: ["radiant-skin", "hair-nails-forte"],
    findings: ["vitaminaCPiel", "nutrientesCabello", "colagenoPiel"],
    offer: {
      "radiant-skin": "Para tu piel: colágeno, coenzima Q10, biotina y vitaminas C y E.",
      "hair-nails-forte": "Para tu cabello y tus uñas: biotina, zinc, vitamina D y ashwagandha."
    },
    keywords: ["colágeno o biotina", "colágeno más biotina", "colágeno con biotina", "colágeno para el cabello", "colágeno y biotina juntos", "vitaminas para piel, cabello y uñas"],
    actives: ["Colágeno", "Biotina", "Vitamina C", "Zinc"],
    sections: [
      {
        h: "Qué se sabe del colágeno para la piel",
        p: [
          "El colágeno da estructura a la piel. Una [revisión de 26 ensayos](https://pubmed.ncbi.nlm.nih.gov/37432180/) encontró cambios favorables en hidratación y elasticidad con algunas preparaciones de colágeno hidrolizado. Una [revisión posterior](https://pubmed.ncbi.nlm.nih.gov/40324552/) no encontró ese beneficio en los ensayos sin financiación de empresas farmacéuticas. Revisa los detalles en la [guía del colágeno en gomitas](colageno-en-gomitas)."
        ]
      },
      {
        h: "Biotina para las uñas y el cabello",
        p: [
          "Es una vitamina del grupo B que contribuye al mantenimiento normal del cabello y la piel. En un estudio sin grupo de control sobre uñas frágiles, [41 de las 45 personas evaluadas](https://pubmed.ncbi.nlm.nih.gov/2648686/) las tuvieron más firmes tras unos meses de biotina diaria.",
          "Cuando falta, puede haber caída del cabello y uñas quebradizas, según [MedlinePlus](https://medlineplus.gov/spanish/ency/article/002410.htm). En personas con esa carencia o con uñas frágiles es donde [más se ha visto su efecto](https://pubmed.ncbi.nlm.nih.gov/28879195/)."
        ]
      },
      {
        h: "Cuál elegir según lo que buscas",
        ul: [
          "Para la piel, [Radiant Skin](radiant-skin) combina colágeno bovino, biotina, coenzima Q10 y vitaminas C y E. Tiene sabor a frutos rojos.",
          "Para cabello y uñas, [Hair & Nails Forte](hair-nails-forte) combina biotina y zinc. Es vegana y tiene sabor a arándanos.",
          "Si ya usas un suplemento, revisa cuánto aporta cada porción de biotina. Puedes [comparar precios y cuánto rinde cada frasco](tienda#precios)."
        ]
      },
      {
        h: "¿Se pueden tomar juntos?",
        p: ["Radiant Skin combina colágeno y biotina. Si te interesa añadir otra fórmula, compara las etiquetas y consulta con un profesional para evitar duplicar ingredientes."]
      },
      {
        h: "Antes de tomarlos",
        ul: [
          "Avisa que tomas biotina antes de un análisis de sangre: puede alterar algunos resultados.",
          "El colágeno de Radiant Skin es bovino: evítalo si tienes alergia a esa proteína.",
          "En el embarazo, la lactancia o si tomas medicación, consulta primero. Hair & Nails Forte lleva ashwagandha."
        ]
      },
      {
        h: "Tus dos opciones",
        p: ["[Radiant Skin Vitamins](radiant-skin) reúne colágeno, coenzima Q10, biotina y vitaminas C y E. [Hair & Nails Forte](hair-nails-forte) reúne biotina, zinc, semilla de calabaza, ashwagandha, ácido fólico y vitaminas D, E, B3 y B6, y es vegana."]
      }
    ],
    faq: [
      ["¿Qué es mejor para el cabello, colágeno o biotina?", "La biotina, junto al zinc, es la que contribuye al mantenimiento normal del cabello. El colágeno se ha estudiado sobre todo en la piel."],
      ["¿Qué es mejor para las arrugas?", "Los ensayos con colágeno se han centrado en la hidratación y la elasticidad. Para cuidar la piel, incluye protección solar en tu rutina diaria."],
      ["¿Puedo tomar colágeno y biotina el mismo día?", "Sí. Revisa las etiquetas para no repetir biotina en varios complementos."],
      ["¿Cuánto tardan en notarse?", "Cada estudio define cuándo evaluar la piel o las uñas. Esos tiempos corresponden a preparaciones concretas y la respuesta individual varía."]
    ],
    sources: [
      ["Biotina y uñas frágiles, estudio de Floersheim", "https://pubmed.ncbi.nlm.nih.gov/2648686/"],
      ["Pu y colaboradores, Nutrients 2023: colágeno", "https://pubmed.ncbi.nlm.nih.gov/37432180/"],
      ["Colágeno, calidad y financiación de los ensayos, American Journal of Medicine 2025", "https://pubmed.ncbi.nlm.nih.gov/40324552/"],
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
    summary: "Qué se ha visto en la piel con este antioxidante que tu cuerpo ya produce.",
    description:
      "Piel más suave y menos arrugas visibles que con placebo: qué se vio con la coenzima Q10, cómo tomarla y por qué va con vitaminas C y E.",
    intro:
      "La coenzima Q10 ayuda a tus células a producir energía y actúa como antioxidante. En un ensayo pequeño, quienes la tomaron tuvieron la piel más suave y menos arrugas que con placebo. Radiant Skin la reúne con colágeno, biotina y vitaminas C y E, con sabor a frutos rojos.",
    products: ["radiant-skin"],
    findings: ["coq10Piel", "coq10Colageno", "vitaminaCPiel"],
    offer: {
      "radiant-skin": "Coenzima Q10, colágeno, biotina y vitaminas C y E con sabor a frutos rojos."
    },
    keywords: ["coenzima Q10 para qué sirve", "coenzima Q10 para la piel", "coenzima Q10 con colágeno", "CoQ10", "antioxidantes para la piel", "vitaminas para la piel"],
    actives: ["Coenzima Q10", "Colágeno", "Vitamina C", "Vitamina E"],
    sections: [
      {
        h: "Qué se midió en la piel",
        p: [
          "Un [ensayo de 12 semanas con 33 personas](https://pubmed.ncbi.nlm.nih.gov/27548886/) observó mejoras en la suavidad de la piel y en algunas líneas de expresión con la preparación de coenzima Q10 estudiada frente al placebo."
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
          "[Radiant Skin Vitamins](radiant-skin) combina coenzima Q10, colágeno, biotina y vitaminas C y E en dos gomitas de frutos rojos que se toman después de la comida."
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
    summary: "Qué hacen el zinc y la biotina, y los cuidados diarios que ayudan.",
    description:
      "Uñas más firmes: qué hacen el zinc y la biotina, cómo protegerlas del agua y los detergentes, y qué gomitas las cuidan en Ecuador.",
    intro:
      "Unas uñas firmes se cuidan por dentro y por fuera. Por dentro, el zinc ayuda a mantenerlas y la biotina se ha estudiado justo en uñas frágiles: en un estudio sin placebo, 41 de 45 personas las tuvieron más firmes. Por fuera, protégelas del agua y los detergentes.",
    products: ["hair-nails-forte"],
    findings: ["zincUnas", "biotinaUnas", "biotinaGrosor"],
    offer: {
      "hair-nails-forte": "Biotina y zinc para tus uñas y tu cabello, en 2 gomitas con sabor a arándanos."
    },
    keywords: ["uñas quebradizas", "uñas débiles", "vitaminas para las uñas", "biotina para las uñas", "cómo fortalecer las uñas", "por qué se rompen las uñas"],
    actives: ["Biotina", "Zinc"],
    sections: [
      {
        h: "Biotina: la vitamina de las uñas firmes",
        p: [
          "En un estudio sobre biotina, [41 de las 45 personas evaluadas](https://pubmed.ncbi.nlm.nih.gov/2648686/) presentaron uñas más firmes. En [otra serie de 35 pacientes](https://pubmed.ncbi.nlm.nih.gov/8477615/) se registraron mejoras en 22 casos.",
          "Los investigadores estudiaron a personas con uñas frágiles en grupos pequeños y sin placebo. La pauta de cada producto se consulta en su etiqueta."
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
          "Hair & Nails Forte lleva también ashwagandha: no la tomes en el embarazo, la lactancia o con enfermedades del hígado, autoinmunes o de la tiroides sin indicación médica."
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
      ["¿Las gomitas de biotina sirven para las uñas?", "Hair & Nails Forte combina biotina con zinc. El zinc ayuda a mantener las uñas en condiciones normales. La biotina también se ha estudiado en personas con uñas frágiles."],
      ["¿Qué significan las manchas blancas?", "Una mancha aislada puede aparecer tras un golpe en la uña. Si las manchas se extienden, aparecen en varias uñas o persisten, consulta con un profesional."]
    ],
    sources: [
      ["Cleveland Clinic, manchas blancas en las uñas", "https://my.clevelandclinic.org/health/symptoms/25243-white-spots-on-nails"],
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
      "Menos llenura e hinchazón: qué se midió con jengibre y alcachofa, por qué te sientes inflado y qué hábitos ayudan después de comer.",
    intro:
      "Levantarte ligero de la mesa empieza por cosas sencillas: comer despacio y reconocer qué alimentos te hinchan. El jengibre también suma: en personas con digestión pesada, junto con alcachofa, redujo la llenura y la hinchazón más que el placebo.",
    products: ["vinagre-de-manzana"],
    findings: ["jengibreLlenura", "jengibreDigestion", "jengibreVaciado"],
    findingsTitle: "Estudios sobre jengibre y digestión",
    offer: {
      "vinagre-de-manzana": "Jengibre y vinagre de manzana para después de comer, con sabor a manzana."
    },
    keywords: ["hinchazón abdominal", "barriga hinchada", "hinchazón después de comer", "cómo desinflamar el abdomen", "jengibre para la digestión", "gomitas para la hinchazón"],
    actives: ["Extracto de jengibre", "Vinagre de manzana"],
    sections: [
      {
        h: "El jengibre después de las comidas",
        p: [
          "En un [ensayo con 126 personas con digestión pesada](https://pubmed.ncbi.nlm.nih.gov/25954317/), tomar jengibre con alcachofa antes de comer redujo la llenura, la hinchazón y las náuseas en 4 semanas. En [otro, de 12 semanas y 80 personas](https://pubmed.ncbi.nlm.nih.gov/40878144/), el extracto de jengibre mejoró la indigestión, el reflujo y el estreñimiento más que el placebo.",
          "Un [estudio en personas sanas](https://pubmed.ncbi.nlm.nih.gov/18403946/) midió un vaciamiento gástrico más rápido con jengibre. El tiempo que tarda el estómago en vaciarse y la sensación de alivio se miden por separado."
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
          "El vinagre de manzana aporta ácido acético. En las gomitas se combina con extracto de jengibre, que se ha estudiado por separado y con otras plantas. Conoce los ingredientes de [Vinagre de Manzana](vinagre-de-manzana-en-gomitas)."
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
      ["¿Qué tomar para la hinchazón de la barriga?", "Empieza por observar qué comidas te sientan mejor. Un estudio con jengibre y alcachofa encontró menos sensación de llenura en adultos con digestión pesada. Consulta si el malestar persiste."],
      ["¿Por qué me hincho después de comer?", "Lo más común es comer rápido o demasiado, las bebidas con gas o un alimento que no digieres bien, como la lactosa."],
      ["¿El vinagre de manzana desinflama el abdomen?", "La fórmula combina vinagre y jengibre. En los estudios sobre la sensación de llenura se investigaron preparaciones de jengibre, en ocasiones junto con alcachofa. Esos resultados corresponden a las preparaciones estudiadas."],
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
    summary: "La semilla que acompaña a la maca en la fórmula para él: qué se ha visto.",
    description:
      "Deseo y vida íntima: qué se vio con el fenogreco en 120 hombres sanos y cómo se combina con maca, zinc y L-arginina en gomitas.",
    intro:
      "El fenogreco es la semilla que distingue a la fórmula para él. En un ensayo con 120 hombres sanos de 43 a 70 años, quienes tomaron su extracto contaron una vida sexual más activa que con placebo. En Sexual Booster Men va con maca, zinc y L-arginina.",
    products: ["sexual-booster-men"],
    findings: ["zincHombres", "fenogrecoSexual", "fenogrecoLibido"],
    offer: {
      "sexual-booster-men": "Fenogreco, maca, zinc, L-arginina y nueve vitaminas en 2 gomitas con sabor a cereza."
    },
    keywords: ["fenogreco para qué sirve", "fenogreco para hombres", "fenogreco y testosterona", "vitaminas para hombres", "maca y fenogreco", "libido masculina"],
    actives: ["Fenogreco", "Maca", "Zinc", "L-arginina"],
    sections: [
      {
        h: "Cómo se evaluó el bienestar íntimo",
        p: [
          "En un [ensayo de 12 semanas con 120 hombres sanos de 43 a 70 años](https://pubmed.ncbi.nlm.nih.gov/26791805/), el extracto de fenogreco mejoró la función sexual y la frecuencia de las relaciones frente al placebo. En [otro, con 60 hombres de 25 a 52 años](https://pubmed.ncbi.nlm.nih.gov/21312304/), mejoraron la excitación y el orgasmo en 6 semanas, y se sintieron con más energía y bienestar.",
          "Los dos usaron el mismo extracto, el segundo con minerales, y falta repetirlos en grupos más grandes."
        ]
      },
      {
        h: "El papel del zinc y la testosterona",
        p: [
          "El zinc contribuye al mantenimiento de niveles normales de testosterona. En el caso del fenogreco, una [revisión de 13 estudios](https://pubmed.ncbi.nlm.nih.gov/42688439/) señala que las variaciones hormonales observadas fueron pequeñas y la certeza de la evidencia es baja."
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
          "La fórmula lleva biotina: avisa que la tomas antes de un análisis de sangre.",
          "Puede causar diarrea, náuseas u otras molestias digestivas.",
          "Si la disfunción eréctil es persistente, ve al médico: a veces avisa de un problema del corazón."
        ]
      },
      {
        h: "Todo junto, en una gomita",
        p: [
          "[Sexual Booster Men](sexual-booster-men) reúne maca, fenogreco, zinc y L-arginina con vitaminas A, C, D, E y del grupo B, y sabe a cereza. Son 2 gomitas al día después del desayuno, solo para hombres adultos."
        ]
      }
    ],
    faq: [
      ["¿Para qué sirve el fenogreco en el hombre?", "Para acompañar el deseo y la energía. Dos ensayos con hombres sanos vieron mejoras en la excitación y en la función sexual frente al placebo."],
      ["¿El fenogreco aumenta la testosterona?", "Los estudios con fenogreco han observado cambios pequeños y variables. El zinc, otro ingrediente de la fórmula, contribuye a mantener niveles normales de testosterona."],
      ["¿Cuánto tarda en hacer efecto?", "Los investigadores evaluaron a los participantes a las seis o doce semanas, según el estudio. La respuesta individual puede variar."],
      ["¿Las mujeres pueden tomar Sexual Booster Men?", "No, está pensado para hombres. El fenogreco no es seguro en el embarazo. Para ellas está Sexual Booster Women."]
    ],
    sources: [
      ["Maca y deseo en hombres, estudio de Gonzales y colaboradores", "https://pubmed.ncbi.nlm.nih.gov/12472620/"],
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
      "El deseo cambia con el cansancio, el estrés y las hormonas, y se puede cuidar. En un ensayo con 80 mujeres con poco deseo, la ashwagandha lo mejoró más que el placebo. Nuestra gomita para ella la reúne con maca y con damiana, de larga tradición en América.",
    products: ["sexual-booster-women"],
    findings: ["ashwaMujer", "macaMujeres", "damianaFormula"],
    offer: {
      "sexual-booster-women": "Maca, damiana, ashwagandha y zinc en 2 gomitas con sabor a cereza, después del desayuno."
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
          "Con [maca](maca-en-gomitas), 14 mujeres en la menopausia tuvieron, en [6 semanas](https://pubmed.ncbi.nlm.nih.gov/18784609/), mejores puntajes de ánimo y de vida íntima que con placebo. Una [revisión de cuatro ensayos](https://pubmed.ncbi.nlm.nih.gov/20691074/) también recoge resultados positivos.",
          "La damiana es un arbusto americano de uso tradicional. En un [estudio piloto con 29 mujeres](https://pubmed.ncbi.nlm.nih.gov/31039769/) se registraron cambios favorables en el deseo con una mezcla de cuatro plantas que incluía damiana. El estudio se realizó sin grupo de placebo."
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
          "[Sexual Booster Women](sexual-booster-women) combina maca, damiana y ashwagandha, con zinc y sabor a cereza. Es vegana y se toma después del desayuno, solo para mujeres adultas."
        ]
      }
    ],
    faq: [
      ["¿Qué tomar para aumentar la libido femenina?", "La ashwagandha y la maca son las que tienen ensayos con mujeres y resultados favorables. Funcionan mejor como parte de un plan: descanso, menos estrés y tiempo en pareja."],
      ["¿Para qué sirve la damiana?", "La damiana se usa tradicionalmente como tónico. Los estudios disponibles en mujeres evaluaron combinaciones de plantas, por lo que los resultados corresponden a la mezcla."],
      ["¿Es normal perder el deseo sexual?", "Los cambios ocasionales son comunes. Si duran más de unos meses o te generan angustia, consúltalo."],
      ["¿Puedo tomarlas con anticonceptivos?", "Pregúntaselo a tu ginecólogo, que conoce tu caso y tu medicación."]
    ],
    sources: [
      ["Dongre y colaboradores, Biomed Res Int 2015: ashwagandha", "https://pubmed.ncbi.nlm.nih.gov/26504795/"],
      ["MedlinePlus: problemas sexuales en las mujeres", "https://medlineplus.gov/spanish/sexualproblemsinwomen.html"],
      ["Palacios y colaboradores, BMC Women's Health 2019", "https://pubmed.ncbi.nlm.nih.gov/31039769/"],
      ["Shin y colaboradores, BMC 2010: revisión sobre maca", "https://pubmed.ncbi.nlm.nih.gov/20691074/"],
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
      "Una forma sencilla de recordar tu gomita es asociarla a una actividad que ya haces. Según la fórmula, puede ser el desayuno, la comida o la hora de acostarte. Revisa siempre la pauta del frasco.",
    products: ["hair-nails-forte", "radiant-skin", "sleep-vitamins", "anti-stress"],
    findings: ["melatoninaMomento", "ashwaEstres", "colagenoVitaminas"],
    findingsTitle: "Cómo se estudian la pauta y la duración",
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
          "Las vitaminas A, D, E y K se absorben mejor cuando la comida lleva algo de grasa, explica [MedlinePlus](https://medlineplus.gov/spanish/ency/article/002399.htm). Por eso una fórmula con vitaminas D y E, como Hair & Nails Forte, va bien después del almuerzo.",
          "La vitamina C y las vitaminas del grupo B son hidrosolubles. Para elegir un horario, revisa también los demás ingredientes de tu fórmula."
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
        h: "Cómo elegir un horario",
        ul: [
          "Si prefieres el desayuno, consulta la pauta de las fórmulas de bienestar íntimo.",
          "Si te resulta más fácil acordarte después de comer, revisa las pautas de cabello y piel.",
          "Hair & Nails Forte y Radiant Skin comparten biotina. Antes de combinarlas, revisa las cantidades con un profesional."
        ]
      },
      {
        h: "Ingredientes que comparten varias fórmulas",
        ul: [
          "Ashwagandha: está en Hair & Nails Forte, Anti-Stress y Sexual Booster Women. Elige una de las tres.",
          "Zinc: está en Hair & Nails Forte y en los dos Sexual Booster.",
          "Vitaminas A y D: el cuerpo las almacena. Hair & Nails Forte lleva D y Sexual Booster Men, las dos: revisa si tu multivitamínico ya las tiene.",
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
      ["¿Puedo tomar todas las gomitas el mismo día?", "Elige una fórmula según tu objetivo. Si estás pensando en combinar varias, revisa las etiquetas con un profesional para evitar duplicar ingredientes."],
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
      "Somos la tienda de la marca en Ecuador. Para comparar experiencias, fíjate en qué fórmula probó cada persona, cómo describe el sabor y cómo fue la entrega. También puedes comprobar quién distribuye los productos y cómo se tramitan los pedidos.",
    products: ["hair-nails-forte", "radiant-skin", "vinagre-de-manzana"],
    findingsTitle: "Funciones y estudios de los ingredientes",
    findings: ["nutrientesCabello", "vitaminaCPiel", "jengibreDigestion"],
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
          "Identifica la fórmula y explica durante cuánto tiempo la usó.",
          "Describe detalles concretos sobre el sabor, el formato o la entrega.",
          "Aclara si fue un regalo o una publicidad pagada.",
          "Distingue las preferencias personales de los datos que puedes comprobar en la etiqueta."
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
          "Puedes compartir tu experiencia por [WhatsApp o Instagram](contact). Hoy esta web no publica reseñas de clientes."
        ]
      }
    ],
    faq: [
      ["¿Chic&Love es una marca confiable?", "Es una marca de gomitas desarrollada en España. En Ecuador la distribuye Laboratorios Lira S.A., un laboratorio ecuatoriano fundado en 1977. Puedes comprobar su RUC y sus datos de contacto antes de pagar."],
      ["¿Las gomitas de Chic&Love funcionan?", "Cada fórmula tiene un objetivo y una composición propios. Por ejemplo, el zinc contribuye al mantenimiento normal del cabello y las uñas. En las guías puedes consultar las fuentes de cada ingrediente."],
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
    h1: "¿Para qué sirve la biotina y cómo se toma?",
    linkText: "Guía: biotina, para qué sirve",
    summary: "Qué hace por tus uñas y tu cabello, cuánto se necesita al día y qué avisar antes de un examen.",
    description:
      "Cabello, piel y uñas: para qué sirve la biotina o vitamina B7, cómo tomarla en gomitas y por qué avisar antes de un análisis de sangre.",
    intro:
      "La biotina o vitamina B7 ayuda a mantener el cabello y la piel, y se ha estudiado en uñas frágiles. En gomitas es fácil de recordar: basta seguir la porción de tu fórmula. Avisa al laboratorio de que la tomas, porque puede alterar algunos análisis de sangre.",
    products: ["hair-nails-forte", "radiant-skin"],
    findings: ["biotinaPiel", "nutrientesCabello", "biotinaUnas"],
    offer: {
      "hair-nails-forte": "Biotina con zinc, semilla de calabaza, ashwagandha y vitaminas D y E, para el cabello y las uñas.",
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
          "En un [estudio con personas con uñas frágiles](https://pubmed.ncbi.nlm.nih.gov/2648686/), 41 de las 45 evaluadas presentaron uñas más firmes. El estudio se hizo sin grupo de placebo. Encuentra consejos prácticos en [uñas quebradizas](unas-quebradizas)."
        ]
      },
      {
        h: "Biotina para el cabello",
        p: [
          "La biotina contribuye al mantenimiento normal del cabello. Una [revisión de 18 casos](https://pubmed.ncbi.nlm.nih.gov/28879195/) describió mejoras en personas con una condición de base. Es importante identificar la causa de la caída para orientar el cuidado.",
          "Por eso conviene mirar el conjunto: el zinc, la vitamina D, el hierro, el estrés y las hormonas también cuentan. Lo repasamos en [vitaminas para la caída del cabello](vitaminas-para-la-caida-del-cabello)."
        ]
      },
      {
        h: "Cómo se toma la biotina en gomitas",
        p: ["La etiqueta de [Hair & Nails Forte](hair-nails-forte) y la de [Radiant Skin Vitamins](radiant-skin) indican dos gomitas al día después de la comida. Esa pauta corresponde a cada fórmula por separado. Ambas contienen biotina."],
        ul: [
          "Busca en la etiqueta cuántas gomitas forman una porción. Si los microgramos corresponden a dos gomitas, esa cifra ya incluye las dos.",
          "Distingue la cantidad de la etiqueta de la ingesta diaria de referencia. Los [Institutos Nacionales de Salud](https://ods.od.nih.gov/factsheets/Biotin-DatosEnEspanol/) indican 30 microgramos al día para adultos, contando también la alimentación.",
          "Si tomas un multivitamínico, comprueba si ya contiene biotina antes de añadir otra fuente. Consulta la combinación con un profesional."
        ]
      },
      {
        h: "Antes de tomarla",
        ul: [
          "Antes de un análisis de sangre, indica al médico y al laboratorio qué suplemento tomas y en qué cantidad. La biotina puede alterar algunos resultados, como los de la tiroides. Sigue las indicaciones del equipo que solicita el examen.",
          "Por vía oral, es probable que sea segura para la mayoría de las personas.",
          "Mira el resto de la fórmula: Hair & Nails Forte lleva ashwagandha, así que no es para el embarazo ni la lactancia sin indicación médica.",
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
      ["¿Para qué sirve la biotina en los hombres?", "Contribuye al mantenimiento normal del cabello y la piel. Si notas pérdida de cabello progresiva o tienes antecedentes de calvicie en la familia, un dermatólogo puede orientarte."],
      ["¿Cuánto tarda en hacer efecto la biotina?", "La biotina cumple una función nutricional diaria. En estudios sobre uñas frágiles se hicieron evaluaciones a lo largo de varios meses. La respuesta varía según el punto de partida."],
      ["¿La biotina tiene efectos secundarios?", "Suele tolerarse bien. El punto que más cuidado pide es que puede alterar análisis de sangre, así que avisa siempre que la tomas."],
      ["¿Es mejor la biotina en gomitas o en pastillas?", "La vitamina es la misma. Elige la que te resulte más fácil de tomar todos los días y compara la dosis de cada etiqueta."]
    ],
    sources: [
      ["Institutos Nacionales de Salud, ficha de la biotina", "https://ods.od.nih.gov/factsheets/Biotin-DatosEnEspanol/"],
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
      "A los 30, a los 40 y a los 50 tu cuerpo pide cosas distintas. Aquí tienes qué nutrientes cuidar en cada etapa, cómo encontrarlos en la comida y qué gomita te acompaña si lo que buscas es cuidar el cabello, la piel o el deseo.",
    products: ["hair-nails-forte", "radiant-skin", "sexual-booster-women"],
    findingsTitle: "Funciones y estudios de los ingredientes",
    findings: ["vitaminaCPiel", "ashwaMujer", "nutrientesCabello"],
    offer: {
      "hair-nails-forte": "Cabello y uñas: biotina, zinc, semilla de calabaza, ashwagandha y vitaminas D y E.",
      "radiant-skin": "Piel: colágeno, coenzima Q10, biotina y vitaminas C y E.",
      "sexual-booster-women": "Deseo y energía: maca, damiana, ashwagandha y zinc, solo para ella."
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
          "Vitamina B12: su falta es [más común después de los 50](https://medlineplus.gov/spanish/ency/article/002403.htm) y en dietas vegetarianas o veganas. Nuestras fórmulas para mujer no la llevan: pide consejo médico si te falta."
        ]
      },
      {
        h: "Deseo, estrés y descanso, a cualquier edad",
        p: [
          "En un [ensayo con 80 mujeres con poco deseo](https://pubmed.ncbi.nlm.nih.gov/36447681/), la ashwagandha mejoró la función sexual más que el placebo en 8 semanas. Lee más en [libido femenina](libido-femenina). Si lo que te pesa es el estrés, sigue en [cortisol y estrés](cortisol-y-estres), y si es la noche, en [cómo dormir mejor](como-dormir-mejor)."
        ]
      },
      {
        h: "Cómo elegir una fórmula específica",
        p: [
          "Cada fórmula de Chic&Love se centra en un objetivo. Puedes comparar los ingredientes para el cabello y las uñas, la piel o el bienestar íntimo. Si buscas hierro, calcio o un multivitamínico general, consulta qué opción cubre tus necesidades."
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
          "Compara [Hair & Nails Forte](hair-nails-forte) para el cabello y las uñas, [Radiant Skin Vitamins](radiant-skin) para la piel y [Sexual Booster Women](sexual-booster-women) para el bienestar íntimo. Las dos primeras contienen biotina. Revisa las etiquetas antes de combinar complementos."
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
  },
  {
    slug: "jengibre-para-que-sirve",
    published: "2027-01-01",
    reviewed: "2027-01-01",
    reviewedLabel: "1 de enero de 2027",
    crumb: "Jengibre",
    title: "Jengibre: para qué sirve y beneficios",
    h1: "¿Para qué sirve el jengibre y cómo se toma?",
    linkText: "Guía: jengibre, para qué sirve",
    summary: "Digestión, inflamación y cólicos: lo que se ha medido con esta raíz.",
    description:
      "Digestión más cómoda que con placebo y menos marcadores de inflamación en 29 ensayos: para qué sirve el jengibre y cómo tomarlo cada día.",
    intro:
      "El jengibre es de las raíces más estudiadas para después de comer. Con sus extractos se han visto digestiones más cómodas, menos marcadores de inflamación y cólicos menstruales más suaves que con placebo. Aquí tienes qué se midió en cada caso y cómo sumarlo a tu día.",
    products: ["vinagre-de-manzana"],
    findings: ["jengibreDigestion", "jengibreInflamacion", "jengibreColicos"],
    findingsTitle: "Lo que se ha medido con jengibre",
    offer: {
      "vinagre-de-manzana": "Tu jengibre de cada día con vinagre de manzana, en una gomita con sabor a manzana."
    },
    keywords: ["jengibre para qué sirve", "beneficios del jengibre", "jengibre para la digestión", "jengibre para la inflamación", "jengibre para los cólicos", "té de jengibre para qué sirve", "jengibre contraindicaciones", "gomitas de jengibre"],
    actives: ["Extracto de jengibre", "Vinagre de manzana"],
    sections: [
      {
        h: "Jengibre para la digestión",
        p: [
          "En un [ensayo de 12 semanas con 80 personas con digestión pesada](https://pubmed.ncbi.nlm.nih.gov/40878144/), el extracto de jengibre mejoró la indigestión, el reflujo y el estreñimiento más que el placebo. En [otro con 126 personas](https://pubmed.ncbi.nlm.nih.gov/25954317/), junto con alcachofa, redujo la llenura y la hinchazón.",
          "Si lo tuyo es levantarte de la mesa con la barriga inflada, lee [qué hacer con la hinchazón](hinchazon-abdominal)."
        ]
      },
      {
        h: "Jengibre para la inflamación",
        p: [
          "Aquí se mide en la sangre. Una [revisión de 29 ensayos](https://pubmed.ncbi.nlm.nih.gov/41123858/) encontró niveles más bajos de proteína C reactiva, que sube cuando el cuerpo está inflamado. Una [revisión de 2026](https://pubmed.ncbi.nlm.nih.gov/42178586/), que juntó 36 publicaciones, llegó a lo mismo. Son cambios en un análisis: el dolor o una enfermedad los valora tu médico."
        ]
      },
      {
        h: "Jengibre para los cólicos menstruales",
        p: [
          "Un [análisis de 2024](https://pubmed.ncbi.nlm.nih.gov/38770631/) reunió 12 estudios: con jengibre, el dolor fue más suave y más corto que con placebo. El [NCCIH](https://www.nccih.nih.gov/health/ginger) también recoge este posible beneficio. Los estudios probaron jengibre solo, con su propia dosis, y todavía hacen falta ensayos mejores."
        ]
      },
      {
        h: "¿Y para las náuseas?",
        p: [
          "Es su uso más conocido. Según el [NCCIH](https://www.nccih.nih.gov/health/ginger), puede ayudar con las náuseas del embarazo, siempre que lo apruebe tu médico. Para el mareo en viajes, la mayoría de los estudios no vio ayuda."
        ]
      },
      {
        h: "Cómo tomar jengibre cada día",
        ul: [
          "En la cocina: rallado en sopas, salteados o aderezos.",
          "En infusión: unas rodajas en agua caliente después de almorzar.",
          "En gomitas: una después de la comida, sin pelar ni hervir nada. La etiqueta de [Vinagre de Manzana](vinagre-de-manzana) también permite 2 en ayunas; elige una sola pauta."
        ],
        p: ["La mejor forma es la que repites. Estas tres son fáciles de mantener:"]
      },
      {
        h: "Antes de tomarlo",
        ul: [
          "Puede causar molestias abdominales, acidez, diarrea o irritación en la boca y la garganta.",
          "Consulta antes si tomas medicinas, sobre todo anticoagulantes o para la diabetes, o si tienes cálculos biliares, reflujo o gastritis activa.",
          "En el embarazo y la lactancia, solo con indicación médica."
        ]
      },
      {
        h: "Jengibre y vinagre de manzana, juntos",
        p: [
          "[Vinagre de Manzana](vinagre-de-manzana) de Chic&Love lleva extracto de jengibre y vinagre de manzana, sin el picor de la raíz ni el trago ácido. Es vegana y cabe en la cartera. En la guía del [vinagre de manzana en gomitas](vinagre-de-manzana-en-gomitas) ves qué aporta cada uno."
        ]
      }
    ],
    faq: [
      ["¿Para qué sirve el jengibre?", "Lo más estudiado es la digestión: con extracto de jengibre hubo menos indigestión que con placebo. También se han visto menos marcadores de inflamación en la sangre y cólicos menstruales más suaves."],
      ["¿El jengibre desinflama?", "En una revisión de 29 ensayos bajaron tres marcadores de inflamación que se miden en la sangre, más en personas con alguna condición de salud. No reemplaza un tratamiento."],
      ["¿El jengibre sirve para bajar de peso?", "Por sí solo no. En un estudio piloto con 10 hombres quitó algo de hambre después del desayuno; el peso depende de la alimentación y el movimiento."],
      ["¿Se puede tomar jengibre todos los días?", "Se ha usado de forma segura en muchos estudios, uno de ellos de 12 semanas. Puede dar acidez o molestias abdominales, y si tomas medicinas, consulta antes."],
      ["¿Cuándo es mejor tomar jengibre, antes o después de comer?", "Depende de la preparación. En uno de los ensayos se tomó antes de las comidas. La etiqueta de nuestras gomitas indica 1 después de la comida o 2 en ayunas."]
    ],
    sources: [
      ["Baek y colaboradores, Food Funct 2025: jengibre", "https://pubmed.ncbi.nlm.nih.gov/40878144/"],
      ["Giacosa y colaboradores, 2015: jengibre y alcachofa", "https://pubmed.ncbi.nlm.nih.gov/25954317/"],
      ["Musazadeh y colaboradores, Diabetol Metab Syndr 2026: jengibre", "https://pubmed.ncbi.nlm.nih.gov/42178586/"],
      ["Mansour y colaboradores, Metabolism 2012: jengibre", "https://pubmed.ncbi.nlm.nih.gov/22538118/"],
      ["NCCIH: jengibre", "https://www.nccih.nih.gov/health/ginger"]
    ]
  },
  {
    slug: "vitamina-c-para-la-piel",
    published: "2027-01-01",
    reviewed: "2027-01-01",
    reviewedLabel: "1 de enero de 2027",
    crumb: "Vitamina C y piel",
    title: "Vitamina C para la piel: beneficios",
    h1: "Vitamina C para la piel: para qué sirve y cómo tomarla",
    linkText: "Guía: vitamina C para la piel",
    summary: "Por qué tu piel la necesita para hacer colágeno, y si va en sérum o en gomita.",
    description:
      "Menos arrugas y piel menos seca entre quienes comían más vitamina C, en 4025 mujeres. Cómo tomarla, en sérum o en gomitas con colágeno.",
    intro:
      "Tu piel usa vitamina C para fabricar colágeno, la proteína que le da firmeza. Tu cuerpo no la produce ni la guarda, así que la necesita cada día. Radiant Skin Vitamins la une con colágeno, coenzima Q10, biotina y vitamina E en dos gomitas de frutos rojos.",
    products: ["radiant-skin"],
    findings: ["vitaminaCPiel", "vitaminaCArrugas", "vitaminaCColageno"],
    offer: {
      "radiant-skin": "Vitamina C con el colágeno que ayuda a formar, más coenzima Q10, biotina y vitamina E."
    },
    keywords: ["vitamina C para la piel", "beneficios de la vitamina C en la piel", "vitamina C y colágeno", "vitamina C para la cara", "vitamina C para qué sirve", "tomar vitamina C para la piel", "gomitas de vitamina C"],
    actives: ["Vitamina C", "Colágeno", "Vitamina E"],
    sections: [
      {
        h: "Qué hace la vitamina C en tu piel",
        p: [
          "Ayuda a [formar colágeno](https://medlineplus.gov/spanish/ency/article/002404.htm), a sanar heridas y a frenar parte del daño de los radicales libres, que aumentan con el humo del tabaco y la contaminación. Una [revisión sobre vitamina C y piel](https://pubmed.ncbi.nlm.nih.gov/28805671/) explica que la piel sana la contiene en concentraciones altas."
        ]
      },
      {
        h: "Vitamina C y arrugas: qué se ha visto",
        p: [
          "Dermatólogos examinaron la piel de [4025 mujeres de 40 a 74 años](https://pubmed.ncbi.nlm.nih.gov/17921406/). Las que comían más vitamina C tenían menos probabilidad de verse con arrugas o con la piel seca, también al tener en cuenta la edad y el sol. Muestra una relación; un buen cuidado general también influye."
        ]
      },
      {
        h: "Con colágeno, mejor acompañada",
        p: [
          "En un [ensayo de 16 semanas con 87 mujeres](https://pubmed.ncbi.nlm.nih.gov/38931263/), 5 g diarios de colágeno con vitamina C mejoraron la densidad de la piel, su textura y las arrugas más que el placebo. La hidratación y la elasticidad no cambiaron en ese estudio. Compara siempre esa cantidad con la que indica la etiqueta de tu suplemento.",
          "Más detalles en la guía del [colágeno en gomitas](colageno-en-gomitas)."
        ]
      },
      {
        h: "¿Sérum o gomita?",
        p: [
          "Hacen cosas distintas. El sérum actúa en la zona donde lo aplicas, y una [revisión de 2025](https://pubmed.ncbi.nlm.nih.gov/40776734/) señala que en la piel ha mostrado más efecto que la vitamina tomada. La que comes o tomas llega por la sangre y cubre lo que tu cuerpo necesita para formar colágeno. Puedes usar las dos."
        ]
      },
      {
        h: "Dónde encontrarla cada día",
        p: ["En Ecuador es fácil llenar el plato de vitamina C. Cruda o al vapor conserva más:"],
        ul: [
          "Frutas: naranja, kiwi, papaya, mango, piña y fresas.",
          "Verduras: brócoli, pimiento, col, espinaca y tomate.",
          "En gomitas: dos al día de [Radiant Skin Vitamins](radiant-skin) después de la comida."
        ]
      },
      {
        h: "Antes de tomarla",
        ul: [
          "No se recomiendan más de 2000 miligramos al día: puede causar malestar estomacal y diarrea y, pocas veces, piedras en los riñones.",
          "Radiant Skin lleva biotina: avisa al laboratorio antes de un análisis de sangre.",
          "También lleva coenzima Q10: consulta si tomas warfarina, insulina o un tratamiento contra el cáncer.",
          "En el embarazo y la lactancia, solo con indicación médica."
        ]
      },
      {
        h: "Tu vitamina C, con todo su equipo",
        p: [
          "[Radiant Skin Vitamins](radiant-skin) reúne vitamina C, colágeno, [coenzima Q10](coenzima-q10-para-la-piel), biotina y vitamina E. Son dos gomitas de frutos rojos después de la comida, y el protector solar de siempre."
        ]
      }
    ],
    faq: [
      ["¿Para qué sirve la vitamina C en la piel?", "Para formar colágeno, que le da estructura, y como antioxidante frente a parte del daño del sol y la contaminación."],
      ["¿Es mejor la vitamina C en crema o tomada?", "Son complementarias. En la piel, el sérum ha mostrado más efecto en la zona donde se aplica; la vitamina que comes es la que tu cuerpo usa para formar colágeno."],
      ["¿Se puede tomar vitamina C con colágeno?", "Sí, y tiene sentido: el cuerpo necesita vitamina C para formar su propio colágeno. Radiant Skin lleva las dos en la misma gomita."],
      ["¿A qué hora se toma la vitamina C?", "A la hora que mejor recuerdes. La etiqueta de Radiant Skin indica dos gomitas después de la comida."],
      ["¿La vitamina C aclara las manchas?", "Se ha estudiado sobre todo en crema o sérum. Para una mancha nueva o que cambia, lo primero es el dermatólogo, y el protector solar cada mañana."],
      ["¿La vitamina C evita los resfriados?", "Para la mayoría de las personas, no. Quienes la toman con regularidad podrían tener resfriados un poco más cortos, según MedlinePlus."]
    ],
    sources: [
      ["MedlinePlus: vitamina C", "https://medlineplus.gov/spanish/ency/article/002404.htm"],
      ["Pullar y colaboradores, Nutrients 2017: vitamina C y piel", "https://pubmed.ncbi.nlm.nih.gov/28805671/"],
      ["Makhakhe, S Afr Fam Pract 2025: vitamina C y piel", "https://pubmed.ncbi.nlm.nih.gov/40776734/"],
      ["NCCIH: coenzima Q10", "https://www.nccih.nih.gov/health/coenzyme-q10"]
    ]
  },
  {
    slug: "zinc-para-que-sirve",
    published: "2027-01-01",
    reviewed: "2027-01-01",
    reviewedLabel: "1 de enero de 2027",
    crumb: "Zinc",
    title: "Zinc: para qué sirve y beneficios",
    h1: "¿Para qué sirve el zinc? Cabello, uñas, piel y defensas",
    linkText: "Guía: zinc, para qué sirve",
    summary: "Qué hace por tu cabello, tus uñas y tu piel, y cuánto necesitas al día.",
    description:
      "Cabello, uñas y piel: para qué sirve el zinc, cuánto necesitas al día y qué dicen las encuestas de Ecuador. Con biotina, en gomitas.",
    intro:
      "El zinc es un mineral pequeño con mucho trabajo: ayuda a mantener tu cabello, tus uñas y tu piel, y tus defensas lo necesitan para funcionar bien. En Ecuador, las encuestas muestran que a muchas mujeres les falta. Hair & Nails Forte lo combina con biotina en dos gomitas de arándanos al día.",
    products: ["hair-nails-forte"],
    findings: ["nutrientesCabello", "zincEcuador", "zincPiel"],
    offer: {
      "hair-nails-forte": "Zinc y biotina para tu cabello y tus uñas, en 2 gomitas con sabor a arándanos."
    },
    keywords: ["zinc para qué sirve", "beneficios del zinc", "zinc para el cabello", "zinc para la piel", "zinc para las uñas", "zinc para mujeres", "falta de zinc síntomas", "gomitas de zinc"],
    actives: ["Zinc", "Biotina"],
    sections: [
      {
        h: "Zinc para el cabello y las uñas",
        p: [
          "El zinc contribuye al mantenimiento normal del cabello y las uñas, y la pérdida de cabello está entre los signos de que falta, según [MedlinePlus](https://medlineplus.gov/spanish/ency/article/002416.htm). En una [revisión con 4931 personas](https://pubmed.ncbi.nlm.nih.gov/39739356/), quienes tenían alopecia areata, la caída en parches, mostraron menos zinc en la sangre que las personas sanas.",
          "Si ya tienes suficiente, más zinc no acelera el crecimiento. Las otras causas están en [vitaminas para la caída del cabello](vitaminas-para-la-caida-del-cabello)."
        ]
      },
      {
        h: "Zinc para la piel",
        p: [
          "También contribuye al mantenimiento normal de la piel y ayuda a cicatrizar. En personas con acné, una [revisión de ensayos](https://pubmed.ncbi.nlm.nih.gov/32860489/) encontró menos granitos inflamados en quienes usaron zinc, en crema o tomado. Un acné que duele o deja marcas merece una cita con el dermatólogo."
        ]
      },
      {
        h: "¿Te falta zinc? Pasa más de lo que parece",
        p: [
          "Una [revisión de encuestas nacionales](https://pubmed.ncbi.nlm.nih.gov/26125198/) de Ecuador, México, Colombia y Guatemala encontró que entre el 19 % y el 56 % de los niños menores de 6 años y las mujeres de 12 a 49 tenía poco zinc. Un análisis de sangre y tu médico lo confirman. Estas señales pueden tener otras causas:"
        ],
        ul: [
          "Se te cae más el cabello.",
          "Las heridas tardan en sanar.",
          "Te enfermas con frecuencia.",
          "Notas menos los sabores o los olores."
        ]
      },
      {
        h: "Cuánto zinc necesitas y dónde está",
        p: ["La referencia diaria para adultos es de 8 miligramos en mujeres y 11 en hombres, contando la comida. En el embarazo y la lactancia sube. Lo encuentras en:"],
        ul: [
          "Carnes de res, cerdo y cordero, y la parte oscura del pollo.",
          "Fréjol, lenteja, nueces y granos enteros, aunque de las plantas se aprovecha menos.",
          "Un suplemento, si comes poca carne o eres vegetariano."
        ]
      },
      {
        h: "¿Y para los resfriados?",
        p: [
          "La [revisión Cochrane de 2024](https://pubmed.ncbi.nlm.nih.gov/38719213/), con 34 estudios, concluye que el zinc quizá no evita resfriarse y que podría acortar un resfriado que ya empezó. La mitad de esos estudios usó pastillas para chupar, no gomitas."
        ]
      },
      {
        h: "Antes de tomarlo",
        ul: [
          "Mucho zinc de una vez puede causar diarrea, cólicos y vómito. El exceso por largo tiempo puede bajar el cobre, el hierro o el magnesio.",
          "Si ya tomas un multivitamínico, suma cuánto zinc trae.",
          "Algunos antibióticos no se llevan bien con él: con la [tetraciclina](https://medlineplus.gov/spanish/druginfo/meds/a682098-es.html) hay que separar las horas. Pregunta a tu médico.",
          "Hair & Nails Forte lleva también biotina, que altera algunos análisis de sangre, y ashwagandha: no la tomes en el embarazo, la lactancia o con enfermedades del hígado, autoinmunes o de la tiroides sin indicación médica."
        ]
      },
      {
        h: "Tu zinc, con biotina y sabor a arándanos",
        p: [
          "[Hair & Nails Forte](hair-nails-forte) reúne zinc, [biotina](biotina-para-que-sirve), semilla de calabaza, ashwagandha y vitaminas D y E. Es vegana y se toma después de la comida, dos gomitas al día."
        ]
      }
    ],
    faq: [
      ["¿Para qué sirve el zinc en la mujer?", "Ayuda a mantener el cabello, las uñas y la piel, apoya las defensas y contribuye a la fertilidad normal. En el embarazo y la lactancia se necesita más."],
      ["¿Para qué sirve el zinc en el hombre?", "Para lo mismo, y además contribuye a mantener niveles normales de testosterona. La referencia diaria es de 11 miligramos."],
      ["¿El zinc hace crecer el cabello?", "Ayuda a mantenerlo normal y su falta puede notarse en la caída. Si no te falta, tomar más no lo hace crecer más rápido."],
      ["¿Se puede tomar zinc con biotina?", "Sí. Se complementan para el cabello y las uñas, y Hair & Nails Forte los lleva juntos."],
      ["¿Cuándo es mejor tomar el zinc?", "Sigue la etiqueta de tu fórmula. La de Hair & Nails Forte indica dos gomitas después de la comida, y así es fácil recordarlo."]
    ],
    sources: [
      ["MedlinePlus: zinc en la dieta", "https://medlineplus.gov/spanish/ency/article/002416.htm"],
      ["Wu y colaboradores, J Cosmet Dermatol 2025: zinc y alopecia areata", "https://pubmed.ncbi.nlm.nih.gov/39739356/"],
      ["Cochrane 2024: zinc y resfriado común", "https://pubmed.ncbi.nlm.nih.gov/38719213/"],
      ["MedlinePlus: tetraciclina", "https://medlineplus.gov/spanish/druginfo/meds/a682098-es.html"]
    ]
  }
];
