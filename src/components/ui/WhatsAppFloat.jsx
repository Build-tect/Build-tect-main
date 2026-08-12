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
        viewBox="0 0 48 48" 
        xmlns="http://www.w3.org/2000/svg" 
        style={{ 
          width: '36px', 
          height: '36px',
          display: 'block'
        }}
        aria-hidden="true"
      >
        {/* WhatsApp Logo - Official Design */}
        <path 
          fill="#fff" 
          d="M4.868 43.303l2.694-9.835C5.9 30.59 5.026 27.324 5.027 23.979C5.032 13.514 13.548 5 24.014 5c5.079.002 9.845 1.979 13.43 5.566 3.584 3.588 5.558 8.356 5.556 13.428-.004 10.465-8.522 18.98-18.986 18.98-.001 0 0 0 0 0h-.008c-3.177-.001-6.3-.798-9.073-2.311L4.868 43.303z"
        />
        <path 
          fill="#fff" 
          d="M4.868 43.803c-.132 0-.26-.026-.38-.077-.35-.148-.547-.505-.492-.88l2.639-9.636c-1.636-2.906-2.499-6.206-2.497-9.556C4.144 13.093 13.24 4 24.003 4c5.267.003 10.215 2.051 13.935 5.774 3.72 3.722 5.764 8.672 5.762 13.94-.004 10.861-9.095 19.96-19.853 19.96-.003 0 0 0 0 0h-.009c-3.302-.002-6.55-.828-9.451-2.396l-9.697 2.544c-.067.018-.134.026-.2.026z"
        />
        <path 
          fill="#25D366" 
          d="M35.176 12.832c-2.98-2.982-6.941-4.625-11.157-4.626-8.704 0-15.783 7.076-15.787 15.774-.001 2.981.833 5.883 2.413 8.396l.376.597-1.595 5.821 5.973-1.566.577.342c2.422 1.438 5.2 2.198 8.032 2.199h.006c8.698 0 15.777-7.077 15.78-15.776.002-4.213-1.637-8.176-4.618-11.161zm-11.157 24.278h-.005c-2.504-.001-4.96-.673-7.106-1.967l-.51-.302-5.279 1.385 1.409-5.145-.332-.529c-1.423-2.259-2.174-4.871-2.173-7.556.003-7.825 6.371-14.19 14.201-14.19 3.795.001 7.362 1.479 10.04 4.158 2.679 2.679 4.153 6.244 4.152 10.04-.003 7.826-6.372 14.19-14.197 14.19z"
        />
        <path 
          fill="#25D366" 
          fillRule="evenodd" 
          d="M19.268 15.954c-.321-.715-.659-.729-0.964-.742-.249-.011-.535-.011-.821-.011s-.751.106-1.145.528c-.394.422-1.501 1.465-1.501 3.574s1.537 4.145 1.751 4.431c.214.286 2.98 4.783 7.334 6.529 3.617 1.449 4.354 1.16 5.138 1.088.785-.072 2.533-1.034 2.889-2.033.356-.999.356-1.856.249-2.033-.107-.178-.393-.285-.821-.499-.428-.214-2.533-1.249-2.927-1.391-.394-.143-.681-.214-.967.214-.286.428-1.107 1.391-1.358 1.677-.25.286-.5.321-.929.107-.428-.214-1.807-.666-3.443-2.125-1.272-1.135-2.131-2.537-2.382-2.965-.25-.428-.027-.659.188-.872.192-.192.428-.499.642-.749.214-.25.286-.428.428-.714.143-.286.071-.535-.036-.749-.107-.214-.964-2.323-1.321-3.181z" 
          clipRule="evenodd"
        />
      </svg>
    </a>
  )
}
