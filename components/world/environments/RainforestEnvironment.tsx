'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'
import { getTimeOfDay, getCurrentSeason } from '@/lib/world/season'

function ForestFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
      <planeGeometry args={[80, 80, 32, 32]} />
      <meshStandardMaterial
        color="#2a3d1e"
        roughness={0.95}
        metalness={0}
      />
    </mesh>
  )
}

function MossPatches() {
  const patches = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      x: (Math.random() - 0.5) * 30,
      z: (Math.random() - 0.5) * 30,
      scale: 0.5 + Math.random() * 1.5,
      rotation: Math.random() * Math.PI * 2,
    }))
  }, [])

  return (
    <>
      {patches.map((patch, i) => (
        <mesh
          key={i}
          position={[patch.x, -0.48, patch.z]}
          rotation={[-Math.PI / 2, 0, patch.rotation]}
          receiveShadow
        >
          <circleGeometry args={[patch.scale, 12]} />
          <meshStandardMaterial
            color={`hsl(${120 + Math.random() * 30}, ${40 + Math.random() * 20}%, ${15 + Math.random() * 10}%)`}
            roughness={1}
          />
        </mesh>
      ))}
    </>
  )
}

function Tree({ position }: { position: [number, number, number] }) {
  const trunkRef = useRef<THREE.Mesh>(null)
  const height = 4 + Math.random() * 6
  const trunkRadius = 0.15 + Math.random() * 0.2
  const canopyRadius = 2 + Math.random() * 2

  return (
    <group position={position}>
      {/* Trunk */}
      <mesh ref={trunkRef} position={[0, height / 2 - 0.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[trunkRadius * 0.7, trunkRadius, height, 8]} />
        <meshStandardMaterial color="#3d2a18" roughness={1} />
      </mesh>
      {/* Canopy */}
      <mesh position={[0, height + canopyRadius * 0.4, 0]} castShadow>
        <sphereGeometry args={[canopyRadius, 8, 6]} />
        <meshStandardMaterial
          color="#2d4a25"
          roughness={0.9}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Second canopy layer */}
      <mesh position={[0.3, height + canopyRadius * 0.2, 0.2]} castShadow>
        <sphereGeometry args={[canopyRadius * 0.7, 7, 5]} />
        <meshStandardMaterial
          color="#3d5a30"
          roughness={0.9}
          transparent
          opacity={0.85}
        />
      </mesh>
    </group>
  )
}

function Forest() {
  const trees = useMemo(() => {
    const positions: [number, number, number][] = []
    for (let i = 0; i < 40; i++) {
      const angle = (i / 40) * Math.PI * 2
      const radius = 8 + Math.random() * 20
      positions.push([
        Math.cos(angle) * radius + (Math.random() - 0.5) * 4,
        0,
        Math.sin(angle) * radius + (Math.random() - 0.5) * 4,
      ])
    }
    return positions
  }, [])

  return (
    <>
      {trees.map((pos, i) => (
        <Tree key={i} position={pos} />
      ))}
    </>
  )
}

function LightShafts() {
  const count = 6
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 20,
            8,
            (Math.random() - 0.5) * 15,
          ]}
          rotation={[0, 0, (Math.random() - 0.5) * 0.3]}
        >
          <cylinderGeometry args={[0.5 + Math.random() * 1, 3 + Math.random() * 2, 16, 8, 1, true]} />
          <meshBasicMaterial
            color="#d4e8c0"
            transparent
            opacity={0.03 + Math.random() * 0.04}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </>
  )
}

function Ferns() {
  const ferns = useMemo(() => {
    return Array.from({ length: 30 }, () => ({
      x: (Math.random() - 0.5) * 25,
      z: (Math.random() - 0.5) * 25,
      scale: 0.3 + Math.random() * 0.5,
      rotation: Math.random() * Math.PI * 2,
    }))
  }, [])

  return (
    <>
      {ferns.map((fern, i) => (
        <group key={i} position={[fern.x, -0.4, fern.z]} rotation={[0, fern.rotation, 0]} scale={fern.scale}>
          {/* Simple fern — flat crossed planes */}
          {[0, 60, 120].map((angle, j) => (
            <mesh key={j} rotation={[0.3, (angle * Math.PI) / 180, 0]} castShadow>
              <planeGeometry args={[1.5, 0.8]} />
              <meshStandardMaterial
                color="#3d6030"
                roughness={0.9}
                side={THREE.DoubleSide}
                transparent
                opacity={0.85}
              />
            </mesh>
          ))}
        </group>
      ))}
    </>
  )
}

function Creek() {
  const creekRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (creekRef.current) {
      const mat = creekRef.current.material as THREE.MeshStandardMaterial
      // Subtle shimmer via emissive pulse
      mat.emissiveIntensity = 0.05 + Math.sin(state.clock.elapsedTime * 2) * 0.02
    }
  })

  return (
    <mesh
      ref={creekRef}
      rotation={[-Math.PI / 2, 0, 0.3]}
      position={[-3, -0.45, 2]}
    >
      <planeGeometry args={[1.5, 20, 16, 64]} />
      <meshStandardMaterial
        color="#3a6878"
        roughness={0.1}
        metalness={0.8}
        emissive="#204858"
        emissiveIntensity={0.05}
        transparent
        opacity={0.8}
      />
    </mesh>
  )
}

function FirefliesEffect() {
  const count = 60
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = Math.random() * 5 + 0.2
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    const mat = ref.current.material as THREE.PointsMaterial
    mat.opacity = 0.4 + Math.sin(t * 2.5) * 0.3
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#c8ff60"
        size={0.08}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

export function RainforestEnvironment() {
  const timeOfDay = getTimeOfDay()
  const season = getCurrentSeason()
  const showFireflies = timeOfDay === 'dusk' || timeOfDay === 'night'

  return (
    <group>
      {/* Sky */}
      <color attach="background" args={[timeOfDay === 'night' ? '#050a08' : '#1a2f14']} />
      {timeOfDay === 'night' && (
        <Stars radius={100} depth={50} count={2000} factor={3} saturation={0} fade />
      )}

      <ForestFloor />
      <MossPatches />
      <Forest />
      <Ferns />
      <Creek />
      <LightShafts />

      {/* Fireflies at dusk/night */}
      {showFireflies && <FirefliesEffect />}

      {/* Rain particles (autumn/winter) */}
      {(season === 'autumn' || season === 'winter') && (
        <RainEffect />
      )}
    </group>
  )
}

function RainEffect() {
  const count = 1500
  const ref = useRef<THREE.Points>(null)

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = Math.random() * 25
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40
      velocities[i] = 0.1 + Math.random() * 0.15
    }
    return { positions, velocities }
  }, [])

  useFrame(() => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] -= velocities[i]
      if (pos[i * 3 + 1] < -0.5) {
        pos[i * 3 + 1] = 25
        pos[i * 3] = (Math.random() - 0.5) * 40
        pos[i * 3 + 2] = (Math.random() - 0.5) * 40
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#a8c8e0"
        size={0.02}
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}
