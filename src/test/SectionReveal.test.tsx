import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SectionReveal } from '@/components/shared/SectionReveal'

describe('SectionReveal', () => {
  it('renders children', () => {
    render(<SectionReveal><p>Hello</p></SectionReveal>)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })

  it('accepts className prop', () => {
    const { container } = render(
      <SectionReveal className="test-class"><p>X</p></SectionReveal>
    )
    expect(container.firstChild).toHaveClass('test-class')
  })
})
