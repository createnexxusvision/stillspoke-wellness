'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface CosmicStarsProps {
  timeOfDay: 'dawn' | 'day' | 'dusk' | 'night'
  count?: number
}

// Afrofuturist cosmic star field — deep space meets ancestral sky
// Influence: Alice Coltrane, Sun Ra cosmic philosophy, Kandid Art portal energy
export function CosmicStars({ timeOfDay, count = 2000 }: CosmicStarsProps) {
  const starsRef = useRef<THREE.Points>(null)
  const nebulaRef = useRef<THREE.Points>(null)

  // Primary star field
  const { starPositions, starColors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    // Afrofuturist palette: warm golds, cool purples, deep indigos, amber whites
    const palette = [
      new THREE.Color('#ffd890'), // warm gold star
      new THREE.Color('#e8f0ff'), // cool white star
      new THREE.Color('#c8a0f8'), // cosmic violet
      new THREE.Color('#f0c060'), // amber star
      new THREE.Color('#a0c0ff'), // deep blue star
      new THREE.Color('#ffa060'), // orange giant
    ]

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      // Spread across a dome/sphere high above
      const r = 150 + Math.random() * 100
      const theta = Math.random() * Math.PI * 2
      const phi = Math.random() * Math.PI * 0.45 // only upper hemisphere

      positions[i3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = r * Math.cos(phi) + 30 // push up
      positions[i3 + 2] = r * Math.sin(phi) * Math.sin(theta)

      const c = palette[Math.floor(Math.random() * palette.length)]
      colors[i3] = c.r
      colors[i3 + 1] = c.g
      colors[i3 + 2] = c.b
    }

    return { starPositions: positions, starColors: colors }
  }, [count])

  // Nebula cloud — soft cosmic dust clusters (Afrofuturist energy)
  const { nebulaPositions, nebulaColors } = useMemo(() => {
    const nc = 300
    const positions = new Float32Array(nc * 3)
    const colors = new Float32Array(nc * 3)

    // 3 nebula clusters in different regions of the sky
    const centers = [
      { x: 60, y: 80, z: -120, color: new THREE.Color('#6020c0') },  // deep violet
      { x: -90, y: 100, z: -80, color: new THREE.Color('#c04010') },  // ember red
      { x: 20, y: 120, z: 100, color: new THREE.Color('#104060') },   // deep teal
    ]

    for (let i = 0; i < nc; i++) {
      const i3 = i * 3
      const center = centers[i % centers.length]
      const spread = 30
      positions[i3] = center.x + (Math.random() - 0.5) * spread
      positions[i3 + 1] = center.y + (Math.random() - 0.5) * spread
      positions[i3 + 2] = center.z + (Math.random() - 0.5) * spread

      // Mix center color with slight variation
      colors[i3] = center.color.r + (Math.random() - 0.5) * 0.15
      colors[i3 + 1] = center.color.g + (Math.random() - 0.5) * 0.1
      colors[i3 + 2] = center.color.b + (Math.random() - 0.5) * 0.2
    }

    return { nebulaPositions: positions, nebulaColors: colors }
  }, [])

  // Slow twinkle — stars pulse gently
  useFrame((state) => {
    if (starsRef.current) {
      const t = state.clock.elapsedTime
      // Very slow rotation of the entire star field — Earth turning
      starsRef.current.rotation.y = t * 0.0002
    }
    if (nebulaRef.current) {
      nebulaRef.current.rotation.y = state.clock.elapsedTime * 0.0001
    }
  })

  const isVisible = timeOfDay === 'night' || timeOfDay === 'dusk' || timeOfDay === 'dawn'
  if (!isVisible) return null

  const starOpacity = timeOfDay === 'night' ? 0.95 : 0.3
  const nebulaOpacity = timeOfDay === 'night' ? 0.4 : 0.1

  return (
    <>
      {/* Primary star field */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={starPositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={count}
            array={starColors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={0.4}
          transparent
          opacity={starOpacity}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Nebula dust clouds */}
      <points ref={nebulaRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={300}
            array={nebulaPositions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={300}
            array={nebulaColors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={3}
          transparent
          opacity={nebulaOpacity}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  )
}
