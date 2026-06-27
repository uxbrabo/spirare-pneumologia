import { describe, it, expect, vi } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

const mockLenisInstance = {
  on: vi.fn(),
  raf: vi.fn(),
  destroy: vi.fn(),
}

vi.mock('lenis', () => ({
  default: vi.fn().mockImplementation(function () {
    return mockLenisInstance
  }),
}))

vi.mock('gsap', () => ({
  default: {
    ticker: { add: vi.fn(), remove: vi.fn(), lagSmoothing: vi.fn() },
    registerPlugin: vi.fn(),
    core: { globals: vi.fn() },
  },
}))

vi.mock('gsap/ScrollTrigger', () => ({
  default: {},
}))

describe('useSmoothScroll', () => {
  it('initializes without error', () => {
    expect(() => renderHook(() => useSmoothScroll())).not.toThrow()
  })
})
