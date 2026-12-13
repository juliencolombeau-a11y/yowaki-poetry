/*
 * Génère les icônes du site à partir du monogramme « Y ».
 *
 * Dépendance ponctuelle (non conservée dans package.json) :
 *   npm install --no-save --package-lock=false sharp
 *   node scripts/generate-icons.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import sharp from 'sharp'

const root = resolve(import.meta.dirname, '..')
const publicDir = resolve(root, 'public')
const iconsDir = resolve(publicDir, 'icons')

const brand = '#A84618'
const cream = '#F4EFE4'

function iconSvg({ rounded = true, inset = 0 } = {}) {
  const radius = rounded ? 112 : 0
  const scale = 1 - inset * 2
  const offset = 512 * inset
  const glyph = `<path d="M166 150 L256 270 L346 150" fill="none" stroke="${cream}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M256 270 L256 382" fill="none" stroke="${cream}" stroke-width="58" stroke-linecap="round"/>`
  const content = inset
    ? `<g transform="translate(${offset} ${offset}) scale(${scale}) translate(${-offset} ${-offset})">${glyph}</g>`
    : glyph
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${radius}" fill="${brand}"/>
  ${content}
</svg>`
}

await mkdir(iconsDir, { recursive: true })

const rounded = Buffer.from(iconSvg())
const fullBleed = Buffer.from(iconSvg({ rounded: false }))
const maskable = Buffer.from(iconSvg({ rounded: false, inset: 0.12 }))

await writeFile(resolve(publicDir, 'favicon.svg'), rounded)

const png = (input, size) => sharp(input).resize(size, size).png({ compressionLevel: 9 })

await Promise.all([
  png(rounded, 32).toFile(resolve(iconsDir, 'icon-32.png')),
  png(rounded, 192).toFile(resolve(iconsDir, 'icon-192.png')),
  png(rounded, 512).toFile(resolve(iconsDir, 'icon-512.png')),
  png(fullBleed, 180).toFile(resolve(iconsDir, 'apple-touch-icon.png')),
  png(maskable, 512).toFile(resolve(iconsDir, 'icon-maskable-512.png')),
])

// Image de partage social : bandeau existant centré sur fond crème.
const bannerUrl = 'https://res.cloudinary.com/dqc9sksg/image/upload/f_auto,q_auto,w_1920/v1790426661/Bandeau_site_de_po%C3%A8mes_Yowaki.png'
const response = await fetch(bannerUrl)
if (!response.ok) {
  throw new Error(`Téléchargement du bandeau impossible (${response.status})`)
}
const banner = await sharp(Buffer.from(await response.arrayBuffer()))
  .resize({ width: 1120 })
  .png()
  .toBuffer()
const bannerMeta = await sharp(banner).metadata()
const top = Math.round((630 - (bannerMeta.height ?? 0)) / 2)

await sharp({ create: { width: 1200, height: 630, channels: 3, background: cream } })
  .composite([{ input: banner, top, left: 40 }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(resolve(publicDir, 'og-image.jpg'))

console.log('Icônes et image de partage générées dans public/')
