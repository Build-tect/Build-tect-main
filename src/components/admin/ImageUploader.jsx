import { useRef, useState } from 'react'
import { Upload, X, ImageIcon } from 'lucide-react'

/**
 * Reusable image uploader for admin pages.
 *
 * Props:
 *  - value        : string   — current image URL or base64 (single mode)
 *  - values       : string[] — current image URLs (multi mode)
 *  - onChange     : (url: string) => void         — single mode callback
 *  - onChangeMulti: (urls: string[]) => void      — multi mode callback
 *  - multiple     : boolean  — allow multiple files (default false)
 *  - label        : string   — optional label override
 */
export default function ImageUploader({
  value = '',
  values = [],
  onChange,
  onChangeMulti,
  multiple = false,
  label = multiple ? 'Upload Images' : 'Upload Image',
}) {
  const inputRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)

  /* Convert File → base64 data URL */
  const readFile = (file) =>
    new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => resolve(e.target.result)
      reader.readAsDataURL(file)
    })

  const handleFiles = async (files) => {
    const imageFiles = Array.from(files).filter((f) => f.type.startsWith('image/'))
    if (!imageFiles.length) return

    if (multiple) {
      const urls = await Promise.all(imageFiles.map(readFile))
      onChangeMulti?.([...values, ...urls])
    } else {
      const url = await readFile(imageFiles[0])
      onChange?.(url)
    }
  }

  const handleInputChange = (e) => handleFiles(e.target.files)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    handleFiles(e.dataTransfer.files)
  }

  const removeImage = (idx) => {
    if (multiple) {
      onChangeMulti?.(values.filter((_, i) => i !== idx))
    } else {
      onChange?.('')
    }
  }

  /* ── Styles ─────────────────────────────── */
  const dropZoneStyle = {
    border: `2px dashed ${dragOver ? '#B7875A' : 'rgba(183,135,90,0.35)'}`,
    borderRadius: 10,
    padding: '20px 16px',
    textAlign: 'center',
    cursor: 'pointer',
    background: dragOver ? 'rgba(183,135,90,0.08)' : 'rgba(255,255,255,0.03)',
    transition: 'all 0.2s',
  }

  const thumbStyle = {
    position: 'relative',
    width: 80,
    height: 70,
    borderRadius: 8,
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.12)',
    flexShrink: 0,
  }

  const removeBtnStyle = {
    position: 'absolute',
    top: 3,
    right: 3,
    background: 'rgba(0,0,0,0.7)',
    border: 'none',
    borderRadius: '50%',
    width: 18,
    height: 18,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    padding: 0,
  }

  /* ── Single mode ─────────────────────────── */
  if (!multiple) {
    return (
      <div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>
          {label}
        </div>

        {/* Preview */}
        {value && (
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: 10 }}>
            <img
              src={value}
              alt="preview"
              style={{ height: 80, maxWidth: 180, borderRadius: 8, objectFit: 'cover', border: '1px solid rgba(255,255,255,0.12)' }}
            />
            <button onClick={() => removeImage()} style={removeBtnStyle}>
              <X size={11} color="#fff" />
            </button>
          </div>
        )}

        {/* Drop zone */}
        <label
          style={dropZoneStyle}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleInputChange}
          />
          <Upload size={22} color="rgba(183,135,90,0.7)" style={{ margin: '0 auto 8px' }} />
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: '0 0 4px' }}>
            <span style={{ color: '#B7875A', fontWeight: 600 }}>Click to upload</span> or drag & drop
          </p>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11, margin: 0 }}>
            JPG, PNG, WEBP — Max 5MB
          </p>
        </label>
      </div>
    )
  }

  /* ── Multi mode ──────────────────────────── */
  return (
    <div>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>
        {label} {values.length > 0 && <span style={{ color: '#B7875A' }}>({values.length})</span>}
      </div>

      {/* Thumbnails */}
      {values.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          {values.map((url, idx) => (
            <div key={idx} style={thumbStyle}>
              <img src={url} alt={`img-${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <button onClick={() => removeImage(idx)} style={removeBtnStyle}>
                <X size={11} color="#fff" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Drop zone */}
      <label
        style={dropZoneStyle}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: 'none' }}
          onChange={handleInputChange}
        />
        <ImageIcon size={22} color="rgba(183,135,90,0.7)" style={{ margin: '0 auto 8px' }} />
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: '0 0 4px' }}>
          <span style={{ color: '#B7875A', fontWeight: 600 }}>Click to upload</span> or drag & drop
        </p>
        <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: 11, margin: 0 }}>
          JPG, PNG, WEBP — select multiple at once
        </p>
      </label>
    </div>
  )
}
