// Inhalte und Schalter der neuen Startseite (Texte 1:1 aus docs/PAGE_SPEC.md).
// Platzhalter in [ECKIGEN KLAMMERN] bleiben sichtbar, bis sie in TODO.md erledigt sind.

export const COMPANY = 'Leibinger Asset Management GmbH'
export const COMPANY_STREET = 'Herterichstraße 174'
export const COMPANY_CITY = '81476 München'
export const COMPANY_ADDRESS = `${COMPANY_STREET}, ${COMPANY_CITY}`

// Bestehendes Odoo-Kundenportal (bisheriger „Login“-Link im alten Header)
export const ACCOUNT_URL = 'https://warmano.odoo.com/web/login'

export const BOOKING_PATH = '/buchen'

// Abschnitt „Wer zu Ihnen kommt“ erst mit echten Teamfotos
export const SHOW_TEAM_SECTION = false
// Link „Beispielprotokoll als PDF“ erst mit echtem anonymisiertem PDF
export const SAMPLE_PROTOCOL_PDF_URL: string | null = null

export const PACKAGE_IDS = ['basis', 'standard', 'premium'] as const
export type PackageId = (typeof PACKAGE_IDS)[number]
export const DEFAULT_PACKAGE: PackageId = 'standard'

export function isPackageId(value: string | null | undefined): value is PackageId {
  return PACKAGE_IDS.includes(value as PackageId)
}

export type Package = {
  id: PackageId
  name: string
  price: number
  note?: string
  services: string[]
}

export const PACKAGES: Package[] = [
  {
    id: 'basis',
    name: 'Basis',
    price: 249,
    services: ['Wartung und Protokoll', 'Termin in 10 Tagen', 'Hotline zu Geschäftszeiten'],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 349,
    // „Am häufigsten gewählt“ erst mit echten Buchungsdaten
    note: 'Unsere Empfehlung',
    services: ['Wartung und Protokoll', 'Termin in 3 bis 5 Tagen', 'Material bis 100 € inklusive'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 499,
    services: [
      'Wartung und Protokoll',
      'Termin in 1 bis 2 Tagen',
      '24/7 Notfall-Hotline',
      'Material bis 250 € und 1 Stunde Arbeitszeit inklusive',
    ],
  },
]

// Sichtbare FAQ der Startseite; die ohne Platzhalter gehen auch in die strukturierten Daten
export const FAQ = [
  {
    question: 'Bleibt meine Herstellergarantie erhalten?',
    answer: 'Ja. Wir warten nach Herstellervorgabe und dokumentieren jeden Schritt im Protokoll.',
  },
  {
    question: 'Was passiert, wenn bei der Wartung ein Defekt auffällt?',
    answer:
      'Sie erhalten vorab einen Festpreis für die Reparatur. Je nach Paket ist Material bis 100 € oder 250 € bereits enthalten.',
  },
  {
    question: 'In welchem Gebiet sind Sie unterwegs?',
    answer: 'München und Umland: [Landkreise/PLZ-Bereiche].',
  },
  {
    question: 'Welche Wärmepumpen warten Sie?',
    answer: 'Luft-Wasser-Wärmepumpen aller gängigen Hersteller. [Sole/Wasser ergänzen, falls angeboten.]',
  },
  {
    question: 'Wie kann ich kündigen?',
    answer:
      'Jederzeit online über den Button „Vertrag kündigen“ im Footer oder im Kundenkonto. [Fristen gemäß finaler AGB.]',
  },
]

export const NAV_LINKS = [
  { label: 'Wartung', href: '/#ablauf' },
  { label: 'Pakete', href: '/#pakete' },
  { label: 'Notdienst', href: '/#notdienst' },
  { label: 'Konto', href: ACCOUNT_URL },
]

export const FOOTER_LINKS = [
  { label: 'Ratgeber', href: '/blog' },
  { label: 'Impressum', href: '/impressum' },
  { label: 'Datenschutz', href: '/datenschutz' },
  { label: 'AGB', href: '/agb' },
  { label: 'Vertrag kündigen', href: '/kuendigen' },
]
