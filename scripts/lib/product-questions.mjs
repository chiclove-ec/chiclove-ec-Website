// Preguntas propias de cada fórmula: lo que se busca de su ingrediente antes de comprar.
// Se publican visibles en la ficha y en su FAQPage. Cada respuesta es corta, dice lo mismo
// que la guía que enlaza (allí están las fuentes) y nunca lleva un precio ni una promesa.
const guide = (slug, text) => Object.freeze({ slug, text });

export const PRODUCT_QUESTIONS = Object.freeze({
  "hair-nails-forte": [
    ["¿Sirven para la caída del cabello?", ["La biotina y el zinc contribuyen al mantenimiento normal del cabello. La caída tiene muchas causas y conviene encontrar la tuya: empieza por ", guide("vitaminas-para-la-caida-del-cabello", "vitaminas para la caída del cabello"), "."]],
    ["¿Sirven para las uñas quebradizas?", ["Llevan biotina, estudiada en uñas frágiles, y zinc, que contribuye al mantenimiento normal de las uñas. Mira también ", guide("unas-quebradizas", "qué cuidados ayudan a las uñas quebradizas"), "."]],
    ["¿Qué diferencia hay entre biotina y colágeno?", ["La biotina se asocia al cabello y las uñas, y el colágeno a la piel. Te ayudamos a elegir en ", guide("colageno-o-biotina", "colágeno o biotina"), "."]]
  ],
  "radiant-skin": [
    ["¿Qué hace el colágeno en la piel?", ["Los estudios con colágeno hidrolizado observaron sobre todo mejoras en la hidratación y la elasticidad. Los resultados varían y lo explicamos en ", guide("colageno-en-gomitas", "colágeno en gomitas"), "."]],
    ["¿Para qué sirve la coenzima Q10?", ["Es un antioxidante que tu cuerpo produce y que participa en la energía de las células. Lee ", guide("coenzima-q10-para-la-piel", "coenzima Q10 para la piel"), "."]],
    ["¿Puedo tomarlas junto a Hair & Nails Forte?", ["Sí, las dos después de comer. Ambas llevan biotina, así que no sumes otro complemento que la tenga. Compáralas en ", guide("colageno-o-biotina", "colágeno o biotina"), "."]]
  ],
  "vinagre-de-manzana": [
    ["¿Sirven para bajar de peso?", ["No adelgazan por sí solas. Acompañan una alimentación equilibrada y el movimiento diario: te contamos ", guide("vinagre-de-manzana-para-bajar-de-peso", "qué esperar del vinagre de manzana y el peso"), "."]],
    ["¿Es mejor tomarlas en ayunas?", ["Puedes tomar 2 en ayunas o 1 después de la comida. Elige lo que te resulte más fácil de mantener. Más detalles en ", guide("vinagre-de-manzana-en-gomitas", "vinagre de manzana en gomitas"), "."]],
    ["¿Ayudan con la hinchazón?", ["El jengibre y el vinagre de manzana se usan por tradición para acompañar la digestión. La hinchazón suele depender de qué comes y con qué prisa: mira ", guide("hinchazon-abdominal", "qué puedes hacer con la hinchazón"), "."]]
  ],
  "sleep-vitamins": [
    ["¿Cuánto antes de dormir se toman?", ["Antes de acostarte, con la luz baja y el celular lejos. Después de tomarlas no conduzcas. Lee ", guide("melatonina-en-gomitas", "cómo tomar la melatonina"), "."]],
    ["¿Es mejor la melatonina o el magnesio?", ["La melatonina ayuda a dormirte antes. Sleep Vitamins no contiene magnesio. Compara los dos en ", guide("magnesio-o-melatonina-para-dormir", "magnesio o melatonina para dormir"), "."]],
    ["¿Qué más puedo hacer para dormir mejor?", ["Un horario fijo, el cuarto oscuro y menos café en la tarde. Aquí tienes ", guide("como-dormir-mejor", "hábitos para dormir mejor"), "."]]
  ],
  "sexual-booster-women": [
    ["¿Para qué sirven la maca y la damiana?", ["Son plantas que se usan tradicionalmente como apoyo de la libido y como tónico. Lo que se ha estudiado está en ", guide("maca-en-gomitas", "gomitas de maca"), "."]],
    ["¿Por qué baja la libido femenina?", ["El cansancio, el estrés, las hormonas, algunos medicamentos y la relación influyen. Lee ", guide("libido-femenina", "libido femenina: causas y qué ayuda"), "."]]
  ],
  "sexual-booster-men": [
    ["¿Para qué sirve el fenogreco en el hombre?", ["Se usa tradicionalmente como apoyo de la vitalidad masculina. Te contamos lo que se ha estudiado en ", guide("fenogreco-para-hombres", "fenogreco para hombres"), "."]],
    ["¿Aumentan la testosterona?", ["No está demostrado y no lo prometemos. La fórmula acompaña tu energía con maca, fenogreco, zinc y L-arginina. Más sobre la ", guide("maca-en-gomitas", "maca para hombres"), "."]]
  ],
  "anti-stress": [
    ["¿La melisa es lo mismo que el toronjil?", ["Sí, es la misma planta de las aguas aromáticas. Mira ", guide("toronjil-para-los-nervios", "para qué sirve el toronjil"), "."]],
    ["¿Sirven para bajar el cortisol?", ["No son un tratamiento para el cortisol alto. La ashwagandha se ha estudiado en periodos de estrés: lo explicamos en ", guide("cortisol-y-estres", "cortisol y estrés"), "."]],
    ["¿Dan sueño o dan energía?", ["Depende de cada persona. La ashwagandha puede relajar y el ginseng, tomado tarde, puede quitar el sueño, así que mejor de día. Más en ", guide("ginseng-para-que-sirve", "ginseng: para qué sirve"), "."]]
  ]
});
