import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildDossier } from './vendor/makefun-game.ts'

const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output'
mkdirSync(destination, { recursive: true })
for (const folder of ['game', 'screenshots']) {
  cpSync(join(import.meta.dirname, folder), join(destination, folder), { recursive: true })
}
const bytes = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 }
})
if (bytes.byteLength > 1572864) throw new Error("Dossier exceeds 1.5 MiB")
writeFileSync(join(destination, 'dossier.json'), bytes)
const screenshotCount = readdirSync(join(destination, 'screenshots'), { withFileTypes: true })
  .filter(file => file.isFile() && /.(png|jpe?g)$/i.test(file.name)).length
console.log('Dossier bytes', bytes.byteLength, 'Screenshots', screenshotCount)
