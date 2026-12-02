# TODO – Redesign warmano.de (Branch `redesign/tesla`)

Offene Punkte vor dem Livegang. Platzhalter stehen im Code sichtbar in `[ECKIGEN KLAMMERN]`.

## Entscheidungen Inhaber / Produkt

- [x] Eintrittscheck 130 € inkl. MwSt., separat berechnet (nicht verrechnet), Pflicht bei > 5 Jahre, keine Wartung in 12 Monaten oder bekannten Störungen.
- [x] Empfehlungsprogramm: 50 € Gutschrift nach erster Wartung des neuen Mitglieds (/empfehlen).
- [x] Fernüberwachung als „demnächst“, Vormerkung in der Buchung.
- [ ] **Odoo-Abläufe:** Lead-Beschreibung enthält jetzt „EINTRITTSCHECK ERFORDERLICH“ und „EMPFOHLEN VON“. Team muss (a) den Check terminieren und berechnen, Vertragsbeginn erst danach setzen, (b) die 50 € Gutschrift nach der ersten Wartung buchen, (c) Vormerkungen für die Fernüberwachung sammeln, (d) Ersatzheizung: Bestand an mobilen Heizgeräten (mit Bedienungsanleitung) anlegen, Ausgabe und Rückholung je Einsatz erfassen. Am besten als Odoo-Aktivitäten/Tags automatisieren.

- [x] **Ein Produkt:** Wartungs-Abo 349 €/Jahr (Umfang wie bisher „Standard“). Basis und Premium entfallen; Buchungs-API nimmt nur noch `standard` an.
- [x] **Notrufservice exklusiv für Mitglieder**, Preise wie Bavaria Heizungstechnik (bavaria-heizungstechnik.de/notdienst): Anfahrt 178,50 €, 169,58 € je Monteur und angefangene Stunde, inkl. MwSt., Material nach Verbrauch.
- [ ] Notruf: Wie erhalten Mitglieder die Notrufnummer (Begrüßungsmail, Kundenportal)? Wer fährt den Einsatz? In den AGB einen Abschnitt zum Notrufservice ergänzen.
- [ ] Odoo: Abo-Produkt und Sign-Vorlage auf das eine Paket „Wartungs-Abo“ anpassen; Basis/Premium deaktivieren.

- [x] **Anbieter-Gesellschaft**: Warmano ist eine Marke der *Leibinger Asset Management GmbH* (Footer, Impressum, Datenschutz, AGB, Metadaten, Vertragsvorlage umgestellt).
- [x] **Firmendaten** (Anschrift, Geschäftsführung, HRB, USt-IdNr.) von pista-shk.de übernommen; Impressum im gleichen Aufbau und im neuen Design.
- [x] Telefonnummer +49 89 99 95 14-133 bleibt für Warmano (bestätigt).
- [ ] In Odoo: Sign-Vorlage des Wartungsvertrags, Absender und Rechnungsfirma auf Leibinger Asset Management GmbH umstellen (nicht Teil des Repos).
- [ ] **Konto-Link**: zeigt auf das bestehende Odoo-Login `https://warmano.odoo.com/web/login` (`ACCOUNT_URL`). Bestätigen – oder lieber `/kundenbereich`?
- [ ] **Vom Startseiten-Umbau entfernt**: Empfehlungsprogramm (`ReferralProgram`, `/api/referral`), Support-Formular (`SupportForm`, `/api/support`), Testimonials, Kennzahlen, Vergleichstabelle. APIs und Komponenten liegen noch im Repo. Sollen Empfehlung/Support woanders erreichbar sein (z. B. Kundenbereich) oder entfallen?

## Recht (Anwalt)

- [ ] **AGB § 3 Abs. 5 Eintrittscheck** (130 €, Laufzeit beginnt erst nach Check ohne wesentliche Mängel, Rücktrittsrecht bei nicht behobenen Mängeln) und **Teilnahmebedingungen Empfehlungsprogramm** (/empfehlen) prüfen lassen.

- [ ] **AGB § 10 Notrufservice** (neu): erster Einsatz kostenlos (Anfahrt + erste Stunde, einmal je 24 Monate, ab erster Wartung), Notfall-Definition, Telefon-Triage, Einsatz zählt auch bei Ursache außerhalb der Wärmepumpe. Prüfen lassen, v. a. Abs. 7 und die Werbeaussage „Erster Einsatz kostenlos“. Neu: Abs. 8 Ersatzheizung (Leihgeräte kostenlos, Strom trägt Kunde, „im Rahmen der verfügbaren Geräte“, Haftung bei unsachgemäßer Nutzung).

- [ ] **Laufzeitmodell neu:** feste Laufzeit 24 Monate mit zwei Wartungen, keine automatische Verlängerung; Verlängerung um weitere 24 Monate nur durch ausdrückliche Zustimmung des Kunden (AGB § 4). Formulierung prüfen lassen. Offen: Preise bei Verlängerung.
- [ ] Odoo: Sign-Vorlage und Abo-Produkt auf 24 Monate und das eine Paket umstellen (Website sendet jetzt `contractDuration: '2years'`, `package: 'standard'`).

