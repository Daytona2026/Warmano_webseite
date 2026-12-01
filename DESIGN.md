---
version: alpha
name: Warmano
description: >-
  Radikal reduzierte Marken-Website für ein Wärmepumpen-Wartungsabo in München.
  Inspiriert vom Tesla-Webauftritt: bildschirmfüllende Fotografie trägt die Emotion,
  die Oberfläche tritt fast vollständig zurück. Eine einzige Akzentfarbe (Warmano Glut)
  nur für die Hauptaktion. Keine Verläufe, keine Schatten, keine Glow-Effekte, keine Muster.

colors:
  accent: "#C2410C"          # Warmano Glut – NUR Primär-Buttons und aktive Auswahl
  accent-hover: "#9A3412"
  on-accent: "#FFFFFF"
  ink: "#171A20"             # Überschriften, Navigation, Hero-Text auf hellem Bild
  graphite: "#393C41"        # Fließtext
  pewter: "#5C5E62"          # Sekundärtext, Unterzeilen
  fog: "#8E8E8E"             # Platzhalter, deaktiviert
  line: "#D0D1D2"            # Rahmen von Karten/Inputs
  line-soft: "#EEEEEE"       # Trennlinien
  canvas: "#FFFFFF"          # Standardhintergrund
  ash: "#F4F4F4"             # Alternativ-Fläche, Sekundär-Button
  carbon: "#171A20"          # dunkle Flächen (Nacht-Sektion, Footer optional)
  on-dark: "#FFFFFF"
  on-dark-muted: "#D0D1D2"
  glass: "rgba(255,255,255,0.75)"   # Navigation beim Scrollen (backdrop-blur)
  button-on-photo: "rgba(244,244,244,0.65)"  # Sekundär-Button über Fotos

typography:
  family: "Manrope, system-ui, -apple-system, Arial, sans-serif"
  hero-title:   { fontSize: 40px, fontWeight: 500, lineHeight: 1.2, letterSpacing: -0.5px }
  hero-sub:     { fontSize: 14px, fontWeight: 400, lineHeight: 1.43 }
  section-title:{ fontSize: 32px, fontWeight: 500, lineHeight: 1.25, letterSpacing: -0.3px }
  card-title:   { fontSize: 17px, fontWeight: 600, lineHeight: 1.4 }
  price:        { fontSize: 28px, fontWeight: 500, lineHeight: 1.2 }
  body:         { fontSize: 14px, fontWeight: 400, lineHeight: 1.5 }
  body-lg:      { fontSize: 17px, fontWeight: 400, lineHeight: 1.6 }   # nur in Erklär-Abschnitten
  nav:          { fontSize: 14px, fontWeight: 500, lineHeight: 1.0 }
  button:       { fontSize: 14px, fontWeight: 500, lineHeight: 1.0 }
  fine-print:   { fontSize: 12px, fontWeight: 400, lineHeight: 1.4 }

rounded:
  none: 0px
  sm: 4px      # Buttons, Karten, Inputs – Standard
  md: 8px      # nur Bildausschnitte in Erklär-Abschnitten
  full: 9999px # nur Toggle-Track, sonst nicht verwenden

spacing:
  unit: 8px
  scale: [4, 8, 12, 16, 24, 32, 40, 48, 64, 96, 128]
  content-max: 1100px
  page-padding-desktop: 32px
  page-padding-mobile: 24px

motion:
  duration: 330ms
  easing: "cubic-bezier(0.5, 0, 0, 0.75)"
  rule: "Nur Farb-, Hintergrund- und Opacity-Übergänge. Keine Slide-, Bounce- oder Scroll-Reveal-Animationen."
---

# Warmano Design System

## 1. Haltung

Warmano verkauft Ruhe: Einmal im Jahr kommt jemand, wartet die Wärmepumpe, dokumentiert alles, und man muss sich um nichts kümmern. Die Website zeigt genau das. **Das Bild trägt die Emotion, die Oberfläche verschwindet.** Jedes Element, das nicht hilft, eine Entscheidung zu treffen, fliegt raus.

Vorbild ist der Tesla-Webauftritt (Designanalyse aus `VoltAgent/awesome-design-md`, MIT-Lizenz, liegt unter `docs/reference/tesla-DESIGN.md`). Wir übernehmen die **Prinzipien**, nicht die Marke: eigene Farbe, eigene Schrift, eigene Bilder, eigene Texte.

## 2. Farben

- **Warmano Glut `#C2410C`** ist die einzige Buntfarbe. Sie erscheint ausschließlich auf Primär-Buttons („Mitglied werden“, „Weiter zur Buchung“) und auf dem Rahmen des ausgewählten Pakets. Nie für Überschriften, Icons, Flächen oder Dekoration. Weißer Text auf Glut hat ca. 5,2:1 Kontrast (AA erfüllt).
- Alles andere sind die Graustufen aus dem Token-Block. Weiß ist die Standardfläche, `ash` nur für Sekundär-Buttons und sehr dezente Abschnittswechsel.
- Die Akzentfarbe ist bewusst ein Token: Wenn sich die Marke ändert, wird nur `--color-accent` getauscht.

## 3. Typografie

- **Eine Schrift: Manrope** (Google Font, über `next/font/google` laden, Gewichte 400/500/600). Kein Inter, kein Space Grotesk, keine Serif.
- Überschriften maximal Gewicht 500, Kartentitel 600. Nie 700/800, nie Großbuchstaben-Eyebrows über Überschriften, keine Text-Verläufe, keine Text-Schatten.
- Hero-Titel sind kurz (2–4 Wörter) und stehen zentriert oben im Bild. Die Unterzeile ist eine einzige Zeile mit Fakten, getrennt durch „·“.
- Fließtext in Erklär-Abschnitten darf `body-lg` (17 px) nutzen, maximal 65 Zeichen Zeilenlänge.

