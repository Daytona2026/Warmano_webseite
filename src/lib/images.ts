import 'server-only'
import fs from 'node:fs'
import path from 'node:path'

// Prüft beim Build, ob ein Bild aus docs/IMAGES.md schon unter public/images liegt.
// Fehlt es, zeigen die Sektionen die einfarbige Platzhalterfläche.
export function hasImage(file: string): boolean {
  return fs.existsSync(path.join(process.cwd(), 'public', 'images', file))
}
