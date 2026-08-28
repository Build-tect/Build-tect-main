/**
 * Minimal toast system — no external dependency.
 * Injects a fixed container if it doesn't exist and appends toast messages.
 */

const CONTAINER_ID = 'bt-toast-container'

function getContainer() {
  let el = document.getElementById(CONTAINER_ID)
  if (!el) {
    el = document.createElement('div')
    el.id = CONTAINER_ID
    Object.assign(el.style, {
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: '9999',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      pointerEvents: 'none',
    })
    document.body.appendChild(el)
  }
  return el
}

function show(message, type = 'info') {
  const container = getContainer()
  const toast = document.createElement('div')

  const colors = {
    success: { bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.4)', color: '#6EE7B7' },
    error:   { bg: 'rgba(220,38,38,0.15)',  border: 'rgba(220,38,38,0.4)',  color: '#fca5a5' },
    info:    { bg: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.4)', color: '#93C5FD' },
  }
  const c = colors[type] || colors.info

  Object.assign(toast.style, {
    background: c.bg,
    border: `1px solid ${c.border}`,
    color: c.color,
    borderRadius: '10px',
    padding: '12px 18px',
    fontSize: '13px',
    fontFamily: "'Poppins', sans-serif",
    fontWeight: '500',
    backdropFilter: 'blur(8px)',
    pointerEvents: 'auto',
    opacity: '0',
    transform: 'translateX(20px)',
    transition: 'all 0.3s ease',
    maxWidth: '320px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
  })
  toast.textContent = message
  container.appendChild(toast)

  // Animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.opacity = '1'
      toast.style.transform = 'translateX(0)'
    })
  })

  // Auto-remove after 3.5s
  setTimeout(() => {
    toast.style.opacity = '0'
    toast.style.transform = 'translateX(20px)'
    setTimeout(() => toast.remove(), 300)
  }, 3500)
}

const toast = {
  success: (msg) => show(msg, 'success'),
  error:   (msg) => show(msg, 'error'),
  info:    (msg) => show(msg, 'info'),
}

export default toast
