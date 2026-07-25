/**
 * One-shot migration: pull the remaining hotlinked Unsplash photos into
 * public/images/stock/ and rewrite the source references to local paths.
 *
 * Hotlinking an external CDN costs an extra DNS + TLS handshake before any of
 * these images can start downloading, puts image availability outside our
 * control (four of the original URLs had already 404'd), and prevents them
 * from going through the WebP/responsive pipeline. Unsplash's licence permits
 * self-hosting.
 *
 * Safe to re-run: already-downloaded files are skipped and the source rewrite
 * is a no-op once no unsplash.com URLs remain.
 *
 * Usage: node scripts/localize-stock-images.mjs
 */
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT_DIR = path.join(ROOT, 'public', 'images', 'stock')

// Unsplash photo id -> descriptive local filename. Descriptive names beat
// opaque ids for image search.
const MAP = {
  '1507003211169-0a1dd7228f2d': 'team-portrait-1.jpg',
  '1472099645785-5658abf4ff4e': 'team-portrait-3.jpg',
  '1438761681033-6461ffad8d80': 'team-portrait-4.jpg',
  '1518005020951-eccb494ad742': 'blog-sustainable-architecture.jpg',
  '1615971677499-5467cbab01c0': 'blog-material-selection.jpg',
  '1545324418-cc1a3fa10c00': 'renovation-project.jpg',
  '1497366216548-37526070297c': 'blog-natural-light.jpg',
  '1504307651254-35680f356dfd': 'blog-construction-technology.jpg',
  '1503387762-592deb58ef4e': 'architectural-design.jpg',
  '1541888946425-d81bb19240f5': 'construction-site.jpg',
}

const SOURCE_FILES = [
  'src/pages/About.jsx',
  'src/pages/Blog.jsx',
  'src/pages/BlogPost.jsx',
  'src/pages/ServiceDetail.jsx',
  'src/pages/Services.jsx',
]

async function download() {
  await fs.mkdir(OUT_DIR, { recursive: true })
  for (const [id, name] of Object.entries(MAP)) {
    const dest = path.join(OUT_DIR, name)
    try {
      await fs.access(dest)
      console.log(`  skip (exists) ${name}`)
      continue
    } catch {
      // not downloaded yet
    }
    const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=85`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`${res.status} for ${name} (${id})`)
    await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()))
    console.log(`  saved ${name}`)
  }
}

async function rewriteSources() {
  for (const rel of SOURCE_FILES) {
    const file = path.join(ROOT, rel)
    let text = await fs.readFile(file, 'utf8')
    const original = text
    for (const [id, name] of Object.entries(MAP)) {
      // Match the whole URL including its query string, whatever params it used.
      const re = new RegExp(`https://images\\.unsplash\\.com/photo-${id}[^"']*`, 'g')
      text = text.replace(re, `/images/stock/${name}`)
    }
    if (text !== original) {
      await fs.writeFile(file, text)
      console.log(`  rewrote ${rel}`)
    }
  }
}

console.log('Downloading stock images...')
await download()
console.log('Rewriting source references...')
await rewriteSources()
console.log('Done.')
