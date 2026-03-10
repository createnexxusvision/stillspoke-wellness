'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { getCurrentSeason, getSeasonConfig } from '@/lib/world/season'

const environments = [
  {
    id: 'ocean',
    name: 'Ocean Shore',
    description: 'Tidal rhythm. Horizon light. The endless exhale of the sea.',
    season: ['spring', 'summer'],
    gradient: 'from-water/40 via-sky/20 to-moss/30',
    available: true,
  },
  {
    id: 'rainforest',
    name: 'Olympic Rainforest',
    description: 'Moss canopy. Creek whisper. Filtered emerald light.',
    season: ['all'],
    gradient: 'from-moss/60 via-canopy/40 to-soil/60',
    available: true,
  },
  {
    id: 'meadow',
    name: 'Dawn Meadow',
    description: 'Dew on grass. Birdsong. Light rising slow over the hills.',
    season: ['spring', 'summer'],
    gradient: 'from-meadow/40 via-ochre/20 to-soil/60',
    available: false,
    comingSoon: true,
  },
  {
    id: 'desert',
    name: 'Joshua Tree',
    description: 'Silence that holds you. Boulder solitude. Stars without end.',
    season: ['autumn', 'winter'],
    gradient: 'from-dusk/50 via-ochre/30 to-soil/60',
    available: false,
    comingSoon: true,
  },
]

export function WorldGateway() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const season = getCurrentSeason()
  const seasonConfig = getSeasonConfig(season)

  return (
    <section id="world" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Season-aware background */}
      <div
        className="absolute inset-0 transition-all duration-[3000ms]"
        style={{ background: seasonConfig.backgroundGradient }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="font-body text-xs text-ochre tracking-[0.3em] uppercase mb-6">
            Grounded World — {seasonConfig.label}
          </p>
          <h2 className="font-display text-cream mb-6">
            Enter the nature
            <br />
            <em className="text-gradient-earth italic">that lives inside you.</em>
          </h2>
          <p className="font-body text-stone text-lg leading-relaxed">
            Immersive 3D environments that shift with Earth&apos;s real seasons.
            Sound, light, and breath — synchronized. No headset required.
          </p>

          {/* Season indicator */}
          <div className="inline-flex items-center gap-3 mt-8 px-5 py-2.5 rounded-full glass-card">
            <div
              className="w-2.5 h-2.5 rounded-full animate-pulse"
              style={{ backgroundColor: seasonConfig.accentColor }}
            />
            <span className="font-body text-sm text-stone">
              Currently: <span className="text-cream">{seasonConfig.label}</span>
            </span>
            <span className="font-body text-xs text-stone/60">
              {seasonConfig.hemisphere}
            </span>
          </div>
        </motion.div>

        {/* Environment cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {environments.map((env, i) => (
            <motion.div
              key={env.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1 * i }}
              className="relative group"
            >
              <div
                className={`relative h-72 rounded-3xl overflow-hidden border border-white/10 transition-all duration-500 ${
                  env.available
                    ? 'cursor-pointer hover:border-ochre/40 hover:shadow-2xl hover:shadow-ochre/10'
                    : 'opacity-70'
                }`}
              >
                {/* Environment gradient */}
                <div className={`absolute inset-0 bg-gradient-to-b ${env.gradient}`} />

                {/* Animated particles (CSS only) */}
                <div className="absolute inset-0 overflow-hidden">
                  {[...Array(5)].map((_, j) => (
                    <div
                      key={j}
                      className="absolute w-1 h-1 rounded-full bg-cream/20"
                      style={{
                        left: `${15 + j * 18}%`,
                        top: `${20 + j * 12}%`,
                        animation: `drift ${8 + j * 2}s ease-in-out infinite`,
                        animationDelay: `${j * 1.5}s`,
                      }}
                    />
                  ))}
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  {env.comingSoon && (
                    <span className="absolute top-4 right-4 font-body text-xs text-ochre bg-soil/60 backdrop-blur-sm px-3 py-1 rounded-full border border-ochre/30">
                      Coming Soon
                    </span>
                  )}
                  <h3 className="font-display text-xl text-cream mb-2">
                    {env.name}
                  </h3>
                  <p className="font-body text-sm text-stone/90 leading-relaxed mb-4">
                    {env.description}
                  </p>
                  {env.available && (
                    <Link
                      href={`/world/${env.id}`}
                      className="inline-flex items-center gap-2 text-sm text-ochre hover:text-amber transition-colors font-body"
                    >
                      Enter →
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="font-body text-stone text-sm mb-5">
            Full access included with Grounded & Sacred memberships
          </p>
          <Link href="#services" className="btn-primary">
            View Memberships
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
