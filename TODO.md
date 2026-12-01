# TODO – Redesign warmano.de (Branch `redesign/tesla`)

Offene Punkte vor dem Livegang. Platzhalter stehen im Code sichtbar in `[ECKIGEN KLAMMERN]`.

## Entscheidungen Inhaber / Produkt

- [x] **Anbieter-Gesellschaft**: Warmano ist eine Marke der *Leibinger Asset Management GmbH* (Footer, Impressum, Datenschutz, AGB, Metadaten, Vertragsvorlage umgestellt).
- [ ] **Firmendaten Leibinger Asset Management GmbH** eintragen – stehen als Platzhalter in Impressum, Datenschutz, AGB, `vertrag/WARMANO_Wartungsvertrag_Vorlage.html` und `COMPANY_ADDRESS` (`src/lib/site.ts`):
      [Straße Hausnummer], [PLZ Ort], [Name Geschäftsführung], [Name Verantwortliche/r] (§ 18 MStV), [Amtsgericht], [HRB-Nummer], [USt-IdNr.]
- [ ] Telefonnummer +49 89 99 95 14-133 (Impressum, Datenschutz, AGB, Header) gehört bisher zur Bavaria Heizungstechnik – bestätigen, dass sie für Warmano bleibt.
- [ ] In Odoo: Sign-Vorlage des Wartungsvertrags, Absender und Rechnungsfirma auf Leibinger Asset Management GmbH umstellen (nicht Teil des Repos).
- [ ] **Konto-Link**: zeigt auf das bestehende Odoo-Login `https://warmano.odoo.com/web/login` (`ACCOUNT_URL`). Bestätigen – oder lieber `/kundenbereich`?
- [ ] **Monatlich-Toggle** bei den Paketen: weggelassen (PAGE_SPEC: „mit Produkt klären, sonst weglassen“). Die Buchungsstrecke bietet bereits „Monatlich (42 €/Mt.)“ an – klären, ob wirklich monatlich abgerechnet wird.
- [ ] **„Unsere Empfehlung“** beim Standard-Paket erst durch „Am häufigsten gewählt“ ersetzen, wenn echte Buchungsdaten das belegen.
- [ ] **Premium-Versprechen** „Vor Ort in 1 bis 2 Tagen“ (Notdienst-Sektion, Paket Premium) mit dem Betrieb abgleichen.
- [ ] **Vom Startseiten-Umbau entfernt**: Empfehlungsprogramm (`ReferralProgram`, `/api/referral`), Support-Formular (`SupportForm`, `/api/support`), Testimonials, Kennzahlen, Vergleichstabelle. APIs und Komponenten liegen noch im Repo. Sollen Empfehlung/Support woanders erreichbar sein (z. B. Kundenbereich) oder entfallen?

## Recht (Anwalt)

- [ ] Feinzeile Pakete: „Laufzeit **[12]** Monate, danach monatlich kündbar.“ (`src/components/site/Pakete.tsx`)
- [ ] FAQ „Wie kann ich kündigen?“ → „[Fristen gemäß finaler AGB.]“; ebenso Einleitung auf `/kuendigen`.
- [ ] `/kuendigen`: Formular, Bestätigungsseite und Bestätigungs-Mail gegen § 312k BGB prüfen lassen.
- [ ] AGB-Seite (`/agb`) inhaltlich prüfen – enthält ggf. noch 3-Jahres-Regelungen.
- [ ] Odoo-Seite: `src/lib/odoo.ts` kennt noch `3years` (Vertragstext „1. Jahr gratis“, Abo-Laufzeit). Über UI und API nicht mehr erreichbar, bei Gelegenheit entfernen; Sign-Vorlage in Odoo prüfen.
- [ ] Odoo-Livechat (`OdooLiveChat`) lädt unabhängig von der Cookie-Einwilligung – datenschutzrechtlich prüfen.

## Inhalte / Platzhalter

- [ ] FAQ: „München und Umland: **[Landkreise/PLZ-Bereiche]**.“
- [ ] FAQ: „**[Sole/Wasser ergänzen, falls angeboten.]**“
- [ ] Protokoll-Beispiel: „Vorlauftemperatur – **[Wert]** °C“, „Techniker: **[Name]**“ (`src/components/site/Protokoll.tsx`)
- [ ] „Beispielprotokoll als PDF“: erst mit echtem anonymisiertem PDF → `SAMPLE_PROTOCOL_PDF_URL` in `src/lib/site.ts` setzen.
- [ ] Abschnitt „Wer zu Ihnen kommt“: erst mit echten Teamfotos bauen (`SHOW_TEAM_SECTION`), Aussage „Angestellte Fachkräfte … keine Subunternehmer“ vorher mit der Realität abgleichen.
- [ ] Seitentitel/Description in `src/app/layout.tsx` stammen von der alten Seite („digitales Scheckheft“) – neu formulieren.
- [ ] `StructuredData.tsx`: FAQ-Schema passt nicht mehr zu den sichtbaren Fragen; an die neue FAQ angleichen.

## Bilder (docs/IMAGES.md)

Fehlen noch alle. Ablage unter `public/images/` – beim nächsten Build werden sie automatisch statt der Platzhalterflächen verwendet.

- [ ] `hero-day-desktop.jpg`, `hero-day-mobile.jpg`
- [ ] `night-service-desktop.jpg`, `night-service-mobile.jpg`
- [ ] `detail-fins.jpg`
- [ ] `og-image.jpg` – `layout.tsx` verweist auf `/og-image.jpg` (Root von `public/`), die Datei fehlt schon heute. Pfad bei Ablage vereinheitlichen.
- [ ] Mit echten Bildern: Textkontrast prüfen (v. a. Glas-Button „Premium ansehen“ auf dem Nachtbild, aktuell ca. 4,8:1 auf der Platzhalterfläche), `object-position` je Bild anpassen.

## Technik / Qualität

- [ ] **LCP** mit echtem Hero-Bild neu messen. Aktuell (Lighthouse mobil, ohne Bilder): Performance 94, Accessibility 100, Best Practices 100, SEO 100, LCP 3,0 s. LCP-Element ist derzeit der Text des Cookie-Banners (erscheint nach 1 s) – mit Hero-Foto (`fetchPriority="high"`) sollte das Bild LCP werden. Ziel < 2,0 s.
- [ ] Mobil bricht die Hero-Unterzeile bei 390 px auf zwei Zeilen um (DESIGN.md: eine Zeile) – kürzen oder akzeptieren.
- [ ] Protokoll-Handyrahmen nutzt Radius 8 px (`md`), weil DESIGN.md keine größeren Radien erlaubt – ggf. Ausnahme definieren.
- [ ] Noch im alten Look (`src/app/(legacy)/`): `/buchen` (BookingWidget), `/kundenbereich`, `/blog`, `/impressum`, `/datenschutz`, `/agb`. Schrittweise auf DESIGN.md umstellen; danach `legacy.css`, framer-motion und die alten Sektionen entfernen.
- [ ] `/kuendigen` gegen das echte Odoo testen (Helpdesk-Ticket wird angelegt?) und im Helpdesk-Team die automatische Eingangsbestätigung per E-Mail aktivieren.
- [ ] Deployment prüfen: IONOS-Deploy-Workflow und `vercel.json` mit Next 16 / Node-Version testen, bevor gemergt wird.
