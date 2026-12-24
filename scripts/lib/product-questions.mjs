// Preguntas propias de cada fórmula: lo que se busca de su ingrediente antes de comprar.
// Se publican visibles en la ficha y en su FAQPage. Cada respuesta es corta, dice lo mismo
// que la guía que enlaza (allí están las fuentes) y nunca lleva un precio ni una promesa.
const guide = (slug, text) => Object.freeze({ slug, text });

export const PRODUCT_QUESTIONS = Object.freeze({
  "hair-nails-forte": [
    ["¿Sirven para la caída del cabello?", ["Llevan biotina, zinc y vitamina D, nutrientes que el cabello nota cuando faltan, y ashwagandha, que en un ensayo de 75 días mejoró su densidad más que el placebo. La caída tiene muchas causas, así que mira también ", guide("vitaminas-para-la-caida-del-cabello", "vitaminas para la caída del cabello"), "."]],
    ["¿Sirven para las uñas quebradizas?", ["Llevan biotina, la vitamina más estudiada en uñas frágiles: en un estudio sin placebo, 41 de las 45 personas evaluadas las tuvieron más firmes. El zinc contribuye a su mantenimiento normal. Mira también ", guide("unas-quebradizas", "qué cuidados ayudan a las uñas quebradizas"), "."]],
    ["¿Qué diferencia hay entre biotina y colágeno?", ["La biotina se asocia al cabello y las uñas, y el colágeno a la piel. Te ayudamos a elegir en ", guide("colageno-o-biotina", "colágeno o biotina"), "."]]
  ],
  "radiant-skin": [
    ["¿Qué hace el colágeno en la piel?", ["En 26 ensayos con 1721 personas, el colágeno hidrolizado mejoró la hidratación y la elasticidad de la piel frente al placebo. Los resultados varían de una persona a otra. Más en ", guide("colageno-en-gomitas", "colágeno en gomitas"), "."]],
    ["¿Para qué sirve la coenzima Q10?", ["Es un antioxidante que tu cuerpo ya produce. En un ensayo de 12 semanas dejó la piel más suave y con menos arrugas visibles que el placebo. Lee ", guide("coenzima-q10-para-la-piel", "coenzima Q10 para la piel"), "."]],
    ["¿Puedo tomarlas junto a Hair & Nails Forte?", ["Sí, las dos después de comer. Ambas llevan biotina, así que no sumes otro complemento que la tenga. Compáralas en ", guide("colageno-o-biotina", "colágeno o biotina"), "."]]
  ],
  "vinagre-de-manzana": [
    ["¿Sirven para bajar de peso?", ["Acompañan tu plan: el jengibre se ha estudiado por el hambre y el vinagre por la subida de azúcar después de comer. Por sí solas no adelgazan. Te contamos ", guide("vinagre-de-manzana-para-bajar-de-peso", "qué esperar del vinagre de manzana y el peso"), "."]],
    ["¿Sirven para la inflamación?", ["Llevan jengibre, que en 29 ensayos clínicos bajó marcadores de inflamación en la sangre, como la proteína C reactiva. Son un apoyo diario, no un tratamiento. Lo explicamos en ", guide("vinagre-de-manzana-en-gomitas", "jengibre e inflamación"), "."]],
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
    ["¿Aumentan la testosterona?", ["No está demostrado y no lo prometemos. La fórmula acompaña tu energía con maca, fenogreco, zinc y L-arginina. Más sobre la ", guide("maca-en-gomitas", "maca para hombres"), "."]]
  ],
  "anti-stress": [
    ["¿La melisa es lo mismo que el toronjil?", ["Sí, es la misma planta de las aguas aromáticas. En los estudios dio más calma y mejor sueño que el placebo. Mira ", guide("toronjil-para-los-nervios", "para qué sirve el toronjil"), "."]],
    ["¿Sirven para bajar el cortisol?", ["Llevan ashwagandha, y 23 ensayos con sus extractos midieron menos cortisol que con placebo. No son un tratamiento para el cortisol alto. Lo explicamos en ", guide("cortisol-y-estres", "cortisol y estrés"), "."]],
    ["¿Dan sueño o dan energía?", ["Depende de cada persona. La ashwagandha puede relajar y el ginseng, tomado tarde, puede quitar el sueño, así que mejor de día. Más en ", guide("ginseng-para-que-sirve", "ginseng: para qué sirve"), "."]]
  ]
});
