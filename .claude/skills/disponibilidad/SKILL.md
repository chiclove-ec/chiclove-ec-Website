---
name: disponibilidad
description: Marcar un producto de Chic&Love como agotado o repuesto y publicarlo. Úsala cuando el dueño diga que un producto se acabó, no hay, se demoró la importación, ya llegó o volvió, o cuando pregunte qué está agotado.
---

# Agotado o repuesto

Lee [`docs/disponibilidad.md`](../../../docs/disponibilidad.md) y sigue sus pasos; aquí va el resumen.

1. Rama nueva desde `origin/main` actualizado.
2. `npm run stock agotar <producto>` o `npm run stock reponer <producto>` (`npm run stock` a secas dice
   cómo está todo). Regenera las páginas y sube el token: no hace falta nada más.
3. `npm run check` en verde.
4. Commit con todo lo cambiado, PR y fusionar con los checks en verde. El aviso del dueño es el
   permiso para publicar, solo para los productos que nombró.
5. Comprobar `catalog.json` y la ficha en <https://chiclove-ec.com>.
6. Contarle qué cambió y qué sigue agotado. Si se repuso, recordarle responder en WhatsApp a quienes
   pidieron aviso.

Si el nombre encaja con dos productos («Sexual Booster»), pregunta cuál. No prometas fechas de llegada
ni deduzcas la falta de existencias: solo cuenta lo que diga el dueño.
