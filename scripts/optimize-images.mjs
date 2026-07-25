/**
 * Image optimization pass.
 *
 * For every JPEG/PNG under public/ (excluding the generated output dir and the
 * favicon, which is referenced directly at a fixed path):
 *
 *  1. Recompresses the original in place, capped at MAX_ORIGINAL_WIDTH. This is
 *     the <img src> fallback for browsers without WebP support, and it is what
 *     stops a 20 MB source photo from shipping in dist/.
 *  2. Emits WebP derivatives at RESPONSIVE_WIDTHS into public/img/, using
 *     slugified filenames — srcset is space-separated, so URLs containing
 *     spaces or apostrophes cannot appear in it unencoded.
 *  3. Writes src/data/imageManifest.json mapping each original public path to
 *     its intrinsic dimensions and available widths, so <SmartImage> can emit
 *     correct width/height (preventing layout shift) without hardcoding.
 *
 * Originals are recoverable from git; this is intentionally destructive so the
 * built output does not carry both a huge original and its derivatives.
 *
 * Usage: npm run optimize:images
 */
import sharp from 'sharp'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PUBLIC_DIR = path.join(ROOT, 'public')
const OUT_DIR = path.join(PUBLIC_DIR, 'img')
const MANIFEST = path.join(ROOT, 'src', 'data', 'imageManifest.json')

const RESPONSIVE_WIDTHS = [480, 960, 1920]
const MAX_ORIGINAL_WIDTH = 1920
const JPEG_QUALITY = 82
const WEBP_QUALITY = 78

// Referenced at fixed paths in index.html — leave untouched.
const SKIP = new Set(['favicon.jpg', 'favicon.svg'])

const slug = (s) =>
  s
    .normalize('NFKD')
    .replace(/['’]/g, '')
    .replace(/[^a-zA-Z0-9./-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()

async function walk(dir) {
  const out = []
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (full === OUT_DIR) continue
      out.push(...(await walk(full)))
    } else if (/\.(jpe?g|png)$/i.test(entry.name) && !SKIP.has(entry.name)) {
      out.push(full)
    }
  }
  return out
}

const bytes = (n) => `${(n / 1024 / 1024).toFixed(2)} MB`

async function main() {
  const files = (await walk(PUBLIC_DIR)).sort()
  const manifest = {}
  let before = 0
  let after = 0

  // Recompressing an already-processed JPEG re-applies lossy encoding, so a
  // previous run's manifest is used to skip step 1 for files that are already
  // at their recorded output dimensions. Derivatives are always regenerated.
  let previous = {}
  try {
    previous = JSON.parse(await fs.readFile(MANIFEST, 'utf8'))
  } catch {
    // First run — no manifest yet.
  }

  for (const file of files) {
    const rel = path.relative(PUBLIC_DIR, file).split(path.sep).join('/')
    const publicPath = `/${rel}`
    const isPng = /\.png$/i.test(file)

    const srcBuf = await fs.readFile(file)
    before += srcBuf.length

    const meta = await sharp(srcBuf).metadata()
    const targetWidth = Math.min(meta.width ?? MAX_ORIGINAL_WIDTH, MAX_ORIGINAL_WIDTH)

    // 1. Recompress the original in place (sharp cannot read and write the same
    //    path in one pass, so buffer first, then overwrite).
    const done = previous[publicPath]
    const alreadyOptimized = done && done.w === meta.width && done.h === meta.height

    if (alreadyOptimized) {
      after += srcBuf.length
    } else {
      const pipeline = sharp(srcBuf)
        .rotate() // bake in EXIF orientation before we drop the metadata
        .resize({ width: targetWidth, withoutEnlargement: true })
      const optimized = await (isPng
        ? pipeline.png({ compressionLevel: 9, palette: true }).toBuffer()
        : pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toBuffer())

      // Only overwrite if we actually saved something.
      if (optimized.length < srcBuf.length) {
        await fs.writeFile(file, optimized)
        after += optimized.length
      } else {
        after += srcBuf.length
      }
    }

    const finalMeta = await sharp(await fs.readFile(file)).metadata()

    // 2. WebP derivatives, never upscaling past the real width.
    const relNoExt = rel.replace(/\.(jpe?g|png)$/i, '')
    const outBase = `img/${slug(relNoExt)}`
    await fs.mkdir(path.join(PUBLIC_DIR, path.dirname(outBase)), { recursive: true })

    // Always offer the image's true width as the top entry, otherwise a 1672px
    // hero would cap its srcset at 960w and render soft on wide displays.
    const widths = RESPONSIVE_WIDTHS.filter((w) => w <= finalMeta.width)
    if (!widths.includes(finalMeta.width)) widths.push(finalMeta.width)
    widths.sort((a, b) => a - b)

    for (const w of widths) {
      const outPath = path.join(PUBLIC_DIR, `${outBase}-${w}.webp`)
      const buf = await sharp(await fs.readFile(file))
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: WEBP_QUALITY })
        .toBuffer()
      await fs.writeFile(outPath, buf)
      after += buf.length
    }

    manifest[publicPath] = {
      base: `/${outBase}`,
      w: finalMeta.width,
      h: finalMeta.height,
      widths,
    }
  }

  await fs.mkdir(path.dirname(MANIFEST), { recursive: true })
  await fs.writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`)

  console.log(`Processed ${files.length} images`)
  console.log(`  originals before: ${bytes(before)}`)
  console.log(`  originals + webp derivatives after: ${bytes(after)}`)
  console.log(`  manifest: ${path.relative(ROOT, MANIFEST)}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
