import '@testing-library/jest-dom'

// Mock IntersectionObserver — not available in jsdom but used by Framer Motion's whileInView
const mockIntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
}
Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  configurable: true,
  value: mockIntersectionObserver,
})
