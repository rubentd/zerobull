// Datos del sitio. Los valores entre corchetes son PLACEHOLDERS: no inventar cifras.
export const site = {
  name: 'zerøbull',
  url: 'https://zerobull.agency',
  instagram: 'https://instagram.com/zerobull.agency',
  tiktok: 'https://www.tiktok.com/@zerobull.agency',
  // Formato wa.me: solo dígitos, con código de país.
  whatsapp: { display: '+56 9 8263 6846', link: 'https://wa.me/56982636846' },
  // Webhook del asistente de Qubitsuite que recibe las postulaciones del formulario.
  formEndpoint: 'https://api.qubitsuite.com/api/v2/assistants/6b161f7da15c5156b5c3d47c/webhook?token=w3I48bIZZDuoy3Dg3DG004-YY2l1izoy',
  address: 'Badajoz 100, of. 1014, Las Condes, Región Metropolitana',
};

/** Estilo de cada chip de rubro; el texto está en `industries.items` de cada idioma, en el mismo orden. */
export const industryChips = [
  { bg: 'sand' },
  { bg: 'orange', tilt: -3 },
  { bg: 'surface' },
  { bg: 'lime', tilt: 3 },
  { bg: 'peach' },
  { bg: 'surface' },
  { bg: 'sand' },
  { bg: 'cream', tilt: -2 },
];
