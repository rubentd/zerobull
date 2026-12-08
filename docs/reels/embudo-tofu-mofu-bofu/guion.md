# Reel animado: «El embudo que vende» (TOFU · MOFU · BOFU)

**Estado:** borrador v1 para discutir · **Formato:** 1080×1920 (9:16), 30 fps · **Duración:** 60 s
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

### Ilustración: 2D plano
- Solo formas sólidas sin degradados, sin sombras proyectadas y sin brillos. La profundidad se logra superponiendo planos de color.
- Contorno: ninguno. Las formas se separan por color, no por línea.
- Esquinas redondeadas con los radios del sistema (22, 32, 48 px).
- Personas: «clientes» representados como **círculos-cabeza con torso en forma de píldora**, sin rasgos faciales salvo dos puntos de ojos. Colores alternados crema, arena y durazno.
- Zero (la mascota): versión plana, solo la cabeza en silueta negra con cuernos color arena (`#f3dfc0`), lentes naranjas rectangulares y aro dorado plano (`#e0b24a`, único color fuera del sistema). Sin cuerpo. Aparece solo al inicio y en el cierre. *(Ver pregunta abierta 3.)*

### Textura de papel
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

### Escena 0 · Hook (0:00 – 0:04)
**Fondo:** negro `#0b0b0b`.

**Ilustración:** un teléfono plano centrado (rectángulo `#1c1b1a`, radio 48 px, 520×1000 px) con un feed de tarjetas de reel (crema, durazno, arena) que sube en loop. Sobre cada tarjeta, un ícono de corazón con un contador en «0».

**Animación:**
1. 0:00 — El feed ya está subiendo (scroll constante, lineal).
2. 0:00,3 — Entra el texto desde abajo, línea por línea (stagger 120 ms): **«Publicas todos los días…»**
3. 0:01,6 — Segunda línea en naranja: **«…y nadie compra.»** Un contador de ventas en JetBrains Mono muestra «ventas: 0» y tiembla dos veces (±6 px, 80 ms).
4. 0:02,8 — El teléfono se encoge hacia el centro (escala 1 → 0) y en su lugar aparece el texto **«Te falta un embudo.»** con «embudo» resaltado en un rectángulo lima detrás (el rectángulo crece de izquierda a derecha en 300 ms, como el `.hl` del sitio).

**Texto en pantalla:** «Publicas todos los días… / …y nadie compra. / Te falta un embudo.»

---

### Escena 1 · El embudo completo (0:04 – 0:10)
**Fondo:** negro.

**Ilustración:** embudo formado por **3 bandas trapezoidales apiladas** con 24 px de aire entre ellas y radio de 32 px en las esquinas:
- Banda superior, la más ancha (920 px): naranja, texto **TOFU**.
- Banda media (700 px): crema, texto **MOFU**.
- Banda inferior (480 px): lima, texto **BOFU**.
- Debajo, un pico corto en forma de tubo (`#1c1b1a`).
Al costado derecho de cada banda, en mono 32 px y color crema, el nombre de la etapa: «descubrimiento», «consideración», «decisión».

**Animación:**
1. 0:04,0 — Las bandas caen desde arriba una tras otra (stagger 150 ms), aterrizan con un pequeño aplastamiento (escala Y 0.94 → 1, 200 ms).
2. 0:05,2 — Las etiquetas laterales aparecen escribiéndose letra por letra.
3. 0:06,5 — **Lluvia de clientes:** caen 24 personitas planas en la boca del embudo. Al pasar cada banda, una parte sale despedida hacia los lados y se desvanece: entran 24, pasan 10 por MOFU, pasan 3 por BOFU.
4. 0:08,5 — Por el pico sale **una** personita que se convierte (morph) en una moneda lima con el signo «$». La moneda gira una vez sobre su eje Y.

**Texto en pantalla (arriba):** «Muchos te ven. Pocos te compran.»
**Texto pequeño (abajo):** «Cada etapa necesita contenido distinto.»

---

### Escena 2 · TOFU: descubrimiento (0:10 – 0:23)
**Transición de entrada:** zoom hacia la banda naranja hasta llenar la pantalla. El fondo pasa a ser naranja `#ec6342` y la tinta, `#111111`.

**Encabezado (arriba, fijo toda la escena):**
- Píldora negra con texto crema: **TOFU · 01**
- Título: **«No te conocen.»**
- Bajada: «Tu objetivo: que te vean.»

**Ilustración central (0:11 – 0:17): «el pulgar que deja de scrollear»**
- Teléfono plano negro (420×820 px) con el feed subiendo rápido (tarjetas grises borrosas en tono `#1c1b1a` sobre `#2a2826`).
- Una mano plana (silueta crema, solo pulgar e índice, estilo recortado) desliza hacia arriba en loop.
- 0:13,5 — El feed frena en seco (easeInOutCubic, 400 ms) en una tarjeta **lima** con texto «3 errores al cuidar tu piel en verano» y un ícono de play. La mano se detiene.
- Sobre la tarjeta aparece un ojo plano (almendra crema con pupila negra) que parpadea, y un contador mono: «vistas 0 → 12.480» que sube en 900 ms.

**Stickers de contenido (0:17 – 0:21), entran alrededor del teléfono, escalonados:**
1. Lima: «Reels y TikToks» (con un ícono de play)
2. Crema: «Tips y educación»
3. Negro con texto crema: «Tendencias y humor»
4. Durazno: «Ads de alcance»

**Pie de escena (0:21):** fila mono en negro: `mide: alcance · vistas · seguidores nuevos`

