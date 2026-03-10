'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sky, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { getTimeOfDay, getSunElevation } from '@/lib/world/season'

// Water shader material
function useWaterMaterial() {
  return useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
        uniform float uTime;
        uniform float uBigWavesElevation;
        uniform float uBigWavesFrequency;
        uniform float uBigWavesSpeed;
        varying float vElevation;
        varying vec2 vUv;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);

          float elevation =
            sin(modelPosition.x * uBigWavesFrequency + uTime * uBigWavesSpeed) *
            sin(modelPosition.z * uBigWavesFrequency * 0.8 + uTime * uBigWavesSpeed * 0.9) *
            uBigWavesElevation;

          // Add smaller ripples
          elevation += sin(modelPosition.x * uBigWavesFrequency * 3.0 + uTime * 2.0) * 0.03;
          elevation += sin(modelPosition.z * uBigWavesFrequency * 2.5 - uTime * 1.5) * 0.02;

          modelPosition.y += elevation;
          vElevation = elevation;
          vUv = uv;

          gl_Position = projectionMatrix * viewMatrix * modelPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uDepthColor;
        uniform vec3 uSurfaceColor;
        uniform float uColorOffset;
        uniform float uColorMultiplier;
        uniform float uTime;
        varying float vElevation;
        varying vec2 vUv;

        void main() {
          float mixStrength = (vElevation + uColorOffset) * uColorMultiplier;
          vec3 color = mix(uDepthColor, uSurfaceColor, mixStrength);

          // Foam on wave peaks
          float foam = smoothstep(0.05, 0.12, vElevation);
          color = mix(color, vec3(0.95, 0.97, 1.0), foam * 0.4);

          gl_FragColor = vec4(color, 0.92);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uBigWavesElevation: { value: 0.2 },
        uBigWavesFrequency: { value: 0.5 },
        uBigWavesSpeed: { value: 0.6 },
        uDepthColor: { value: new THREE.Color('#1a4a6e') },
        uSurfaceColor: { value: new THREE.Color('#4a8ab0') },
        uColorOffset: { value: 0.08 },
        uColorMultiplier: { value: 5.0 },
      },
      transparent: true,
      side: THREE.DoubleSide,
    })
  }, [])
}

function Ocean() {
  const meshRef = useRef<THREE.Mesh>(null)
  const material = useWaterMaterial()

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime
  })

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.5, 0]}
      material={material}
    >
      <planeGeometry args={[80, 80, 128, 128]} />
    </mesh>
  )
}

function HorizonFog() {
  return (
    <mesh position={[0, 2, -30]}>
      <planeGeometry args={[120, 20]} />
      <meshBasicMaterial
        color="#4a7c9e"
        transparent
        opacity={0.3}
        depthWrite={false}
      />
    </mesh>
  )
}

function SandBar() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 12]} receiveShadow>
      <planeGeometry args={[30, 8]} />
      <meshStandardMaterial color="#c8b890" roughness={1} metalness={0} />
    </mesh>
  )
}

function DriftWood() {
  return (
    <group position={[4, -0.5, 11]}>
      <mesh rotation={[0, 0.4, 0.1]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 2.5, 8]} />
        <meshStandardMaterial color="#8a7060" roughness={1} />
      </mesh>
    </group>
  )
}

export function OceanEnvironment() {
  const timeOfDay = getTimeOfDay()
  const sunElevation = getSunElevation()
  const showStars = timeOfDay === 'night'

  // Sun angles for sky shader
  const sunAzimuth = 0.35
  const sunInclination = Math.max(0.01, 0.5 - sunElevation * 0.45)

  return (
    <group>
      {/* Sky */}
      {!showStars && (
        <Sky
          distance={450000}
          sunPosition={[
            Math.cos(sunAzimuth * Math.PI * 2) * Math.cos(sunInclination * Math.PI),
            Math.sin(sunInclination * Math.PI) * (sunElevation > 0 ? 1 : -0.1),
            Math.sin(sunAzimuth * Math.PI * 2) * Math.cos(sunInclination * Math.PI),
          ]}
          inclination={sunInclination}
          azimuth={sunAzimuth}
          turbidity={8}
          rayleigh={3}
          mieCoefficient={0.005}
          mieDirectionalG={0.95}
        />
      )}
      {showStars && (
        <>
          <Stars radius={150} depth={50} count={3000} factor={4} saturation={0} fade />
          <color attach="background" args={['#050a14']} />
        </>
      )}

      {/* Water */}
      <Ocean />

      {/* Beach */}
      <SandBar />
      <DriftWood />

      {/* Horizon mist */}
      <HorizonFog />

      {/* Underwater reference ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#1a3a58" roughness={1} />
      </mesh>
    </group>
  )
}
