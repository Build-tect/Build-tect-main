import { useLocation } from 'react-router-dom'

export default function WhatsAppFloat() {
  const location = useLocation()
  
  // Don't show on admin pages
  const isAdmin = location.pathname.startsWith('/admin')
  
  if (isAdmin) return null

  return (
    <a
      href="https://wa.me/919606737378"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="whatsapp-float-button"
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 999999,
        backgroundColor: '#25D366',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 20px rgba(37, 211, 102, 0.45), 0 2px 10px rgba(0, 0, 0, 0.2)',
        cursor: 'pointer',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        textDecoration: 'none',
        border: 'none',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.1)'
        e.currentTarget.style.boxShadow = '0 6px 28px rgba(37, 211, 102, 0.6), 0 4px 14px rgba(0, 0, 0, 0.25)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)'
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.45), 0 2px 10px rgba(0, 0, 0, 0.2)'
      }}
    >
      <svg 
        viewBox="0 0 32 32" 
        xmlns="http://www.w3.org/2000/svg" 
        style={{ 
          width: '34px', 
          height: '34px',
          display: 'block'
        }}
        aria-hidden="true"
      >
        <path 
          d="M16 .5C7.44.5.5 7.44.5 16c0 2.72.71 5.28 1.96 7.5L.5 31.5l8.28-2.17A15.45 15.45 0 0 0 16 31.5C24.56 31.5 31.5 24.56 31.5 16S24.56.5 16 .5z" 
          fill="#25D366" 
        />
        <path 
          d="M23.5 19.9c-.32-.16-1.9-.94-2.19-1.04-.29-.1-.5-.16-.71.16-.21.32-.82 1.04-1.01 1.26-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.77-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.23 3.4 5.4 4.77.75.32 1.34.51 1.8.66.76.24 1.45.21 2 .13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37z" 
          fill="#fff" 
        />
      </svg>
    </a>
  )
}
