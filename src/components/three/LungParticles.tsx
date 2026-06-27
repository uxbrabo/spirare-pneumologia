import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles() {
  const pointsRef = useRef<THREE.Points>(null)
  const count = 3000

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const greenColor = new THREE.Color('#1B4332')
    const accentColor = new THREE.Color('#D4A017')

    for (let i = 0; i < count; i++) {
      const t = Math.random() * Math.PI * 2
      const side = Math.random() > 0.5 ? 1 : -1
      const radius = 0.8 + Math.random() * 0.4

      // Ellipsoid for each lung lobe
      positions[i * 3] = side * (0.6 + Math.random() * 0.8) + Math.sin(t) * 0.2
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2.5 + Math.cos(t) * 0.3
      positions[i * 3 + 2] = (Math.random() - 0.5) * radius

      // Color mix
      const mixFactor = Math.random()
      const c = mixFactor > 0.7 ? accentColor : greenColor
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return geo
  }, [])

  useFrame(({ clock }) => {
    if (!pointsRef.current) return
    const t = clock.getElapsedTime()
    // Breathing animation
    const breathe = 1 + Math.sin(t * 0.8) * 0.06
    pointsRef.current.scale.setScalar(breathe)
    pointsRef.current.rotation.y = Math.sin(t * 0.2) * 0.1
  })

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  )
}

export function LungParticles() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [frameloop, setFrameloop] = useState<'always' | 'never'>('always')

  useEffect(() => {
    if (!containerRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setFrameloop(entry.isIntersecting ? 'always' : 'never')
      },
      { threshold: 0 },
    )
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none">
      <Canvas
        frameloop={frameloop}
        camera={{ position: [0, 0, 4], fov: 60 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Particles />
      </Canvas>
    </div>
  )
}
