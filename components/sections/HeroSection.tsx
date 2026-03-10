'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.4 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5
    }
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Welcome to StillSpoke Wellness"
    >
      {/* Background — ambient nature video loop (replace with actual video) */}
      <div className="absolute inset-0 z-0">
        {/* Gradient fallback always visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-soil via-canopy/30 to-soil" />
        {/* Atmospheric color layers */}
        <div className="absolute inset-0 bg-gradient-radial from-moss/20 via-transparent to-soil/80" />
        {/* Forest light rays effect */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `
              radial-gradient(ellipse 40% 70% at 25% 30%, rgba(196,144,42,0.15) 0%, transparent 60%),
              radial-gradient(ellipse 30% 60% at 75% 50%, rgba(92,122,81,0.25) 0%, transparent 60%),
              radial-gradient(ellipse 50% 40% at 50% 80%, rgba(26,18,8,0.8) 0%, transparent 80%)
            `,
          }}
        />
        {/* Noise grain overlay */}
        <div
          className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Human figure — tree pose — Black wellness practitioner, visible from first sight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.45, y: 0 }}
        transition={{ duration: 2.5, delay: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute bottom-16 left-[6%] w-28 h-52 hidden lg:block"
        aria-hidden="true"
      >
        <svg viewBox="0 0 80 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Head */}
          <circle cx="40" cy="22" r="13" fill="#1a2e12"/>
          {/* Torso */}
          <path d="M40 35 L40 90" stroke="#1a2e12" strokeWidth="12" strokeLinecap="round"/>
          {/* Arms raised — tree / warrior */}
          <path d="M40 55 L20 33" stroke="#1a2e12" strokeWidth="7" strokeLinecap="round"/>
          <path d="M40 55 L60 33" stroke="#1a2e12" strokeWidth="7" strokeLinecap="round"/>
          {/* Standing leg */}
          <path d="M40 90 L40 148 L36 158" stroke="#1a2e12" strokeWidth="10" strokeLinecap="round"/>
          {/* Raised leg bent at knee against standing leg */}
          <path d="M40 105 Q28 112 22 120" stroke="#1a2e12" strokeWidth="8" strokeLinecap="round"/>
          {/* Subtle ochre halo */}
          <ellipse cx="40" cy="85" rx="25" ry="42" fill="#c4902a" opacity="0.04"/>
        </svg>
      </motion.div>

      {/* StillSpoke logo mark — floating ambient, top right */}
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.15, 0.28, 0.15] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute top-[18%] right-[7%] w-20 h-20 hidden lg:block"
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <circle cx="50" cy="50" r="49" fill="#1b3d26"/>
          <path d="M50 10 C64 10 72 20 72 32 C72 50 28 50 28 68 C28 80 36 90 50 90" stroke="#c4902a" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
          <path d="M36 10 C50 6 70 14 74 32 C76 42 68 48 58 50" stroke="#c4902a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.85"/>
          <path d="M64 90 C50 94 30 86 26 68 C24 58 32 52 42 50" stroke="#c4902a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.85"/>
        </svg>
      </motion.div>

      {/* Botanical reed — right side grounding element */}
      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.25, 0.42, 0.25] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-1/4 right-[5%] w-16 h-36 hidden md:block"
        aria-hidden="true"
      >
        <svg viewBox="0 0 50 130" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M25 125 L25 12" stroke="#5c7a51" strokeWidth="2.5" strokeLinecap="round" opacity="0.8"/>
          <path d="M25 60 Q13 44 9 28" stroke="#5c7a51" strokeWidth="1.5" strokeLinecap="round" opacity="0.65"/>
          <path d="M25 44 Q37 28 40 12" stroke="#8fab7e" strokeWidth="1.5" strokeLinecap="round" opacity="0.55"/>
          <path d="M25 80 Q11 70 7 56" stroke="#5c7a51" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
        </svg>
      </motion.div>

      {/* Leaf cluster — upper left ambient botanical */}
      <motion.div
        animate={{ y: [0, -12, 0], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-[8%] w-28 h-28 hidden md:block"
        aria-hidden="true"
      >
        <svg viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M64 120C64 120 20 80 20 44C20 26 40 16 64 16C88 16 108 26 108 44C108 80 64 120 64 120Z" fill="#5c7a51" opacity="0.6"/>
          <path d="M64 16C64 16 50 40 50 64C50 88 64 120 64 120C64 120 78 88 78 64C78 40 64 16 64 16Z" fill="#8fab7e" opacity="0.5"/>
        </svg>
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 section-container text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-5xl mx-auto"
        >
          {/* Eyebrow */}
          <motion.p
            variants={itemVariants}
            className="font-body text-xs text-ochre tracking-[0.35em] uppercase mb-8"
          >
            StillSpoke Wellness
          </motion.p>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-light text-cream mb-8 leading-[1.05]"
          >
            The world outside{' '}
            <em className="text-gradient-earth italic">still</em>
            <br />
            lives inside you.
          </motion.h1>

          {/* Subhead */}
          <motion.p
            variants={itemVariants}
            className="font-body text-stone text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            A parasympathetic sanctuary. Enter and feel your shoulders drop,
            your jaw unclench. Nature — without leaving where you are.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="#world" className="btn-primary text-base px-10 py-4">
              Enter the Grounded World
            </Link>
            <Link href="#services" className="btn-ghost text-base px-10 py-4">
              Explore Sessions
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={itemVariants}
            className="mt-20 flex flex-col items-center gap-2"
          >
            <span className="font-body text-xs text-stone/60 tracking-[0.2em] uppercase">
              Breathe. Scroll.
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown size={18} className="text-stone/40" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-soil to-transparent z-10" />
    </section>
  )
}
