---
name: website-redesign-proposal
description: Rediseña el sitio web de una empresa prospecto y arma la propuesta para enviarla como zerøbull agency — una página HTML con el nuevo diseño, un PDF de 3 slides (portada, servicios, nosotros) más un slide final "Hablemos" con el contacto de zerøbull, y un .md con la justificación del rediseño y cómo el sitio actual le puede estar costando clientes. Úsalo cuando pidan "rediseña el sitio de X", "propuesta de diseño para X", "mockup de landing para prospectar a X", o den un nombre de empresa con su sitio web actual e imágenes.
---

# Propuesta de rediseño web (zerøbull agency)

Entradas: **nombre de la empresa**, **URL del sitio actual** e **imágenes** (logo, fotos que entregue la persona).
Salidas, en una carpeta de trabajo `out/<cliente>/`:

1. `<Cliente>-rediseno.html` — el nuevo diseño, una sola página autocontenida.
2. `<Cliente>-Propuesta-Rediseno.pdf` — 3 slides con las 3 secciones principales + slide final de CTA.
3. `<Cliente>-rediseno-justificacion.md` — por qué el nuevo diseño es mejor y cuánto le puede estar costando el actual.

Idioma por defecto: **español neutro** (sin voseo ni modismos). En el sitio del cliente, trato de **usted** salvo que la marca use tú; en el slide final y en el cierre del .md, el texto de zerøbull usa **tú** ("Si deseas escuchar más de nuestras ideas…").

## Paso 1 — Entender el sitio actual

- `WebFetch` a la URL (y a la home si es una subpágina): secciones, textos, servicios, cifras, datos de contacto reales, historia, navegación, meta descripción.
- Anota cada problema **visible y verificable**: textos de plantilla, datos de contacto falsos, cifras que no cuadran, mezcla de idiomas, carrito en un negocio que no vende online, enlaces rotos, falta de dirección o teléfono, fotos genéricas, nada pensado para móvil. Cita el texto exacto.
- Si el sitio carga solo con JavaScript o está caído, usa el navegador (Claude in Chrome) o dilo y trabaja con lo que haya.
- Si no puedes abrir el sitio (por ejemplo, el host no está permitido en la red de la sesión), dilo en la respuesta y en una nota de alcance al inicio del .md, y convierte la tabla de problemas en una lista de **puntos por verificar**. Nunca presentes como hallazgo algo que no viste.
- **Nunca inventes** cifras, testimonios, logos de clientes, certificaciones, plazos de respuesta ni datos de contacto. Si falta un dato, déjalo fuera del diseño.

## Paso 2 — Imágenes

- Logo: si la persona lo entregó, `python3 scripts/logo_variants.py <logo> out/<cliente>/` (crea versión blanca y base64, e imprime el color dominante → color de marca).
- Fotos: si la persona entregó fotos, úsalas (comprímelas a JPEG ~1600–1920 px de ancho, calidad 80, e incrústalas en base64 para que el HTML funcione sin conexión).
- Si faltan fotos, busca en Envato (`mcp__Envato__search_photos`, orientación horizontal), una por sección. Incluye **al menos una foto de la ciudad del cliente** (por ejemplo, Santiago) cuando el negocio es local.
- **Vistas previas de Envato:** el conector solo busca; no descarga ni licencia. La URL de la vista previa (`elements-resized.envatousercontent.com`) se puede descargar con `curl`, pero **solo tal cual viene, con `w=600`**: cambiar el ancho invalida la firma (403). Sirven para la primera propuesta en frío (llevan marca de agua y son de baja resolución), así que úsalas en paneles chicos, no a pantalla completa. Anota cada una con su enlace de `elements.envato.com` en los créditos del .md.
- **Fotos licenciadas (alta resolución) desde Google Drive:** zerøbull tiene suscripción a Envato Elements, pero no hay API para descargar con licencia: una persona del equipo descarga cada foto desde Envato **registrándola al proyecto del cliente** y la sube a Drive, en `zerøbull / Envato / <Cliente>` (o la carpeta que indique la persona). Antes de usar vistas previas, busca esa carpeta (`mcp__Google_Drive__search_files`) y, si tiene fotos, descárgalas (`mcp__Google_Drive__download_file_content`), comprímelas e incrústalas en lugar de las vistas previas. Si no existe, sigue con las vistas previas y, al entregar, lista las fotos a descargar con su enlace y la carpeta donde subirlas. Licenciar normalmente cuando el cliente muestra interés o antes de publicar, no para cada propuesta en frío.

## Paso 3 — Diseñar la página

Antes de diseñar, lee el skill `anthropic-skills:frontend-design`. Luego:

