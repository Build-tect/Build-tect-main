import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          background: '#0d0d0b', color: '#fff', fontFamily: 'sans-serif',
          padding: 32, textAlign: 'center',
        }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
            Something went wrong
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 24, maxWidth: 480 }}>
            The application encountered an error. This is usually caused by missing
            environment variables on the hosting platform.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, marginBottom: 24, maxWidth: 480 }}>
            If you are the site owner, add <code style={{ color: '#B7875A' }}>VITE_SUPABASE_URL</code> and{' '}
            <code style={{ color: '#B7875A' }}>VITE_SUPABASE_ANON_KEY</code> to your hosting environment variables.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 24px', background: 'linear-gradient(135deg, #B7875A, #D9B08C)',
              border: 'none', borderRadius: 8, color: '#fff',
              cursor: 'pointer', fontSize: 14, fontWeight: 600,
            }}
          >
            Reload Page
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
