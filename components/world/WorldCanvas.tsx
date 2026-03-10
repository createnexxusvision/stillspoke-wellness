'use client'

import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Preload, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import { getCurrentSeason, getSeasonConfig, getSunElevation, getTimeOfDay } from '@/lib/world/season'
import { OceanEnvironment } from './environments/OceanEnvironment'
import { RainforestEnvironment } from './environments/RainforestEnvironment'
import { SeasonParticles } from './SeasonParticles'
import { WorldLighting } from './WorldLighting'
import { WorldFog } from './WorldFog'
import { CosmicStars } from './CosmicStars'

export type EnvironmentId = 'ocean' | 'rainforest'

interface WorldCanvasProps {
  environment: EnvironmentId
  className?: string
}

function EnvironmentSwitch({ environment }: { environment: EnvironmentId }) {
  switch (environment) {
    case 'ocean':
      return <OceanEnvironment />
    case 'rainforest':
      return <RainforestEnvironment />
    default:
      return <OceanEnvironment />
  }
}

export function WorldCanvas({ environment, className }: WorldCanvasProps) {
  const season = getCurrentSeason()
  const seasonConfig = getSeasonConfig(season)
  const sunElevation = getSunElevation()
  const timeOfDay = getTimeOfDay()

  return (
    <div className={`w-full h-full ${className ?? ''}`}>
      <Canvas
        camera={{ position: [0, 2, 8], fov: 60, near: 0.1, far: 1000 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: 3, // ACESFilmicToneMapping
          toneMappingExposure: 1.2, // slightly lifted for richer Afrofuturist color depth
        }}
        dpr={[1, 2]}
        performance={{ min: 0.5 }}
      >
        {/* Adaptive performance */}
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />

        {/* Season-aware lighting */}
        <WorldLighting
          season={season}
          sunElevation={sunElevation}
          timeOfDay={timeOfDay}
          ambientIntensity={seasonConfig.ambientLight}
        />

        {/* Season-aware fog */}
        <WorldFog season={season} fogColor={seasonConfig.fogColor} />

        {/* Environment */}
        <Suspense fallback={null}>
          <EnvironmentSwitch environment={environment} />

          {/* Season particles (snow, pollen, leaves, rain) */}
          <SeasonParticles
            season={season}
            particleColor={seasonConfig.particleColor}
          />

          {/* Afrofuturist cosmic star field — activates at dusk/night/dawn */}
          <CosmicStars timeOfDay={timeOfDay} />
        </Suspense>

        <Preload all />
      </Canvas>
    </div>
  )
}
