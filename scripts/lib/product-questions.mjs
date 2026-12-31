// Preguntas propias de cada fórmula: lo que se busca de su ingrediente antes de comprar.
// Se publican visibles en la ficha y en su FAQPage. Cada respuesta es corta, dice lo mismo
// que la guía que enlaza (allí están las fuentes) y nunca lleva un precio ni una promesa.
const guide = (slug, text) => Object.freeze({ slug, text });

export const PRODUCT_QUESTIONS = Object.freeze({
  "hair-nails-forte": [
    ["¿Sirven para la caída del cabello?", ["La biotina y el zinc contribuyen al mantenimiento normal del cabello. Si la caída es repentina o persistente, consulta con un dermatólogo. Lee ", guide("vitaminas-para-la-caida-del-cabello", "vitaminas para la caída del cabello"), "."]],
    ["¿Sirven para las uñas quebradizas?", ["El zinc contribuye al mantenimiento normal de las uñas. También se ha estudiado la biotina en personas con uñas frágiles. Consulta ", guide("unas-quebradizas", "qué cuidados ayudan a las uñas quebradizas"), "."]],
    ["¿Qué diferencia hay entre biotina y colágeno?", ["La biotina se asocia al cabello y las uñas, y el colágeno a la piel. Te ayudamos a elegir en ", guide("colageno-o-biotina", "colágeno o biotina"), "."]]
  ],
  "radiant-skin": [
    ["¿Qué hace el colágeno en la piel?", ["El colágeno ayuda a dar estructura a la piel. La vitamina C contribuye a la formación normal de esta proteína. Lee más sobre el ", guide("colageno-en-gomitas", "colágeno en gomitas"), "."]],
    ["¿Para qué sirve la coenzima Q10?", ["Es un antioxidante que tu cuerpo ya produce. En un ensayo de 12 semanas dejó la piel más suave y con menos arrugas visibles que el placebo. Lee ", guide("coenzima-q10-para-la-piel", "coenzima Q10 para la piel"), "."]],
    ["¿Puedo tomarlas junto a Hair & Nails Forte?", ["Las dos contienen biotina. Antes de combinarlas, revisa las cantidades con un profesional. Compara los ingredientes en ", guide("colageno-o-biotina", "colágeno o biotina"), "."]]
  ],
  "vinagre-de-manzana": [
    ["¿Sirven para bajar de peso?", ["Por sí solas no adelgazan. Acompañan un plan con buena alimentación y movimiento, y su jengibre y su vinagre se han estudiado por el hambre y la glucosa después de comer. Mira ", guide("vinagre-de-manzana-para-bajar-de-peso", "qué esperar del vinagre de manzana y el peso"), "."]],
    ["¿Sirven para la inflamación?", ["Llevan jengibre, y con sus extractos bajaron los marcadores de inflamación en una revisión de 29 ensayos. Es un apoyo para tu rutina y no reemplaza un tratamiento. Mira ", guide("vinagre-de-manzana-en-gomitas", "jengibre e inflamación"), "."]],
    ["¿Es mejor tomarlas en ayunas?", ["Puedes tomar 2 en ayunas o 1 después de la comida. Elige lo que te resulte más fácil de mantener. Más detalles en ", guide("vinagre-de-manzana-en-gomitas", "vinagre de manzana en gomitas"), "."]],
    ["¿Ayudan con la hinchazón?", ["Llevan jengibre, que en un ensayo con 126 personas, junto con alcachofa, redujo la llenura y la hinchazón más que el placebo. Mira ", guide("hinchazon-abdominal", "qué puedes hacer con la hinchazón"), "."]]
  ],
  "sleep-vitamins": [
    ["¿Cuánto antes de dormir se toman?", ["Antes de acostarte, con la luz baja y el celular lejos. Después de tomarlas no conduzcas. Lee ", guide("melatonina-en-gomitas", "cómo tomar la melatonina"), "."]],
    ["¿Es mejor la melatonina o el magnesio?", ["Para dormirte antes, la melatonina es la que tiene más estudios. Sleep Vitamins no contiene magnesio. Compara los dos en ", guide("magnesio-o-melatonina-para-dormir", "magnesio o melatonina para dormir"), "."]],
    ["¿Qué más puedo hacer para dormir mejor?", ["Un horario fijo, el cuarto oscuro y menos café en la tarde. Aquí tienes ", guide("como-dormir-mejor", "hábitos para dormir mejor"), "."]]
  ],
  "sexual-booster-women": [
    ["¿Para qué sirven la maca y la damiana?", ["Para acompañar el deseo y la energía. La maca mejoró la vida íntima de mujeres en la menopausia en un ensayo pequeño, y la damiana es un tónico tradicional. Lo que se ha estudiado está en ", guide("maca-en-gomitas", "gomitas de maca"), "."]],
    ["¿Por qué baja la libido femenina?", ["El cansancio, el estrés, las hormonas, algunos medicamentos y la relación influyen. La fórmula lleva ashwagandha, que en un ensayo con 80 mujeres mejoró el deseo más que el placebo. Lee ", guide("libido-femenina", "libido femenina: causas y qué ayuda"), "."]]
  ],
  "sexual-booster-men": [
    ["¿Para qué sirve el fenogreco en el hombre?", ["Para acompañar el deseo. En un ensayo de 12 semanas con 120 hombres sanos, su extracto mejoró la función sexual frente al placebo. Te contamos más en ", guide("fenogreco-para-hombres", "fenogreco para hombres"), "."]],
    ["¿Aumentan la testosterona?", ["El zinc contribuye al mantenimiento de niveles normales de testosterona. La fórmula también incluye fenogreco, L-arginina y maca. Lee más sobre la ", guide("maca-en-gomitas", "maca para hombres"), "."]]
  ],
  "anti-stress": [
    ["¿La melisa es lo mismo que el toronjil?", ["Sí, es la misma planta de las aguas aromáticas. En los estudios dio más calma y mejor sueño que el placebo. Mira ", guide("toronjil-para-los-nervios", "para qué sirve el toronjil"), "."]],
    ["¿Sirven para bajar el cortisol?", ["Se han observado cambios en los niveles de cortisol en estudios con extractos de ashwagandha. Si te preocupa una alteración hormonal, consulta con un médico. Más en ", guide("cortisol-y-estres", "cortisol y estrés"), "."]],
    ["¿Dan sueño o dan energía?", ["Depende de cada persona. La ashwagandha puede relajar y el ginseng, tomado tarde, puede quitar el sueño, así que mejor de día. Más en ", guide("ginseng-para-que-sirve", "ginseng: para qué sirve"), "."]]
  ]
});