- [ ] Buchung: Button „Weiter zur Vertragsunterschrift“ – prüfen, ob der Vertragsschluss (Odoo Sign) die Button-Lösung nach § 312j Abs. 3 BGB erfüllt.
- [ ] Datenschutz: BayLDA als Aufsichtsbehörde und Abschnitt „Buchung und Kündigungsformular“ ergänzt – prüfen lassen.

- [ ] `/kuendigen`: Formular, Bestätigungsseite und Bestätigungs-Mail gegen § 312k BGB prüfen lassen.
- [ ] AGB-Seite (`/agb`) inhaltlich prüfen – enthält ggf. noch 3-Jahres-Regelungen.
- [ ] 3-Jahres-Zweige in `src/lib/odoo.ts` entfernt – Sign-Vorlage in Odoo prüfen (enthält ggf. noch „1. Jahr gratis“).
- [x] Odoo-LiveChat lädt erst nach Einwilligung in funktionale Cookies; „Cookie-Einstellungen“ im Footer.

## Inhalte / Platzhalter

- [ ] „Beispielprotokoll als PDF“: erst mit echtem anonymisiertem PDF → `SAMPLE_PROTOCOL_PDF_URL` in `src/lib/site.ts` setzen.
- [ ] Abschnitt „Wer zu Ihnen kommt“: erst mit echten Teamfotos bauen (`SHOW_TEAM_SECTION`), Aussage „Angestellte Fachkräfte … keine Subunternehmer“ vorher mit der Realität abgleichen.
- [x] Seitentitel/Description neu, strukturierte Daten ohne erfundene Angaben (Telefon, Profile, Öffnungszeiten).

## Bilder (docs/IMAGES.md)

- [x] Erste Bilder aus ChatGPT eingebaut (Fassade mit Frauenkirche als Hero, verschneites Haus bei Nacht, Studiofoto als Detail). Quer- und Hochformat nutzen dieselbe Datei, Mobil-Ausschnitt per `mobilePosition`.
- [ ] Bilder auf mind. 2560 px hochskalieren (aktuell 1448 px breit) und eigene Hochformat-Versionen für Mobil erzeugen.


Fehlen noch alle. Ablage unter `public/images/` – beim nächsten Build werden sie automatisch statt der Platzhalterflächen verwendet.

- [ ] `hero-day-desktop.jpg`, `hero-day-mobile.jpg`
- [ ] `night-service-desktop.jpg`, `night-service-mobile.jpg`
- [ ] `detail-fins.jpg`
- [ ] `og-image.jpg` – `layout.tsx` verweist auf `/og-image.jpg` (Root von `public/`), die Datei fehlt schon heute. Pfad bei Ablage vereinheitlichen.
- [ ] Mit echten Bildern: Textkontrast prüfen (v. a. Glas-Button „Premium ansehen“ auf dem Nachtbild, aktuell ca. 4,8:1 auf der Platzhalterfläche), `object-position` je Bild anpassen.

## Technik / Qualität

- [ ] **Datenleck auf der Live-Seite (main):** `/kundenbereich` und `/api/invoices`, `/api/support` (GET), `/api/referral` (GET) geben Rechnungen, Tickets und Empfehlungsdaten zu jeder beliebigen E-Mail-Adresse ohne Anmeldung heraus. Auf diesem Branch entfernt; Kundendaten nur noch über das Odoo-Portal mit Login. Auf `main` als Hotfix beheben.
- [ ] `/api/support` und `/api/referral` (POST) werden von keiner Seite mehr genutzt – behalten oder entfernen.

- [ ] **LCP** mit echtem Hero-Bild neu messen. Aktuell (Lighthouse mobil, ohne Bilder): Performance 94, Accessibility 100, Best Practices 100, SEO 100, LCP 3,0 s. LCP-Element ist derzeit der Text des Cookie-Banners (erscheint nach 1 s) – mit Hero-Foto (`fetchPriority="high"`) sollte das Bild LCP werden. Ziel < 2,0 s.
- [ ] Mobil bricht die Hero-Unterzeile bei 390 px auf zwei Zeilen um (DESIGN.md: eine Zeile) – kürzen oder akzeptieren.
- [ ] Protokoll-Handyrahmen nutzt Radius 8 px (`md`), weil DESIGN.md keine größeren Radien erlaubt – ggf. Ausnahme definieren.
- [x] Alle Seiten im neuen Design; alter Look, framer-motion und alte Komponenten entfernt.
- [ ] `/kuendigen` gegen das echte Odoo testen (Helpdesk-Ticket wird angelegt?) und im Helpdesk-Team die automatische Eingangsbestätigung per E-Mail aktivieren.
- [ ] Deployment prüfen: IONOS-Deploy-Workflow und `vercel.json` mit Next 16 / Node-Version testen, bevor gemergt wird.
