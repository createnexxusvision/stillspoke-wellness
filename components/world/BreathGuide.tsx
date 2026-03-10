'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

type BreathPhase = 'inhale' | 'hold' | 'exhale' | 'rest'

interface BreathPattern {
  name: string
  description: string
  inhale: number
  hold: number
  exhale: number
  rest: number
}

const patterns: BreathPattern[] = [
  {
    name: 'Box Breath',
    description: 'Balance the nervous system. Inhale · Hold · Exhale · Rest.',
    inhale: 4,
    hold: 4,
    exhale: 4,
    rest: 4,
  },
  {
    name: '4-7-8',
    description: 'Deep relaxation. Activate parasympathetic rest.',
    inhale: 4,
    hold: 7,
    exhale: 8,
    rest: 0,
  },
  {
    name: 'Gentle Flow',
    description: 'Effortless. Follow the tide.',
    inhale: 5,
    hold: 0,
    exhale: 7,
    rest: 2,
  },
]

const phaseLabels: Record<BreathPhase, string> = {
  inhale: 'Inhale',
  hold: 'Hold',
  exhale: 'Exhale',
  rest: 'Rest',
}

const phaseColors: Record<BreathPhase, string> = {
  inhale: '#8fab7e',
  hold: '#c4902a',
  exhale: '#4a7c9e',
  rest: '#6b5b4e',
}

interface BreathGuideProps {
  onClose: () => void
}

export function BreathGuide({ onClose }: BreathGuideProps) {
  const [selectedPattern, setSelectedPattern] = useState(0)
  const [phase, setPhase] = useState<BreathPhase>('inhale')
  const [countdown, setCountdown] = useState(patterns[0].inhale)
  const [running, setRunning] = useState(false)
  const [cycles, setCycles] = useState(0)

  const pattern = patterns[selectedPattern]

  const nextPhase = useCallback((currentPhase: BreathPhase): BreathPhase => {
    const sequence: BreathPhase[] = ['inhale', 'hold', 'exhale', 'rest']
    const idx = sequence.indexOf(currentPhase)
    return sequence[(idx + 1) % sequence.length]
  }, [])

  const getPhaseDuration = useCallback(
    (p: BreathPhase) => {
      const durations: Record<BreathPhase, number> = {
        inhale: pattern.inhale,
        hold: pattern.hold,
        exhale: pattern.exhale,
        rest: pattern.rest,
      }
      return durations[p]
    },
    [pattern]
  )

  useEffect(() => {
    if (!running) return

    // Skip phases with 0 duration
    if (getPhaseDuration(phase) === 0) {
      const next = nextPhase(phase)
      setPhase(next)
      setCountdown(getPhaseDuration(next))
      if (next === 'inhale') setCycles((c) => c + 1)
      return
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          const next = nextPhase(phase)
          setPhase(next)
          if (next === 'inhale') setCycles((c) => c + 1)
          return getPhaseDuration(next) || 1
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [running, phase, nextPhase, getPhaseDuration])

  const handleStart = () => {
    setRunning(true)
    setPhase('inhale')
    setCountdown(pattern.inhale)
    setCycles(0)
  }

  const handleStop = () => {
    setRunning(false)
    setPhase('inhale')
    setCountdown(pattern.inhale)
  }

  const circleScale = {
    inhale: 1.4,
    hold: 1.4,
    exhale: 1,
    rest: 1,
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-30 flex items-center justify-center bg-soil/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass-card p-8 max-w-sm w-full mx-4"
      >
        {/* Close */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl text-cream">Breathe</h2>
          <button
            onClick={onClose}
            className="text-stone hover:text-cream transition-colors"
            aria-label="Close breathwork guide"
          >
            <X size={20} />
          </button>
        </div>

        {/* Pattern selector */}
        <div className="flex gap-2 mb-8">
          {patterns.map((p, i) => (
            <button
              key={p.name}
              onClick={() => {
                setSelectedPattern(i)
                handleStop()
              }}
              className={`font-body text-xs px-3 py-1.5 rounded-full transition-all ${
                i === selectedPattern
                  ? 'bg-ochre/20 text-ochre border border-ochre/40'
                  : 'text-stone hover:text-cream border border-stone/20'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Breath circle */}
        <div className="flex flex-col items-center gap-6 mb-8">
          <div className="relative w-36 h-36">
            {/* Outer ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-2"
              animate={{
                scale: running ? circleScale[phase] : 1,
                borderColor: running ? phaseColors[phase] : '#5c7a51',
              }}
              transition={{
                duration: running ? getPhaseDuration(phase) : 0.5,
                ease: phase === 'inhale' ? 'easeIn' : phase === 'exhale' ? 'easeOut' : 'linear',
              }}
            />
            {/* Inner glow */}
            <motion.div
              className="absolute inset-4 rounded-full"
              animate={{
                scale: running ? circleScale[phase] * 0.85 : 1,
                backgroundColor: running ? `${phaseColors[phase]}20` : '#5c7a5120',
              }}
              transition={{
                duration: running ? getPhaseDuration(phase) : 0.5,
              }}
            />
            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {running ? (
                <>
                  <span
                    className="font-display text-3xl font-light"
                    style={{ color: phaseColors[phase] }}
                  >
                    {countdown}
                  </span>
                  <span className="font-body text-xs text-stone mt-1">
                    {phaseLabels[phase]}
                  </span>
                </>
              ) : (
                <span className="font-display text-lg text-stone">Ready</span>
              )}
            </div>
          </div>

          <p className="font-body text-sm text-stone text-center">
            {pattern.description}
          </p>

          {running && (
            <p className="font-body text-xs text-stone/60">
              Cycle {cycles + 1}
            </p>
          )}
        </div>

        {/* Controls */}
        {running ? (
          <button onClick={handleStop} className="btn-ghost w-full justify-center">
            Stop
          </button>
        ) : (
          <button onClick={handleStart} className="btn-primary w-full justify-center">
            Begin
          </button>
        )}
      </motion.div>
    </motion.div>
  )
}
