# Reel animado: «El embudo que vende» (TOFU · MOFU · BOFU)

**Estado:** borrador v3 para discutir · **Formato:** 1080×1920 (9:16), 30 fps · **Duración:** 60 s
**Objetivo del reel:** explicar en un minuto las etapas del recorrido del cliente y qué contenido va en cada una, y cerrar con zerøbull como la agencia que lo arma.
**Público:** dueños de pymes que publican contenido pero no ven ventas.

---

## 1. Sistema visual

### Paleta (tokens de `src/styles/tokens.css`)

| Uso | Token | Hex |
|---|---|---|
| Fondo base, intro y cierre | `--bg` | `#0b0b0b` |
| TOFU (descubrimiento) | `--orange` | `#ec6342` |
| MOFU (consideración) | `--cream` | `#fcf1de` |
| BOFU (decisión) | `--lime` | `#ddfe52` |
| Fidelización (bonus) | `--peach` | `#f8cdb9` |
| Superficies secundarias | `--sand` / `--surface` | `#f3dfc0` / `#1c1b1a` |
| Tinta sobre fondos claros | `--night` | `#111111` |

Regla de contraste: sobre negro, todo es crema, naranja o lima. Sobre naranja, crema o lima, todo es `#111111`. Nunca naranja sobre lima ni lima sobre crema. Cada etapa tiene **un** color de fondo sólido a pantalla completa: el cambio de color es la señal de que cambiamos de etapa.

### Tipografía
- Títulos: Archivo Black, `font-stretch: 112%`, mayúsculas solo en las etiquetas TOFU/MOFU/BOFU. Tamaño 120–160 px.
- Textos de apoyo: Archivo 700, 52–60 px, máximo 6 palabras por línea.
- Métricas y etiquetas pequeñas: JetBrains Mono 36 px.
- Stickers: píldora (`border-radius: 999px`), Archivo Black 44 px, rotación de −6° a 6°, como en el hero del sitio.

### Ilustración: entre cel shading y recortes de papel
- **Sin líneas.** Ningún contorno ni trazo: todo es una forma rellena. Lo que normalmente sería una línea (una fórmula, una flecha, un marco de lentes, una boca) se construye como una **pieza recortada** con grosor propio.
- **Cel shading de dos tonos:** cada pieza tiene su color base y **una sola** forma de sombra de borde duro, del mismo matiz y más oscura (por ejemplo, naranja `#ec6342` con sombra `#d9502f`; crema `#fcf1de` con sombra `#f3dfc0`; negro `#1c1b1a` con sombra `#0b0b0b`). Sin degradados ni difuminados. La luz viene siempre de arriba a la izquierda. En piezas clave (cabeza, moneda, lentes) se suma un brillo plano: una forma pequeña del tono más claro.
- **Capas de papel:** las piezas se apilan como cartulinas recortadas. Cada capa proyecta sobre la de abajo una **sombra dura y desplazada** (6–10 px abajo a la derecha, sin desenfoque, negro al 25 %), que da el grosor del papel. Al moverse una pieza, su sombra se separa un poco más (hasta 16 px) y vuelve al aterrizar.
- **Bordes de tijera:** contornos de las piezas levemente irregulares y esquinas no perfectamente simétricas, como cortadas a mano.
- Esquinas redondeadas con los radios del sistema (22, 32, 48 px).
- Personas: «clientes» representados como **círculos-cabeza con torso en forma de píldora**, sin rasgos faciales salvo dos puntos de ojos. Colores alternados crema, arena y durazno.
- Zero (la mascota): versión plana, solo la cabeza en silueta negra con cuernos color arena (`#f3dfc0`), lentes naranjas rectangulares y aro dorado plano (`#e0b24a`, único color fuera del sistema). Sin cuerpo. Aparece solo al inicio y en el cierre. *(Ver pregunta abierta 3.)*

