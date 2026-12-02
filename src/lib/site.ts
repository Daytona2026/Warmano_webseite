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
  // Erster Einsatz kostenlos: Anfahrt + erste Stunde, einmal je Vertragslaufzeit, ab der ersten Wartung (AGB § 10)
  freeFirstValue: '348,08 €',
  callOut: { label: 'Anfahrtspauschale', price: '178,50 €', unit: 'einmalig pro Einsatz', net: '150,00 € netto' },
  hourly: {
    label: 'Notdienst-Stundensatz',
    price: '169,58 €',
    unit: 'je Monteur und angefangene Stunde',
    net: '142,50 € netto',
  },
}

// Eintrittscheck vor Beginn der Mitgliedschaft (AGB § 3 Abs. 4), separat berechnet
export const ENTRY_CHECK = {
  price: '130 €',
  maxAgeYears: 5,
  reasons: [
    'Ihre Wärmepumpe ist älter als 5 Jahre,',
    'die letzte Wartung liegt mehr als 12 Monate zurück oder ist nicht belegt, oder',
    'es sind Störungen bekannt.',
  ],
}

// Empfehlungsprogramm: Gutschrift für den Werbenden nach der ersten Wartung des neuen Mitglieds
export const REFERRAL_BONUS = '50 €'

// Kurzfassung der Regeln aus AGB § 10 (Preis-Sektion)
export const EMERGENCY_RULES = [
  'Für Mitglieder mit laufendem Wartungsvertrag, deren Beiträge nicht im Rückstand sind.',
  'Kostenloser Einsatz ab Ihrer ersten Wartung, einmal je Vertragslaufzeit von 24 Monaten. Nicht genutzt verfällt er am Laufzeitende, bei Verlängerung gibt es wieder einen.',
  'Kostenlos sind Anfahrt und die erste angefangene Stunde eines Monteurs. Weitere Zeit, ein zweiter Monteur sowie Ersatzteile und Material kosten die Notdienstpreise.',
  'Notfall heißt: Heizung oder Warmwasser fallen ganz aus, oder es droht ein Schaden, etwa durch Wasser oder Frost. Geräusche, Einstellungen oder Fehlermeldungen ohne Ausfall klären wir über einen regulären Termin.',
  'Erst anrufen: Wir klären am Telefon, ob ein Notfall vorliegt, und helfen wenn möglich direkt. Telefonische Hilfe zählt nicht als Einsatz.',
  'Nur für die Wärmepumpe aus Ihrem Vertrag, an der Vertragsadresse, im Umkreis von rund 30 km um München.',
  'Liegt die Ursache außerhalb der Wärmepumpe, etwa beim Stromnetz oder der Hausinstallation, zählt der Einsatz trotzdem.',
  'Ersatzheizung: Lässt sich ein Ausfall nicht am selben Tag beheben, leihen wir Ihnen kostenlos mobile Heizgeräte, bis die Anlage wieder läuft. Den Strom dafür tragen Sie.',
]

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
      'Der Notrufservice ist exklusiv für Mitglieder und rund um die Uhr erreichbar. Die Notrufnummer finden Sie in Ihrem Kundenportal. Ab Ihrer ersten Wartung ist ein Einsatz je Vertragslaufzeit kostenlos: Anfahrt und erste Stunde übernehmen wir. Danach berechnen wir eine Anfahrtspauschale von 178,50 € pro Einsatz und 169,58 € je Monteur und angefangene Stunde, jeweils inkl. 19 % MwSt. Material kommt nach Verbrauch hinzu.',
  },
  {
    question: 'Was passiert, wenn meine Heizung im Winter länger ausfällt?',
    answer:
      'Lässt sich ein Ausfall nicht am selben Tag beheben, etwa weil ein Ersatzteil bestellt werden muss, leihen wir Mitgliedern kostenlos mobile Heizgeräte, bis die Anlage wieder läuft. Wir bringen sie vorbei und holen sie nach der Reparatur wieder ab. Den Strom für die Geräte tragen Sie.',
  },
  {
    question: 'Was ist der Eintrittscheck?',
    answer:
      'Bevor wir eine ältere oder unbekannte Anlage in die Mitgliedschaft aufnehmen, prüfen wir sie einmal vor Ort. Der Check kostet einmalig 130 € und ist nötig, wenn Ihre Wärmepumpe älter als 5 Jahre ist, die letzte Wartung mehr als 12 Monate zurückliegt oder Störungen bekannt sind. Ist die Anlage in Ordnung, beginnt Ihre Mitgliedschaft. Zeigt der Check Mängel, nennen wir Ihnen vorab den Festpreis für die Reparatur.',
  },
  {
    question: 'Bekomme ich etwas, wenn ich Warmano empfehle?',
    answer:
      'Ja. Für jedes neue Mitglied, das bei der Buchung Ihren Namen angibt, schreiben wir Ihnen nach dessen erster Wartung 50 € gut. Details auf warmano.de/empfehlen.',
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
  { label: 'Empfehlen', href: '/empfehlen' },
  { label: 'Ratgeber', href: '/blog' },
  { label: 'Impressum', href: '/impressum' },
  { label: 'Datenschutz', href: '/datenschutz' },
  { label: 'AGB', href: '/agb' },
  { label: 'Vertrag kündigen', href: '/kuendigen' },
]
