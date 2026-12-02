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

// Ein einziges Produkt. Die id „standard“ bleibt, weil Odoo (Sign-Vorlage, Abo-Produkt) darauf mappt.
export const PACKAGE = {
  id: 'standard',
  name: 'Wartungs-Abo',
  price: 349,
  services: ['Wartung und Protokoll', 'Termin in 3 bis 5 Tagen', 'Material bis 100 € inklusive'],
} as const

// Notrufservice exklusiv für Mitglieder, Konditionen wie bei der Bavaria Heizungstechnik GmbH
// (bavaria-heizungstechnik.de/notdienst, Stand Dezember 2026). Preise inkl. 19 % MwSt.
export const EMERGENCY_SERVICE = {
  callOut: { label: 'Anfahrtspauschale', price: '178,50 €', unit: 'einmalig pro Einsatz', net: '150,00 € netto' },
  hourly: {
    label: 'Notdienst-Stundensatz',
    price: '169,58 €',
    unit: 'je Monteur und angefangene Stunde',
    net: '142,50 € netto',
  },
}

// Sichtbare FAQ der Startseite; die ohne Platzhalter gehen auch in die strukturierten Daten
export const FAQ = [
  {
    question: 'Bleibt meine Herstellergarantie erhalten?',
    answer: 'Ja. Wir warten nach Herstellervorgabe und dokumentieren jeden Schritt im Protokoll.',
  },
  {
    question: 'Was passiert, wenn bei der Wartung ein Defekt auffällt?',
    answer: 'Sie erhalten vorab einen Festpreis für die Reparatur. Material bis 100 € ist bereits enthalten.',
  },
  {
    question: 'Was kostet der Notrufservice?',
    answer:
      'Der Notrufservice ist exklusiv für Mitglieder und rund um die Uhr erreichbar. Die Notrufnummer finden Sie in Ihrem Kundenportal. Wir berechnen eine Anfahrtspauschale von 178,50 € pro Einsatz und 169,58 € je Monteur und angefangene Stunde, jeweils inkl. 19 % MwSt. Material kommt nach Verbrauch hinzu.',
  },
  {
    question: 'In welchem Gebiet sind Sie unterwegs?',
    answer: 'In München und im Umland, im Umkreis von rund 30 km um die Stadt.',
  },
  {
    question: 'Welche Wärmepumpen warten Sie?',
    answer: 'Luft-Wasser-Wärmepumpen aller gängigen Hersteller.',
  },
  {
    question: 'Wie kann ich kündigen?',
    answer:
      'Gar nicht nötig: Der Vertrag läuft 24 Monate und endet dann von selbst, wenn Sie ihn nicht aktiv verlängern. Eine Kündigung aus wichtigem Grund ist jederzeit online über den Button „Vertrag kündigen“ im Footer möglich.',
  },
]

export const NAV_LINKS = [
  { label: 'Wartung', href: '/#ablauf' },
  { label: 'Preis', href: '/#preis' },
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
