'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Season } from '@/lib/world/season'

interface SeasonParticlesProps {
  season: Season
  particleColor: string
}

const PARTICLE_COUNT = 800

export function SeasonParticles({ season, particleColor }: SeasonParticlesProps) {
  const ref = useRef<THREE.Points>(null)

  // Generate particle positions
  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const velocities = new Float32Array(PARTICLE_COUNT * 3)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 60
      positions[i3 + 1] = Math.random() * 30
      positions[i3 + 2] = (Math.random() - 0.5) * 60

      // Season-specific movement
      if (season === 'winter') {
        // Snow: falls down slowly
        velocities[i3] = (Math.random() - 0.5) * 0.02
        velocities[i3 + 1] = -0.03 - Math.random() * 0.02
        velocities[i3 + 2] = (Math.random() - 0.5) * 0.02
      } else if (season === 'autumn') {
        // Leaves: drift and fall
        velocities[i3] = (Math.random() - 0.5) * 0.04
        velocities[i3 + 1] = -0.02 - Math.random() * 0.03
        velocities[i3 + 2] = (Math.random() - 0.5) * 0.04
      } else if (season === 'spring') {
        // Pollen/petals: float gently up and sideways
        velocities[i3] = (Math.random() - 0.5) * 0.015
        velocities[i3 + 1] = 0.005 + Math.random() * 0.01
        velocities[i3 + 2] = (Math.random() - 0.5) * 0.015
      } else {
        // Summer: heat shimmer / fireflies
        velocities[i3] = (Math.random() - 0.5) * 0.01
        velocities[i3 + 1] = (Math.random() - 0.5) * 0.01
        velocities[i3 + 2] = (Math.random() - 0.5) * 0.01
      }
    }

    return { positions, velocities }
  }, [season])

  useFrame(() => {
    if (!ref.current) return
    const posArray = ref.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3
      posArray[i3] += velocities[i3]
      posArray[i3 + 1] += velocities[i3 + 1]
      posArray[i3 + 2] += velocities[i3 + 2]

      // Reset particles that fall below ground or drift too far
      if (posArray[i3 + 1] < -2) {
        posArray[i3 + 1] = 25
        posArray[i3] = (Math.random() - 0.5) * 60
        posArray[i3 + 2] = (Math.random() - 0.5) * 60
      }
      if (Math.abs(posArray[i3]) > 30) posArray[i3] *= -1
      if (Math.abs(posArray[i3 + 2]) > 30) posArray[i3 + 2] *= -1
      if (posArray[i3 + 1] > 30) posArray[i3 + 1] = 0
    }

    ref.current.geometry.attributes.position.needsUpdate = true
  })

  const color = new THREE.Color(particleColor)

  const particleSize: Record<Season, number> = {
    spring: 0.06,
    summer: 0.04,
    autumn: 0.1,
    winter: 0.08,
  }

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={particleSize[season]}
        transparent
        opacity={season === 'summer' ? 0.5 : 0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}
