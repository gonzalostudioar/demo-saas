/**
 * Configuración central del sitio. Cada proyecto de cliente edita SOLO este archivo
 * para datos de negocio; el diseño vive en los componentes y en src/styles/theme.css.
 */
export const site = {
  name: 'Cobrova',
  tagline: 'Cobranzas automáticas para pymes',
  description:
    'Cobrova manda los recordatorios por WhatsApp, cobra con Mercado Pago o transferencia, concilia y factura en ARCA. Probalo gratis 14 días.',
  url: process.env.SITE_URL ?? 'https://cobrova.example.com', // dominio final (sin barra al final)
  lang: 'es',
  locale: 'es_AR',
  /** Si es true, muestra la franja "Proyecto conceptual" y agrega noindex. */
  demo: true,
  /** Color de la barra del navegador en móvil (meta theme-color). */
  themeColor: '#0a0b0d',
  fonts: {
    // Familias de Google Fonts (se cargan con display=swap)
    href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap',
  },
  contact: {
    whatsapp: '5491100000000', // formato internacional sin + ni espacios
    whatsappMessage: 'Hola! Quiero saber más sobre Cobrova para mi empresa.',
    phone: '+54 11 0000-0000',
    email: 'hola@example.com',
    address: 'Av. Corrientes 1234, piso 8, CABA',
    mapsUrl: '',
    hours: 'Soporte Lun a Vie 8 a 20 h',
  },
  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
  },
  form: {
    /** 'web3forms' (gratis, requiere access key), 'formspree' (endpoint) o 'whatsapp' (abre WhatsApp con el mensaje) */
    provider: 'whatsapp' as 'web3forms' | 'formspree' | 'whatsapp',
    key: '',
  },
  /** Datos estructurados schema.org. El JSON-LD completo (con offers) se arma en src/lib/schema.ts */
  schemaType: 'SoftwareApplication',
};

export type Site = typeof site;

export const waLink = (msg: string = site.contact.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
