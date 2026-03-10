'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Volume2, VolumeX, Wind, Maximize2, Info } from 'lucide-react'
import dynamic from 'next/dynamic'
import type { EnvironmentId } from './WorldCanvas'
import { BreathGuide } from './BreathGuide'
import { WorldMusicPlayer } from '../music/WorldMusicPlayer'
import { getCurrentSeason, getSeasonConfig } from '@/lib/world/season'

// Dynamic import to avoid SSR issues with Three.js
const WorldCanvas = dynamic(
  () => import('./WorldCanvas').then((m) => m.WorldCanvas),
  { ssr: false }
)

const environmentLabels: Record<EnvironmentId, string> = {
  ocean: 'Ocean Shore',
  rainforest: 'Olympic Rainforest',
}

interface WorldViewProps {
  environment: EnvironmentId
}

export function WorldView({ environment }: WorldViewProps) {
  const [showBreath, setShowBreath] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const [muted, setMuted] = useState(false)
  const [entered, setEntered] = useState(false)

  const season = getCurrentSeason()
  const seasonConfig = getSeasonConfig(season)

  return (
    <div className="fixed inset-0 bg-soil overflow-hidden" role="main" aria-label={`${environmentLabels[environment]} — Grounded World`}>
      {/* Portal entry overlay — fades out after mount */}
      <AnimatePresence>
        {!entered && (
          <motion.div
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-soil"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: [0.25, 0.46, 0.45, 0.94] }}
            onAnimationComplete={() => {}}
          >
            {/* Expanding ring portal — Afrofuturist + Kandid Art energy */}
            <div className="relative flex items-center justify-center" style={{ width: 220, height: 220 }}>
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full border border-ochre/30"
                  initial={{ scale: 0.2, opacity: 0.8 }}
                  animate={{ scale: 2.5 + i * 0.8, opacity: 0 }}
                  transition={{
                    duration: 2.5,
                    delay: i * 0.3,
                    ease: 'easeOut',
                    repeat: 1,
                  }}
                  style={{ width: 100, height: 100 }}
                />
              ))}
              {/* Logo mark in center of portal */}
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 80, height: 80 }}>
                  <circle cx="50" cy="50" r="49" fill="#1b3d26"/>
                  <path d="M50 10 C64 10 72 20 72 32 C72 50 28 50 28 68 C28 80 36 90 50 90" stroke="#c4902a" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
                  <path d="M36 10 C50 6 70 14 74 32 C76 42 68 48 58 50" stroke="#c4902a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.85"/>
                  <path d="M22 14 C40 4 76 10 82 34 C85 48 76 54 64 54" stroke="#c4902a" strokeWidth="1.75" fill="none" strokeLinecap="round" opacity="0.65"/>
                  <path d="M64 90 C50 94 30 86 26 68 C24 58 32 52 42 50" stroke="#c4902a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.85"/>
                  <path d="M78 86 C60 96 24 90 18 66 C15 52 24 46 36 46" stroke="#c4902a" strokeWidth="1.75" fill="none" strokeLinecap="round" opacity="0.65"/>
                </svg>
              </motion.div>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="font-display text-cream text-lg italic mt-6 tracking-wide"
            >
              Enter the {environmentLabels[environment]}
            </motion.p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              onClick={() => setEntered(true)}
              className="mt-8 btn-primary px-10 py-3"
            >
              I am ready
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Canvas — full screen */}
      <div className="absolute inset-0">
        <WorldCanvas environment={environment} />
      </div>

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 glass-card px-4 py-2.5 text-stone hover:text-cream transition-colors"
          aria-label="Exit Grounded World"
        >
          <ArrowLeft size={16} />
          <span className="font-body text-sm">Exit</span>
        </Link>

        <div className="glass-card px-5 py-2.5">
          <div className="flex items-center gap-3">
            {/* Logo mark — small */}
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 shrink-0" aria-hidden="true">
              <circle cx="50" cy="50" r="49" fill="#1b3d26"/>
              <path d="M50 10 C64 10 72 20 72 32 C72 50 28 50 28 68 C28 80 36 90 50 90" stroke="#c4902a" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
              <path d="M36 10 C50 6 70 14 74 32 C76 42 68 48 58 50" stroke="#c4902a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.85"/>
              <path d="M64 90 C50 94 30 86 26 68 C24 58 32 52 42 50" stroke="#c4902a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.85"/>
            </svg>
            <div
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: seasonConfig.accentColor }}
            />
            <span className="font-body text-sm text-cream">
              {environmentLabels[environment]}
            </span>
            <span className="font-body text-xs text-stone">·</span>
            <span className="font-body text-xs text-stone">{seasonConfig.label}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="glass-card p-2.5 text-stone hover:text-cream transition-colors"
            aria-label="Environment information"
          >
            <Info size={16} />
          </button>
        </div>
      </div>

      {/* Environment info panel */}
      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute top-20 right-4 z-20 glass-card p-5 max-w-xs"
          >
            <h2 className="font-display text-xl text-cream mb-2">
              {environmentLabels[environment]}
            </h2>
            <p className="font-body text-sm text-stone leading-relaxed mb-3">
              {seasonConfig.description}
            </p>
            <p className="font-body text-xs text-stone/60">
              Environments shift with Earth&apos;s real seasons.
              Currently: {seasonConfig.label} · {seasonConfig.hemisphere} hemisphere.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Breathwork guide overlay */}
      <AnimatePresence>
        {showBreath && (
          <BreathGuide onClose={() => setShowBreath(false)} />
        )}
      </AnimatePresence>

      {/* Bottom HUD */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-4">
        <div className="max-w-lg mx-auto">
          <div className="glass-card p-4 flex items-center justify-between gap-4">
            {/* Breathwork toggle */}
            <button
              onClick={() => setShowBreath(!showBreath)}
              className={`flex items-center gap-2 font-body text-sm transition-colors ${
                showBreath ? 'text-ochre' : 'text-stone hover:text-cream'
              }`}
              aria-pressed={showBreath}
            >
              <Wind size={15} />
              Breathe
            </button>

            {/* Music player */}
            <div className="flex-1">
              <WorldMusicPlayer muted={muted} />
            </div>

            {/* Mute toggle */}
            <button
              onClick={() => setMuted(!muted)}
              className="text-stone hover:text-cream transition-colors"
              aria-label={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>

            {/* Fullscreen */}
            <button
              onClick={() => document.documentElement.requestFullscreen?.()}
              className="text-stone hover:text-cream transition-colors"
              aria-label="Enter fullscreen"
            >
              <Maximize2 size={16} />
            </button>
          </div>

          {/* Environment switcher */}
          <div className="flex justify-center gap-3 mt-3">
            {(['ocean', 'rainforest'] as EnvironmentId[]).map((env) => (
              <Link
                key={env}
                href={`/world/${env}`}
                className={`font-body text-xs px-4 py-1.5 rounded-full transition-all ${
                  env === environment
                    ? 'bg-ochre/20 text-ochre border border-ochre/30'
                    : 'text-stone hover:text-cream glass-card'
                }`}
              >
                {environmentLabels[env]}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
