import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../App'

describe('App', () => {
  it('renders the App shell with Navbar and floating WhatsApp button', () => {
    render(<App />)
    // Floating WhatsApp button is rendered by App (not inside lazy pages)
    expect(screen.getByLabelText('Agendar consulta via WhatsApp')).toBeInTheDocument()
    // Navbar renders navigation links — "Início" appears only in Navbar
    expect(screen.getByText('Início')).toBeInTheDocument()
  })
})
