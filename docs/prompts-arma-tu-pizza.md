# Fotos para "Arma la tuya": prompts para generarlas con IA

## Cómo se arma la pizza en la página

La pizza se construye **por capas, todas vistas desde arriba**:

1. **Base:** una foto completa de la pizza (masa, salsa y mozzarella). Una por salsa: tradicional, pesto y blanca (la picante se quitó).
2. **Ingredientes:** **piezas sueltas** (una rodaja de pepperoni, una hoja de albahaca…), con 3 variantes de cada una. El código las reparte sobre la pizza con rotación, tamaño realista y una sombra suave, y las hace caer una por una al elegirlas.

¿Por qué piezas sueltas y no una capa completa por ingrediente? Porque la IA no puede dibujar una capa transparente que calce exacto encima de otra foto. Con piezas sueltas el código controla dónde cae cada una, nunca se enciman de forma rara, y sirven para cualquier combinación de ingredientes.

## Reglas para TODAS las imágenes (lo más importante)

- **Cámara cenital:** tomada exactamente desde arriba, a 90°. Si una sale en ángulo, no sirve.
- **Misma luz en todas:** luz cálida y suave desde arriba a la izquierda.
- **Fondo:** si tu herramienta exporta **PNG con fondo transparente** (por ejemplo, ChatGPT con "fondo transparente"), úsalo. Si no, pide **fondo azul cobalto liso (#1E5BFF)**: ningún ingrediente es azul, así que yo lo recorto limpio. No uses fondo blanco (se confunde con la mozzarella) ni verde (con la albahaca y el pimiento).
- **Sin** plato, tabla, cubiertos, manos, texto ni marcas de agua.
- **Formato:** cuadrado 1:1, idealmente 2048×2048 px o más.

## Bloque de estilo (pégalo al inicio de cada prompt)

```
Ultra-realistic overhead food photography, shot from directly above at exactly 90 degrees (perfect top-down flat lay). Soft warm natural light from the top-left, gentle soft shadow. Sharp focus, high detail, appetizing, professional restaurant photography. Isolated on a solid flat cobalt blue background (#1E5BFF), no gradient, no texture. No plate, no wooden board, no cutlery, no hands, no text, no watermark. Square 1:1 composition, subject centered.
```

> Si tu herramienta exporta transparencia, cambia la frase del fondo por: `Transparent background, PNG with alpha channel.`

---

## 1. Bases (3 imágenes) · listas: tradicional, pesto y blanca

**Truco para que las 3 queden idénticas:** genera primero la base tradicional. Las otras tres **no las generes desde cero**: edita esa misma imagen (función "editar" o "imagen a imagen") pidiendo que cambie solo la salsa. Así la masa, la forma y el tamaño quedan iguales.

### base-tradicional.png (genérala primero)
```
[BLOQUE DE ESTILO] A whole round Neapolitan pizza Margherita base fresh out of a wood-fired oven, perfectly circular, filling about 88% of the frame. Puffy, airy cornicione crust with leopard-spotted charred blisters. Bright red San Marzano tomato sauce spread evenly, with irregular patches of melted fresh mozzarella and a few golden-brown spots. No toppings, no basil, no herbs: only crust, tomato sauce and mozzarella. Even surface so toppings can be placed on it.
```

### base-pesto.png (editando la tradicional)
```
Keep this exact pizza identical: same crust, same shape, same size, same position, same lighting, same background. Only replace the red tomato sauce with a vibrant green basil pesto sauce, glossy, with the same melted mozzarella patches on top.
```

### base-blanca.png (editando la tradicional)
```
Keep this exact pizza identical: same crust, same shape, same size, same position, same lighting, same background. Only replace the red tomato sauce with a creamy white garlic cream sauce (pizza bianca), lightly golden in spots, with the same melted mozzarella patches.
```

### Masas (opcional: 2 imágenes más)
Para mostrar la masa integral y la sin gluten tienes dos opciones:
- **Sin imágenes extra:** aclaro u oscurezco el borde de la base con un filtro. Es rápido, pero se nota menos.
- **Con imágenes:** edita `base-tradicional.png`:
  - `base-tradicional-integral.png` → `Keep everything identical. Only change the crust to a whole wheat dough: darker golden-brown with visible bran flecks.`
  - `base-tradicional-singluten.png` → `Keep everything identical. Only change the crust to a gluten-free crust: flatter, paler golden, finer and more even texture.`

---

## 2. Ingredientes (8 ingredientes × 3 variantes = 24 imágenes)

Usa esta plantilla y cambia solo la descripción. Pide **una sola pieza por imagen**, grande y centrada. El tamaño real lo ajusto en el código.

```
[BLOQUE DE ESTILO] A single [DESCRIPCIÓN], baked as a pizza topping, isolated, centered, filling about 70% of the frame. Only one piece, nothing else in the image.
```

Genera cada ingrediente 3 veces (o pide variantes) para que no se vean todas las piezas iguales.

| Archivo | Descripción para la plantilla |
|---|---|
| `pepperoni-1.png` … `-3` | `round slice of cured pepperoni, slightly cupped from the oven heat, crispy darkened edges, a little glistening red oil` |
| `jamon-1.png` … `-3` | `torn piece of thin cooked ham, soft pink with natural folds and slightly glossy surface` |
| `champinon-1.png` … `-3` | `thin slice of white button mushroom showing the cap and stem silhouette, lightly roasted golden edges` |
| `pimiento-1.png` … `-3` | `thin curved strip of roasted green bell pepper with a few charred blisters` |
| `aceituna-1.png` … `-3` | `ring of sliced black olive, glossy, slightly wrinkled` |
| `cebolla-1.png` … `-3` | `thin half-ring of red onion, translucent from baking, purple edges` |
| `queso-1.png` … `-3` | `torn piece of fresh mozzarella melted and bubbling, with golden-brown blistered spots` |
| `albahaca-1.png` … `-3` | `fresh basil leaf, vivid green, glossy, very slightly wilted from the heat` |

---

## Qué hacer cuando las tengas

1. Ponlas en una carpeta (por ejemplo, `public/arma/`) con los nombres de arriba.
2. Avísame. Yo recorto los fondos azules, las optimizo a WebP y reemplazo la pizza 3D de "Arma la tuya" por la versión con fotos: la base cambia según la salsa y los ingredientes caen pieza por pieza.

**Revisa antes de pasármelas:** que todas sean cenitales, que la luz venga del mismo lado y que el borde de la pizza no esté cortado.