### Textura de papel
- Cada pieza lleva su propio grano, así el fondo y las figuras se leen como papeles distintos.
- Capa superior multiplicada al 6–8 %: grano de papel generado con `feTurbulence` (baseFrequency 0.9, 2 octavas), estática para que no «hierva».
- Una segunda capa de fibra (turbulencia baja, 0.02) al 3 % para dar irregularidad de cartulina.
- Bordes de las formas grandes (bandas del embudo, tarjetas) con un `feDisplacementMap` sutil (escala 2–3 px) para un aspecto de papel recortado. El texto queda nítido, sin desplazamiento.

### Movimiento
- Curva por defecto: **easeInOutCubic**. Entradas 450–600 ms, salidas 350–450 ms.
- Elementos en grupo entran escalonados cada 80 ms.
- Stickers: entran con escala 0 → 1.08 → 1 (easeInOutBack suave, overshoot 1.2) y quedan oscilando ±2° en bucle de 3 s.
- Transiciones entre etapas: **zoom a través de la banda**. La cámara entra en la banda del embudo de esa etapa hasta que su color llena la pantalla (700 ms, easeInOutCubic).
- Toda pantalla de texto se sostiene al menos 1,5 s después de entrar completa, para que alcance a leerse.

### Audio (propuesta)
- Música: base rítmica de 110 BPM, sin voces. Los cortes de etapa caen en el compás.
- SFX: «pop» de papel en cada sticker, «swoosh» en cada zoom, campanita en la venta.
- Voz en off opcional (ver pregunta abierta 2). El guion funciona solo con texto en pantalla.

---

## 2. Guion escena por escena

### Escena 0A · Hook, parte 1: contenido útil, pocas vistas (0:00 – 0:04,5)
**Fondo:** negro `#0b0b0b`.

**Ilustración: «el científico y la pizarra»**
- **El científico** (personaje protagonista de todo el reel): cabeza redonda durazno, pelo crema alborotado en tres picos hacia arriba, lentes redondos (dos aros negros recortados como piezas de papel, con un brillo plano crema), bata crema en forma de trapecio con un bolsillo y un lápiz naranja, pantalón `#1c1b1a`. Boca: una pieza pequeña en forma de medialuna, tono durazno oscuro. Dos puntos de ojos detrás de los lentes. Sombra cel bajo el pelo y a la derecha de la cabeza y de la bata.
- **La pizarra:** cartulina `#1c1b1a` montada sobre otra cartulina arena más grande que hace de marco, radio 22 px, ocupa los dos tercios superiores. Dentro, todo son **piezas de papel crema pegadas**, sin trazos: símbolos de una fórmula larga recortados uno a uno (fracciones, una integral, letras griegas), un átomo hecho con tres aros recortados cruzados y un núcleo naranja, un gráfico con dos tiras como ejes y una cinta curva lima, y flechas recortadas que conectan todo.
- En la esquina inferior derecha, un **contador de vistas** estilo interfaz de reel: ícono de ojo plano + número en JetBrains Mono.

**Animación:**
1. 0:00 — El científico ya está frente a la pizarra con un puntero (tira de papel naranja). Los símbolos de la fórmula se van **pegando** en la pizarra de izquierda a derecha: cada pieza cae desde 20 px con su sombra separada y se asienta (stagger 60 ms, 1,2 s en total) mientras el puntero la sigue.
2. 0:00,4 — Entra el texto arriba, línea por línea: **«Publicas contenido muy útil y completo…»**
3. 0:02 — El diagrama de átomo gira lento; aparecen dos flechas más y un «∴». La pizarra queda saturada de información.
4. 0:02,8 — El contador sube con esfuerzo: 0 → 1 → 2 → **3**, se detiene y tiembla (±6 px, 80 ms). Entra la segunda línea en naranja: **«…pero tienes pocas vistas.»**
5. 0:03,8 — El científico se gira hacia la cámara y deja caer los hombros (la bata baja 12 px, easeInOutCubic). Una bola de pasto seco plana (círculo arena con recortes curvos en arena oscura) cruza por delante.

