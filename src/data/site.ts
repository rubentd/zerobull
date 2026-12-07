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
  responseTime: '[48 h]', // PLACEHOLDER
  budgets: ['$100.000 a $250.000 CLP', '$250.000 a $500.000 CLP', '$500.000 a $1.000.000 CLP', '$1.000.000+ CLP'],
};

export const industries = [
  { label: 'Ferretería', bg: 'sand' },
  { label: 'Clínica estética', bg: 'orange', tilt: -3 },
  { label: 'Restaurante', bg: 'surface' },
  { label: 'Centro de terapias', bg: 'lime', tilt: 3 },
  { label: 'Inmobiliaria', bg: 'peach' },
  { label: 'Estudio contable', bg: 'surface' },
  { label: 'Tienda online', bg: 'sand' },
  { label: 'Consultora de datos con ML', bg: 'cream', tilt: -2 },
];
