/**
 * Builds the 1200x630 Open Graph / Twitter share card.
 *
 * The previous og:image was favicon.jpg — a logo on black, which crops badly
 * and tells a scroller nothing. This composites a real project photograph with
 * a dark scrim and the wordmark, at the exact 1.91:1 ratio Facebook, LinkedIn,
 * WhatsApp and X expect, so no platform re-crops it.
 *
 * Usage: node scripts/generate-og-image.mjs
 */
import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = path.join(ROOT, 'public', 'Mr.Shridhar', 'living room.jpg')
const OUT = path.join(ROOT, 'public', 'og-image.jpg')

const W = 1200
const H = 630

// Escaped for XML: the SVG overlay is parsed as markup.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const overlay = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%"   stop-color="#0d0d0d" stop-opacity="0.94"/>
      <stop offset="55%"  stop-color="#0d0d0d" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#0d0d0d" stop-opacity="0.30"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#scrim)"/>
  <rect x="72" y="212" width="64" height="4" fill="#B5835A"/>
  <text x="72" y="180"
        font-family="Montserrat, Helvetica, Arial, sans-serif" font-weight="700"
        font-size="64" fill="#F5F0E8" letter-spacing="1">${esc('Buildtecture')}</text>
  <text x="72" y="286"
        font-family="Georgia, 'Times New Roman', serif" font-style="italic"
        font-size="40" fill="#D9B08C">${esc('where design meets durability')}</text>
  <text x="72" y="366"
        font-family="Helvetica, Arial, sans-serif" font-size="27" fill="#F5F0E8"
        opacity="0.92">${esc('Architecture · Construction · Renovation · Materials')}</text>
  <text x="72" y="546"
        font-family="Helvetica, Arial, sans-serif" font-weight="700"
        font-size="25" fill="#B5835A" letter-spacing="3">${esc('BENGALURU, INDIA')}</text>
</svg>`)

await sharp(SOURCE)
  .resize(W, H, { fit: 'cover', position: 'attention' })
  .composite([{ input: overlay, top: 0, left: 0 }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(OUT)

const meta = await sharp(OUT).metadata()
console.log(`Wrote ${path.relative(ROOT, OUT)} — ${meta.width}x${meta.height}`)
