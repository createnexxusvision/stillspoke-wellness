export type Season = 'spring' | 'summer' | 'autumn' | 'winter'
export type Hemisphere = 'Northern' | 'Southern'

export interface SeasonConfig {
  season: Season
  label: string
  hemisphere: Hemisphere
  backgroundGradient: string
  accentColor: string
  particleColor: string
  ambientLight: number
  fogColor: string
  skyColor: string
  musicMood: string
  description: string
}

/**
 * Detect current Earth season based on date + hemisphere.
 * Uses Northern hemisphere by default (user's hemisphere
 * can be refined from browser locale or user preference).
 */
export function getCurrentSeason(hemisphere: Hemisphere = 'Northern'): Season {
  const month = new Date().getMonth() + 1 // 1-12
  const day = new Date().getDate()

  if (hemisphere === 'Northern') {
    if (
      (month === 3 && day >= 20) ||
      (month > 3 && month < 6) ||
      (month === 6 && day < 21)
    ) return 'spring'
    if (
      (month === 6 && day >= 21) ||
      (month > 6 && month < 9) ||
      (month === 9 && day < 23)
    ) return 'summer'
    if (
      (month === 9 && day >= 23) ||
      (month > 9 && month < 12) ||
      (month === 12 && day < 21)
    ) return 'autumn'
    return 'winter'
  } else {
    // Southern hemisphere — reverse
    if (
      (month === 9 && day >= 23) ||
      (month > 9 && month < 12) ||
      (month === 12 && day < 21)
    ) return 'spring'
    if (
      (month === 12 && day >= 21) ||
      month === 1 ||
      month === 2 ||
      (month === 3 && day < 20)
    ) return 'summer'
    if (
      (month === 3 && day >= 20) ||
      (month > 3 && month < 6) ||
      (month === 6 && day < 21)
    ) return 'autumn'
    return 'winter'
  }
}

export function getSeasonConfig(season: Season, hemisphere: Hemisphere = 'Northern'): SeasonConfig {
  const configs: Record<Season, SeasonConfig> = {
    spring: {
      season: 'spring',
      label: 'Spring',
      hemisphere,
      backgroundGradient: `
        linear-gradient(to bottom,
          rgba(26, 18, 8, 1) 0%,
          rgba(45, 61, 42, 0.3) 40%,
          rgba(92, 122, 81, 0.15) 70%,
          rgba(26, 18, 8, 1) 100%)
      `,
      accentColor: '#8fab7e',
      particleColor: '#d4e8d0',
      ambientLight: 0.6,
      fogColor: '#2d3d2a',
      skyColor: '#4a7c9e',
      musicMood: 'gentle-awakening',
      description: 'Pollen drift. New growth. The world exhales after winter.',
    },
    summer: {
      season: 'summer',
      label: 'Summer',
      hemisphere,
      backgroundGradient: `
        linear-gradient(to bottom,
          rgba(26, 18, 8, 1) 0%,
          rgba(61, 82, 53, 0.4) 35%,
          rgba(139, 171, 126, 0.1) 65%,
          rgba(26, 18, 8, 1) 100%)
      `,
      accentColor: '#e8a845',
      particleColor: '#f5f0e8',
      ambientLight: 0.9,
      fogColor: '#5c7a51',
      skyColor: '#b8d4e8',
      musicMood: 'warm-abundance',
      description: 'Full sun. Heat shimmer. The earth is generous.',
    },
    autumn: {
      season: 'autumn',
      label: 'Autumn',
      hemisphere,
      backgroundGradient: `
        linear-gradient(to bottom,
          rgba(26, 18, 8, 1) 0%,
          rgba(107, 91, 78, 0.3) 40%,
          rgba(196, 144, 42, 0.1) 65%,
          rgba(26, 18, 8, 1) 100%)
      `,
      accentColor: '#c4902a',
      particleColor: '#c4902a',
      ambientLight: 0.5,
      fogColor: '#6b5b4e',
      skyColor: '#8a9eb0',
      musicMood: 'deep-letting-go',
      description: 'Leaves release. The light goes gold. Letting go is the practice.',
    },
    winter: {
      season: 'winter',
      label: 'Winter',
      hemisphere,
      backgroundGradient: `
        linear-gradient(to bottom,
          rgba(26, 18, 8, 1) 0%,
          rgba(30, 35, 45, 0.4) 40%,
          rgba(100, 130, 160, 0.1) 65%,
          rgba(26, 18, 8, 1) 100%)
      `,
      accentColor: '#b8d4e8',
      particleColor: '#e8f0f8',
      ambientLight: 0.3,
      fogColor: '#2a2e38',
      skyColor: '#2a3a4a',
      musicMood: 'quiet-depth',
      description: 'Silence. Rest. The deepest stillness before the return.',
    },
  }

  return configs[season]
}

/**
 * Calculate sun position for lighting (simplified SunCalc)
 * Returns elevation 0-1 for shader use
 */
export function getSunElevation(): number {
  const now = new Date()
  const hours = now.getHours() + now.getMinutes() / 60
  // Simple approximation: sun elevation as sine of hour
  const elevation = Math.sin(((hours - 6) / 12) * Math.PI)
  return Math.max(0.05, Math.min(1, elevation))
}

export function getTimeOfDay(): 'dawn' | 'day' | 'dusk' | 'night' {
  const hour = new Date().getHours()
  if (hour >= 5 && hour < 8) return 'dawn'
  if (hour >= 8 && hour < 18) return 'day'
  if (hour >= 18 && hour < 21) return 'dusk'
  return 'night'
}
