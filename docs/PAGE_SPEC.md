# Startseite warmano.de – Aufbau und Texte

Reihenfolge, Inhalte und Texte der neuen Startseite. Texte sind final formuliert, Platzhalter stehen in `[ECKIGEN KLAMMERN]` und müssen vor Livegang ersetzt werden. Gestaltung siehe `DESIGN.md`.

Grundsatz: Die ersten zwei Bildschirme sind reine Bildwelt im Tesla-Stil. Darunter erklären ruhige Abschnitte, was ein unbekannter Anbieter erklären muss: Ablauf, Nachweis, Preis, Vertrauen, Fragen.

---

## 0. Navigation

- Wortmarke links: `WARMANO` (600, Laufweite 6 px) – bis ein echtes Logo existiert.
- Links rechts: **Wartung** (#ablauf) · **Pakete** (#pakete) · **Notdienst** (#notdienst) · **Konto** (Login-Link, `[URL Kundenportal]`)
- Mobil: Menü-Button rechts.

## 1. Hero (Vollbild, Tagbild)

- Bild: `hero-day` (siehe IMAGES.md)
- Titel: **Wärmepumpen-Wartung**
- Unterzeile: **Ab 249 € im Jahr · Termin in 1 bis 10 Tagen · Alle Marken**
- Primär-Button: **Mitglied werden** → `#pakete`
- Sekundär-Button: **So läuft's** → `#ablauf`

## 2. Notdienst (Vollbild, Nachtbild) – id `notdienst`

- Bild: `night-service`
- Titel: **Auch nachts erreichbar**
- Unterzeile: **24/7 Notfall-Hotline im Premium-Paket · Vor Ort in 1 bis 2 Tagen**
- Sekundär-Button (heller Glas-Button): **Premium ansehen** → `#pakete` und Premium vorauswählen
- Textfarbe weiß.

> Hinweis an Produkt: Formulierung „vor Ort in 1 bis 2 Tagen“ mit dem realen Premium-Versprechen abgleichen.

## 3. So läuft's – id `ablauf`

- Titel: **Einmal buchen. Jedes Jahr versorgt.**
- Drei Spalten, jeweils große Zahl (32 px, 500, `pewter`) + Titel + 1 Satz. Keine Icons.
  1. **Paket wählen** – Online in wenigen Minuten. Gerät angeben, Wunschzeitraum aussuchen.
  2. **Wartung vor Ort** – Nach Herstellervorgabe, mit Messwerten und Fotos. Dauer rund zwei Stunden.
  3. **Wir melden uns wieder** – Ein Jahr später automatisch. Sie müssen an nichts denken.
- Darunter, volle Inhaltsbreite: Bild `detail-fins` (Seitenverhältnis 21:9, Radius 8 px).

## 4. Das Protokoll

- Zwei Spalten (mobil untereinander): links Text, rechts ein **gebauter** Protokoll-Screen als HTML-Komponente im Handyrahmen (kein Bild), dunkles UI.
- Titel: **Ihr Nachweis für die Garantie.**
- Text: **Nach jeder Wartung erhalten Sie am selben Tag ein Protokoll mit allen Messwerten und Fotos. Viele Hersteller verlangen diesen Nachweis, damit die Garantie erhalten bleibt.**
- Protokoll-Screen (Beispieldaten, als solche gekennzeichnet – kleine Zeile „Beispiel“):
  - Datum: 14. Oktober 2026 · Titel „Wartung abgeschlossen“
  - Zeilen: Kältekreis – Dicht · Verdampfer – Gereinigt · Kondensatablauf – Frei · Vorlauftemperatur – [Wert] °C · Fotos – 6
  - Fußzeile: Techniker: [Name]
- Link: **Beispielprotokoll als PDF** → `[URL]` (erst einblenden, wenn ein echtes anonymisiertes PDF existiert)

## 5. Pakete – id `pakete`

- Titel: **Paket wählen**
- Optional Segment-Toggle **jährlich | monatlich** (monatlich = Jahrespreis / 12, auf Cent genau, Hinweis „jährliche Abrechnung“ falls nicht monatlich abgerechnet wird → **mit Produkt klären, sonst Toggle weglassen**).
- Drei Paket-Karten, Standard vorausgewählt, Auswahl per Klick (Zustand in der URL `?paket=standard`):

| | Basis | Standard | Premium |
|---|---|---|---|
| Preis | 249 € / Jahr | 349 € / Jahr | 499 € / Jahr |
| Zusatzzeile | – | Am häufigsten gewählt | – |
| Leistung 1 | Wartung und Protokoll | Wartung und Protokoll | Wartung und Protokoll |
| Leistung 2 | Termin in 10 Tagen | Termin in 3 bis 5 Tagen | Termin in 1 bis 2 Tagen |
| Leistung 3 | Hotline zu Geschäftszeiten | Material bis 100 € inklusive | 24/7 Notfall-Hotline |
| Leistung 4 | – | – | Material bis 250 € und 1 Stunde Arbeitszeit inklusive |

> „Am häufigsten gewählt“ erst verwenden, wenn das durch echte Buchungen stimmt. Bis dahin: „Unsere Empfehlung“.

- Darunter zentriert Primär-Button: **Weiter zur Buchung** → `[Buchungs-URL]?paket=…`
- Feinzeile (12 px, `pewter`): **Preise inkl. MwSt. Anfahrt und Protokoll immer inklusive. Laufzeit [12] Monate, danach monatlich kündbar.** → Laufzeit/Verlängerung mit Anwalt final klären (siehe CLAUDE.md, Rechtliches).

## 6. Wer zu Ihnen kommt

- **Nur bauen, wenn echte Fotos des Teams vorliegen.** Bis dahin Abschnitt per Feature-Flag ausblenden.
- Titel: **Fester Techniker. Jedes Jahr derselbe.**
- Text: **Angestellte Fachkräfte mit Kältetechnik-Qualifikation, geführt von einem SHK-Meisterbetrieb. Keine wechselnden Subunternehmer.** → Aussage vor Livegang mit der Realität abgleichen.
- Bild: echtes Foto `team-[name].jpg`, kein generiertes Bild.

## 7. Marken

- Eine ruhige Textzeile, zentriert, `pewter`, 14 px: **Wir warten alle gängigen Marken: Viessmann · Bosch · Vaillant · Daikin · Mitsubishi Electric · Panasonic · Stiebel Eltron · Buderus**
- Keine Herstellerlogos (Markenrechte, und es sieht nach Template aus).

## 8. Häufige Fragen

Titel: **Häufige Fragen**

1. **Bleibt meine Herstellergarantie erhalten?** – Ja. Wir warten nach Herstellervorgabe und dokumentieren jeden Schritt im Protokoll.
2. **Was passiert, wenn bei der Wartung ein Defekt auffällt?** – Sie erhalten vorab einen Festpreis für die Reparatur. Je nach Paket ist Material bis 100 € oder 250 € bereits enthalten.
3. **In welchem Gebiet sind Sie unterwegs?** – München und Umland: [Landkreise/PLZ-Bereiche].
4. **Welche Wärmepumpen warten Sie?** – Luft-Wasser-Wärmepumpen aller gängigen Hersteller. [Sole/Wasser ergänzen, falls angeboten.]
5. **Wie kann ich kündigen?** – Jederzeit online über den Button „Vertrag kündigen“ im Footer oder im Kundenkonto. [Fristen gemäß finaler AGB.]

## 9. Abschluss (Vollbild-light, optional)

- Fläche `ash`, kein Bild, zentriert.
- Titel: **Vor dem Winter warten lassen.**
- Primär-Button: **Mitglied werden** → `#pakete`

## 10. Footer

- Zeile 1: `Warmano · ein Angebot der [GESELLSCHAFT, Anschrift]`
- Links: Impressum · Datenschutz · AGB · **Vertrag kündigen** (Pflicht, § 312k BGB, führt auf `/kuendigen`)
- Kein Newsletter-Feld, keine Social-Icons, solange keine aktiven Kanäle existieren.

---

## Zusätzliche Seite: `/kuendigen`

Pflicht für Verträge, die online abgeschlossen werden. Einfaches Formular im selben Stil: Name, E-Mail, Vertragsnummer (optional), Kündigungszeitpunkt (nächstmöglich / Datum), Button **Jetzt kündigen**. Danach Bestätigungsseite und automatische Bestätigungs-E-Mail. Anforderungen vom Anwalt bestätigen lassen.

## Mobil

- Vollbild-Sektionen nutzen die Hochformat-Bilder (`*-mobile`), Titel 32 px.
- Buttons untereinander, volle Breite.
- Paket-Karten untereinander, ausgewählte Karte bleibt hervorgehoben, „Weiter zur Buchung“ als sticky Leiste am unteren Rand, sobald der Pakete-Abschnitt im Bild ist.
