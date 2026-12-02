# warmano.de – Projektregeln für Claude Code

Wir bauen die Startseite von warmano.de komplett neu, im reduzierten Tesla-Stil. Warmano verkauft ausschließlich Wartungs-Abos für Wärmepumpen in München und Umland (Basis 249 €, Standard 349 €, Premium 499 € pro Jahr).

## Pflichtlektüre vor jeder Änderung

1. `DESIGN.md` – Designsystem (Tokens, Komponenten, Verbote). **Ist verbindlich.**
2. `docs/PAGE_SPEC.md` – Aufbau und finale Texte der Startseite.
3. `docs/IMAGES.md` – Bilddateien, Formate, Alt-Texte.
4. `docs/reference/entwurf-tesla-stil.html` – visueller Entwurf. Zeigt Stimmung und Proportionen, **nicht** den finalen Aufbau (der steht in PAGE_SPEC.md).
5. `docs/reference/tesla-DESIGN.md` – Designanalyse des Vorbilds (MIT, VoltAgent/awesome-design-md). Nur Prinzipien übernehmen, nie Tesla-Marke, -Farbe oder -Texte.

## Stack

- Next.js (App Router, aktuelle stabile Version), TypeScript strict, Tailwind CSS v4 mit Tokens aus `DESIGN.md` in `@theme` (globals.css).
- Schrift: Manrope über `next/font/google` (400/500/600), als CSS-Variable.
- Bilder: `next/image`, Dateien unter `public/images/` mit den Namen aus IMAGES.md. Fehlende Bilder → einfarbige Platzhalter, keine Stockfotos, keine Platzhalter-Dienste.
- Keine UI-Bibliothek mit eigenem Look (kein shadcn-Standard-Theme, kein DaisyUI, kein MUI). Eigene, kleine Komponenten in `components/`.
- Icons nur, wo zwingend nötig (Menü, Schließen, FAQ-Plus): Lucide, Strichstärke 1.5, Farbe `currentColor`.
- Keine Animationsbibliothek. Übergänge nur per CSS (330 ms, Easing aus DESIGN.md).

## Arbeitsweise

- Prüfe zuerst, ob dieses Repo schon die alte warmano.de enthält. Wenn ja: neue Startseite auf eigenem Branch `redesign/tesla`, die bestehende Buchungsstrecke, das Kundenportal und Integrationen **nicht** anfassen, nur verlinken. Nie direkt auf `main` pushen.
- Baue in kleinen Schritten, nach jedem Schritt `npm run build` und `npm run lint` grün.
- Nach jeder Sektion: Screenshot bei 1440 px und 390 px Breite (Playwright) und gegen DESIGN.md prüfen, besonders die Liste „Verboten (KI-Look)“.
- Texte 1:1 aus PAGE_SPEC.md übernehmen. Nichts dazuerfinden: keine Kundenzahlen, Bewertungen, Testimonials, Auszeichnungen, Prozentangaben.
- Platzhalter in `[ECKIGEN KLAMMERN]` sichtbar lassen und am Ende in `TODO.md` auflisten.

## Rechtliches (nicht verhandelbar)

- **Kündigungsbutton:** Footer-Link „Vertrag kündigen“ auf `/kuendigen` mit Kündigungsformular (§ 312k BGB). Muss auf jeder Seite erreichbar sein.
- **Laufzeit:** Keine Angebote mit mehr als 24 Monaten Erstlaufzeit darstellen (§ 309 Nr. 9 BGB). Das alte „3 Jahre, 1. Jahr gratis“ entfällt.
- **Keine erfundenen Belege:** Keine Bewertungen, Sterne, Kundenzahlen oder Zitate, solange sie nicht echt und belegbar sind.
- **Impressum:** Anbieter-Gesellschaft muss überall identisch sein (`[GESELLSCHAFT]` – vom Inhaber festzulegen).
- Herstellernamen nur als Text, keine Logos.
- Finale Texte zu Laufzeit, Kündigung und AGB werden vom Anwalt geprüft – im Code als Platzhalter markieren.

## Qualitätsziele

- Lighthouse mobil: Performance ≥ 90, Accessibility 100, Best Practices 100, SEO 100.
- LCP < 2,0 s (Hero-Bild mit `priority`, korrekte `sizes`).
- Kontrast überall ≥ 4,5:1, auch Text über Bildern.
- Seite funktioniert ohne JavaScript lesbar (Paketauswahl darf JS brauchen, Buchungslink muss trotzdem gehen).
