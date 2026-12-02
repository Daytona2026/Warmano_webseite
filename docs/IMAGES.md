# Bilder für warmano.de – Liste und ChatGPT-Prompts

Alle Stimmungsbilder werden mit ChatGPT (Bildfunktion) erzeugt. Echte Menschen (Team) kommen nur als echte Fotos auf die Seite.

## Übersicht

| Datei (in `public/images/`) | Wo | Format | Endgröße mind. |
|---|---|---|---|
| `hero-day-desktop.jpg` | Hero, Desktop | Querformat | 2560 × 1440 |
| `hero-day-mobile.jpg` | Hero, Mobil | Hochformat 9:16 | 1080 × 1920 |
| `night-service-desktop.jpg` | Notdienst, Desktop | Querformat | 2560 × 1440 |
| `night-service-mobile.jpg` | Notdienst, Mobil | Hochformat 9:16 | 1080 × 1920 |
| `detail-fins.jpg` | „So läuft's“ | 21:9 | 2400 × 1030 |
| `og-image.jpg` | Social-Vorschau | 1200 × 630 | 1200 × 630 |

Solange ein Bild fehlt, baut Claude Code eine einfarbige Platzhalterfläche im selben Seitenverhältnis (Tag: `#DFE5EA`, Nacht: `#1D2330`, Detail: `#E9E7E2`). Dateinamen nicht ändern, dann reicht später das Ersetzen der Dateien.

## So gehst du in ChatGPT vor

1. **Alle Bilder in einem einzigen Chat erzeugen.** Dann bleiben Haus, Gerät und Farbwelt einheitlich. Nach dem ersten guten Bild immer dazuschreiben: „Gleiches Haus und gleiches Gerät wie im vorherigen Bild.“
2. **Querformat und Hochformat getrennt anfordern** (ChatGPT erzeugt Quer- und Hochformat, aber kein 21:9 – das wird nachträglich beschnitten).
3. **Pro Motiv 4–6 Varianten** erzeugen und nur die beste nehmen. Kriterien: Gerät sieht plausibel aus (Ventilator, Lamellen, Standfüße, Leitungen zur Hauswand), keine verbogenen Linien, keine Schrift, oben genug ruhige Fläche für den Titel.
4. **Hochskalieren:** ChatGPT liefert ca. 1,5k Pixel. Für Vollbild auf Desktop auf mind. 2560 px Breite hochskalieren (z. B. Topaz Gigapixel, Magnific, Krea Upscaler, Photoshop „Super Zoom“).
5. **Exportieren:** JPG, Qualität ~80, sRGB. Claude Code/Next.js erzeugt daraus automatisch AVIF/WebP.
6. Prüfen: Sieht auf einem echten Handy-Bildschirm nichts „zu perfekt“ aus? Wenn doch: leichte Körnung (2–3 %) in Lightroom/Photoshop hilft.

Die Prompts sind auf Englisch, weil die Bildmodelle damit zuverlässiger arbeiten.

---

## 1. Hero bei Tag – `hero-day-desktop.jpg`

```
Create a photorealistic architectural photograph in landscape format.
A modern, plain white air-source heat pump outdoor unit stands on light grey concrete pavers next to a contemporary single-family house in a quiet Munich suburb. The house has white render, dark anthracite window frames and a clean flat or low-pitched roof. A short copper-coloured pipe connection runs from the unit into the wall.
Soft overcast morning light, no harsh shadows, slightly cool and muted colours. Shot at eye level with a 50mm lens, shallow depth of field, the heat pump in sharp focus in the lower middle third of the frame.
The upper 40 percent of the image is calm, empty pale sky and wall so a headline can sit there.
Minimal, calm, premium editorial photography. No people, no text, no logos or brand names on the unit, no plants in the foreground.
```

## 2. Hero bei Tag, Hochformat – `hero-day-mobile.jpg`

```
Same house and the same heat pump as in the previous image, now in portrait format.
The heat pump sits in the lower third of the frame, the upper half is calm empty pale sky and white wall for a headline.
Same light, same colours, same lens look. No people, no text, no logos.
```

## 3. Notdienst bei Nacht – `night-service-desktop.jpg`

```
Same house and the same heat pump as before, now at night in winter, landscape format.
Warm amber light glows from two or three windows of the house. A thin layer of fresh snow covers the ground and the top of the heat pump. Cold deep-blue night sky. A faint wisp of vapour rises from the unit, showing it is running.
Realistic long-exposure night photograph, calm and quiet, not dramatic, no lens flares, no stars.
The upper 40 percent of the image is dark, empty sky for a white headline.
No people, no text, no logos.
```

## 4. Notdienst bei Nacht, Hochformat – `night-service-mobile.jpg`

```
Same night scene as the previous image, now in portrait format.
Heat pump and lit windows in the lower third, dark empty sky in the upper half for a headline.
No people, no text, no logos.
```

## 5. Detail – `detail-fins.jpg`

```
Close-up photograph of the side of the same white heat pump outdoor unit: clean aluminium heat exchanger fins and part of the round fan grille, crisp and freshly cleaned. Soft daylight from the side shows the fine texture of the fins.
Landscape format, calm composition with the fins running across the frame, very shallow depth of field.
Premium industrial product photography, muted colours, no people, no hands, no tools, no text, no logos.
```
Danach auf 21:9 beschneiden.

## 6. Social-Vorschau – `og-image.jpg`

Aus `hero-day-desktop.jpg` auf 1200 × 630 beschneiden. Text wird nicht ins Bild geschrieben.

---

## Alt-Texte (für Claude Code)

| Datei | Alt-Text |
|---|---|
| hero-day-* | Wärmepumpe vor einem modernen Einfamilienhaus am Vormittag |
| night-service-* | Wärmepumpe im Schnee vor einem beleuchteten Haus bei Nacht |
| detail-fins | Frisch gereinigte Lamellen und Ventilatorgitter einer Wärmepumpe |

## Hinweise

- Generierte Bilder nicht als „echtes Kundenprojekt“ bezeichnen. Sie sind Stimmungsbilder.
- Keine Bilder von echten Hersteller-Geräten mit erkennbarem Design oder Logo nachbauen lassen.
- Sobald echte Fotos vom Team und von echten Einsätzen existieren, ersetzen sie die generierten Bilder Schritt für Schritt.