**Nota de guion:** el ejemplo de la tarjeta («errores al cuidar tu piel») muestra el principio de la imagen 1: educar sobre el problema antes de hablar del producto.

---

### Escena 3 · MOFU: consideración (0:23 – 0:37)
**Transición:** la personita que miraba el reel «cae» hacia abajo atravesando el piso. La cámara la sigue con un paneo vertical (600 ms) y el fondo pasa a crema `#fcf1de`. Tinta `#111111`; acentos en naranja.

**Encabezado:**
- Píldora naranja con texto negro: **MOFU · 02**
- Título: **«Te conocen.»**
- Bajada: «Ahora tienen que confiar en ti.»

**Ilustración central (0:24 – 0:31): «la lupa y el carrusel»**
- Una personita plana (cabeza durazno, torso arena) sostiene una lupa grande (aro negro grueso, vidrio lima al 100 %, sin transparencias).
- Frente a ella, un **carrusel** de 3 tarjetas cuadradas (crema más oscura `#f3dfc0`, radio 22 px) que se deslizan de derecha a izquierda una por una (500 ms cada una). Cada tarjeta tiene un dibujo simple:
  1. Una lista con 3 checks: «Cómo elegir…»
  2. Una balanza con dos platos, uno más bajo: «Esto vs. aquello»
  3. Una cámara de cine plana: «Detrás de cámaras»
- La lupa sigue a cada tarjeta y al pasar sobre ella el contenido se agranda dentro del vidrio.
- 0:29,5 — Aparece una burbuja de chat plana (rectángulo negro, radio 22 px, cola abajo a la izquierda) con texto crema: «¿Cómo agendo?». Responde una burbuja naranja: «¡Te explico!». Las burbujas son genéricas, sin logos de ninguna app.

**Stickers de contenido (0:31 – 0:35):**
1. Naranja: «Carruseles educativos»
2. Negro: «Detrás de cámaras»
3. Lima: «Comparativas»
4. Arena: «Guías y lives»

**Pie de escena:** `mide: guardados · compartidos · mensajes`

---

### Escena 4 · BOFU: decisión (0:37 – 0:50)
**Transición:** la burbuja naranja de chat crece hasta llenar la pantalla y cambia de color a lima `#ddfe52` (morph de forma y de color, 700 ms).

**Encabezado:**
- Píldora negra con texto lima: **BOFU · 03**
- Título: **«Ya confían.»**
- Bajada: «Dales el último empujón.»

**Ilustración central (0:38 – 0:45): «la prueba y el botón»**
- **Tarjeta de testimonio** (negra, radio 32 px): círculo-avatar durazno, 5 estrellas planas que se pintan de naranja una por una (stagger 100 ms), y una línea de texto crema: «Lo mejor que hice este año.»
- 0:40,5 — A la derecha, un **antes/después**: rectángulo dividido en dos por una línea crema vertical que barre de izquierda a derecha (900 ms). Lado «antes»: forma gris apagada. Lado «después»: la misma forma en naranja brillante.
- 0:42,5 — Debajo, una **etiqueta de precio** plana (forma de etiqueta colgante, color crema) a la que le cae un sello circular naranja girado −12°: «−15 % solo hoy». El sello entra con escala 1.4 → 1 y un pequeño temblor.
- 0:43,5 — Un botón negro en forma de píldora: **«Agenda tu hora»**. Un cursor-mano plano lo presiona (el botón baja 6 px y pasa a `#d9502f`). Suena la campanita y la moneda «$» de la escena 1 salta desde el botón.

**Stickers de contenido (0:45 – 0:48):**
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
- Del megáfono sale una flecha curva gruesa (trazo naranja de 18 px y punta redondeada) que se dibuja (stroke-dashoffset, 900 ms) rodeando el embudo por la derecha hasta volver a la boca de arriba, y de la punta caen 5 personitas nuevas al TOFU.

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
| 1 | Teléfono plano con feed en loop | 0, 2 |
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
| 13 | Cabeza plana de Zero | 0 o 6 |
| 14 | Stickers en píldora (componente reutilizable) | 2, 3, 4 |

## 4. Producción (una vez aprobado el guion)
- Escena en HTML + SVG con una línea de tiempo propia (tweening con easeInOutCubic), sin dependencias externas.
- Render cuadro por cuadro con Playwright y codificación a MP4 (H.264, 1080×1920, 30 fps) con ffmpeg. Póster en WebP para el portafolio, igual que los otros reels.
- Archivos finales: `public/assets/reels/embudo-tofu-mofu-bofu.mp4` y `-poster.webp`.

## 5. Preguntas abiertas
1. **Duración:** ¿60 s (este guion) o una versión de 30 s que fusione MOFU y BOFU y elimine el bonus?
2. **Voz en off:** ¿solo texto y música, o le escribimos un texto de locución?
3. **Zero en 2D:** la mascota actual es 3D. ¿Hacemos una versión plana solo de la cabeza, o dejamos el reel sin mascota y cerramos solo con el wordmark?
4. **Ejemplo transversal:** usé una clínica estética («errores al cuidar tu piel», «Agenda tu hora»). ¿Preferimos otro rubro de la lista (ferretería, restaurante, inmobiliaria) o mantenerlo genérico?
5. **Uso:** ¿es pieza del portafolio, contenido para las redes de zerøbull, o ambos? Si va a redes, conviene dejar 250 px libres arriba y abajo para la interfaz de Instagram/TikTok (el guion ya mantiene el texto dentro de esa zona segura).
