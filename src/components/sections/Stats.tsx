import { useRef, useEffect } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'

interface AnimatedCounterProps {
  to: number
  suffix?: string
}

export function AnimatedCounter({ to, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const count = useMotionValue(0)
  const rounded = useSpring(count, { stiffness: 50, damping: 20 })

  useEffect(() => {
    if (inView) count.set(to)
  }, [inView, to, count])

  useEffect(() => {
    return rounded.on('change', (v) => {
      if (ref.current) ref.current.textContent = Math.round(v) + suffix
    })
  }, [rounded, suffix])

  return <span ref={ref}>0{suffix}</span>
}

export function Stats() {
  return <section id="numeros" />
}
