'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Season } from '@/lib/world/season'

interface WorldLightingProps {
  season: Season
  sunElevation: number
  timeOfDay: 'dawn' | 'day' | 'dusk' | 'night'
  ambientIntensity: number
}

// Season → ambient color tone — warm Afrofuturist palette
const seasonAmbientColors: Record<Season, string> = {
  spring: '#c8e8b8',   // living green
  summer: '#ffe8b0',   // golden hour warmth
  autumn: '#e8a840',   // deep harvest amber
  winter: '#b8c8e8',   // cool cosmic blue
}

// Time of day → sun color temperature — richer Afrofuturist tones
const timeColors: Record<string, string> = {
  dawn: '#e8702a',    // African sunrise — deep orange-amber
  day: '#fff4e0',     // warm full-spectrum
  dusk: '#d44820',    // terracotta sunset
  night: '#18103a',   // cosmic deep indigo
}

// Afrofuturist secondary fill — ancestral warmth always present
const ancestralLight = '#7a3c10' // deep ember, like ancient fire

export function WorldLighting({
  season,
  sunElevation,
  timeOfDay,
  ambientIntensity,
}: WorldLightingProps) {
  const sunRef = useRef<THREE.DirectionalLight>(null)
  const ambientRef = useRef<THREE.AmbientLight>(null)

  // Slowly drift sun position over time
  useFrame((state) => {
    if (sunRef.current) {
      const t = state.clock.elapsedTime * 0.01
      sunRef.current.position.set(
        Math.sin(t) * 30,
        Math.max(2, sunElevation * 25),
        Math.cos(t) * 15
      )
    }
  })

  const sunColor = new THREE.Color(timeColors[timeOfDay] || '#fff8f0')
  const ambientColor = new THREE.Color(seasonAmbientColors[season])
  const sunIntensity = Math.max(0.1, sunElevation * 2)

  return (
    <>
      {/* Ambient — soft fill */}
      <ambientLight
        ref={ambientRef}
        color={ambientColor}
        intensity={ambientIntensity * 0.5}
      />

      {/* Main sun / directional */}
      <directionalLight
        ref={sunRef}
        color={sunColor}
        intensity={sunIntensity}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={200}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
        position={[15, sunElevation * 25 + 5, 10]}
      />

      {/* Hemisphere light — sky/ground gradient */}
      <hemisphereLight
        color={sunColor}
        groundColor={new THREE.Color('#2d3d2a')}
        intensity={0.4}
      />

      {/* Ancestral fill — warm ember always present, nods to fire, ancestry, hearth */}
      <pointLight
        color={ancestralLight}
        intensity={0.15}
        position={[-20, 8, -10]}
        decay={1}
      />

      {/* Night moon light (active during night) — cosmic, not just clinical */}
      {timeOfDay === 'night' && (
        <>
          <pointLight
            color="#d0c8f8"
            intensity={0.5}
            position={[20, 40, -30]}
            decay={0.3}
          />
          {/* Deep cosmic indigo fill — Afrofuturist starfield ambiance */}
          <pointLight
            color="#3010a0"
            intensity={0.2}
            position={[-30, 20, 20]}
            decay={0.8}
          />
        </>
      )}

      {/* Dusk/dawn — terracotta warmth (African horizon tones) */}
      {(timeOfDay === 'dusk' || timeOfDay === 'dawn') && (
        <pointLight
          color="#d04810"
          intensity={0.4}
          position={[30, 5, -40]}
          decay={0.5}
        />
      )}
    </>
  )
}