**Texto en pantalla:** «Publicas contenido muy útil y completo… / …pero tienes pocas vistas.»
**Contador:** `3 vistas`

---

### Escena 0B · Hook, parte 2: contenido divertido, cero compras (0:04,5 – 0:09)
**Transición:** la pizarra gira sobre su eje vertical como una tarjeta (flip, 500 ms) y el fondo cambia a naranja `#ec6342`. Tinta `#111111`.

**Ilustración: «el científico y los gatitos»**
- El mismo científico, ahora al centro, bailando: brazos en diagonal que alternan arriba y abajo, caderas que se desplazan de lado a lado, la bata se balancea con retraso (follow-through de 80 ms).
- **Dos gatitos**, uno a cada lado, de pie en dos patas y bailando en espejo: cuerpo en forma de píldora, orejas triangulares, cola curva que se mueve a contratiempo. El izquierdo es negro con ojos lima; el derecho es crema con ojos negros.
- Detrás, tres notas musicales planas (lima y crema) que flotan hacia arriba y un disco crema grande como foco de escenario.
- Abajo a la derecha, el mismo contador de vistas; a su lado, un segundo contador con ícono de **carrito**.

**Animación:**
1. 0:04,5 — Baile en loop de 8 cuadros clave sincronizado al compás (110 BPM): científico y gatitos cambian de pose en cada tiempo, con interpolación easeInOut entre poses.
2. 0:05 — Texto: **«O publicas solo contenido divertido…»**
3. 0:06 — El contador de vistas se dispara: 3 → **5.000** en 800 ms, con un pequeño salto de escala al llegar. Salen corazones planos desde el contador.
4. 0:07,3 — El contador del carrito aparece, intenta subir, y se queda en **0**. Tiembla. El baile se congela medio segundo: el científico y los dos gatitos miran el carrito al mismo tiempo (giro de cabeza, 200 ms).
5. 0:08 — Texto en negro sobre píldora crema: **«…y sigues con 0 compras.»**

**Texto en pantalla:** «O publicas solo contenido divertido… / …y sigues con 0 compras.»
**Contadores:** `5.000 vistas` · `0 compras`

---

### Escena 1 · El diagnóstico y las etapas del journey (0:09 – 0:17)
**Transición:** el fondo naranja se contrae hasta convertirse en la banda superior del embudo. El fondo vuelve a negro. El científico y los gatitos quedan pequeños abajo a la izquierda, mirando hacia arriba.

**Texto de entrada (0:09 – 0:11,5):** **«Te falta conocer las etapas del customer journey…»** y, debajo, en crema apagado: «…y el contenido para cada una.» «customer journey» va resaltado con un rectángulo lima detrás que crece de izquierda a derecha en 300 ms (como el `.hl` del sitio).

**Ilustración (0:11,5 – 0:17):** embudo formado por **3 bandas trapezoidales apiladas** con 24 px de aire entre ellas y radio de 32 px:
- Banda superior, la más ancha (920 px): naranja, texto **TOFU**, etiqueta lateral «descubrimiento».
- Banda media (700 px): crema, texto **MOFU**, etiqueta lateral «consideración».
- Banda inferior (480 px): lima, texto **BOFU**, etiqueta lateral «decisión».
- Debajo, un pico corto en forma de tubo (`#1c1b1a`).

**Animación:**
1. 0:11,5 — Las bandas media e inferior caen bajo la naranja (stagger 150 ms) y aterrizan con un pequeño aplastamiento (escala Y 0.94 → 1, 200 ms).
2. 0:12,5 — Las etiquetas laterales se escriben letra por letra.
3. 0:13,2 — **Lluvia de clientes:** caen 24 personitas planas en la boca del embudo. En cada banda, una parte sale despedida hacia los lados: entran 24, pasan 10 por MOFU, pasan 3 por BOFU. Por el pico sale **una**, que se convierte (morph) en una moneda lima con «$».
4. 0:15 — Texto puente, arriba: **«Cada tipo de contenido acompaña a tus clientes en una etapa distinta.»** Tres personitas quedan detenidas, una dentro de cada banda, y cada una pulsa una vez en orden (TOFU, MOFU, BOFU).

