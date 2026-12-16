import { site } from '../config/site';

/** Planes: única fuente para la sección de precios y el JSON-LD (offers). Precios en USD + IVA por mes. */
export const plans = [
  {
    id: 'inicial',
    name: 'Inicial',
    for: 'Para monotributistas y equipos chicos que cobran todos los meses a los mismos clientes.',
    monthly: 29,
    annual: 23,
    limit: 'Hasta 150 comprobantes por mes',
    features: ['1 usuario', 'Recordatorios por WhatsApp y email', 'Links de pago con Mercado Pago', 'Factura electrónica ARCA (A, B y C)', '3 secuencias de cobro'],
  },
  {
    id: 'pyme',
    name: 'Pyme',
    featured: true,
    for: 'Para empresas con área de administración y cartera de clientes en cuenta corriente.',
    monthly: 79,
    annual: 63,
    limit: 'Hasta 1.000 comprobantes por mes',
    features: ['5 usuarios con permisos por rol', 'Secuencias ilimitadas y plantillas propias', 'Conciliación de transferencias con CVU por cliente', 'Promesas de pago en Google Calendar', 'Proyección de caja a 8 semanas'],
  },
  {
    id: 'empresa',
    name: 'Empresa',
    for: 'Para operaciones con varias razones sociales, sucursales o volumen alto.',
    monthly: 189,
    annual: 151,
    limit: 'Hasta 5.000 comprobantes por mes',
    features: ['Usuarios ilimitados y registro de auditoría', 'Varios CUIT y puntos de venta', 'API REST y webhooks', 'Número de WhatsApp propio verificado', 'Gerente de cuenta y migración asistida'],
  },
];

export const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': site.schemaType,
  name: site.name,
  description: site.description,
  url: site.url,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Cobranzas y facturación electrónica',
  operatingSystem: 'Web, Android, iOS',
  inLanguage: 'es-AR',
  offers: plans.map((p) => ({
    '@type': 'Offer',
    name: `Plan ${p.name}`,
    price: String(p.monthly),
    priceCurrency: 'USD',
    description: `${p.limit}. Precio mensual más IVA. Prueba gratis de 14 días.`,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: String(p.monthly),
      priceCurrency: 'USD',
      unitText: 'MONTH',
      valueAddedTaxIncluded: false,
    },
  })),
  provider: {
    '@type': 'Organization',
    name: 'Cobrova S.A.S.',
    email: site.contact.email,
    telephone: site.contact.phone,
    address: { '@type': 'PostalAddress', streetAddress: 'Av. Corrientes 1234, piso 8', addressLocality: 'Ciudad Autónoma de Buenos Aires', addressCountry: 'AR' },
  },
};