## 4. Layout

### Vollbild-Sektionen (Hero und Notdienst)
- Höhe `100svh` (mindestens 640 px), Bild `object-fit: cover`, randlos.
- Titel + Unterzeile zentriert, ca. 15 % vom oberen Rand.
- Buttons zentriert, ca. 64 px vom unteren Rand. Desktop: nebeneinander, je min. 240 px breit. Mobil: untereinander, volle Breite minus 24 px Rand.
- Der Bildausschnitt muss oben ruhigen Himmel/Fläche für den Text haben. Für Mobil gibt es eigene Hochformat-Bilder (siehe `docs/IMAGES.md`), keine einfache Beschneidung.
- Textfarbe richtet sich nach dem Bild: heller Himmel → `ink`, Nachtbild → `on-dark`.

### Erklär-Sektionen (darunter)
- Weißer Hintergrund, Inhalt max. 1100 px, viel Luft: 96–128 px vertikal auf Desktop, 64 px mobil.
- Sektionstitel zentriert, `section-title`. Keine Eyebrow-Labels, keine Icons in Kreisen, keine Karten mit farbigem Rand oben oder links.
- Raster: maximal 3 Spalten, mobil 1 Spalte.

### Navigation
- Liegt transparent über dem Hero: Wortmarke links, 4 Links rechts, kein Hintergrund, kein Rahmen.
- Ab 80 px Scroll: Hintergrund `glass` mit `backdrop-filter: blur(16px)`, Übergang 330 ms.
- Hover auf Nav-Links: Hintergrund `rgba(23,26,32,0.06)`, Radius 4 px. Mobil: Menü-Button, Vollbild-Overlay in Weiß, Links untereinander in 17 px.

## 5. Komponenten

| Komponente | Spezifikation |
|---|---|
| Primär-Button | Hintergrund `accent`, Text weiß, 14 px/500, Padding 12×20 px, Radius 4 px, min. Höhe 44 px. Hover `accent-hover`. Kein Schatten, kein Verlauf, kein Pfeil-Icon. |
| Sekundär-Button | Hintergrund `ash` (auf Fotos `button-on-photo` mit `backdrop-filter: blur(8px)`), Text `graphite`. Sonst wie Primär. |
| Text-Link | `ink`, unterstrichen bei Hover, 330 ms. |
| Paket-Karte | Weiß, Rahmen 1 px `line`, Radius 4 px, Padding 24 px. Ausgewählt: Rahmen 2 px `accent` (Padding 23 px, damit nichts springt). Inhalt: Name (card-title), Preis (price) + „/ Jahr“ in `pewter`, 2–4 Leistungszeilen in `pewter`. Keine Häkchen-Icons, keine „Beliebt“-Pille – stattdessen eine Textzeile „Am häufigsten gewählt“ in `pewter`, 12 px. |
| Segment-Toggle | Track `ash`, Radius 4 px, Padding 4 px; aktives Segment weiß, Text `ink`; inaktiv transparent, `pewter`. |
| FAQ | Native `<details>`, Trennlinie `line-soft`, Frage 17 px/500, Plus/Minus als dünne Linie (1,5 px), keine Chevrons in Kreisen. |
| Bild in Erklär-Sektion | Radius 0 oder 8 px, nie Schatten, nie Rahmen. |
| Footer | Zentriert, 12 px `pewter`, Links nebeneinander. Enthält Pflicht-Link „Vertrag kündigen“. |

## 6. Bilder

- Alle Stimmungsbilder sind fotografisch: Gebäude, Gerät, Licht, Wetter. **Keine Menschen in generierten Bildern.** Echte Mitarbeiter nur mit echten Fotos.
- Keine Herstellerlogos auf Geräten.
- Einheitliche Farbwelt: entsättigt, natürliches Licht, leicht kühl am Tag, warmes Fensterlicht in der Nacht.
- Technik: `next/image`, AVIF/WebP, Hero mit `priority` und `sizes="100vw"`, alle anderen lazy. Dateien und Formate stehen in `docs/IMAGES.md`.

## 7. Verboten (KI-Look)

Diese Muster machen die Seite generisch und sind ausdrücklich nicht erlaubt:

- Verläufe jeder Art als Hintergrund, Glow/Leuchten, Gitter- oder Punkt-Muster im Hintergrund
- Glasmorphism-Karten (Ausnahme: Navigation beim Scrollen und Sekundär-Button über Fotos)
- Schatten auf Karten und Buttons
- Uppercase-Eyebrows oder Pillen über Überschriften („✨ Neu“, „MÜNCHEN“)
- Icon-Raster mit 3–6 gleichen Feature-Karten, Icons in farbigen Kreisen
- Emojis, Sterne-Bewertungen, Fantasie-Kennzahlen („200+ Kunden“, „4.9/5“)
- Scroll-Animationen (fade-up, slide-in), Zähler-Animationen, Parallax
- Mehr als eine Buntfarbe

## 8. Barrierefreiheit

- Kontrast mind. 4,5:1 für Text, auch über Bildern (Bildauswahl entsprechend, notfalls sehr dezenter, flächiger Abdunkler nur im Textbereich – kein sichtbarer Verlauf).
- Alle Buttons echte `<a>`/`<button>`, Fokus-Ring 2 px `ink` mit 2 px Abstand.
- Touch-Ziele mind. 44 px. `prefers-reduced-motion` respektieren.