---

### Escena 2 · TOFU: descubrimiento (0:17 – 0:28)
**Transición de entrada:** zoom hacia la banda naranja hasta llenar la pantalla. El fondo pasa a ser naranja `#ec6342` y la tinta, `#111111`.

**Encabezado (arriba, fijo toda la escena):**
- Píldora negra con texto crema: **TOFU · 01**
- Título: **«No te conocen.»**
- Bajada: «Tu objetivo: que te vean.»

**Ilustración central (0:18 – 0:23): «el pulgar que deja de scrollear»**
- Teléfono plano negro (420×820 px) con el feed subiendo rápido (tarjetas grises borrosas en tono `#1c1b1a` sobre `#2a2826`).
- Una mano plana (silueta crema, solo pulgar e índice, estilo recortado) desliza hacia arriba en loop.
- 0:20 — El feed frena en seco (easeInOutCubic, 400 ms) en una tarjeta **lima**: es el reel del **científico bailando con los gatitos** (versión miniatura del loop de la escena 0B) con un ícono de play. La mano se detiene.
- Sobre la tarjeta aparece un ojo plano (almendra crema con pupila negra) que parpadea, y un contador mono: «vistas 0 → 5.000» que sube en 900 ms. Sello lima girado: «aquí sí va lo divertido».

**Stickers de contenido (0:23 – 0:26,5), entran alrededor del teléfono, escalonados:**
1. Lima: «Reels y TikToks» (con un ícono de play)
2. Crema: «Tips y educación»
3. Negro con texto crema: «Tendencias y humor»
4. Durazno: «Ads de alcance»

**Pie de escena (0:26,5):** fila mono en negro: `mide: alcance · vistas · seguidores nuevos`

**Nota de guion:** aquí se resuelve la mitad del hook. El contenido divertido no estaba mal: es contenido de descubrimiento. El problema era que no había nada después.

---

### Escena 3 · MOFU: consideración (0:28 – 0:39)
**Transición:** la personita que miraba el reel «cae» hacia abajo atravesando el piso. La cámara la sigue con un paneo vertical (600 ms) y el fondo pasa a crema `#fcf1de`. Tinta `#111111`; acentos en naranja.

**Encabezado:**
- Píldora naranja con texto negro: **MOFU · 02**
- Título: **«Te conocen.»**
- Bajada: «Ahora tienen que confiar en ti.»

**Ilustración central (0:29 – 0:35): «la lupa y la pizarra»**
- Una personita plana (cabeza durazno, torso arena) sostiene una lupa grande (aro negro grueso, vidrio lima al 100 %, sin transparencias).
- Frente a ella, un **carrusel** de 3 tarjetas cuadradas (crema más oscura `#f3dfc0`, radio 22 px) que se deslizan de derecha a izquierda una por una (500 ms cada una). Cada tarjeta tiene un dibujo simple:
  1. **La pizarra del científico** en miniatura (la de la escena 0A), ahora ordenada en 3 pasos numerados: «Te lo explico paso a paso»
  2. Una balanza con dos platos, uno más bajo: «Esto vs. aquello»
  3. Una cámara de cine plana: «Detrás de cámaras»
- La lupa sigue a cada tarjeta y al pasar sobre ella el contenido se agranda dentro del vidrio.
- Sobre la primera tarjeta, el contador que antes marcaba «3 vistas» ahora muestra un ícono de marcador y «guardado ×240».
- 0:33,5 — Aparece una burbuja de chat plana (rectángulo negro, radio 22 px, cola abajo a la izquierda) con texto crema: «¿Tienes un curso?». Responde una burbuja naranja: «¡Te explico!». Las burbujas son genéricas, sin logos de ninguna app.

