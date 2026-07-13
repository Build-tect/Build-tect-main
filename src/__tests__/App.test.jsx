import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect, vi } from 'vitest'
import App from '../App'

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
    section: ({ children, ...props }) => <section {...props}>{children}</section>,
    h1: ({ children, ...props }) => <h1 {...props}>{children}</h1>,
    h2: ({ children, ...props }) => <h2 {...props}>{children}</h2>,
    p: ({ children, ...props }) => <p {...props}>{children}</p>,
    button: ({ children, ...props }) => <button {...props}>{children}</button>,
    a: ({ children, ...props }) => <a {...props}>{children}</a>,
    img: ({ ...props }) => <img {...props} />,
    span: ({ children, ...props }) => <span {...props}>{children}</span>,
  },
  AnimatePresence: ({ children }) => <>{children}</>,
  useScroll: () => ({ scrollYProgress: { on: vi.fn(), get: vi.fn(() => 0) } }),
  useSpring: (v) => v,
  useTransform: (_v, _input, _output) => ({ on: vi.fn(), get: vi.fn(() => 0) }),
  useMotionValue: (v) => ({ on: vi.fn(), get: vi.fn(() => v), set: vi.fn() }),
  useInView: () => [null, true],
  useAnimation: () => ({ start: vi.fn() }),
}))

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  )
}

describe('App', () => {
  it('renders without crashing', () => {
    renderWithRouter(<App />)
    expect(screen.getAllByText('Buildtecture').length).toBeGreaterThan(0)
  })

  it('displays the main navigation links', () => {
    renderWithRouter(<App />)
    // Use getAllByText since some items appear in both header nav and home footer
    expect(screen.getAllByText('Home').length).toBeGreaterThan(0)
    expect(screen.getAllByText('About').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Projects').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Packages').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Contact').length).toBeGreaterThan(0)
  })

  it('displays the hero section tagline', () => {
    renderWithRouter(<App />)
    expect(
      screen.getByText(/where design meets durability/i)
    ).toBeInTheDocument()
  })
})
