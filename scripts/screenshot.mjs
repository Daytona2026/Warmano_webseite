// Screenshots bei 1440 px und 390 px (siehe CLAUDE.md, Arbeitsweise).
// Aufruf: node scripts/screenshot.mjs <url> <ausgabe-ordner> [css-selektor ...]
// Ohne Selektor wird die ganze Seite aufgenommen, sonst jedes passende Element.
import { chromium } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'

const [url, outDir, ...selectors] = process.argv.slice(2)
if (!url || !outDir) {
  console.error('Aufruf: node scripts/screenshot.mjs <url> <ausgabe-ordner> [css-selektor ...]')
  process.exit(1)
}

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'mobile-390', width: 390, height: 844 },
]

fs.mkdirSync(outDir, { recursive: true })
const browser = await chromium.launch()

for (const viewport of VIEWPORTS) {
  const page = await browser.newPage({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)

  if (selectors.length === 0) {
    const file = path.join(outDir, `${viewport.name}.png`)
    await page.screenshot({ path: file, fullPage: true })
    console.log(file)
  }

  for (const selector of selectors) {
    const element = page.locator(selector).first()
    await element.scrollIntoViewIfNeeded()
    const slug = selector.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '')
    const file = path.join(outDir, `${viewport.name}-${slug}.png`)
    await element.screenshot({ path: file })
    console.log(file)
  }

  await page.close()
}

await browser.close()