**Stickers de contenido (0:35 – 0:38):**
1. Naranja: «Carruseles educativos»
2. Negro: «Detrás de cámaras»
3. Lima: «Comparativas»
4. Arena: «Guías y lives»

**Pie de escena:** `mide: guardados · compartidos · mensajes`

**Nota de guion:** se resuelve la otra mitad del hook. El contenido útil y completo tampoco estaba mal: es contenido de consideración, para quien ya te conoce.

---

### Escena 4 · BOFU: decisión (0:39 – 0:50)
**Transición:** la burbuja naranja de chat crece hasta llenar la pantalla y cambia de color a lima `#ddfe52` (morph de forma y de color, 700 ms).

**Encabezado:**
- Píldora negra con texto lima: **BOFU · 03**
- Título: **«Ya confían.»**
- Bajada: «Dales el último empujón.»

**Ilustración central (0:40 – 0:46): «la prueba y el botón»**
- **Tarjeta de testimonio** (negra, radio 32 px): círculo-avatar durazno, 5 estrellas recortadas que se pegan en naranja una por una (stagger 100 ms), y una línea de texto crema: «Por fin entendí física.»
- 0:42 — A la derecha, un **antes/después**: rectángulo dividido en dos por una tira de papel crema vertical que barre de izquierda a derecha (900 ms). Lado «antes»: forma gris apagada. Lado «después»: la misma forma en naranja brillante.
- 0:43,5 — Debajo, una **etiqueta de precio** plana (forma de etiqueta colgante, color crema) a la que le cae un sello circular naranja girado −12°: «−15 % solo hoy». El sello entra con escala 1.4 → 1 y un pequeño temblor.
- 0:44,5 — Un botón negro en forma de píldora: **«Inscríbete hoy»**. Un cursor-mano plano lo presiona (el botón baja 6 px y pasa a `#d9502f`). Suena la campanita y la moneda «$» de la escena 1 salta desde el botón. El contador del carrito de la escena 0B reaparece y pasa de **0 → 1 → 12**. El científico y los gatitos celebran con los brazos arriba en una esquina.

**Stickers de contenido (0:46 – 0:49):**
1. Negro: «Testimonios y casos»
2. Naranja: «Antes y después»
3. Crema: «Demo o prueba»
4. Durazno: «Oferta con plazo»
5. Negro: «Remarketing»

**Pie de escena:** `mide: ventas · agendas · costo por resultado`

---

### Escena 5 · Bonus: el embudo se vuelve un ciclo (0:50 – 0:55)
**Transición:** la cámara se aleja (zoom out, 700 ms) y vuelve a mostrar el embudo completo sobre fondo negro.

**Ilustración:**
- Debajo del pico del embudo aparecen dos íconos planos sobre círculos durazno: un **corazón** («fideliza») y un **megáfono** («recomiendan»).
- La personita-cliente pasa por el corazón (el corazón late una vez, escala 1 → 1.15 → 1) y luego toma el megáfono.
- Del megáfono sale una flecha curva gruesa recortada en papel naranja (cinta de 28 px con punta triangular y sombra cel en el borde interior) que se despliega con una máscara de barrido (900 ms) rodeando el embudo por la derecha hasta volver a la boca de arriba, y de la punta caen 5 personitas nuevas al TOFU.

**Texto en pantalla:** «Y después de la venta: **cuídalos.** Un cliente feliz trae a los que siguen.»

**Nota:** aquí se cubren *Retention* y *Advocacy* de la imagen 1 sin abrir dos escenas más.

---

### Escena 6 · Cierre y CTA (0:55 – 1:00)
**Fondo:** negro.

