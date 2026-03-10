'use client'

import * as THREE from 'three'
import type { Season } from '@/lib/world/season'

interface WorldFogProps {
  season: Season
  fogColor: string
}

const fogDensity: Record<Season, number> = {
  spring: 0.012,
  summer: 0.008,
  autumn: 0.018,
  winter: 0.025,
}

export function WorldFog({ season, fogColor }: WorldFogProps) {
  const color = new THREE.Color(fogColor)
  const density = fogDensity[season]

  return <fogExp2 color={color} density={density} />
}
