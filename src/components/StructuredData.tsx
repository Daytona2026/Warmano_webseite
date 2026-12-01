import { COMPANY, COMPANY_CITY, COMPANY_STREET, FAQ, PACKAGES } from '@/lib/site'

// Nur belegbare Angaben: keine Bewertungen, Öffnungszeiten oder Profile, die es nicht gibt
export default function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Warmano',
    legalName: COMPANY,
    description: 'Wartungs-Abos für Wärmepumpen in München und Umland',
    url: 'https://warmano.de',
    telephone: '+49-89-99951433',
    email: 'info@warmano.de',
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY_STREET,
      postalCode: COMPANY_CITY.split(' ')[0],
      addressLocality: COMPANY_CITY.split(' ').slice(1).join(' '),
      addressRegion: 'Bayern',
      addressCountry: 'DE',
    },
    areaServed: { '@type': 'City', name: 'München' },
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Wärmepumpen-Wartung',
    description: 'Jährliche Wartung mit Protokoll für Wärmepumpen aller gängigen Marken',
    provider: { '@type': 'LocalBusiness', name: 'Warmano' },
    areaServed: { '@type': 'City', name: 'München' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Wartungspakete',
      itemListElement: PACKAGES.map((pkg) => ({
        '@type': 'Offer',
        name: `${pkg.name} Wartungspaket`,
        price: String(pkg.price),
        priceCurrency: 'EUR',
        description: pkg.services.join(', '),
      })),
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.filter((item) => !item.answer.includes('[')).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  return (
    <>
      {[organizationSchema, serviceSchema, faqSchema].map((schema) => (
        <script
          key={schema['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  )
}
