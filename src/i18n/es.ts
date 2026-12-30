// Textos en español. `en.ts` debe tener exactamente las mismas claves (lo valida `Dictionary`).
// Las claves terminadas en `Html` aceptan marcado y se insertan con set:html.
export const es = {
  htmlLang: 'es', ogLocale: 'es_CL', ogImage: '/og.png',
  meta: {
    brand: { title: 'zerøbull — creación y revitalización de marca para pymes', description: 'Creamos marcas nuevas y revivimos las cansadas: nombre, logo, identidad, voz y mensajes para que te recuerden y te elijan.' },
    content: { title: 'Contenido, reels y ads para pymes | zerøbull', description: 'Vamos a tu oficina, te grabamos, editamos y publicamos por ti. Contenido en tendencia, marca y ads con resultados medibles para pymes.' },
  },
  header: {
    homeLabel: 'zerøbull, inicio', navLabel: 'Principal', cta: 'Conversemos',
    brandLinks: [['Qué hacemos', '#marca'], ['Cómo trabajamos', '#proceso'], ['Portafolio', '#portafolio']], toContent: 'Contenido y ads',
    contentLinks: [['Cómo funciona', '#como'], ['Servicios', '#servicios'], ['Resultados', '#resultados'], ['Portafolio', '#portafolio']], toBrand: 'Marca',
    switchLabel: 'View in English', switchText: 'EN',
  },
  hero: {
    eyebrow: 'Agencia creativa para pymes · Santiago',
    titleHtml: 'Vemos muchos, pero <span class="hl">muchos</span> reels.',
    textHtml: 'Y sabemos lo que está de moda. Si no tienes tiempo para grabar o te da cringe, <strong>vamos a tu oficina, te grabamos, editamos y publicamos por ti.</strong>',
    cta: 'Conversemos', portfolio: 'Ver portafolio', views: ['48,2k', '21,7k'],
    alt: 'Zero, la mascota de zerøbull, como director con megáfono', sticker: 'sin cringe',
  },
  marquee: {
    brand: 'Zero Bullshit ✱ Marcas nuevas ✱ Marcas revividas ✱ Naming ✱ Logo ✱ Voz ✱',
    top: 'Zero Bullshit ✱ Clientes reales ✱ Ventas medibles ✱ Cero cringe ✱ Reels en tendencia ✱',
    filter: 'No trabajamos con cualquiera ✱ Portafolio selecto ✱ Solo buen fit ✱',
  },
  problem: {
    eyebrow: 'El problema', title: 'Sabes que tienes que estar en redes. Pero…',
    cards: [
      ['No tienes tiempo.', 'Tu negocio no se atiende solo. Grabar, editar y publicar es otro trabajo completo.'],
      ['Te da cringe grabarte.', 'Hablarle a una cámara no es para todos. Tranquilo: para eso estamos nosotros.'],
      ['Y lo que publicas no vende.', 'Likes no pagan cuentas. Clientes sí.'],
    ],
  },
  how: {
    eyebrow: 'Cómo funciona', titleHtml: 'Tú solo apareces. <span class="o">Nosotros hacemos el resto.</span>',
    text: '1 a 2 horas en tu oficina, cada quince días o una vez al mes. Salimos con decenas de clips en tendencia.',
    steps: [
      { title: 'Te grabamos', text: 'Vamos a tu negocio, nosotros dirigimos, tú solo apareces.', alt: 'Zero grabando con una cámara de cine' },
      { title: 'Editamos', text: 'Cortes, subtítulos y ritmo pensados para frenar el scroll. Tú no tocas nada.', alt: 'Zero editando un video en su laptop' },
      { title: 'Publicamos', text: 'Con estrategia y la voz de tu marca en Instagram y TikTok. Nada de contenido a lo loco.', alt: 'Zero publicando desde su celular en Instagram y TikTok' },
      { title: 'Medimos', text: 'Clientes y ventas reales. Números claros, cada mes.', alt: 'Zero revisando el panel de métricas: ROAS, MRR y CAC' },
    ],
  },
  services: {
    eyebrow: 'Servicios', title: 'No solo contenido: estrategia para canalizar la voz de tu marca.',
    brand: { title: 'Creación y revitalización de marca', items: ['Naming, logo e identidad', 'Voz, tono y mensajes', 'Rediseño de marcas cansadas'], cta: 'Quiero mi marca' },
    content: { title: 'Estrategia y creación de contenido', items: ['Estrategia y línea editorial', 'Grabación en tu oficina', 'Edición y publicación de reels'], cta: 'Quiero contenido' },
    ads: { title: 'Estrategia e implementación de ads', items: ['Meta Ads y TikTok Ads', 'Resultados medibles', 'Costo por resultado razonable'], cta: 'Quiero ventas' },
  },
  brand: {
    eyebrow: 'Creación y revitalización de marca',
    titleHtml: 'Tu negocio creció. Tu marca <span class="hl">no.</span>',
    textHtml: 'Creamos marcas nuevas y revivimos las cansadas, para que te recuerden, te entiendan y te elijan. <strong>Nombre, logo, voz y todo lo que tocan.</strong>',
    demo: {
      label: 'Ejemplo de una marca antes y después: un letrero recargado de Plomería Molina e Hijos junto a la nueva identidad de Molina, simple y llamativa',
      before: 'PLOMERÍA MOLINA E HIJOS LTDA.', beforeSub: '«Calidad y Confianza» • Hogar • Empresas • Reparaciones • Calefones • ¡¡Presupuesto Gratis!!',
      after: 'molina.', afterSubHtml: 'Llegamos.<br />Deja de gotear.', note: 'Plomería inventada. Problema real.',
    },
    cta: 'Conversemos', tracksTitle: 'Dos caminos. Zero bullshit en ambos.',
    fresh: { label: 'NEGOCIO NUEVO', title: 'Parte desde zerø.', items: ['Un nombre fácil de decir, escribir y buscar', 'Logo e identidad visual', 'Voz, tono y mensajes que venden'], cta: 'Crear mi marca' },
    revive: { label: 'MARCA CANSADA', title: 'Devuélvele la vida.', items: ['Una revisión honesta: qué se queda y qué se va', 'Logo e identidad rediseñados', 'Un mensaje claro para tus clientes de hoy'], cta: 'Revivir mi marca' },
    facts: [
      ['Un sí o un no honesto.', 'Si tu logo está bien, te lo decimos. No cambiamos por cambiar.'],
      ['Español, inglés o ambos.', 'Una sola voz de marca que suena bien en los dos idiomas.'],
      ['Hecha para usarse.', 'El mismo equipo hace tus reels y ads: tu marca funciona en un celular, no solo en un PDF.'],
    ],
    stepsTitle: 'No solo diseñamos, hacemos la tarea primero.',
    steps: [
      ['Investigamos', 'Tus clientes, tu competencia y lo que la gente ya dice de ti.'],
      ['Decidimos', 'Una idea clara y una voz. Si tu logo está bien, te lo decimos.'],
      ['Diseñamos', 'Nombre, logo, color y tipografía, puestos en tu letrero, tu sitio y tu feed.'],
      ['Lanzas', 'Archivos finales y una guía corta que tu equipo sí va a abrir.'],
    ],
    sitesTitle: 'Marcas que ya están en la calle.',
    closing: { title: '¿Marca cansada? Despiértala.', text: 'Muéstranos lo que tienes. Te damos un sí o un no honesto, aunque la respuesta sea «quédate con tu logo».', alt: 'Zero con gorro naranja y los brazos cruzados' },
  },
  results: {
    eyebrow: 'Resultados', title: 'Medimos lo que importa.',
    text: 'Cada negocio es distinto, así que no prometemos cifras mágicas. Definimos contigo el objetivo de cada campaña y te mostramos cómo se mide.',
    alt: 'Zero revisando las métricas en su laptop',
    roas: ['Retorno de la inversión en anuncios', 'Cuánto vendes por cada peso que inviertes en publicidad. Si inviertes $1 y vendes $4, tu ROAS es 4x.'],
    cac: ['Costo de adquirir un cliente', 'Cuánto te cuesta, en promedio, conseguir un cliente nuevo: lo invertido dividido entre los clientes que llegaron.'],
    goalsLabel: 'OBJETIVOS DE CAMPAÑA', goalsTitle: '¿Qué quieres lograr? Elegimos el objetivo y medimos según eso.',
    goals: [
      ['Compra', 'shopping-bag', 'Anuncios pensados para que te compren: en tu tienda online, tu local o por mensaje.'],
      ['Engagement', 'heart', 'Más interacción con tu marca: likes, comentarios, compartidos y seguidores nuevos.'],
      ['Leads', 'user-plus', 'Personas interesadas que te escriben, llenan un formulario o piden una cotización.'],
    ],
  },
  portfolio: {
    eyebrow: 'Portafolio', titleHtml: 'Reels que <span class="hl">atraen</span>.<br class="br-m" /> Ads que <span class="hl">venden</span>.',
    trend: { tags: ['TENDENCIAS', 'HUMOR'], title: '“Dice que vio un reel tuyo”' },
    wrapped: { tags: ['TENDENCIAS', 'CARRUSEL'], title: 'Seguimos las tendencias del momento', sub: 'Qubitsuite Wrapped, inspirado en Spotify Wrapped' },
    animation: { tags: ['ANIMACIÓN'], title: 'Animaciones ilustrativas', sub: 'En el estilo que mejor ilustre tu marca y tu mensaje' },
    ugc: { tags: ['UGC', 'ADS'], title: '¿No quieres aparecer en cámara?', sub: 'También tenemos expert@s en contenidos UGC para grabar por ti' },
    sitesTitle: 'Y sitios que dan ganas de entrar.', newTab: 'se abre en otra pestaña',
    sites: [
      { name: 'Qubitsuite', host: 'qubitsuite.com', href: 'https://qubitsuite.com', image: '/assets/sites/qubitsuite.webp', text: 'Agentes de IA en WhatsApp para instituciones educativas' },
      { name: 'Terapias a Mano', host: 'terapiasamano.cl', href: 'https://www.terapiasamano.cl', image: '/assets/sites/terapiasamano.webp', text: 'Masajes terapéuticos en Las Condes y a domicilio' },
      { name: 'Transcripción+', host: 'transcripcionplus.com', href: 'https://transcripcionplus.com', image: '/assets/sites/transcripcionplus.webp', text: 'Transcripciones de audio a texto hechas por profesionales' },
    ],
  },
  funnel: {
    eyebrow: 'Estrategia', titleHtml: 'Que te <span class="hl">descubran</span>, te <span class="hl">elijan</span> y te vuelvan a comprar.',
    text: 'Un reel viral no basta. Creamos contenido para cada momento del cliente: desde que te descubre hasta que te vuelve a comprar.',
    groups: [
      { name: 'Que te descubran', q: '¿Qué problema tengo?', stages: ['Conciencia', 'Descubrimiento'], items: ['Reels en tendencia', 'Humor y memes de tu rubro', 'Animaciones que explican'] },
      { name: 'Que te prefieran', q: '¿Por qué tú y no otro?', stages: ['Evaluación', 'Intención'], items: ['Carruseles educativos', 'Detrás de cámaras', 'Tips y mitos de experto'] },
      { name: 'Que te compren (y vuelvan)', q: '¿Por qué comprar ahora?', stages: ['Compra', 'Lealtad'], items: ['Ads con oferta clara', 'Testimonios y casos reales', 'UGC y contenido para clientes'] },
    ],
  },
  form: {
    eyebrow: 'El filtro', title: 'No trabajamos con cualquiera.',
    text: 'Tenemos un portafolio selecto: analizamos tu marca y solo te aceptamos si hay buen fit. Te respondemos con un sí o un no honesto.',
    alt: 'Zero con los brazos cruzados', bubbleHtml: 'Si no hay fit,<br />te lo decimos.', sticker: 'solo buen fit', heading: 'Conversemos',
    name: ['Tu nombre', 'María Pérez', 'Cuéntanos cómo te llamas'],
    business: ['Nombre de tu negocio', 'Ferretería Don Pepe', 'Cuéntanos cómo se llama tu negocio'],
    instagram: ['Instagram', '@tunegocio', 'Necesitamos tu Instagram para ver tu marca'],
    phone: ['WhatsApp', '+56 9', 'Necesitamos tu WhatsApp para responderte'],
    industry: 'Rubro', industries: ['Salud y estética', 'Comercio', 'Servicios profesionales', 'Otro'],
    budget: { brand: 'Presupuesto del proyecto', content: 'Presupuesto mensual' }, budgets: ['$100.000 a $250.000 CLP', '$250.000 a $500.000 CLP', '$500.000 a $1.000.000 CLP', '$1.000.000+ CLP'],
    submit: 'Enviar', note: 'Te respondemos en [48 h], con un sí o un no honesto.', // PLACEHOLDER: plazo por confirmar
    noEndpoint: 'El envío aún no está configurado. Escríbenos por WhatsApp mientras tanto.',
    failed: 'No pudimos enviar tu postulación. Inténtalo de nuevo o escríbenos por WhatsApp.',
    doneAlt: 'Zero con el pulgar arriba', doneTitle: '¡Enviado!', doneText: 'Pronto nos contactaremos.',
  },
  industries: {
    title: 'No importa tu industria:',
    subHtml: 'desde una <span class="hl">ferretería</span> hasta una consultora de <span class="hl">machine learning</span>.',
    text: 'Si vendes algo, tiene una historia que contar en 15 segundos.',
    items: ['Ferretería', 'Clínica estética', 'Restaurante', 'Centro de terapias', 'Inmobiliaria', 'Estudio contable', 'Tienda online', 'Consultora de datos con ML'],
  },
  closing: { text: 'Te traemos clientes y ventas. Tú sigues con tu negocio.', cta: 'Conversemos', whatsapp: 'Escríbenos por WhatsApp', alt: 'Zero celebrando' },
  footer: { text: 'Agencia creativa para pymes. Marca, contenido y ads con resultados medibles.', services: 'SERVICIOS', contact: 'CONTACTO', social: 'REDES', office: 'OFICINA', country: '', made: 'Libre de bullshit' },
};

export type Dictionary = typeof es;
