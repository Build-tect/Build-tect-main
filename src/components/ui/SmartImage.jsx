import manifest from '../../data/imageManifest.json'

/**
 * Responsive image with WebP sources, intrinsic dimensions and sane loading
 * defaults.
 *
 * Takes the original public path (e.g. "/Mr.Shiva/L1 01.jpg") and resolves it
 * against the manifest written by scripts/optimize-images.mjs. Falls back to a
 * plain <img> on the original path if the image is not in the manifest, so a
 * missed optimization pass degrades rather than breaks.
 *
 * Props:
 *  - src:      original public path, exactly as it appears in public/
 *  - alt:      required; empty string is valid for decorative images
 *  - priority: true for above-the-fold / LCP images — loads eagerly at high
 *              priority instead of lazily
 *  - sizes:    CSS sizes hint; pass the rendered width so the browser picks the
 *              smallest adequate source (defaults to 100vw, which over-fetches)
 *  - as:       element to render, e.g. motion.img, so callers keep animations
 */
export default function SmartImage({
  src,
  alt,
  priority = false,
  sizes = '100vw',
  as: Img = 'img',
  className = '',
  ...props
}) {
  const entry = manifest[src]

  const loading = priority ? 'eager' : 'lazy'
  const shared = {
    alt,
    className,
    loading,
    decoding: priority ? 'sync' : 'async',
    ...(priority ? { fetchpriority: 'high' } : {}),
    ...props,
  }

  if (!entry) {
    return <Img src={src} {...shared} />
  }

  const srcSet = entry.widths.map((w) => `${entry.base}-${w}.webp ${w}w`).join(', ')

  return (
    <picture>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      {/* width/height give the browser an aspect ratio up front (no layout
          shift); the utility classes on className still control rendered size */}
      <Img src={src} width={entry.w} height={entry.h} {...shared} />
    </picture>
  )
}
