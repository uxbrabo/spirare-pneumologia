import { describe, it, expect } from 'vitest'
import type { TargetAndTransition } from 'framer-motion'
import { fadeUp, fadeIn, staggerContainer, staggerItem } from '@/lib/animations'

describe('animation variants', () => {
  it('fadeUp has hidden and visible states', () => {
    expect(fadeUp.hidden).toHaveProperty('opacity', 0)
    expect(fadeUp.hidden).toHaveProperty('y')
    expect(fadeUp.visible).toHaveProperty('opacity', 1)
    expect(fadeUp.visible).toHaveProperty('y', 0)
  })

  it('fadeIn has hidden and visible states', () => {
    expect(fadeIn.hidden).toHaveProperty('opacity', 0)
    expect(fadeIn.visible).toHaveProperty('opacity', 1)
  })

  it('staggerContainer children delay', () => {
    const visible = staggerContainer.visible as TargetAndTransition
    expect(visible.transition).toHaveProperty('staggerChildren')
  })

  it('staggerItem is a valid variant', () => {
    expect(staggerItem.hidden).toHaveProperty('opacity', 0)
    expect(staggerItem.visible).toHaveProperty('opacity', 1)
  })
})