**Ilustración y animación:**
1. 0:55 — Las tres bandas del embudo se reacomodan como tres píldoras horizontales apiladas (morph, 600 ms):
   - Naranja: **TOFU atrae**
   - Crema: **MOFU convence**
   - Lima: **BOFU cierra**
2. 0:56,8 — Las píldoras se van hacia arriba y entra la pregunta: **«¿Tu contenido cubre las 3?»**
3. 0:57,8 — Entra la cabeza plana de Zero desde abajo, con un disco naranja detrás (como en el hero del sitio). Los lentes brillan con un destello plano: un rombo crema que cruza los lentes en 300 ms.
4. 0:58,5 — Wordmark de zerøbull (crema) + botón naranja «Conversemos» + `zerobull.agency` en mono.
5. Últimos 0,5 s fijos sin movimiento, para que el reel funcione como portada al terminar.

---

## 3. Inventario de ilustraciones a construir (SVG)

| # | Ilustración | Escenas |
|---|---|---|
| 1 | Teléfono plano con feed en loop | 2 |
| 1b | Científico (poses: explica, hombros caídos, baila, celebra) | 0A, 0B, 1, 2, 4 |
| 1c | Pizarra con fórmula, átomo y gráfico (versión saturada y versión en 3 pasos) | 0A, 3 |
| 1d | Dos gatitos bailarines (negro y crema) + notas musicales | 0B, 1, 2, 4 |
| 1e | Contadores de vistas y de carrito | 0A, 0B, 2, 3, 4 |
| 2 | Embudo de 3 bandas + pico | 1, 5, 6 |
| 3 | Personita-cliente (3 variantes de color) | 1, 3, 5 |
| 4 | Moneda «$» con giro | 1, 4 |
| 5 | Mano plana que desliza y cursor-mano que presiona | 2, 4 |
| 6 | Ojo que parpadea | 2 |
| 7 | Lupa + carrusel de 3 tarjetas con mini-dibujos (checks, balanza, cámara) | 3 |
| 8 | Burbujas de chat genéricas | 3, 4 |
| 9 | Tarjeta testimonio con 5 estrellas | 4 |
| 10 | Antes/después con barrido | 4 |
| 11 | Etiqueta de precio + sello «−15 %» | 4 |
| 12 | Corazón, megáfono y flecha de ciclo | 5 |
| 13 | Cabeza plana de Zero | 6 |
| 14 | Stickers en píldora (componente reutilizable) | 2, 3, 4 |

## 4. Producción (una vez aprobado el guion)
- Escena en HTML + SVG con una línea de tiempo propia (tweening con easeInOutCubic), sin dependencias externas.
- Render cuadro por cuadro con Playwright y codificación a MP4 (H.264, 1080×1920, 30 fps) con ffmpeg. Póster en WebP para el portafolio, igual que los otros reels.
- Archivos finales: `public/assets/reels/embudo-tofu-mofu-bofu.mp4` y `-poster.webp`.

## 5. Preguntas abiertas
1. **Duración:** ¿60 s (este guion) o una versión de 30 s que fusione MOFU y BOFU y elimine el bonus?
2. **Voz en off:** ¿solo texto y música, o le escribimos un texto de locución?
3. **Zero en 2D:** la mascota actual es 3D. ¿Hacemos una versión plana solo de la cabeza, o dejamos el reel sin mascota y cerramos solo con el wordmark?
4. **Ejemplo transversal:** con el nuevo hook, el científico pasa a ser el protagonista de todo el reel y vende un curso («¿Tienes un curso?», «Inscríbete hoy»). Sus dos contenidos del hook reaparecen donde sí funcionan: el baile en TOFU y la pizarra en MOFU. ¿Te parece ese remate o prefieres que el científico quede solo en el hook?
5. **Uso:** ¿es pieza del portafolio, contenido para las redes de zerøbull, o ambos? Si va a redes, conviene dejar 250 px libres arriba y abajo para la interfaz de Instagram/TikTok (el guion ya mantiene el texto dentro de esa zona segura).