- Define la dirección visual según el rubro y lo que el negocio debe transmitir (finanzas → institución seria; salud → cercanía y calma; gastronomía → apetito; etc.). Usa el color real del logo como acento.
- Estructura base (adaptar): barra superior con contacto real · header con logo, menú y una sola acción principal · portada con foto + titular + 2 botones + cifras reales · servicios (tarjetas con foto, resultado, 2 beneficios y enlace) · cómo trabajamos (3 pasos) · nosotros/historia · confianza (gobierno, certificaciones o equipo, solo si son reales) · contacto con formulario · footer.
- Una sola página HTML con el CSS adentro, responsive (probar a 390 px), sin dependencias salvo Google Fonts con fallback.
- Las 3 secciones principales del PDF deben tener selectores estables: `#services`, `#about` (la portada se captura como primera pantalla).

## Paso 4 — Revisar y capturar

```bash
python3 .claude/skills/website-redesign-proposal/scripts/screenshot_sections.py \
  out/<cliente>/<Cliente>-rediseno.html out/<cliente>/shots \
  hero=viewport services=#services about=#about --offline
```

- Si falla con `No module named 'playwright'`, instala el paquete de Python de la misma versión que el Playwright de Node ya instalado: `pip install playwright==$(node -e "console.log(require('playwright/package.json').version)")` (no ejecutes `playwright install`). Sin `--offline` las fuentes de Google cargan bien.
- Mira las capturas (`Read`) antes de seguir: nada cortado, ningún header tapando una sección, sin cajas grises.
- Si una foto externa no carga en el sandbox, pasa `--css` para cambiar solo en la captura esa foto por un panel con el color de marca, o pide la foto a la persona.

## Paso 5 — PDF de la propuesta

1. Copia `templates/deck.example.json` a `out/<cliente>/deck.json` y complétalo: colores de marca (`theme.bg` oscuro de la marca, `accent` = color del logo), logo blanco, URL y, por slide, eyebrow + título + 3 o 4 viñetas que digan **qué problema del sitio actual resuelve cada sección**.
2. `python3 .claude/skills/website-redesign-proposal/scripts/build_deck.py out/<cliente>/deck.json`
3. El script agrega solo, en cada slide, "Propuesta de diseño por" + logo de zerøbull + contacto@zerobull.agency + botón "Hablemos", el aviso **"Concepto no solicitado preparado por zerøbull. No está afiliado ni aprobado por <Cliente>."** (también en el slide final; si el cliente pidió la propuesta, cámbialo con `"disclaimer": "texto"` o quítalo con `"disclaimer": ""` en el JSON), y el **slide final**: logo de zerøbull, "Hablemos." "Si deseas escuchar más de nuestras ideas y trabajar con nosotros, escríbenos.", correo contacto@zerobull.agency, WhatsApp +56 9 8263 6846 y zerobull.agency. El logo sale de `public/assets/logos/` de este repo.
4. Revisa las páginas: `pdftoppm -r 40 -png <pdf> /tmp/p` y `Read` de cada una.

## Paso 6 — Justificación (.md)

Parte de `templates/rationale.md`. Debe cubrir:
- Qué falla hoy (tabla, del problema más grave al menos grave, citando el texto exacto).
- Por qué un diseño descuidado destruye confianza **en su rubro** y cómo eso se traduce en clientes y dinero perdidos (contacto que no funciona, menos clics desde Google, publicidad desperdiciada, móvil). Solo si aplica: si el sitio actual es razonable, dilo y enfoca la propuesta en mejoras.
- Qué hace distinto el rediseño (paleta con hex, tipografía, fotos, tabla antes/después, camino de conversión).
- Antes de publicar: fotos a licenciar, datos a confirmar, lo que se dejó fuera a propósito.
- Cierre con el CTA y el contacto de zerøbull.

## Paso 7 — Entregar

Envía con `SendUserFile` el PDF, el HTML y el .md. En la respuesta: 2 o 3 líneas con lo más fuerte del pitch (los problemas más graves del sitio actual), qué fotos faltan o están con marca de agua, y qué datos debe confirmar el cliente.

**Importante:** el diseño usa la marca de un tercero. Entrégalo como archivos para que la persona decida cuándo mostrarlo; no lo publiques como página con URL pública. **No hagas commit de `out/`** (el repositorio es público): agrega `out/` a `.git/info/exclude` si un hook pide commitear archivos sin seguimiento.

## Envío responsable (recuérdalo al entregar si la persona pregunta cómo enviarlo)

- **Uno a uno**, a quien decide (marketing o comercial) o al correo general de la empresa, por correo o LinkedIn: mensaje corto, PDF adjunto y como máximo un seguimiento. Nada de envíos masivos con problemas genéricos.
- **WhatsApp solo si la persona ya respondió:** los mensajes no solicitados van contra las políticas de Meta y arriesgan el número.
- En cada mensaje: quién escribe, por qué, y una línea para pedir no recibir más mensajes. Respétalo y mantén una lista de "no contactar" (en Chile rige la Ley 21.719 de protección de datos desde diciembre de 2026).
- Empieza por lo que el cliente gana, no por lo mal que está su sitio; deja el diagnóstico del .md para la reunión.
- Verifica cada problema citado antes de enviarlo.
- No muestres la propuesta en el portafolio de zerøbull sin autorización del cliente.
